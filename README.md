# Kiefer Land Design System

Terminal-forward, monochrome, one green: a black ground, hairline borders, square corners, monospace as the voice, and a single green accent for whatever is live. Dark first, with a full light theme and an `hn` theme that swaps the accent for Hacker News orange.

The rules for building with it (principles, voice, colour, type, layout, states and components) are in [`src/README.md`](src/README.md).

Used by blog.kieferland.dev, resume.kieferland.dev, the consulting site and New Insights.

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

## Change the system

1. Edit `src/tokens.json` for colours, type, spacing or radius, or `src/components/bundle.css` for components. Keep every text colour at 4.5:1 contrast or better on the surfaces its usage note names, in every theme.
2. Run `node scripts/build.mjs`. It stops with an error if a component uses a token that `tokens.json` doesn't define.
3. Copy the changed `dist/` files into each project. The resume site keeps its copies in `src/styles/tokens.css` and `src/styles/components.css`.

`src/` matches the system's [Claude artifact](https://claude.ai/artifact/LAX8VfpSuof3BjMTCgTDjH), except that `bundle.css` is reformatted. The component previews are styled inside that artifact, which loads the tokens and components for them; opened on their own, they show unstyled markup.
