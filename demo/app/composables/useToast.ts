export interface Toast {
  id: number
  text: string
  detail?: string
  tone: 'success' | 'error'
}

let timer: ReturnType<typeof setTimeout> | undefined

/** One short message at a time, shown by AppToast at the bottom of the screen. */
export function useToast() {
  const toast = useState<Toast | null>('toast', () => null)
  function show(t: Omit<Toast, 'id'>, ms = 2400) {
    toast.value = { ...t, id: Date.now() }
    clearTimeout(timer)
    timer = setTimeout(() => (toast.value = null), ms)
  }
  return { toast, show, dismiss: () => (toast.value = null) }
}
