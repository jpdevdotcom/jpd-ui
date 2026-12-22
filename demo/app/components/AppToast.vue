<script setup lang="ts">
// Confirms quick actions (like copying the email) wherever they were started.
// The status region is always in the page, so screen readers announce each message.
const { toast } = useToast()

// One toast at a time: a new message while one is showing replaces its text in
// place, with a small pulse so the change is noticed, instead of adding a second.
const card = ref<HTMLElement | null>(null)
watch(
  () => toast.value?.id,
  (id, before) => {
    if (!id || !before || !card.value) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    card.value.animate([{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 240, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' })
  },
)
</script>

<template>
  <div class="toast-area" role="status" aria-live="polite">
    <Transition name="toast">
      <div v-if="toast" ref="card" class="toast-card flex items-center gap-2.5 py-2.5 pl-3 pr-4 text-sm">
        <span class="mark grid size-5 shrink-0 place-items-center rounded-full" :class="toast.tone === 'success' ? 'bg-success text-success-content' : 'bg-error text-error-content'" aria-hidden="true">
          <svg v-if="toast.tone === 'success'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7" /></svg>
          <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 7v6M12 17h.01" /></svg>
        </span>
        <span class="font-medium">{{ toast.text }}</span>
        <span v-if="toast.detail" class="text-muted min-w-0 truncate">{{ toast.detail }}</span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-area {
  position: fixed;
  inset-inline: 0;
  bottom: max(1.25rem, env(safe-area-inset-bottom));
  z-index: 60;
  /* A grid with one cell: a toast fading out and a new one fading in share the
     same spot instead of sitting side by side. */
  display: grid;
  justify-items: center;
  align-items: end;
  padding-inline: 1rem;
  pointer-events: none;
}
@media (max-width: 40rem) {
  .toast-area {
    bottom: max(4.75rem, calc(env(safe-area-inset-bottom) + 3.5rem));
  }
}
@media print {
  .toast-area {
    display: none;
  }
}
.toast-card {
  grid-area: 1 / 1;
  max-width: 100%;
  border-radius: 999px;
  background: var(--surface);
  box-shadow:
    0 0 0 1px var(--hairline),
    0 12px 32px -10px rgb(0 0 0 / 0.3);
}
.toast-enter-active {
  transition:
    translate 320ms cubic-bezier(0.25, 1, 0.5, 1),
    opacity 200ms ease;
}
.toast-leave-active {
  transition:
    translate 200ms ease-in,
    opacity 200ms ease-in;
}
.toast-enter-from,
.toast-leave-to {
  translate: 0 0.75rem;
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .toast-enter-from,
  .toast-leave-to {
    translate: none;
  }
}
</style>
