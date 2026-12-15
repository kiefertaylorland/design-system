#!/usr/bin/env node
// Regenerates dist/ from src/tokens.json and src/components/bundle.css.
// Usage: node scripts/build.mjs   (Node 18 or newer, no dependencies)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const write = (path, text) => {
  writeFileSync(new URL(path, root), text);
  console.log(`wrote ${path}`);
};

const P = "--kl-";
const FONTS =
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@400;600&display=swap";
const tokens = JSON.parse(read("src/tokens.json"));
const themes = tokens.color.themes;
const base = themes[0].id;
const colors = tokens.color.tokens;
const byName = Object.fromEntries(colors.map((c) => [c.name, c]));
const families = tokens.type.families;
const styles = tokens.type.groups.flatMap((g) =>
  g.styles.map((s) => ({ ...s, family: s.family ?? g.family })),
);
const sizes = [...tokens.spacing.tokens, ...tokens.radius.tokens];

// A theme's own value, falling back to the base theme's.
const hasOwn = (token, theme) =>
  theme === base || (typeof token.value === "object" && theme in token.value);
const color = (token, theme) => {
  const v =
    typeof token.value === "string"
      ? token.value
      : (token.value[theme] ?? token.value[base]);
  if (!/^#[0-9a-f]{6}$/i.test(v))
    throw new Error(`${token.name} (${theme}): expected #rrggbb, got ${v}`);
  return v;
};
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const scheme = (theme) =>
  luminance(color(byName.background, theme)) > 0.5 ? "light" : "dark";
const hsl = (hex) => {
  const [r, g, b] = channels(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};

// Declarations wrapped the way Prettier wraps them, so dist/ passes prettier --check.
const decl = (indent, name, value) => {
  const line = `${indent}${name}: ${value};`;
  if (line.length <= 80) return line;
  const inner = `${indent}  `;
  const parts = value.split(/,\s*/);
  const lines = [""];
  parts.forEach((part, i) => {
    const piece = part + (i < parts.length - 1 ? "," : ";");
    const last = lines.length - 1;
    const joined = lines[last] ? `${lines[last]} ${piece}` : piece;
    if (lines[last] && inner.length + joined.length > 80) lines.push(piece);
    else lines[last] = joined;
  });
  return `${indent}${name}:\n${lines.map((l) => inner + l).join("\n")}`;
};
const block = (selector, decls, indent = "") =>
  `${indent}${selector} {\n${decls
    .map(([n, v]) => decl(`${indent}  `, n, v))
    .join("\n")}\n${indent}}`;

mkdirSync(new URL("dist/", root), { recursive: true });

// tokens.css
const themeDecls = (theme) => [
  ["color-scheme", scheme(theme)],
  ...colors.filter((c) => hasOwn(c, theme)).map((c) => [P + c.name, color(c, theme)]),
];
const css = [
  `/* Kiefer Land Design System — tokens. Generated from src/tokens.json by scripts/build.mjs; edit there, not here.
   Load Geist Mono and Geist first, from Google Fonts:
   <link rel="stylesheet" href="${FONTS}">
   or self-host them and point --kl-font-mono and --kl-font-sans at your family names after this file.
   Dark is the default. Light applies with <html data-theme="light">, or automatically when the
   OS prefers light and no data-theme is set. Force dark with data-theme="dark". */`,
  block(`:root,\n[data-theme="${base}"]`, themeDecls(base)),
];
for (const theme of themes.slice(1)) {
  css.push(`/* ${theme.name} theme: set <html data-theme="${theme.id}">. */`);
  css.push(block(`[data-theme="${theme.id}"]`, themeDecls(theme.id)));
}
if (themes.some((t) => t.id === "light")) {
  css.push(
    `@media (prefers-color-scheme: light) {\n${block(":root:not([data-theme])", themeDecls("light"), "  ")}\n}`,
  );
}
css.push(
  block(":root", [
    ...Object.entries(families).map(([key, stack]) => [`${P}font-${key}`, stack]),
    ...sizes.map((t) => [P + t.name, t.value]),
  ]),
  "\n/* Type styles */",
  ...styles.map((s) =>
    block(`.kl-${s.name}`, [
      ["font-family", `var(${P}font-${s.family})`],
      ["font-size", s.fontSize],
      ["line-height", s.lineHeight],
      ["font-weight", String(s.fontWeight)],
      ...(s.letterSpacing ? [["letter-spacing", s.letterSpacing]] : []),
      // tokens.json has no text-transform field; the label style is set in uppercase.
      ...(s.name === "label" ? [["text-transform", "uppercase"]] : []),
    ]),
  ),
);
write("dist/tokens.css", `${css.join("\n")}\n`);

// components.css: bundle.css with --kl- prefixed tokens
const bundle = read("src/components/bundle.css").replace(/^\/\*.*?\*\/\n/s, "");
const defined = new Set([
  ...colors.map((c) => c.name),
  ...Object.keys(families).map((key) => `font-${key}`),
  ...sizes.map((t) => t.name),
]);
const missing = [...new Set([...bundle.matchAll(/var\(--([\w-]+)\)/g)].map((m) => m[1]))].filter(
  (name) => !defined.has(name),
);
if (missing.length)
  throw new Error(`bundle.css uses tokens missing from src/tokens.json: ${missing.join(", ")}`);
write(
  "dist/components.css",
  `/* Kiefer Land Design System — component styles with --kl- prefixed tokens. Generated from src/components/bundle.css by scripts/build.mjs; edit there, not here. Load after tokens.css. */\n${bundle.replaceAll("var(--", `var(${P}`)}`,
);

// tailwind-theme.css (Tailwind already has rounded-none and rounded-full)
const tw = [
  ...colors.map((c) => [`--color-${c.name}`, `var(${P}${c.name})`]),
  ...Object.keys(families).map((key) => [`--font-${key}`, `var(${P}font-${key})`]),
  ...tokens.radius.tokens
    .filter((t) => !["radius-none", "radius-full"].includes(t.name))
    .map((t) => [`--${t.name}`, `var(${P}${t.name})`]),
];
write(
  "dist/tailwind-theme.css",
  `/* Kiefer Land Design System — Tailwind CSS v4 theme. Generated from src/tokens.json by scripts/build.mjs. Import after tokens.css:
     @import "tailwindcss";
     @import "./tokens.css";
     @import "./tailwind-theme.css";
   Gives utilities such as bg-background, text-foreground-muted, border-border-strong, text-accent, font-mono.
   Tailwind's default 4px spacing scale already matches the system's grid (p-4 = space-4 = 16px).
   Not for shadcn projects, whose --color-accent means something else: use shadcn-vars.css there. */
${block("@theme inline", tw)}
`,
);

// shadcn-vars.css
const SHADCN = [
  ["background", "background"], ["foreground", "foreground"],
  ["card", "surface"], ["card-foreground", "foreground"],
  ["popover", "surface-raised"], ["popover-foreground", "foreground"],
  ["primary", "accent"], ["primary-foreground", "on-accent"],
  ["secondary", "surface-raised"], ["secondary-foreground", "foreground"],
  ["muted", "surface-raised"], ["muted-foreground", "foreground-muted"],
  ["accent", "surface-raised"], ["accent-foreground", "foreground"],
  ["destructive", "danger"], ["destructive-foreground", "on-accent"],
  ["border", "border"], ["input", "border-strong"], ["ring", "accent"],
];
const shadcnLines = (theme, pairs) =>
  pairs.map(([name, token]) => {
    const v = color(byName[token], theme);
    const label = theme !== base && hasOwn(byName[token], theme) ? `${token} (${theme})` : token;
    return `  --${name}: ${hsl(v)}; /* ${label} ${v} */`;
  });
const radiusSm = tokens.radius.tokens.find((t) => t.name === "radius-sm").value;
write(
  "dist/shadcn-vars.css",
  `/* Kiefer Land Design System — shadcn/ui variables as HSL triplets, for projects that read
   them as hsl(var(--background)) (hacker-news-japan's src/app/globals.css does).
   Replace the colour variables and --radius in that file's :root block with the :root block below.
   Note the naming clash: shadcn's --accent is a hover surface, so the system's green maps to --primary and --ring.
   For hacker-news-japan, also keep the last :root block at the bottom, which keeps Hacker News orange as the accent.
   Generated from src/tokens.json by scripts/build.mjs. */
:root {
${shadcnLines(base, SHADCN).join("\n")}
  --radius: ${parseFloat(radiusSm) / 16}rem;
}
.light {
${shadcnLines("light", SHADCN).join("\n")}
}
/* hacker-news-japan per-project accent */
:root {
${shadcnLines("hn", SHADCN.filter(([name]) => ["primary", "primary-foreground", "ring"].includes(name))).join("\n")}
}
/* Materia theme: set <html data-theme="materia">, after the blocks above. Pair with materia.css. */
[data-theme="materia"] {
${shadcnLines("materia", SHADCN).join("\n")}
}
`,
);

// tokens.json in the W3C design-tokens format
const group = (list, type) =>
  Object.fromEntries(list.map((t) => [t.name, { $type: type, $value: t.value }]));
const dtcg = {
  $description:
    "Kiefer Land Design System tokens in the W3C design-tokens format. Generated from src/tokens.json by scripts/build.mjs.",
  color: Object.fromEntries(
    themes.map((theme) => {
      const own = colors.filter((c) => hasOwn(c, theme.id));
      const entries = Object.fromEntries(
        own.map((c) => [c.name, { $type: "color", $value: color(c, theme.id), $description: c.usage }]),
      );
      if (own.length < colors.length) entries.$description = `${theme.name}: overrides on top of ${base}.`;
      return [theme.id, entries];
    }),
  ),
  fontFamily: Object.fromEntries(
    Object.entries(families).map(([key, stack]) => [key, { $type: "fontFamily", $value: stack }]),
  ),
  typography: Object.fromEntries(
    styles.map((s) => [
      s.name,
      {
        $type: "typography",
        $value: {
          fontFamily: `{fontFamily.${s.family}}`,
          fontSize: s.fontSize,
          lineHeight: s.lineHeight,
          fontWeight: s.fontWeight,
          letterSpacing: s.letterSpacing ?? "0",
        },
      },
    ]),
  ),
  spacing: group(tokens.spacing.tokens, "dimension"),
  radius: group(tokens.radius.tokens, "dimension"),
};
write("dist/tokens.json", `${JSON.stringify(dtcg, null, 2)}\n`);

for (const file of ["barlow.woff2", "barlow-OFL.txt"]) {
  write("dist/" + file, readFileSync(new URL("src/components/" + file, root)));
}
write("dist/site-nav.css", read("src/components/site-nav.css") + "\n" + read("src/components/layout.css"));

// materia.css: the Materia theme's chrome (gradients, bevels, pixel type, cursor), with its fonts in dist/fonts/.
write("dist/materia.css", read("src/themes/materia.css"));
// materia-controls.js: the SFX, Music and window-colour controls. Plain ES module, copied verbatim.
write("dist/materia-controls.js", read("src/themes/materia-controls.js"));
mkdirSync(new URL("dist/fonts/", root), { recursive: true });
for (const file of ["silkscreen-700.woff2", "press-start-2p-400.woff2", "OFL.txt", "materia-hand.png"]) {
  writeFileSync(new URL(`dist/fonts/${file}`, root), readFileSync(new URL(`src/themes/fonts/${file}`, root)));
  console.log(`wrote dist/fonts/${file}`);
}

// Evangelion theme assets are shared by static sites and React apps.
for (const file of ["evangelion.css", "evangelion-controls.js", "evangelion-preferences.html"]) {
  write(`dist/${file}`, read(`src/themes/${file}`));
}
