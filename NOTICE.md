# Where the code comes from

Unslop combines two open-source projects, both under the MIT License, with new material. Each author keeps their copyright, and their original license texts are in [LICENSES](LICENSES). Neither is involved in this version or endorses it.

| Project | Author | License | Commit used |
|---|---|---|---|
| [unslop-anything](https://github.com/erkamyaman/unslop-anything) | Erkam Yaman | MIT | `59542e4c3e3f177c815a2c85aa0f95cf3276e09f` |
| [unslop-ui](https://github.com/felipebasurto/unslop-ui) | Felipe Basurto | MIT | `b3338b7d4a4c193cd49ed13569fba6a7e5d91042` |

## Which files

- **From unslop-anything:** the base of `SKILL.md`, `scripts/` except `capture.mjs`, `cli/`, `docs/detector.md`, `test/` except `capture.test.js`, and these files in `skills/unslop/reference/`: `android`, `chart`, `ios`, `performance`, `profiles`, `report`, `rtl`, `stacks`, `styles`, `styles/*`, `tells`, `treatment` (sizing, brief and order of work are new), `web`.
- **From unslop-ui:** `clean`, `clean-examples`, `surface` and `taste` in `skills/unslop/reference/`, plus `examples/` and `evals/`.
- **Written for this version:** `web-design`, `imagery`, `east-asian` and `rtl-type` in `skills/unslop/reference/`, `scripts/capture.mjs` and `test/capture.test.js`.

## MIT sources those projects adapted

- [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan: the writing rules in `clean`.
- [gridlines](https://github.com/pritamux/gridlines) by pritamux: the alignment rule in `surface`.
- [Hallmark](https://github.com/Nutlope/hallmark): the neighbor test, waivers and fresh reviewer in `treatment`.
- [idnd](https://github.com/agnogad/i-dont-know-design): the fix-cost ladder and the high-on-sight list.

unslop-anything also credits ideas from [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache 2.0).

## Version 1.0.0

Version 1.0.0 in this repository's history also contained files from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) under CC BY 4.0. Version 1.1.0 removed them and replaced them with newly written ones. The copies in the older commit stay under CC BY 4.0. That project also inspired the idea of working in ordered stages and of separate language guides.

## What changed in this version

- One skill with one set of commands, and a written order for settling conflicts between the sets of rules.
- `clean` (from unslop-ui) added beside `review`, `treat`, `style`, `scan`, `chart` and `follow-up` (from unslop-anything).
- Claims nobody can confirm are never deleted automatically. New fonts and paid image generation always need a yes.
- The installer refuses to overwrite a different skill that is also called `unslop`, and no longer deletes any older skill folder.
- Removed: sponsor and funding links, paid services, badges, npm publishing, the comic persona, the story-video maker, the portfolio images, the Rust port and the app-review research.
