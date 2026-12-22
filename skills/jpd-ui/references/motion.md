# Motion

## The curve

Everything that moves uses one curve:

```css
--ease: cubic-bezier(0.25, 1, 0.5, 1); /* quick to leave, soft to settle, no overshoot */
```

Use `ease` or `ease-out` only for opacity and color fades, and `ease-in` only for exits. No springs with bounce and no elastic overshoot. Even a flip should settle cleanly, because hovering is not a throw.

## Durations

| Motion | Duration |
| --- | --- |
| Button press scale | 100ms |
| Hover fill, color change | 150–160ms |
| Opacity fade, tooltip | 200ms |
| Toast in / out | 320ms / 200ms |
| Segmented highlight | 320ms |
| Nav highlight glide, height reveal | 280–380ms |
| Dialog grow from origin / shrink back | 420ms / 300ms |
| Theme circle reveal | 520ms |
| Page entrance | 560ms, 50ms stagger, at most 6 steps |
| Photo flip | 600ms |
| "Found it" highlight | 2.2s fade |

## What may move

- **Page load:** one entrance only. The profile column rises in item by item (`translate: 0 0.5rem` plus opacity), and the first section follows 120ms later. Nothing else animates in, and nothing animates on scroll.
- **Response to input:** presses, hovers, opening, expanding and confirming. This motion shows what changed and where.
- **Never:** looping animation, parallax, a full-screen moving background, motion added only for decoration, or animation on keyboard-driven actions people repeat (the arrow keys in search).

## Origin and continuity

- **Dialogs:** a dialog grows from the opener's rectangle (a `translate` and `scale` from the opener's box to its own) and shrinks back into it on close. If the opener isn't on screen, it settles in place with a 0.96 → 1 scale.
- **Highlights:** they glide between items, and a new target mid-glide starts from the current position.
- **Theme switch:** use a View Transition with a `clip-path: circle()` that grows from the pressed switch to the farthest corner. Turn off the default cross-fade.
- **Replacing content:** when one item replaces another (a toast, a copy label), both share one grid cell, so the layout never jumps.
- **Interrupting:** every animation can be interrupted. Start a close from wherever the open has got to, and never block input while something is moving.

## Implementation

- **Properties:** animate only `transform` (or `translate` and `scale`), `opacity`, `clip-path` and colors.
- **CSS or script:** CSS transitions handle hover and state. The Web Animations API (`el.animate`) handles origin zooms and reveals that need measured positions.
- **Disabling hover:** wrap hover-only effects in `@media (hover: hover) and (pointer: fine)`, so touch screens don't get stuck hover states.

## Reduced motion

Under `prefers-reduced-motion: reduce`:

- **Movement:** replace slides, zooms, flips and the circle reveal with short cross-fades or instant changes.
- **Keep:** color and opacity changes that help people understand what changed.
- **Timing:** a global fallback can shorten every duration to about 0ms. Components should still opt into a real cross-fade where one helps.
