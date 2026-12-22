/**
 * Tracks which page section is being read, for nav highlighting.
 *
 * The current section is the last one whose top has scrolled above a reading
 * line at 35% of the viewport. Unlike an intersection band, this never lands in
 * the gap between two sections, so something is always highlighted. At the very
 * bottom of the page the last section wins, since a short final section may
 * never reach the line.
 *
 * Clicking a nav link makes its section current straight away and holds it
 * while the page smooth-scrolls there. Otherwise the highlight would step
 * through every section the scroll passes, trailing behind it.
 */
export function useActiveSection(ids: string[]) {
  const active = ref<string | null>(ids[0] ?? null)
  let frame = 0
  // Set while a click-started scroll is on its way to a section.
  let heading: string | null = null
  let fallback = 0

  function release() {
    heading = null
    clearTimeout(fallback)
    schedule()
  }

  function update() {
    frame = 0
    if (heading) return
    const doc = document.documentElement
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
      active.value = ids[ids.length - 1] ?? null
      return
    }
    const line = window.innerHeight * 0.35
    let current = ids[0] ?? null
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= line) current = id
    }
    active.value = current
  }

  // At most one measurement per frame, however fast the page scrolls.
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  // While heading somewhere, the scroll counts as arrived once it has been
  // still for a moment. (Not scrollend: one left over from an earlier scroll
  // can land just after the click and let go too soon.)
  const onScroll = () => {
    if (heading) {
      clearTimeout(fallback)
      fallback = window.setTimeout(release, 160)
    }
    schedule()
  }

  function onClick(event: MouseEvent) {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
    const id = link?.getAttribute('href')?.slice(1)
    if (!id || !ids.includes(id)) return
    heading = id
    active.value = id
    // This covers a click that doesn't scroll at all; onScroll extends it for
    // as long as the page keeps moving.
    clearTimeout(fallback)
    fallback = window.setTimeout(release, 300)
  }
  // Any scrolling of their own hands control straight back to the reader.
  const interrupt = () => heading && release()
  const onKey = (event: KeyboardEvent) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) interrupt()
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    clearTimeout(fallback)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('wheel', interrupt)
    window.removeEventListener('touchstart', interrupt)
    window.removeEventListener('keydown', onKey)
    document.removeEventListener('click', onClick)
  })

  return active
}
