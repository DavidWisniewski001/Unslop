# Treatment

The report names the problems. This guide covers the repair: how big it should be, what to agree on beforehand, and what order to work in.

The neighbor test, the waivers, and the fresh-context reviewer are adapted from [Hallmark](https://github.com/Nutlope/hallmark) (MIT). The fix-cost ladder and the high-on-sight list in [report.md](report.md) are adapted from [idnd](https://github.com/agnogad/i-dont-know-design) (MIT).

## Size the job

Pick one of three sizes from the report, and state it before editing.

| Size | When | What you may touch |
|---|---|---|
| **Rework** | Task path or Truth scored 0 to 2, or generated tells turn up in four or more areas of the screen | Everything in scope, after the user accepts a brief |
| **Repair** | The design holds together and the report lists separate faults | Only what the listed findings need. Other ideas are offered in the report |
| **Leave** | No critical or noticeable finding | Nothing yet. Offer up to three refinements, each with the exact old and new value |

If you hesitate between two sizes, take the smaller one.

## Agree on a brief

A rework starts with a brief the user can accept or correct in a minute. Take every answer from the code, the content and what the user told you. A line that would fit a competitor's product needs another try.

1. **Who and where.** The person, the task, and the conditions: a warehouse with gloves on, a quiet office at month end. Say what that means for density, target size and contrast.
2. **Voice.** How this product should come across, in adjectives that rule something out. "Blunt" and "patient" do. "Modern" and "elegant" do not.
3. **The focal point.** The piece of real content that gets the most color, size and effort, and what steps back to make room.
4. **The house detail.** A recurring touch that belongs to this subject, such as a ruler edge in a measuring app or a stamped date in a customs tool. Skip it when nothing honest comes to mind.
5. **What stays.** Brand elements, habits and layouts that must survive.

Send it with the report and hold all edits until the user replies. If they have already told you to go ahead, state the brief and continue. An existing brand fills in most of these lines. With a chosen style, the style fills in Voice and the tokens, and the rest still comes from the product; see [styles.md](styles.md).

A repair needs no brief: the design that is there already is the brief.

## Order of work

Before the first edit, record the wiring: `node <skill-dir>/scripts/record.js <paths>`. After the last one, `record.js --check` lists any link, field, handler, test id, route, or file that went missing.

Work from the source outward. Change shared tokens, then shared components, then single screens, taking Critical findings before Noticeable and Minor ones. Ask first items wait for their answer.

On each screen, settle what decides the most first:

1. **Content and structure.** What is on the screen, in what order, and which action leads. Remove what has no job.
2. **Words.** Use [clean.md](clean.md). Edit a string where it is defined, such as the translation file, the CMS entry or the prop default, and say only what the code shows the product does. The final words set the sizes that follow.
3. **Space and type.** Grouping, alignment, one scale, two weights.
4. **Color and icons.** Roles instead of raw values, one accent, one icon set, no emoji.
5. **States.** Focus, pressed, loading, empty, error and offline, with corners that nest.
6. **Motion.** Keep the parts that explain a change.

Compare a screenshot with the one before after each step, so a step that made things worse is undone at once. For web screens, [web-design.md](web-design.md) has numbers and a quick test for each topic.

## Rules of the fix

- Remove before adding. Most screens improve by losing containers, colors, captions, and copy.
- When a fix needs code, take the first rung of this ladder that works: delete it, use the platform element, reuse a token the project already has, correct the value, and only then add a new token or wrapper. A fix that adds code where deleting would do is a finding of its own.
- Prefer undo to a confirmation dialog for an action that can be reversed. A dialog guarding something undoable is a finding; a timed "Undo" in a snackbar or toast is the fix.
- Keep frequently used controls, gestures, and URLs where users expect them. Ask before moving, removing, or redefining one.
- Keep business logic, data flow, and analytics unchanged.
- Ask before changing the navigation structure or the product's visual identity.
- Ask before adding a dependency. Use what the platform and the project already have.
- Never invent a metric, quote, logo, or testimonial. Ask whether a claim is real. Leave it in place under Ask first until the user answers, and remove it only if they say it is not.
- Mark placeholder content as placeholder instead of polishing it. Mock data looks plausible, never `123,456` or `[X]`.
- Keep the diff to the agreed screens and the shared code they need.
- Use the platform's building blocks before custom ones: [ios.md](ios.md), [android.md](android.md), [stacks.md](stacks.md), [web.md](web.md).

## Do not swap one default for another

The most common failed treatment takes a purple, sparkly screen and returns a white screen with gray-bordered cards, one blue accent, an icon in a tinted square on each row, and a lot of empty space. It is cleaner. It is also the default look of every model, and people recognize it at a glance. Read section 6 of [tells.md](tells.md) before you design anything.

A treated screen gets its character from the product, not from a style:

- **Content first.** The thing the user came for, their orders, their zones, their messages, gets the most space and the strongest type. Chrome, greetings, and section labels get less. If the after shows less real content than the before, look again.
- **The product's own nouns.** Headers name what is there ("Kitchen lights", "Due this week"), not a dashboard category ("Overview", "Quick actions").
- **Color with a job.** Keep the brand color. Give color to state and meaning (selected, overdue, offline, destructive), not to decoration. If the product has no brand color, ask before inventing one.
- **Quiet chrome, one focal point.** Navigation, buttons, and labels stay quiet; the focal point from the brief carries the color and the effort.
- **Hierarchy from type and space first.** Size, weight, and grouping before containers, borders, and tints. A list is usually better than a stack of cards.
- **Native over bespoke.** A system list, sheet, or tab bar, or on the web a real button, link, dialog, and select, styled with the brand, beats a hand-built imitation.
- **Density that fits the use.** A tool used many times a day can be dense. Generous whitespace is a choice for a reason, not a default.

## The floor

Every changed screen meets these before you call it done. They do not bend.

- Touch targets at least 44pt on iOS and 48dp on Android, including padding and expanded hit areas such as `hitSlop`. On the web, at least 24 by 24 CSS pixels, 44 for primary touch targets.
- Contrast 4.5:1 for body text, 3:1 for large text and meaningful icons, in light and dark.
- Platform text styles or a named scale. Text follows the user's size setting or browser zoom and nothing clips at the largest size or 200%.
- Content and controls clear of the notch, Dynamic Island, home indicator, status bar, and keyboard. Backgrounds may run edge to edge.
- One primary action per screen, within thumb reach on a phone.
- Spacing from a small scale. Related items closer than unrelated ones.
- Semantic color roles: background, surface, text, secondary text, accent, destructive. Dark mode is a real palette, not an inversion.
- Native navigation: tabs for three to five peer destinations, push for drilling in, sheets for short side tasks; on the web, real links and a working back button.
- Icon-only controls labeled for screen readers. Logical focus order and a visible focus style. Reduce Motion honored. Color never the only signal.
- Pressed, hover where there is a pointer, focus, disabled, loading, empty, error, and offline states for everything you touched.
- On products that ship to several platforms, each platform's patterns. Share the brand, not every control.

## Waivers

A tell can stay when there is a real reason: the brand, a user need, a platform constraint. Record it under Accepted in `.unslop/chart.md` with the reason, and list it under Waived in the report. A tell kept without a reason is not a waiver; it is a finding.

## Self-check before you hand it back

Answer each in one line in the treatment summary.

1. **Cover the logo.** Could the after screen belong to an unrelated product? If yes, it is not done.
2. **The neighbor test.** Would a competitor in the same category get this exact screen from the same request? If yes, change one decision and say which.
3. **Count the containers.** Did the number of cards, borders, and tinted backgrounds go down?
4. **Count the colors.** Does every color on screen carry meaning?
5. **Find the dots.** Every small colored dot, badge, and pill: what status does it show, and would a color-blind user get it?
6. **Find the task.** Is the top task's control in the same place or better, and reachable with one thumb or one Tab?
7. **Run the detector** on the changed files. Explain any hit you kept. Run `record.js --check` and account for anything it lists as missing.
8. **The fresh look.** What did the fresh-context reviewer say, and what did you change because of it? If you could not start one, say so.
9. **Say what you did not check**, performance included. A check you did not run is not a pass.
