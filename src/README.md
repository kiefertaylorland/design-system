# Original interface guidelines

The [distribution guide](../README.md) covers installation and component selection. Use the catalog to check interactive states. Keep the Original palette active across the entire public site.

- Start with the primary task. Put local navigation and FX in the header and cross-site links in the footer.
- Set display headings and action labels in Barlow Condensed Bold, body copy in Geist and numeric data in Geist Mono. Keep reading columns within 45rem.
- Use amber for actions, mint for successful states and red for problems. Pair status colors with text. Maintain visible focus, keyboard access and readable contrast on every surface.
- Use thin rules and numbered rows for scanning, framed sections for long material and subtle grid texture for introductory panels. Keep effects optional.
- Edit the Original palette and controls in `themes/evangelion.*` and `themes/evangelion-controls.js`. Edit screen typography and shared patterns in `components/layout.css`. Regenerate the distribution and verify each consumer.

## Historical token reference

The following notes apply only to the legacy exports and their original previews.

Terminal-forward, monochrome, one green. The interface speaks in monospace and reads like a well-kept shell session: black ground, hairline borders, square corners, and a single phosphor-green accent that always means "live" — the prompt, the cursor, the link, the thing you can act on.

## Principles

- **Mono is the voice.** Set all interface text, headings and navigation in `mono`. Switch to `sans` only for long-form reading (`prose`, `prose-sm`).
- **One green.** `accent` is the only hue in the identity. Use it for prompts, links, the cursor, focus rings and one primary action per view. If a screen has more than a few green things, remove some.
- **Borders, not shadows.** Separate surfaces with a 1px `border` hairline. The system has no shadow tokens; do not add any.
- **Square by default.** Surfaces use `radius-none`. Controls take `radius-sm`. Only floating layers take `radius-md`.
- **Dark first.** Design in the `dark` theme, then check `light`. Both are complete; never hard-code a hex.

## Voice and content

- Write in lowercase for navigation, buttons and labels that read like commands: `read post`, `view source`, `contact`. Use sentence case for headings and prose.
- Name sections like paths and commands where it helps orientation: `~/blog`, `~/projects`, `$ whoami`. Use this for structure, not for every sentence.
- Be direct and specific. Prefer "Deployed 3 services to Vercel" over "Leveraged cloud solutions".
- First person singular ("I build…") on personal sites. No exclamation marks. No emoji.
- Dates are ISO: `2026-11-23`. Numbers in tables and lists are tabular.
- Status is always a word in a badge — `OK`, `ERR`, `WARN`, `INFO`, `DRAFT` — never colour alone.

## Color

- Ground is `background`. Put panels and code on `surface`. Use `surface-raised` for hover fills, menus and inline code.
- Body text is `foreground`. Secondary text and labels are `foreground-muted`. Comments, placeholders and line numbers are `foreground-subtle` (not on `accent-muted`).
- Outline surfaces with `border`. Outline controls with `border-strong`, which holds 3:1 on every surface.
- Links and prompts are `accent`. A primary button is an `accent` fill with `on-accent` text. Never put `foreground` text on an `accent` fill.
- Selection and highlighted rows use `accent-muted` with `foreground` or `accent` text.
- Per-project accent: Hacker News Japan uses the `hn` theme, a dark theme identical to `dark` except `accent` is Hacker News orange `#ff6600` (with its own `accent-muted`). Every other project stays green. In `hn`, `accent` and `danger` are close in lightness, so errors always carry the word `ERR`.
- Materia theme: `data-theme="materia"` plus `dist/materia.css` restyles every component as a *Final Fantasy VII* menu window, after [materia-ui](https://materia-ui.com). Cyan (`#38c8e8`) is its accent; pixel type is for headings, labels and controls only, never body text.
- `danger`, `warning` and `info` are for status text and outlines only, never large fills. In `light`, `accent` and `danger` are close in lightness: the word in the badge carries the meaning.

## Type

- `display` once per page at most. `h1` for the page title, `h2` for sections, `h3` for rows and cards.
- Interface text is `ui`. Field labels and panel bars are `label`, set in uppercase.
- Code is `code` on `surface`. Inline code sits on `surface-raised` with `radius-sm`.
- Article body is `prose`, capped at 68 characters per line. Captions and excerpts are `prose-sm`.
- Japanese text falls back to Noto Sans JP through the `sans` stack; set Japanese body copy in `prose`, not in mono.
- Fonts are Geist Mono and Geist, loaded from Google Fonts: `https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@400;600&display=swap`. When a project self-hosts them, point the `mono` and `sans` font tokens at the hosted family names.

## Spacing and layout

- Everything sits on a 4px grid; use the `space-*` steps, nothing between.
- Page gutter is `space-6` on phones and `space-12` on desktop. Sections are `space-16` apart; hero sections pad `space-24`.
- Content column is 720px for reading, 1120px for index and landing pages. Left-align; do not centre body text.
- Panels pad `space-4`. Siblings sit `space-4` apart; groups `space-6`.
- Touch targets are at least 44px tall.

## States and motion

- Focus: a solid 2px `accent` outline, 2px offset, on every interactive element.
- Hover: fill with `surface-raised`, or shift text from `foreground-muted` to `foreground`. The primary button inverts to a `foreground` fill with `background` text.
- Disabled: dashed `border-strong` outline and `foreground-subtle` text.
- Current page in navigation: `accent` text and an underline.
- Motion is functional and short: 120ms for colour changes, no entrance animations. The only decorative motion is the cursor: it blinks four times and then rests, and does not blink under `prefers-reduced-motion`.

## Iconography and marks

- There is no logo. Set the name in `mono` at weight 600, optionally followed by the cursor block.
- Use Lucide icons at 16px with a 1.5px stroke, coloured by the text they sit beside. Prefer a text glyph where the font has one: `↑`, `↓`, `$` and `>` for prompts, `#` for anchors. The hosted Geist subsets have no `→` or `↗`, so use the Lucide arrow icons for forward and external.
- No emoji, no illustrations, no gradients. Images are square-cornered with a `border` hairline.

## Components

Classes live in `components/bundle.css` and need only the tokens. Wrap a page or region in `.kl` to set the base font and colours.

- `Button` — `.kl-btn`, with `--primary` and `--ghost`. One primary per view.
- `Input` — `.kl-field` with a prompt glyph inside the control.
- `Badge` — `.kl-badge` status words.
- `Panel` — `.kl-panel`, a bordered surface with an optional title bar.
- `Terminal` — `.kl-term`, the code and command block.
- `Nav` — `.kl-nav`, a path-style site header.
- `Row` — `.kl-row`, an indexed list entry for posts and stories.
