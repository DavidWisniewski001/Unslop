# Where the code comes from

Unslop combines three open-source projects. Each author keeps their copyright, and their original license texts are in [LICENSES](LICENSES). None of them is involved in this version or endorses it.

| Project | Author | License | Commit used |
|---|---|---|---|
| [unslop-anything](https://github.com/erkamyaman/unslop-anything) | Erkam Yaman | MIT | `59542e4c3e3f177c815a2c85aa0f95cf3276e09f` |
| [unslop-ui](https://github.com/felipebasurto/unslop-ui) | Felipe Basurto | MIT | `b3338b7d4a4c193cd49ed13569fba6a7e5d91042` |
| [unslop](https://github.com/heydamir/unslop) | Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) | CC BY 4.0 | `7b01aa91a3f0074dadc00d6d4b3d098ab12dcbfd` |

## MIT

- **From unslop-anything:** the base of `SKILL.md`, `scripts/` except `snapshot.mjs`, `cli/`, `docs/detector.md`, the `.js` files and fixtures in `test/`, and these files in `skills/unslop/reference/`: `android`, `chart`, `ios`, `performance`, `profiles`, `report`, `rtl`, `stacks`, `styles`, `styles/*`, `tells`, `treatment`, `web`.
- **From unslop-ui:** `clean`, `clean-examples`, `surface` and `taste` in `skills/unslop/reference/`, plus `examples/` and `evals/`. Its writing rules adapt Lauren Tan's unslop in [pstack](https://github.com/cursor/plugins/tree/main/pstack) (MIT). Its alignment rule adapts [gridlines](https://github.com/pritamux/gridlines) by pritamux (MIT).

## CC BY 4.0

These come from unslop by Damir Sokolovsky. Each one carries its own credit and a note of what changed. Keep both if you copy them.

- `skills/unslop/reference/passes.md`
- `skills/unslop/reference/tokens.md`
- `skills/unslop/reference/visuals.md`
- `skills/unslop/reference/effects.md`
- `skills/unslop/reference/cjk.md`
- `skills/unslop/reference/rtl-scripts.md`
- `skills/unslop/scripts/snapshot.mjs`
- `test/snapshot.test.mjs`

The triage, direction and pass order in `treatment.md` also adapt ideas from this project, as that file says.

## What changed in this version

- One skill with one set of commands, and a written order for settling conflicts between the three sets of rules.
- `clean` (from unslop-ui) added beside `review`, `treat`, `style`, `scan`, `chart` and `follow-up` (from unslop-anything).
- Claims nobody can confirm are never deleted automatically. New fonts and paid image generation always need a yes.
- The installer refuses to overwrite a different skill that is also called `unslop`, and no longer deletes any older skill folder.
- Removed: sponsor and funding links, paid services, badges, npm publishing, the comic persona, the story-video maker, the portfolio images, the Rust port and the app-review research.
