type ViewTransition = { finished: Promise<void>; ready: Promise<void>; updateCallbackDone: Promise<void> }

/**
 * Light/dark theme, shared by every control that switches it (the toggles and
 * the command palette), so they all stay in sync.
 */
export function useTheme() {
  const isDark = useState('theme-dark', () => false)

  function apply(dark: boolean) {
    const theme = dark ? 'jpd-dark' : 'jpd-light'
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('jpd-ui-theme', theme)
    } catch {}
  }

  /** Read the theme the page loaded with (set by the inline script in nuxt.config). */
  function sync() {
    isDark.value = document.documentElement.getAttribute('data-theme') === 'jpd-dark'
  }

  /**
   * Switch theme. The new theme spreads out in a circle from `from` (the
   * control that was pressed), or from the middle of the screen. With reduced
   * motion, or without view transitions, it switches at once.
   */
  function setDark(dark: boolean, from?: Element | null) {
    isDark.value = dark
    const doc = document as Document & { startViewTransition?: (cb: () => void) => ViewTransition }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || calm) return apply(dark)

    const box = from?.getBoundingClientRect()
    const x = box ? box.left + box.width / 2 : innerWidth / 2
    const y = box ? box.top + box.height / 2 : innerHeight / 2
    // Far enough to cover the farthest corner of the window.
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    const root = document.documentElement
    root.classList.add('theme-reveal')
    const t = doc.startViewTransition(() => apply(dark))
    t.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 520, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      // A quick second switch skips the first reveal; that's expected, not an error.
      .catch(() => {})
    t.finished.catch(() => {}).finally(() => root.classList.remove('theme-reveal'))
  }

  return { isDark, sync, setDark, toggle: (from?: Element | null) => setDark(!isDark.value, from) }
}
