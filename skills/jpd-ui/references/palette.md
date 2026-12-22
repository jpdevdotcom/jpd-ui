# Palette

Two themes, one system. Ink and accent change between them; the way everything else is derived does not.

## Core tokens

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `--page` | `#ffffff` | `#161616` | The page behind panels |
| `--surface` | `#ffffff` | `#1d1d1d` | Panels, inputs, menus, toasts |
| `base-200` | `#f4f6fa` | `#232323` | Tag fill, quiet wells |
| `base-300` | `#e4e7ee` | `#2d2d2d` | Tag border, solid dividers |
| ink (`base-content`) | `#121a2e` (navy) | `#ececec` | All text and icons |
| accent (`primary`) | `#2d5cf3` | `#3c82f5` | The one signal color |
| on-accent | `#ffffff` | `#ffffff` | Text on accent |
| success | `#16935f` | `#4ad39a` | Status dot, "Copied" |
| error | `#c8323c` | `#ff7a82` | Errors only |
| warning | `#c97a12` | `#f0b45a` | Warnings only |

In light mode the page and the surface are both white: panels are defined only by their edge. In dark mode the surface is one step lighter than the page.

## Derived values

Derive these with `color-mix` instead of adding grays. They stay correct in both themes for free.

| Name | Formula | Notes |
| --- | --- | --- |
| hairline | ink at 11% (light), 9% (dark), over transparent | Panel edges, row dividers |
| hairline, high contrast | ink at 30% | Under `prefers-contrast: more` |
| muted text | ink 62%, mixed into base-100 | Secondary copy, roles, dates |
| faint text | ink 45%, mixed into base-100 | Meta notes, counts, captions |
| hover fill | ink 3% | Rows and tiles |
| pressed fill | ink 6% | `:active` on rows and tiles |
| selected fill | ink 6% (menu), 10% (pressed menu item) | The gliding nav highlight |
| accent wash | accent 6%, 10% on hover, 14% pressed | One featured row per page at most |
| selection | accent 22% | `::selection` |
| focus ring | accent, solid, 2px | `outline-offset: 3px` (or `-2px` inside a panel) |

```css
.text-muted { color: color-mix(in oklab, var(--ink) 62%, var(--bg)); }
.text-faint { color: color-mix(in oklab, var(--ink) 45%, var(--bg)); }
.row:hover  { background: color-mix(in oklab, var(--ink) 3%, transparent); }
```

## Changing the accent

The blue is a default, not a rule; the rule is that there is only one accent. To rebrand:

1. Pick the brand color for light mode. It needs at least 4.5:1 contrast with white text, because primary buttons put white text on it.
2. For dark mode, take the same hue about 10–15% lighter and a little less saturated, and check it against `#161616`.
3. Set both `primary` values. Leave every derived value alone: they follow the accent automatically.

Don't introduce a second accent for variety. Categories (skill groups, project types) are told apart by labels and position, not by color.

## Dark mode notes

- **Not pure black:** the base is neutral charcoal, `#161616`. It doesn't have to match a tinted near-black.
- **Panel edges:** dark panels get a lighter surface (`#1d1d1d`) and the same hairline formula at 9%.
- **Accent:** the dark blue (`#3c82f5`) is lighter than the light-mode one, so it holds contrast on charcoal.
- **Images:** logos with transparent backgrounds sit on a white tile with a hairline, in both themes, so they never vanish on dark.
- **Switching:** ease the switch between themes. A circular reveal from the switch works; an abrupt full-screen flash of brightness does not.
