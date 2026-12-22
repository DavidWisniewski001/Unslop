# Chinese, Japanese and Korean

Read this when a screen is in one of these languages or is about to be translated into one. It wins over the general type advice in [web-design.md](web-design.md).

## Declare the language

The same character code can be drawn differently in each language, and the browser chooses by `lang`. Set `zh-Hans`, `zh-Hant`, `ja` or `ko` on the root, and again on any passage in another language. Without it, Japanese text is often shown with Chinese forms.

## Fonts

- System fonts are a sound default, because a full web font for these scripts runs to megabytes. For example:
  - Japanese: `"Hiragino Sans", "Yu Gothic", "Noto Sans JP", sans-serif`
  - Korean: `"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif`
  - Simplified Chinese: `"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`
  - Traditional Chinese: `"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif`
- If the brand needs a web font, serve it in subsets by `unicode-range`.
- To keep a brand's Latin letters, list the Latin font first, then compare sizes side by side. Latin letters often look small next to full-width characters.
- Check which weights the font really has. A missing one is faked by smearing the strokes, and dense characters fill in.

## Setting the text

- Body text at 15 or 16px, with nothing below 12px. Characters with many strokes close up at small sizes.
- Line height near 1.7 for paragraphs and 1.35 for headings.
- Keep `letter-spacing` at zero to start with. Negative tracking copied from a Latin headline makes characters collide.
- These scripts have no italics and no capitals. Show emphasis with weight, color or size.
- About 35 to 40 full-width characters make a comfortable line.

## Breaking lines

- Korean puts spaces between words, so `word-break: keep-all` stops a break in the middle of a word. Pair it with `overflow-wrap: anywhere` for long URLs.
- Chinese and Japanese can break almost anywhere. `line-break: strict` keeps small kana and closing punctuation off the start of a line.
- Read every headline at each width. If the last line holds a single character, change the width or the wording. `text-wrap: balance` helps where it is supported.

## Punctuation, dates and forms

- Use the script's own marks in running text: `。`, `、` and `「」` in Japanese, `。` and `，` in Chinese. Korean uses the Western period and comma.
- Digits stay half-width. Do not mix the two widths in one table.
- Format dates, numbers and currency through `Intl` with the locale, not by joining strings.
- Family name comes first. Use one name field, or put the family name first, and add a reading field in Japanese only when the business needs it.
- Do not submit or validate on a key press while an input method is composing. Check `event.isComposing`.

## Wording

- Keep one level of politeness across the product. A formal page with one casual button reads as a mistake.
- Translate the intent of a button. Short verb nouns are usual: `保存`, `저장`.
- Translated marketing English sounds hollow. State what the product does and drop the slogan.
- Say in the report that a native reader has not checked the copy, unless one has.
