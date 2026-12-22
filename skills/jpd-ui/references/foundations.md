# Foundations

## Type

One family: **Geist** (Google Fonts, `wght 400..700`), falling back to `ui-sans-serif, system-ui, sans-serif`. If Geist isn't wanted, the system UI font is the right substitute; don't reach for a display serif or a monospace.

| Role | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Name / page title | 1.375rem (22px) | 600 | 1.15 | -0.022em |
| Section title | 1.1875rem (19px) | 600 | 1.25 | -0.018em |
| Item title (role, project) | 1.0625rem (17px) | 600 | snug (1.375) | -0.012em |
| Row title | 1rem | 500 | snug | 0 |
| Body | 0.9375rem (15px) | 400 | 1.6 | 0 |
| Secondary | 0.875rem (14px) | 400 | 1.5 | 0, muted color |
| Meta, counts | 0.8rem (12.8px) | 400 | 1.4 | 0, faint color, `tabular-nums` |
| Tag | 0.74rem | 500 | 1 | 0 |
| Button | inherits size | 600 | 1 | -0.005em |

Rules:

- **Weight, not size:** emphasis comes from weight. Hierarchy above body stays inside about 1.45× (15px to 22px). This is a quiet system; there are no giant hero headlines.
- **Tracking:** tighten headings as they grow; leave body at 0.
- **Numbers:** use `tabular-nums` wherever numbers sit in a column or update live (counts, years, times).
- **Line breaks:** use `text-wrap: balance` on short headings and two-line roles, so a single word is never left alone on the last line.
- **Line length:** keep body under about 75 characters.
- **Smoothing:** set `-webkit-font-smoothing: antialiased` and `font-feature-settings: "kern"` on the body.

## Spacing

A 4px base, used in a small set of steps:

| Use | Value |
| --- | --- |
| Inside a tag | 0 0.5rem |
| Between tags | 0.375rem |
| Icon to label | 0.5–0.625rem |
| Row padding | 1.125rem × 1.25rem (1.5rem sides from 640px) |
| Tight row | 0.875rem vertical |
| Section header to panel | 0.625rem |
| Between sections | 3rem |
| Sidebar groups | 1.5rem |

## Radius

Radius steps down with size, so nested shapes look concentric:

| Element | Radius |
| --- | --- |
| Panel | 0.875rem |
| Dialog | 0.875rem |
| Photo, large logo | 1rem |
| Input, search field | 0.625rem |
| App icon (40px) | 0.625rem |
| Menu item, segmented option | 0.5rem |
| Tag | 0.375rem |
| Chips, toasts, status pills | 999px |

## Layout

- **Container:** `max-width: 1180px`, centered, with `1.5rem` side padding on wide screens.
- **Columns from 1024px:** `18.5rem` sidebar and `minmax(0, 1fr)` content, with a `2.5rem` gap. The sidebar is `position: sticky; top: 0; height: 100dvh` and scrolls on its own if it's tall.
- **Below 1024px:** one column. The sidebar content becomes the top of the page, under a sticky translucent bar.
- **Rows with a label column:** `13.5rem` and `1fr` from 640px, `16rem` and `1fr` from 1024px, stacked below 640px.
- **Two-up grids:** for certificates or events, separate cells with `gap: 1px` over a hairline background, so the gaps are the dividers. A lone item in the last row spans both columns.
- **Scroll offset:** set `scroll-padding-top` so jumped-to sections clear any sticky bar (about 6.75rem on phones, 1.5rem on desktop).
- **Breakpoints:** 640px (`sm`), 1024px (`lg`). Avoid adding more.
