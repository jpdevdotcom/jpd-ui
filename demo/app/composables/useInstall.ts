/** Open state for the install dialog, shared by every "Install" button. */
export function useInstall() {
  const open = useState('install-open', () => false)
  const from = useState<HTMLElement | null>('install-from', () => null)
  return {
    open,
    from,
    show: (el?: HTMLElement | null) => {
      from.value = el ?? null
      open.value = true
    },
  }
}
