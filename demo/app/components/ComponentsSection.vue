<script setup lang="ts">
const tags = ['Nuxt', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'Cloudflare', 'Vite', 'Node.js']
const moreOpen = ref(false)
const shown = computed(() => (moreOpen.value ? tags : tags.slice(0, 4)))

// A segmented control: the white highlight slides between options.
const ranges = ['Day', 'Week', 'Month'] as const
const range = ref<(typeof ranges)[number]>('Week')
const bar = ref<HTMLElement | null>(null)
const seg = reactive({ x: 0, w: 0, ready: false })
function placeSeg() {
  const b = bar.value?.querySelector<HTMLElement>(`[data-range="${range.value}"]`)
  if (!b) return
  seg.x = b.offsetLeft
  seg.w = b.offsetWidth
}
watch(range, placeSeg, { flush: 'post' })
onMounted(() => {
  placeSeg()
  requestAnimationFrame(() => (seg.ready = true))
  window.addEventListener('resize', placeSeg)
})
onBeforeUnmount(() => window.removeEventListener('resize', placeSeg))

const form = reactive({ name: '', topic: 'A project', message: '' })
</script>

<template>
  <PanelSection id="components" title="Components" meta="All DaisyUI">
    <div class="row demo-row">
      <div>
        <h3 class="font-medium">Buttons</h3>
        <p class="text-muted text-sm">One primary per area. Secondary is white with a hairline edge.</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-primary">Book a call</button>
        <button type="button" class="btn btn-outline border-base-300 bg-base-100">Email me</button>
        <CopyButton text="hello@example.com" label="Copy email" what="Email copied" />
        <button type="button" class="btn btn-ghost btn-square" aria-label="Search" title="Search"><AppIcon name="search" :size="16" /></button>
      </div>
    </div>

    <div class="row demo-row">
      <div>
        <h3 class="font-medium">Tags</h3>
        <p class="text-muted text-sm">Quiet tech tags. A long list shows a few, then "Show more".</p>
      </div>
      <div>
        <div class="flex flex-wrap items-center gap-1.5" role="list">
          <span v-for="t in shown" :key="t" role="listitem" class="badge tag">{{ t }}</span>
          <button type="button" class="more tap btn btn-ghost btn-xs text-primary" :aria-expanded="moreOpen" @click="moreOpen = !moreOpen">
            {{ moreOpen ? 'Show less' : 'Show more' }}
            <span class="chev" :class="{ up: moreOpen }"><AppIcon name="chevron" :size="12" /></span>
          </button>
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-1.5">
          <span class="badge badge-primary badge-sm">Current</span>
          <span class="badge badge-soft badge-success badge-sm">Live</span>
          <span class="badge tag">TypeScript <span class="text-faint ml-1">14</span></span>
        </div>
      </div>
    </div>

    <div class="row demo-row">
      <div>
        <h3 class="font-medium">Status</h3>
        <p class="text-muted text-sm">A small dot next to plain words. Green is only for state.</p>
      </div>
      <ul class="flex flex-col gap-1.5 text-sm">
        <li class="flex items-center gap-2"><span class="status status-success" aria-hidden="true" />Open to new roles and projects</li>
        <li class="flex items-center gap-2"><span class="status status-error" aria-hidden="true" />Build failed on main</li>
        <li class="text-muted flex items-center gap-2"><span class="status" aria-hidden="true" />Offline since 9:40 PM</li>
      </ul>
    </div>

    <div class="row demo-row">
      <div>
        <h3 class="font-medium">Segmented control</h3>
        <p class="text-muted text-sm">The white highlight slides to the choice.</p>
      </div>
      <div>
        <div ref="bar" class="segment relative inline-flex rounded-[0.625rem] p-0.5" role="group" aria-label="Range">
          <span class="seg-pill" :class="{ ready: seg.ready }" :style="{ transform: `translateX(${seg.x}px)`, width: `${seg.w}px` }" aria-hidden="true" />
          <button v-for="r in ranges" :key="r" type="button" :data-range="r" class="seg tap btn btn-ghost btn-sm" :aria-pressed="range === r" @click="range = r">{{ r }}</button>
        </div>
      </div>
    </div>

    <form class="row demo-row" @submit.prevent>
      <div>
        <h3 class="font-medium">Form</h3>
        <p class="text-muted text-sm">Fields read as wells. Text is 16px so phones don't zoom.</p>
      </div>
      <div class="grid gap-3">
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="grid gap-1.5">
            <span class="text-sm font-medium">Your name</span>
            <input v-model="form.name" type="text" class="input w-full" autocomplete="name" />
          </label>
          <label class="grid gap-1.5">
            <span class="text-sm font-medium">Topic</span>
            <select v-model="form.topic" class="select w-full">
              <option>A project</option>
              <option>A role</option>
              <option>Something else</option>
            </select>
          </label>
        </div>
        <label class="grid gap-1.5">
          <span class="flex items-baseline justify-between text-sm font-medium">
            Message <span class="text-faint text-[0.75rem] font-normal tabular-nums">{{ form.message.length }} / 500</span>
          </span>
          <textarea v-model="form.message" class="textarea min-h-24 w-full" maxlength="500" placeholder="What would you like to talk about?" />
        </label>
        <label class="flex items-center gap-2.5 text-sm">
          <input type="checkbox" class="checkbox checkbox-primary checkbox-sm" checked />
          Send me a copy
        </label>
      </div>
    </form>
  </PanelSection>
</template>

<style scoped>
.demo-row {
  display: grid;
  gap: 0.75rem;
}
@media (min-width: 40rem) {
  .demo-row {
    grid-template-columns: 13.5rem minmax(0, 1fr);
    gap: 1.25rem;
  }
}
@media (min-width: 64rem) {
  .demo-row {
    grid-template-columns: 16rem minmax(0, 1fr);
  }
}
.chev {
  display: inline-grid;
  transition: rotate 200ms var(--ease);
}
.chev.up {
  rotate: 180deg;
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
.input,
.select,
.textarea {
  background: var(--page);
  font-size: 1rem;
}
</style>
