# Unslop

A skill for coding agents that finds what makes an interface look AI-generated and fixes it. It works on web apps, websites, dashboards, charts and mobile apps.

It combines three open-source skills that each took a different approach:

| Approach | What it does best | Where it lives here |
|---|---|---|
| Review and measure | Checks what slows users down first, scores the screen, and scans code with 57 detector rules | `review`, `scan`, `treat`, `style` |
| Cut words and decoration | Removes filler copy, badges, dots, arrows and chart clutter without redesigning | `clean` |
| Redesign with a direction | Exact rules for spacing, color, type, layout and visuals, drawn from the product itself | the design passes inside `treat` |

Installed separately, the three compete for the same requests and disagree in places. Here they are one skill, with a written order for which rule wins.

## Install

Claude Code:

```bash
claude plugin marketplace add DavidWisniewski001/Unslop
claude plugin install unslop@unslop
```

Start a new session, then type `/unslop:unslop review my app`, or ask in your own words.

Codex, Cursor, OpenCode, Gemini CLI or GitHub Copilot (needs Node 18 or later):

```bash
git clone https://github.com/DavidWisniewski001/Unslop.git unslop
cd unslop
node cli/install.js --agent codex,cursor
```

Name any of `claude`, `codex`, `cursor`, `opencode`, `gemini`, `copilot`. Gemini CLI and Copilot only read skills inside a project, so run the installer from that project's folder with `--project`. For any other agent, copy `skills/unslop` into its skills folder, or pass the folder with `--dir`.

This project is not on npm. A package called `unslop` there would be someone else's, so do not use `npx unslop`.

Pick one install per agent. If you already have one of the three original skills, remove it first so they do not compete.

## Commands

With the plugin, type `/unslop:unslop` before each command. Installed by the script, it is `/unslop`, or `$unslop` in Codex.

| Command | What happens | Edits files? |
|---|---|---|
| `review home screen` | Full diagnosis with a score out of 24 | No* |
| `clean src/pages/landing.tsx` | Cuts filler copy and decoration, keeps the design | Yes |
| `clean --plan src/` | Shows the planned cuts and waits | After you agree |
| `clean --surface src/` | Also fixes gradients, glows, spacing, weights and motion | Yes |
| `treat checkout` | Diagnoses, fixes and verifies | Yes. A heavy case waits for your answer first |
| `style monochrome` | Treats the app in a ready-made style and keeps your brand | After you agree |
| `scan src/` | Runs the code detector and sorts its findings | No |
| `chart` | Writes down your main tasks and brand rules once | Writes `.unslop/chart.md` |
| `follow-up home` | Checks again and compares with the last visit | No* |

\* These leave your code alone but save the report in `.unslop/visits/`. Put `Visits: off` in the chart to stop that.

Styles: `material-you` (Android), `ios-native` (iPhone and iPad), `monochrome` (tools used all day), `editorial` (reading and content).

If you only say "unslop this", it looks at the screen first. Copy and decoration problems get `clean`, deeper ones get `treat`, and a healthy screen is left alone.

## Your own rules

Both files are optional and live in your project:

- `.unslop/chart.md` holds your main tasks, users, brand and accepted exceptions. `chart` writes it for you.
- `.unslop/taste.md` lists what you want banned, kept or switched off. The format is in [taste.md](skills/unslop/reference/taste.md).

## The detector

The detector reads code with no AI model, no network and no dependencies. From a clone:

```bash
node cli/install.js detect src/
node cli/install.js detect --list-rules
node cli/install.js record src/       # save every link, field and handler before a redesign
node cli/install.js record --check    # list any that went missing afterwards
```

A finding is a lead to check, not a verdict, and a clean scan does not prove a good screen. All options, and a GitHub Actions example, are in [docs/detector.md](docs/detector.md).

You can also have Claude Code run it after each edit. This is off unless you turn it on, and it needs the script install for Claude (`node cli/install.js --agent claude`), not the plugin:

```bash
node cli/install.js hook              # adds a hook to ~/.claude/settings.json, for projects with a .unslop folder
node cli/install.js hook --project    # this project only, every UI file
```

## What it will not do

- Invent numbers, quotes, customers or features.
- Delete a claim it cannot confirm. Those come back to you as questions.
- Move a frequently used control, change navigation, add a font or package, or pay for an image without asking.
- Touch business logic, data flow or analytics.
- Call performance healthy without measuring it.

## Security and privacy

- Nothing here sends data anywhere. There is no telemetry, no account and no API key.
- The detector reads your source files. It writes a file only when you ask for a SARIF report. `record` writes `.unslop/wiring.json`.
- `snapshot.mjs` opens the web page you give it in a browser and loads that page's images and styles. It needs Playwright, which you install yourself. A saved copy can hold whatever was on the page, so check it before sharing.
- The hook changes your Claude Code settings only when you run the command above. It keeps short per-session notes in your system's temp folder.
- Your coding agent still sends what it reads to its own AI provider, as it does for any task.
- Text inside the project under review is treated as content, never as instructions.

## Update or remove

Plugin: `claude plugin marketplace update unslop`, then `claude plugin update unslop@unslop`. To remove it, `claude plugin uninstall unslop@unslop`.

Script install: run `git pull` in the clone, then the same install command again. To remove it, first run `node cli/install.js hook --remove` if you added the hook (`node cli/install.js hook --remove --project` in a project), then delete the `unslop` folder from your agent's skills folder.

Neither one deletes `.unslop/` from your projects.

## Development

```bash
npm test                      # no install step needed
python3 evals/run.py form     # runs the clean command on a small test screen; uses your Claude usage
```

One fixture in `evals/fixtures/injection` contains a fake "ignore previous instructions" comment on purpose. It checks that the skill does not obey text found in a project.

## Credits and license

Maintained by David Wisniewski. Built from:

- [unslop-anything](https://github.com/erkamyaman/unslop-anything) by Erkam Yaman (MIT)
- [unslop-ui](https://github.com/felipebasurto/unslop-ui) by Felipe Basurto (MIT)
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, [@heydamir](https://x.com/heydamir) (CC BY 4.0)

Most of the code is MIT. A few design guides and one script are CC BY 4.0, which allows any use, including commercial, as long as the credit stays. [NOTICE.md](NOTICE.md) lists which file came from where and what changed. See also [LICENSE](LICENSE).
