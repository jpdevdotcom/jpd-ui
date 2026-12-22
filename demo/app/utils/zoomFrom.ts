// A dialog box that grows out of the thing that opened it (a tile, a
// screenshot) and shrinks back into it on close, so it's clear where it came
// from and where it went. With no origin on screen it simply settles in place.
// Skipped entirely with reduced motion.

const EASE = 'cubic-bezier(0.25, 1, 0.5, 1)'
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** The transform that puts `box` over `origin`, or null if the origin isn't on screen. */
function offset(box: HTMLElement, origin?: HTMLElement | null) {
  const b = box.getBoundingClientRect()
  const o = origin?.isConnected ? origin.getBoundingClientRect() : null
  if (!b.width || !o || !o.width || o.bottom < 0 || o.top > innerHeight) return null
  const dx = o.left + o.width / 2 - (b.left + b.width / 2)
  const dy = o.top + o.height / 2 - (b.top + b.height / 2)
  return `translate(${dx}px, ${dy}px) scale(${Math.max(o.width / b.width, 0.2)})`
}

export function zoomIn(box: HTMLElement, origin?: HTMLElement | null) {
  if (calm()) return
  const start = offset(box, origin)
  box.animate(
    start
      ? [{ transform: start, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }]
      : [{ transform: 'scale(0.96)', opacity: 0 }, { transform: 'none', opacity: 1 }],
    { duration: start ? 420 : 240, easing: EASE },
  )
}

/** Resolves when the box has shrunk away; starts from wherever it is, so closing mid-open doesn't jump. */
export async function zoomOut(box: HTMLElement | null | undefined, origin?: HTMLElement | null) {
  if (calm() || !box) return
  const end = offset(box, origin)
  await box
    .animate(end ? [{}, { opacity: 1, offset: 0.6 }, { transform: end, opacity: 0 }] : [{}, { transform: 'scale(0.96)', opacity: 0 }], {
      duration: end ? 300 : 180,
      easing: EASE,
      fill: 'forwards',
    })
    .finished.catch(() => {})
}
