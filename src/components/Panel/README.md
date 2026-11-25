A square, hairline-bordered surface that groups related content, with an optional title bar.

## Use

- `.kl-panel` with `.kl-panel__body` for content. Add `.kl-panel__bar` on top for a short lowercase name and, optionally, one badge or action on the right.
- Panels sit on `background` and are painted `surface`. Space them `space-6` apart.
- Titles inside are `h3`; body text is `prose-sm` in `foreground-muted` or `ui`.

## You provide

The bar label and the body content. Width comes from the container.

## Don't

- Don't nest panels; use a `border` divider inside one instead.
- Don't add a shadow, radius, or coloured edge.
