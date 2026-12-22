# Web design guide

Working numbers and checks for a `treat` on a web app, dashboard or site. The order of work is in [treatment.md](treatment.md). On iOS and Android use the platform guides instead.

Everything here is a fallback. When the project already has a token, a font or a component for the job, use that one, and only correct how it is applied. Get a yes before adding a font or a package.

## Set the variables first

Put decisions in one place, then point screens at them. A small project needs about this much:

```css
:root {
  --bg: #fafaf9;
  --panel: #ffffff;
  --ink: #1f2421;
  --ink-soft: #5c645f;
  --rule: #dfe3e0;
  --action: #1d5f4a;       /* replace with the brand color */
  --on-action: #ffffff;
  --danger: #b3261e;

  --gap-xs: 0.25rem;
  --gap-s: 0.5rem;
  --gap-m: 1rem;
  --gap-l: 1.5rem;
  --gap-xl: 3rem;

  --corner: 0.5rem;
  --quick: 140ms;
}
```

The colors above only show the roles. Do not ship them as they are: take the hue from the brand, and ask when there is none.

## Space

Test: blur the screenshot until the words are unreadable. The groups should still be obvious.

- The gap inside a group is at most half the gap around it. A label sits against its own field, not midway between two.
- Five or six distances are enough for a whole product. Seventeen different paddings mean nobody decided.
- Siblings share a height and a padding. If one card in a row needs more room, all of them get it.
- Text blocks stop at about 70 characters per line, whatever the width of the window.
- Work screens: 32 to 40px rows. Marketing pages: let the sections breathe, but do not give each one the same gap. A related pair sits closer.
- Icons and capital letters often look off-center when the numbers say otherwise. Trust the picture and nudge by a pixel.

## Color

Test: turn the screenshot gray. The most important control must still win.

- Write down what each color on the screen means. Any color without an answer goes back to ink or neutral.
- The action color marks things people can act on. Used for headings, icons and borders as well, it stops saying "press here".
- Success, warning and danger appear with a word or a shape beside them.
- Give neutrals a slight lean toward the brand hue, or none at all. Keep the lean the same in every step.
- For dark mode, start from a dark gray rather than black, raise panels by making them lighter, and drop the saturation of the action color until text on it passes contrast.
- A gradient has to describe something, such as a range or a depth. As a background mood it goes.

## Type

Test: read only the largest text, then only the bold text. Each should summarize the screen.

- Decide by the job. A tool with columns of figures needs tabular numerals and clear small sizes. A magazine page needs a comfortable reading face. A brand page may carry one face with personality.
- The brand font comes first and the platform's system stack second. A new family is a proposal to the user, with the reason and the download size.
- Four sizes cover most app screens: 13, 15, 18 and 24px, for example. A site can add one large headline size with `clamp()` so it never wraps to five lines on a phone.
- Two weights: regular for reading, medium or semibold for emphasis.
- Longer lines need more leading. Around 1.5 suits paragraphs and around 1.15 suits big headlines.
- Leave letter-spacing alone in running text. Very large headlines can be tightened slightly.
- Numbers people compare are right-aligned with `font-variant-numeric: tabular-nums`, and the unit is in the column header.
- Try the longest real name and a German translation before settling on a size.

## Icons

- Pick the set the project uses most and convert the strays.
- An icon has to save reading time: a trash can in a crowded toolbar does, a rocket beside a heading does not.
- Match the stroke to the weight of the text next to it, and use the text's color.
- Put it on a plain background. The tinted rounded square behind each icon is a template habit.

## Layout

Test: hide the header and logo. Could you name the product from what is left?

- Start with the object people came for, at full size: the invoice, the map, the queue. Fit controls around it.
- An even grid says that everything matters the same. If one item matters more, give it more columns or put it first.
- Prefer a table or a list when people compare or scan. Use cards when each item is a separate thing to open.
- On a landing page, answer three questions in order: what is it, does it do my job, what happens if I click. Cut any section that answers none of them.
- Vary the sections because their content differs, not to look varied.
- Check at 375px that the main action appears before a long scroll and that wide tables scroll inside their own box.
- The page itself never scrolls sideways.

## Details

- Nested corners: take the padding off the outer radius to get the inner one. With 12px outside and 8px of padding, use 4px inside.
- Separate things with one device. Space first, then a hairline, then a background. Not all three.
- Shadows belong to things that float over others, such as menus and dialogs.
- Every control shows hover, keyboard focus, pressed, disabled and busy. A focus ring is at least 2px and reaches 3:1 against what surrounds it.
- An empty state says what will appear and gives the one action that fills it.
- An error stands beside the thing that failed, says why, and keeps what the person typed.
- Loading placeholders have the size of the real content, so nothing jumps.

## Motion

- Keep motion that answers "where did that come from?" or "did it work?".
- Feedback on a press: about 100 to 150ms. A panel or dialog: about 200 to 250ms, leaving faster than it arrives.
- Animate `transform` and `opacity`. Animating height or position makes the browser lay the page out again.
- Name the properties in `transition`. `all` catches changes nobody meant to animate.
- Content is visible without scrolling effects or JavaScript.
- With `prefers-reduced-motion: reduce`, replace movement with an instant change or a short fade.
