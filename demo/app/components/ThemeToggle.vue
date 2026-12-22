<script setup lang="ts">
// Every toggle shares one theme state (sidebar, phone header, command palette).
const { isDark, sync, setDark } = useTheme()
onMounted(sync)

// Runs only on the user's click, never on load. The new theme spreads out from
// this toggle (see useTheme).
function toggle(event: Event) {
  const input = event.target as HTMLInputElement
  setDark(input.checked, input.closest('label'))
}
</script>

<template>
  <label
    class="theme-toggle swap swap-rotate btn btn-ghost btn-square btn-sm"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
  >
    <input type="checkbox" :checked="isDark" @change="toggle" />
    <svg class="swap-off" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    <svg class="swap-on" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
  </label>
</template>

<style scoped>
/* Ring only for keyboard focus, drawn on the button itself, not after a mouse click. */
.theme-toggle,
.theme-toggle:focus-within {
  outline: none;
  box-shadow: none;
}
.theme-toggle:has(input:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
.theme-toggle input {
  outline: none;
}
</style>
