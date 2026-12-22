<script setup lang="ts">
const props = defineProps<{ id: string; title: string; meta?: string }>()

// A direct link to this section, for sending someone straight here.
const { show } = useToast()
async function copyLink() {
  const url = `${location.origin}${location.pathname}#${props.id}`
  const ok = await copyText(url)
  show(ok ? { tone: 'success', text: 'Link copied', detail: url.replace(/^https?:\/\//, '') } : { tone: 'error', text: "Couldn't copy the link.", detail: url })
}
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`">
    <div class="head mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
      <div class="flex items-center gap-1.5">
        <h2 :id="`${id}-title`" class="section-title">{{ title }}</h2>
        <button type="button" class="anchor tap btn btn-ghost btn-xs btn-square" :aria-label="`Copy link to ${title}`" :title="`Copy link to ${title}`" @click="copyLink">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m2 5a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>
        </button>
      </div>
      <p v-if="meta" class="text-faint text-sm">{{ meta }}</p>
      <slot name="aside" />
    </div>
    <div class="surface">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.anchor {
  color: color-mix(in oklab, var(--color-base-content) 40%, transparent);
  transition: opacity 150ms ease, color 150ms ease;
}
@media (hover: hover) and (pointer: fine) {
  .anchor {
    opacity: 0;
  }
  .head:hover .anchor,
  .anchor:focus-visible {
    opacity: 1;
  }
}
.anchor:hover {
  color: var(--color-primary);
}
</style>
