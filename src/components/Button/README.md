A command the reader can run: lowercase mono text in a square-ish outline, with one green primary per view.

## Use

- `.kl-btn` on a `<button>` or `<a>`. Add `.kl-btn--primary` for the single main action, `.kl-btn--ghost` for low-emphasis actions beside it.
- Label it like a command, in lowercase: `read post`, `view source`, `send`. Two or three words.
- A trailing `→` (wrapped in `aria-hidden`) marks navigation; `↗` marks an external link.
- Disabled: set `disabled` (or `aria-disabled="true"` on a link). It turns dashed with `foreground-subtle` text.

## You provide

The label text and the element. Height is fixed at 44px; width follows the label.

## Don't

- Don't put two primary buttons in one view.
- Don't round it further or add a shadow.
- Don't use `foreground` text on the `accent` fill; primary text is `on-accent`.
