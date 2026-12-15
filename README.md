# Kiefer Land Design System

Original is the only public appearance. Use the catalog to check each component against the actual UI. FX defaults on unless reduced motion is active. The per-origin `kl-evangelion` record retains the FX boolean and ignores old theme choices.

## Install

Run `npm ci` and `npm run verify`. Develop with `npm run dev`. Edit source files and rebuild the distribution with `npm run build`. Keep the vendored MIT source and license intact.

Ship `dist/evangelion.css`, `dist/site-nav.css`, `dist/evangelion-controls.js` and the preferences markup together. Keep `barlow.woff2` and `barlow-OFL.txt` beside the layout stylesheet. Barlow Condensed Bold is the Original display face, Geist is for reading, Geist Mono is for metadata and Noto Sans JP covers Japanese. Use self-hosted files. Older token and Materia exports are retained for compatibility with historical consumers.

## Component selection

| Use | Catalog examples |
| --- | --- |
| Navigation and revealed content | Accordion, collapsible, popover, tabs, tooltip |
| Decisions and forms | Alert dialog, button, checkbox, dialog, input, radio, segmented control, select, slider, switch, toggle group |
| State and feedback | Alert, badge, card, meter, progress, stat tile, status plate, table, toast |
| Quantitative data only | Area chart, bar chart, countdown, level bars, line chart |
| Specialized demonstrations only | Alert flash, connectors, emergency, emergency hex, flow, hex field, offset strips, phase plot, scope, system map, topo map, waveform |

For static sites, retain native semantics and use the shared CSS. The interactive React catalog uses sample data. Do not use demonstration values to represent a visitor or service.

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
| h1, h2, h3 | 64, 32, 24px | 40, 26, 20px |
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
