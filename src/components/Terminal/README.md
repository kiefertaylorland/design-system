The code and command block: a bordered surface with a path bar, green prompts, grey comments and an optional block cursor.

## Use

- `<figure class="kl-term">` with a `<figcaption class="kl-term__bar">` naming the path or file, and a `<pre class="kl-term__body">` for the content.
- Wrap each `$` or `>` in `.kl-term__prompt`, comments in `.kl-term__comment`. Leave output unstyled.
- End a live session with `.kl-cursor` (set `aria-hidden`). It blinks four times when motion is allowed, then rests.
- For plain code samples, drop the prompts and name the file in the bar: `tokens.css`.

## You provide

The bar text and the preformatted lines. Long lines scroll horizontally inside the block.

## Don't

- Don't draw window chrome (traffic-light dots, fake title buttons).
- Don't use more than one cursor per page.
- Don't syntax-highlight with extra hues; `accent`, `foreground` and `foreground-subtle` are the whole palette.
