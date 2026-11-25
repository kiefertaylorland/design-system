An indexed list entry for posts, stories and projects: a two-digit number, a linked title, and right-aligned metadata between hairlines.

## Use

- `<ol class="kl-rows">` of `<li class="kl-row">`, each with `.kl-row__index`, an `<a class="kl-row__title">`, and `.kl-row__meta`.
- Index is zero-padded (`01`). Meta is one short fact: an ISO date, a point count, a reading time.
- The whole row fills with `surface-raised` on hover or focus; the title turns `accent`.

## You provide

The ordered items: number, title, link and one meta value.

## Don't

- Don't add thumbnails or multi-line excerpts inside the row. One line of supporting text under the title is fine when the entry has no page of its own.
- Don't stack more than one meta value; pick the one that helps scanning.
