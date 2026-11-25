A single-line text field that reads like a shell prompt: an uppercase label, a green `>` inside the control, and a hint line below.

## Use

- Wrap in `.kl-field`: a `<label class="kl-label">`, then `.kl-control` holding the `.kl-control__prompt` glyph and the `<input class="kl-input">`, then an optional `.kl-hint`.
- Placeholders are example commands or values (`grep posts`), never the label.
- Errors: add `.kl-field--error`, set `aria-invalid="true"`, and start the hint with `ERR:` so the state never rests on colour.

## You provide

The label, the input's `id`/`type`, and hint copy. The control fills its container's width.

## Don't

- Don't drop the label; the prompt glyph is decoration and is hidden from assistive tech.
- Don't use it for long-form text; that is a textarea with the same `.kl-control` outline.
