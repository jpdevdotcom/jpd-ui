/** Page-wide settings that the Patterns section's settings list switches. */
export function useDemoSettings() {
  const compact = useState('demo-compact', () => false)
  const calm = useState('demo-calm', () => false)
  const classes = computed(() => ({ compact: compact.value, calm: calm.value }))
  return { compact, calm, classes }
}
