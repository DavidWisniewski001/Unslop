# Text in Arabic, Persian, Urdu and Hebrew

[rtl.md](rtl.md) covers mirroring and mixed-direction text. This file covers the letters themselves.

## The four are not interchangeable

| | Arabic | Persian | Urdu | Hebrew |
|---|---|---|---|---|
| `lang` | `ar` | `fa` | `ur` | `he` |
| Letters | joined | joined, four extra letters | joined, more extra letters | separate |
| Usual digits | Western or `٠١٢٣`, by country | `۰۱۲۳` | mostly Western | Western |
| Common style | Naskh | Naskh | Nastaliq for reading, Naskh in many interfaces | square |

Check the font with a sentence in the target language. A font made for Arabic can lack the Persian and Urdu letters, and the gaps are filled from another font in the middle of a word.

## Fonts

- Start with the system: Segoe UI and Tahoma on Windows, SF Arabic and SF Hebrew on Apple, Noto on Android and most Linux systems.
- Open families to propose when the brand needs one: Noto Sans Arabic, Vazirmatn (strong for Persian), Noto Nastaliq Urdu, Noto Sans Hebrew, Heebo.
- Set the Latin font and the script's font at the same size and compare. If one looks smaller, `size-adjust` in its `@font-face` rule corrects it without touching the layout.

## Room for the letters

- Nastaliq slopes downward along each word. Allow a line height of 2 or more, and check that buttons and table rows do not cut it off.
- Vowel marks add height in every one of these scripts. Test with marked text wherever users can enter it.
- Joined letters must stay joined. Do not split a word into spans to animate it, and do not fade letters one by one.
- To stretch or justify text, change the word spacing. Do not add tatweel (`ـ`) by hand.
- Truncate on whole words when you can. A cut in a joined word changes the shape of its last letter.
- Hebrew letters are close to one height, so Hebrew can look heavier than Latin at the same weight. Compare before choosing bold.

## Numbers, dates and money

- Ask which digits the audience expects. The country matters more than the language, and the choice then holds for the whole product.
- Use `Intl.NumberFormat` and `Intl.DateTimeFormat` with a full locale, such as `ar-EG`, `ar-MA`, `fa-IR` or `he-IL`. Set the digits with `-u-nu-latn` or `-u-nu-arab`.
- `fa-IR` gives Solar Hijri dates by default. Confirm that this is wanted, above all in contracts and invoices.
- Accept every digit form in an input and convert it before validating.
- Place currency where the locale puts it, and keep the amount and the sign on one line.

## Wording

- Buttons in Arabic are commonly a verbal noun, `حفظ` for "Save". Pick one form and keep it.
- Arabic and Hebrew verbs show gender. Prefer a neutral form, or ask how the brand addresses people.
- Arabic has six plural forms. Use the plural rules in the translation library, never an added ending.
- Persian needs the zero-width non-joiner in words such as `می‌شود`. Do not strip it when cleaning input.
- The question mark is `؟` in Arabic, Persian and Urdu, and `?` in Hebrew. Urdu ends a sentence with `۔`.
- Say in the report that a native reader has not checked the copy, unless one has.
