# Kiefer Land Design System

Terminal-forward, monochrome, one green: a black ground, hairline borders, square corners, monospace as the voice, and a single green accent for whatever is live. Dark first, with a full light theme, an `hn` theme that swaps the accent for Hacker News orange, and a `materia` theme in the style of [materia-ui](https://materia-ui.com) (1997 *Final Fantasy VII* menus).

The rules for building with it (principles, voice, colour, type, layout, states and components) are in [`src/README.md`](src/README.md).

## What's here

| Path                        | What                                                                               |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `src/tokens.json`           | The source of truth: colours for each theme, type styles, spacing and radius.      |
| `src/README.md`             | The brand book.                                                                    |
| `src/components/bundle.css` | Component styles, written against unprefixed tokens.                               |
| `src/components/<Name>/`    | Guidelines (`README.md`) and a markup example (`preview.html`) for each component. |
| `dist/`                     | Generated files to copy into projects. Don't edit them by hand.                    |
| `scripts/build.mjs`         | Regenerates `dist/` from `src/`. Needs Node 18 or newer; no dependencies.          |

`dist/` holds:

- `tokens.css`: every token as a `--kl-` custom property, the three themes, and a `.kl-<style>` class for each type style.
- `components.css`: the component classes (`.kl`, `.kl-btn`, `.kl-panel` and the rest) on the `--kl-` tokens.
- `tailwind-theme.css`: a Tailwind CSS v4 `@theme` mapping the tokens to utilities such as `bg-surface` and `text-accent`.
- `shadcn-vars.css`: shadcn/ui variables as HSL triplets, for projects that read them as `hsl(var(--background))`.
- `tokens.json`: the tokens in the W3C design-tokens format, for other tools.
- `materia.css` and `fonts/`: the Materia theme's chrome. See below.
- `materia-controls.js`: the SFX, Music and window-colour controls for the Materia theme. See below.

## Use it in a project

1. Copy `dist/tokens.css` and `dist/components.css` into the project and load them in that order.
2. Load Geist Mono and Geist, either with the Google Fonts link at the top of `tokens.css` or self-hosted. If you self-host them (for example with `@fontsource-variable/geist-mono` and `@fontsource-variable/geist`), point the font tokens at the hosted names after `tokens.css`:

   ```css
   :root {
     --kl-font-mono: "Geist Mono Variable", ui-monospace, monospace;
     --kl-font-sans: "Geist Variable", system-ui, sans-serif;
   }
   ```

3. Set the theme on `<html>`: `data-theme="dark"`, `"light"` or `"hn"`. Without the attribute, the page follows the visitor's OS setting.
4. Put `class="kl"` on `<body>` (or any region) for the base font, colours, selection and focus ring, then use the component classes described in `src/components/`.

With Tailwind CSS v4, import `tokens.css` and then `tailwind-theme.css` after `@import "tailwindcss"`. In a shadcn/ui project, use `shadcn-vars.css` instead; the notes at the top of that file say where it goes.

The `resume` repo is set up this way: see its `src/styles/` and `src/layouts/Layout.astro`.

## Materia theme

The `materia` theme brings [materia-ui](https://github.com/bruceblay/materia-ui) (MIT, by Bruce Blay) to these sites. Its colours are a normal theme in `tokens.json`, and every text colour holds 4.5:1 on every window colour. `dist/materia.css` adds what tokens can't express: four-corner blue gradient windows in a silver bevel, cyan pixel labels, pixel headings and FF7's pointing-hand cursor on hovered rows, buttons and the current nav link.

1. Copy `dist/materia.css` and `dist/fonts/` (two fonts and the hand sprite, `materia-hand.png`) next to each other, and load `materia.css` after `components.css`.
2. Set `<html data-theme="materia">`. The file is scoped to that attribute, so it is inert under the other themes.
3. Put `.kl-window` on any box to make it a menu window. `.kl-panel`, `.kl-term`, `.kl-rows`, `.kl-nav`, `.kl-btn`, `.kl-badge` and `.kl-control` already are.
4. In a shadcn/ui project, `shadcn-vars.css` has a `[data-theme="materia"]` block too.
5. If your own CSS uses `var(--kl-materia-hand)` (for example to put the hand on site-specific elements), restate the variable in your stylesheet with an absolute path, such as `[data-theme="materia"] { --kl-materia-hand: url("/styles/fonts/materia-hand.png"); }`. Browsers resolve a relative `url()` inside a custom property against the stylesheet that *uses* it, so the relative path in `materia.css` only works for `materia.css`'s own rules.

Fonts: Silkscreen and Press Start 2P (SIL OFL 1.1, `dist/fonts/OFL.txt`). materia-ui's own menu font, Reactor7, is CC BY-NC-SA (non-commercial only), so it is not used. Body text stays in Geist. Printing drops the game chrome for black on white. `src/themes/materia-preview.html` shows every component in the theme.

### Materia controls: SFX, Music and window colour

`dist/materia-controls.js` adds the three header controls from the materia-ui playground: an SFX toggle, a Music toggle and a window-colour drop-down (Blue, Green, Crimson, Violet, Midnight, Gold).

1. Copy `dist/materia-controls.js` next to `materia.css` and load it with `<script type="module" src="/path/materia-controls.js"></script>`. It needs `script-src 'self'` and nothing else: no inline script, no `style=`, no audio files, no network calls.
2. Put an empty `<div data-kl-controls></div>` where the controls belong, usually inside the header nav. Without JavaScript nothing is drawn, so there are no dead controls.
3. Colour sets `--kl-materia-win-tl/tr/bl/br` (and materia-ui-css's `--mako-win-*`) on `<html>`.
4. Sounds and music are synthesised with Web Audio oscillators. materia-ui's recordings are not licensed for reuse, so none are copied. Both default to off and start only after a click or key press.
5. The choice is saved as `kl-materia=<sfx>.<music>.<preset>` in a cookie for `.kieferland.dev` (so it follows the visitor across the subdomains) or in localStorage on any other host.

`node --test scripts/materia-controls.test.mjs` tests the helpers and that `dist/` matches `src/`.

Unofficial fan styling. *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd.

## Change the system

1. Edit `src/tokens.json` for colours, type, spacing or radius, or `src/components/bundle.css` for components. Keep every text colour at 4.5:1 contrast or better on the surfaces its usage note names, in every theme.
2. Run `node scripts/build.mjs`. It stops with an error if a component uses a token that `tokens.json` doesn't define.
3. Copy the changed `dist/` files into each project. The resume site keeps its copies in `src/styles/tokens.css` and `src/styles/components.css`.

`src/` matches the system's [Claude artifact](https://claude.ai/artifact/LAX8VfpSuof3BjMTCgTDjH), except that `bundle.css` is reformatted. The component previews are styled inside that artifact, which loads the tokens and components for them; opened on their own, they show unstyled markup.

## Shared screen layout

The build combines `src/components/site-nav.css` and `src/components/layout.css` in
`dist/site-nav.css`. Copy this file without editing it. Load the Evangelion palette,
set `data-eva-theme` on the document element and self-host Geist and Geist Mono.
The layout accepts both the static and Fontsource Variable family names. Print
styles remain local to each site.

| Component | Above 768px | Through 768px |
| --- | --- | --- |
| `.kl-frame` | 1120px maximum, 32px gutters | 16px gutters |
| `.kl-reading` | 720px maximum | 720px maximum |
| `.kl-header` with `.kl-brand` | 80px minimum, wraps | Same |
| `.kl-section` | 64px vertical padding | 40px vertical padding |
| h1, h2, h3 | 48, 32, 24px | 32, 26, 20px |
| `.kl-copy`, `.kl-meta` | 16px Geist, 14px Geist Mono | Same |
| `.kl-feature`, `.kl-thumb` | 16:9 with uncropped art, thumbnails up to 320px | Same |
| `.kl-footer` with `.kl-project-nav` | 44px link targets | Paired or stacked links |

Sizes assume a 16px root. Use a single frame around the page or one per full-width
region. Keep site navigation and settings in the header and place the site switcher
in the footer. Existing template selectors are mapped alongside the reusable classes.

### Browser regression checks

After `npm ci` and `npx playwright install chromium`, run `npm run verify`.
The check renders the built catalog at 1440, 768, 390 and 320px, saves screenshots
in `visual-results/` and compares computed geometry, typography, image ratios,
keyboard focus and contrast to the shared values. Supply additional local builds
as `name=directory=/optional/path/`, for example
`npm run verify -- hub=../kieferland.dev/dist/site blog=../blog/site/dist`.
Use the `.next` directory for the Next.js prerendered shell. These checks use
local assets only. Exercise live data flows separately.

## Navigation across Kiefer Land sites

Copy `dist/site-nav.css` unchanged and load it after the site styles. Place a labelled
`<nav class="kl-project-nav" aria-label="Kiefer Land sites">` in the site footer. List the links
in this order: Hub, Consulting, Writing, Resume, News, Japan News, AI Security Workbench.
Mark exactly one link with `aria-current="true"` to identify the current site, including
on its inner pages. Keep local page navigation separate. The site switcher uses ordinary
links, visible keyboard focus, 44px targets and wrapping at narrow widths; it is hidden in print.
The navigation inherits the footer surface and uses active-theme ink, line, and accent tokens.

## Evangelion UI

Run `npm ci` followed by `npm run dev` to open the React catalog. It covers all 42 upstream components with sample data. `npm run build` produces the static catalog in `catalog/` and the shared site assets in `dist/`.

For a static site, copy `dist/evangelion.css` and `dist/evangelion-controls.js` into the public assets and include the markup from `dist/evangelion-preferences.html`. Set `data-eva-theme="original" data-eva-fx="off"` on the document for the initial appearance. The script enables FX by default after checking the motion preference. Load the stylesheet after site styles and the script as a same-origin module. The controls persist by origin. FX follow the operating system's reduced-motion preference.

Use the supported palettes and the scoped `eva-instrument` panel for content that has a status, such as a stale feed. Keep state visible in text and use the accent border as a supplementary cue. See [upstream provenance and license](src/evangelion/UPSTREAM.md).
