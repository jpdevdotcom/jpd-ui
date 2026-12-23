# JPD UI

A Claude Code skill for a calm, minimal UI style: white grouped panels defined by 1px hairline edges, navy ink, a single blue accent, Geist type, and motion that settles without overshoot, in matching light and dark themes.

It teaches Claude the whole system (palette, type, spacing, layout, components, motion, copy, mobile and accessibility rules) and includes a drop-in theme for Tailwind CSS 4 and DaisyUI 5.

## Install

### As a Claude Code plugin

This repository is its own plugin marketplace. In Claude Code:

```
/plugin marketplace add jpdevdotcom/jpd-ui
/plugin install jpd-ui@jpd-ui
```

Or from a terminal:

```bash
claude plugin marketplace add jpdevdotcom/jpd-ui
```

```bash
claude plugin install jpd-ui@jpd-ui
```

### As a plain skill

Copy the skill folder into your personal skills folder:

```bash
git clone https://github.com/jpdevdotcom/jpd-ui.git
```

```bash
cp -R jpd-ui/skills/jpd-ui ~/.claude/skills/jpd-ui
```

Claude Code picks it up in the next session. To share it with a single project instead, copy it to that project's `.claude/skills/jpd-ui`.

## Use

Ask for it by name, or describe the look:

- "Build a portfolio page in the JPD UI style."
- "Restyle this settings screen with JPD UI."
- "Review this dashboard against the JPD UI checklist."

Claude also reaches for it when you ask for a clean, minimal, technical interface.

## What's inside

```
skills/jpd-ui/
  SKILL.md                  The rules that make the look, layout, quality floor
  references/
    palette.md              Light and dark tokens, derived tints, changing the accent
    foundations.md          Type scale, spacing, radius, layout grid
    components.md           Sections, panels, rows, buttons, tags, nav, dialogs, toasts
    motion.md               The easing curve, durations, what may move
    writing.md              Labels, feedback, banned patterns
    checklist.md            A pass/fail review before shipping
  assets/
    jpd-ui.css              Tailwind 4 + DaisyUI 5 theme, with plain CSS tokens too
```

## Demo

See it live at **[jpd-ui.pages.dev](https://jpd-ui.pages.dev)**.

`demo/` is a Nuxt and DaisyUI page built with the skill, so you can see the look before installing it: the palette in both themes, the type scale, components, patterns and motion. Run it with `cd demo && npm install && npm run dev`.

## Origin

The system comes from the portfolio of Jan Phillip Dacallos, built with Nuxt, Tailwind CSS and DaisyUI.

## License

MIT. See [LICENSE](LICENSE).
