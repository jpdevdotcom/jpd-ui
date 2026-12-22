---
name: jpd-ui
description: Design, build or review interfaces in the JPD UI style, a calm and minimal UI system of white grouped panels defined by 1px hairline edges, navy ink, a single blue accent, Geist type, and motion that settles without overshoot, with matching light and dark themes. Use when the user asks for this look by name, for a clean, minimal, technical or "Apple-like but plain" interface, or when making a portfolio, résumé, profile page, settings screen, dashboard or docs page that should read clean and professional. Covers palette, type, layout, components, motion, copy, mobile and accessibility, with a drop-in DaisyUI/Tailwind theme.
---

# JPD UI

A quiet interface that lets the content lead. Panels are white cards on a white page, separated by a 1px edge instead of a shadow. Text is navy, secondary text steps back by mixing toward the background, and one blue carries every signal: the active item, the primary button, a link, a focus ring. Motion is short and answers the user; nothing bounces and nothing animates just to be seen.

It fits work that has to be trusted at a glance: portfolios, résumés, profile and settings pages, admin dashboards, documentation.

## How to use this skill

1. **Building something new:** start from `assets/jpd-ui.css` (a DaisyUI 5 + Tailwind 4 theme with the surface tokens). Plain CSS projects can copy only the `:root` variables at the bottom of that file. Then follow the layout and component rules below.
2. **Restyling an existing app:** map its colors onto the tokens in `references/palette.md` first, replace shadows with hairline edges, then work through `references/checklist.md`.
3. **Reviewing a design:** run `references/checklist.md` and report each failure with the fix.

Read the reference that matches the work:

| Need | Read |
| --- | --- |
| Colors, light and dark, how to change the accent | `references/palette.md` |
| Type scale, spacing, radius, layout grid | `references/foundations.md` |
| Section headers, panels, rows, buttons, tags, nav, dialogs, toasts | `references/components.md` |
| Easing, durations, what may move | `references/motion.md` |
| Labels, buttons, empty and error states | `references/writing.md` |
| A pass/fail review before shipping | `references/checklist.md` |

## The rules that make it JPD UI

These are the decisions that carry the look. Break one and the result stops reading as JPD UI.

1. **Edges, not shadows.** A panel is `background: var(--surface)` with `box-shadow: 0 0 0 1px var(--hairline)` and a `0.875rem` radius. Shadows are kept for things that float above the page: toasts, popovers, dialogs.
2. **Grouped rows inside panels.** Content inside a panel is a stack of rows with `1px` hairline dividers between them, like a settings list. Never nest a bordered card inside a panel.
3. **One accent.** Blue (`#2d5cf3` light, `#3c82f5` dark) is the only saturated color in the chrome. Green is reserved for status ("available", "copied"), red for errors. No gradients as decoration.
4. **Color by mixing, not by new grays.** Muted text is `color-mix(in oklab, ink 62%, background)`; faint text is 45%. Hover fills are ink at 3%, pressed at 6%, a selected item at 6–10%. This keeps every tint correct in both themes with no extra tokens.
5. **Type does the hierarchy.** One family (Geist, falling back to the system UI font). Hierarchy comes from weight (400 / 500 / 600) and tight tracking on headings, not from big size jumps. Body is 15px.
6. **Calm density.** Compact but never cramped: rows have `1.125rem` vertical padding, sections sit `3rem` apart, line length stays under about 75 characters.
7. **Motion answers the user.** One easing curve, `cubic-bezier(0.25, 1, 0.5, 1)`, for everything that moves. Durations stay between 100 and 560ms. Only one thing animates on page load, and nothing animates on scroll.
8. **Things come from where they were.** A dialog grows out of the button that opened it and shrinks back into it. A selection highlight glides to the new item instead of blinking. A new theme spreads out in a circle from the switch that was pressed.
9. **Plain words.** Sentence case everywhere. Buttons say what happens ("Book a call", "Copy email"). Feedback repeats the button's verb ("Copied").
10. **No template chrome.** No ALL-CAPS eyebrow labels, no `→` on buttons or links, no middle-dot meta strings (`A · B · C`), no monospace for small labels, no numbered `01 / 02` markers unless the content really is a sequence.

## Layout at a glance

**Wide screens:** a sticky sidebar on the left (`18.5rem`) and a content column on the right, inside a `1180px` container with a `2.5rem` gap.

- **Sidebar, top to bottom:** photo or logo, name and role, social icons, a short status list, the primary actions, search, the section menu with a gliding highlight, and one featured link.
- **Content column:** a stack of sections. Each section is a header line (title on the left, a quiet meta note on the right) above one hairline panel.

**Phones:**

- **Top bar:** translucent and sticky, with search and the theme switch. It shows the name only once the profile has scrolled away.
- **Section chips:** a horizontal strip under the bar that keeps the current section's chip in view.
- **Sidebar content:** becomes the top of the page.

**Inside a row:** a label column and a content column, `13.5rem` then `16rem` wide on larger screens, stacked on phones.

```
┌──────────────┐  ┌───────────────────────────────────────────┐
│ [photo]   ◐  │  │ Experience                       Since 2023│
│ Name         │  │ ┌───────────────────────────────────────┐ │
│ Role         │  │ │ Company       │ Role title    Current │ │
│ gh in fb     │  │ │ dates, place  │ • what was done        │ │
│ ● Available  │  │ │               │ [tag] [tag] Show more  │ │
│ [Primary   ] │  │ ├───────────────┼───────────────────────┤ │
│ [Sec] [Sec]  │  │ │ ...           │ ...                    │ │
│ [Search  ⌘K] │  │ └───────────────────────────────────────┘ │
│ ▌Overview    │  │                                           │
│  Experience  │  │ Projects                [All 10][AI][Web] │
└──────────────┘  └───────────────────────────────────────────┘
```

## Quality floor

Every JPD UI page ships with these, without being asked:

- **Themes:** light and dark, with the switch reachable on every screen size.
- **No sideways scrolling:** at 375px, 390px, 768px and 1440px.
- **Focus:** a visible `2px` primary focus ring on everything that can be focused.
- **Reduced motion:** with `prefers-reduced-motion`, cross-fades replace movement.
- **Reduced transparency:** with `prefers-reduced-transparency`, blurred surfaces become solid.
- **Higher contrast:** with `prefers-contrast: more`, muted text becomes full ink and hairlines strengthen to 30%.
- **Touch targets:** at least about 40px of tap area on touch screens, even when the control looks smaller. Extend it with an invisible `::after`.
- **Form inputs:** at least `16px` text, so phones don't zoom in on focus.
- **Print:** a print stylesheet that drops the chrome and prints one clean column.
- **Real content:** never invented metrics, testimonials or logos. Use the person's real data or leave a clearly marked gap.
