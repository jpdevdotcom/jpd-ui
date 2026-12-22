# Review checklist

Run this before calling a JPD UI page done, and report every failure with its fix. Check on real screenshots at 375, 390, 768 and 1440px, in light and dark.

## Look

- [ ] Panels are defined by a 1px hairline edge with no shadow. Only floating layers (toast, popover, dialog) have a shadow.
- [ ] No card is nested inside a panel. Inner structure uses rows and hairline dividers.
- [ ] Exactly one accent color, used for signals only. Green only for status, red only for errors.
- [ ] Secondary text uses the muted and faint mixes, not ad-hoc grays.
- [ ] Hierarchy comes from weight and tracking. The largest text is about 1.45× body or less.
- [ ] Radii step down with size: panel 0.875rem, field 0.625rem, item 0.5rem, tag 0.375rem.
- [ ] Transparent logos sit on a white tile with a hairline, in both themes.
- [ ] Dark mode is charcoal (`#161616` / `#1d1d1d`) with the lighter dark-mode accent.

## Words

- [ ] None of the banned patterns in writing.md appear.
- [ ] Every button names its action, and its feedback repeats the verb.
- [ ] Every number, date, metric and logo is real.

## Motion

- [ ] One easing curve, `cubic-bezier(0.25, 1, 0.5, 1)`, and no overshoot.
- [ ] One page-load entrance, and nothing animates on scroll.
- [ ] Dialogs grow from and return to their opener, and highlights glide.
- [ ] Every animation can be interrupted, and none blocks input.
- [ ] Reduced motion swaps movement for cross-fades.

## Phones

- [ ] No horizontal overflow at 375px.
- [ ] Tap areas are about 40px or more, extended with `::after` where the control looks smaller.
- [ ] Inputs use 16px text.
- [ ] Primary actions span the width, and the social links and theme switch are visible without scrolling.
- [ ] The sticky bar is translucent, and solid under reduced transparency.
- [ ] Toasts and bottom sheets clear the browser's bottom bar and the safe areas.
- [ ] The floating back-to-top button doesn't cover the footer.

## Access

- [ ] A visible 2px accent focus ring on everything that can be focused, and focus returns to the opener when a dialog closes.
- [ ] Every icon-only control has a label.
- [ ] Muted text passes 4.5:1, and under `prefers-contrast: more` it becomes full ink.
- [ ] Hover-only effects sit inside `@media (hover: hover) and (pointer: fine)`.

## Print

- [ ] Print shows one column, hides buttons, nav and toasts, and keeps panels from splitting across pages.
