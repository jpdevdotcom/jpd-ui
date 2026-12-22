<script setup lang="ts">
import { projects } from '~/data/demo'

// Projects: a filter in the section header, rows that fade in when it changes.
const filters = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
] as const
type Filter = (typeof filters)[number]['id']
const filter = ref<Filter>('all')
const count = (id: Filter) => (id === 'all' ? projects.length : projects.filter((p) => p.group === id).length)
const list = computed(() => (filter.value === 'all' ? projects : projects.filter((p) => p.group === filter.value)))

const bar = ref<HTMLElement | null>(null)
const pill = reactive({ x: 0, w: 0, ready: false })
function place() {
  const b = bar.value?.querySelector<HTMLElement>(`[data-filter="${filter.value}"]`)
  if (!b) return
  pill.x = b.offsetLeft
  pill.w = b.offsetWidth
}
watch(filter, place, { flush: 'post' })
onMounted(() => {
  place()
  requestAnimationFrame(() => (pill.ready = true))
  window.addEventListener('resize', place)
})
onBeforeUnmount(() => window.removeEventListener('resize', place))

// Settings that really change this page.
const { isDark, sync, setDark } = useTheme()
onMounted(sync)
const { compact, calm } = useDemoSettings()
</script>

<template>
  <div class="flex flex-col gap-12">
    <PanelSection id="patterns" title="Patterns" meta="Profile">
      <div class="row flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-center gap-4">
          <div class="relative shrink-0">
            <img src="/jpd_photo.webp" alt="Portrait of Jan Phillip Dacallos" width="64" height="64" class="photo size-16 rounded-2xl bg-white" />
            <span class="verified" title="Verified" aria-label="Verified">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path class="seal" d="M12.0 0.7 12.5 0.8 12.9 1.2 13.4 1.7 13.7 2.2 14.1 2.6 14.5 2.8 14.9 2.8 15.4 2.7 16.0 2.4 16.6 2.2 17.2 2.1 17.6 2.2 18.0 2.6 18.2 3.1 18.3 3.7 18.4 4.4 18.5 4.9 18.7 5.3 19.1 5.5 19.6 5.6 20.3 5.7 20.9 5.8 21.4 6.0 21.8 6.3 21.9 6.8 21.8 7.4 21.6 8.0 21.3 8.6 21.2 9.1 21.2 9.5 21.4 9.9 21.8 10.3 22.3 10.6 22.8 11.1 23.2 11.5 23.3 12.0 23.2 12.5 22.8 12.9 22.3 13.4 21.8 13.7 21.4 14.1 21.2 14.5 21.2 14.9 21.3 15.4 21.6 16.0 21.8 16.6 21.9 17.2 21.8 17.6 21.4 18.0 20.9 18.2 20.3 18.3 19.6 18.4 19.1 18.5 18.7 18.7 18.5 19.1 18.4 19.6 18.3 20.3 18.2 20.9 18.0 21.4 17.7 21.8 17.2 21.9 16.6 21.8 16.0 21.6 15.4 21.3 14.9 21.2 14.5 21.2 14.1 21.4 13.7 21.8 13.4 22.3 12.9 22.8 12.5 23.2 12.0 23.3 11.5 23.2 11.1 22.8 10.6 22.3 10.3 21.8 9.9 21.4 9.5 21.2 9.1 21.2 8.6 21.3 8.0 21.6 7.4 21.8 6.8 21.9 6.3 21.8 6.0 21.4 5.8 20.9 5.7 20.3 5.6 19.6 5.5 19.1 5.3 18.7 4.9 18.5 4.4 18.4 3.7 18.3 3.1 18.2 2.6 18.0 2.2 17.7 2.1 17.2 2.2 16.6 2.4 16.0 2.7 15.4 2.8 14.9 2.8 14.5 2.6 14.1 2.2 13.7 1.7 13.4 1.2 12.9 0.8 12.5 0.7 12.0 0.8 11.5 1.2 11.1 1.7 10.6 2.2 10.3 2.6 9.9 2.8 9.5 2.8 9.1 2.7 8.6 2.4 8.0 2.2 7.4 2.1 6.8 2.2 6.4 2.6 6.0 3.1 5.8 3.7 5.7 4.4 5.6 4.9 5.5 5.3 5.3 5.5 4.9 5.6 4.4 5.7 3.7 5.8 3.1 6.0 2.6 6.4 2.2 6.8 2.1 7.4 2.2 8.0 2.4 8.6 2.7 9.1 2.8 9.5 2.8 9.9 2.6 10.3 2.2 10.6 1.7 11.1 1.2 11.5 0.8Z" /><path class="tick" d="m7.8 12.2 2.9 2.9 5.5-5.8" /></svg>
            </span>
          </div>
          <div class="min-w-0">
            <p class="type-title">Jan Phillip Dacallos</p>
            <p class="text-muted text-[0.9rem]">Software Engineer and Generative AI Builder</p>
            <p class="mt-1.5 flex items-center gap-2 text-sm"><span class="status status-success" aria-hidden="true" />Open to new roles and projects</p>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:flex">
          <button type="button" class="btn btn-primary btn-sm col-span-2">Book a call</button>
          <button type="button" class="btn btn-sm btn-outline border-base-300 bg-base-100">Email me</button>
          <CopyButton small text="jphillipdacallos@gmail.com" label="Copy email" what="Email copied" />
        </div>
      </div>
    </PanelSection>

    <section aria-labelledby="projects-title">
      <div class="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
        <h2 id="projects-title" class="section-title">Projects</h2>
        <div ref="bar" class="segment relative inline-flex rounded-[0.625rem] p-0.5" role="group" aria-label="Filter projects">
          <span class="seg-pill" :class="{ ready: pill.ready }" :style="{ transform: `translateX(${pill.x}px)`, width: `${pill.w}px` }" aria-hidden="true" />
          <button v-for="f in filters" :key="f.id" type="button" :data-filter="f.id" class="seg btn btn-ghost btn-sm" :aria-pressed="filter === f.id" @click="filter = f.id">
            {{ f.label }}<span class="count">{{ count(f.id) }}</span>
          </button>
        </div>
      </div>
      <div class="surface">
        <TransitionGroup name="proj">
          <article v-for="(p, i) in list" :key="p.name" class="row project relative flex gap-3.5" :style="{ '--i': i }">
            <img :src="p.icon" alt="" width="40" height="40" class="app-icon" />
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h3 class="type-item"><a :href="p.href" target="_blank" rel="noopener" class="stretched">{{ p.name }}</a></h3>
                  <p class="text-faint text-sm">{{ p.kind }}</p>
                </div>
                <AppIcon name="external" :size="15" class="arrow mt-1" />
              </div>
              <p class="text-muted mt-1.5 text-[0.9rem] leading-relaxed">{{ p.summary }}</p>
              <div class="mt-2.5 flex flex-wrap gap-1.5">
                <span v-for="s in p.stack" :key="s" class="badge tag">{{ s }}</span>
              </div>
            </div>
          </article>
        </TransitionGroup>
      </div>
    </section>

    <section aria-labelledby="settings-title">
      <div class="mb-2.5 flex items-center justify-between gap-4 px-1">
        <h2 id="settings-title" class="section-title">Settings</h2>
        <p class="text-faint text-sm">These really change this page</p>
      </div>
      <div class="surface">
        <label class="row flex cursor-pointer items-center justify-between gap-4">
          <span>
            <span class="block font-medium">Dark theme</span>
            <span class="text-muted block text-sm">Charcoal with a lighter blue.</span>
          </span>
          <input type="checkbox" class="toggle toggle-primary" :checked="isDark" @change="setDark(($event.target as HTMLInputElement).checked, $event.target as HTMLElement)" />
        </label>
        <label class="row flex cursor-pointer items-center justify-between gap-4">
          <span>
            <span class="block font-medium">Compact rows</span>
            <span class="text-muted block text-sm">Tighter padding in every panel.</span>
          </span>
          <input v-model="compact" type="checkbox" class="toggle toggle-primary" />
        </label>
        <label class="row flex cursor-pointer items-center justify-between gap-4">
          <span>
            <span class="block font-medium">Turn off motion</span>
            <span class="text-muted block text-sm">Changes happen at once, as with reduced motion.</span>
          </span>
          <input v-model="calm" type="checkbox" class="toggle toggle-primary" />
        </label>
      </div>
    </section>
  </div>
</template>

<style scoped>
.photo {
  box-shadow: 0 0 0 1px var(--hairline);
  object-fit: cover;
}
.verified {
  position: absolute;
  top: -0.2rem;
  right: -0.2rem;
  width: 1rem;
  height: 1rem;
  filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / 0.18));
}
.verified svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.verified .seal {
  fill: #1d9bf0;
  stroke: var(--surface);
  stroke-width: 1.75;
  paint-order: stroke;
  stroke-linejoin: round;
}
.verified .tick {
  fill: none;
  stroke: #fff;
  stroke-width: 2.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.segment {
  background: color-mix(in oklab, var(--color-base-content) 5%, transparent);
}
.seg {
  position: relative;
  z-index: 1;
  border-radius: 0.5rem;
  font-weight: 500;
  color: color-mix(in oklab, var(--color-base-content) 60%, transparent);
}
.seg:hover {
  background: transparent;
  border-color: transparent;
}
.seg[aria-pressed='true'] {
  color: var(--color-base-content);
}
.count {
  margin-left: 0.35rem;
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
  color: color-mix(in oklab, var(--color-base-content) 45%, transparent);
}
.seg[aria-pressed='true'] .count {
  color: var(--color-primary);
}
.seg-pill {
  position: absolute;
  top: 0.125rem;
  bottom: 0.125rem;
  left: 0;
  border-radius: 0.5rem;
  background: var(--surface);
  box-shadow: 0 0 0 1px var(--hairline), 0 1px 2px rgb(0 0 0 / 0.08);
}
.seg-pill.ready {
  transition: transform 320ms var(--ease), width 320ms var(--ease);
}
.surface > .row + .row,
.surface > .project + .project {
  border-top: 1px solid var(--hairline);
}
.app-icon {
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
  border-radius: 0.625rem;
  object-fit: cover;
  box-shadow: 0 0 0 1px var(--hairline);
}
.project {
  transition: background-color 150ms ease;
}
.project:hover {
  background: color-mix(in oklab, var(--color-base-content) 2.5%, transparent);
}
.project:has(.stretched:focus-visible) {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}
.stretched::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}
.stretched:focus-visible {
  outline: none;
}
.arrow {
  color: color-mix(in oklab, var(--color-base-content) 35%, transparent);
  transition: color 150ms ease;
}
.project:hover .arrow {
  color: var(--color-primary);
}
.proj-enter-active {
  transition: opacity 260ms ease, translate 320ms var(--ease);
  transition-delay: calc(var(--i, 0) * 40ms);
}
.proj-enter-from {
  opacity: 0;
  translate: 0 0.5rem;
}
.proj-leave-active {
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  .proj-enter-from {
    translate: none;
  }
}
</style>
