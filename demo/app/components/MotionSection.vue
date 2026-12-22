<script setup lang="ts">
import { motions } from '~/data/demo'

const install = useInstall()
const { show } = useToast()
const { isDark, sync, toggle } = useTheme()
onMounted(sync)
let n = 0
function confirm() {
  n += 1
  show({ tone: 'success', text: n === 1 ? 'Saved' : `Saved ${n} times`, detail: 'A repeat replaces the toast in place' })
}

// Glide: a highlight that moves between three spots.
const spot = ref(0)
</script>

<template>
  <PanelSection id="motion" title="Motion" meta="One curve, no bounce">
    <div v-for="(m, i) in motions" :key="m.name" class="row demo-row items-center">
      <div>
        <h3 class="font-medium">{{ m.name }}</h3>
        <p class="text-faint text-[0.8rem] tabular-nums">{{ m.spec }}</p>
      </div>
      <div class="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_9rem]">
        <p class="text-muted text-sm">{{ m.detail }}</p>
        <button v-if="i === 0" type="button" class="btn btn-primary btn-sm">Press and hold</button>
        <button v-else-if="i === 1" type="button" class="btn btn-sm btn-outline border-base-300 bg-base-100" aria-haspopup="dialog" @click="install.show($event.currentTarget as HTMLElement)">Open a dialog</button>
        <div v-else-if="i === 2" class="glide relative inline-flex w-fit rounded-[0.625rem] p-0.5" role="group" aria-label="Glide demo">
          <span class="glide-pill" :style="{ transform: `translateX(${spot * 2.5}rem)` }" aria-hidden="true" />
          <button v-for="k in 3" :key="k" type="button" class="glide-btn" :aria-label="`Spot ${k}`" :aria-pressed="spot === k - 1" @click="spot = k - 1">{{ k }}</button>
        </div>
        <button v-else-if="i === 3" type="button" class="btn btn-sm btn-outline border-base-300 bg-base-100" @click="confirm">Save</button>
        <button v-else type="button" class="btn btn-sm btn-outline border-base-300 bg-base-100" @click="toggle($event.currentTarget as HTMLElement)">
          {{ isDark ? 'Switch to light' : 'Switch to dark' }}
        </button>
      </div>
    </div>
  </PanelSection>
</template>

<style scoped>
.demo-row {
  display: grid;
  gap: 0.5rem;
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
.glide {
  background: color-mix(in oklab, var(--color-base-content) 5%, transparent);
}
.glide-btn {
  position: relative;
  font-size: 0.8rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: color-mix(in oklab, var(--color-base-content) 55%, transparent);
  transition: color 200ms ease;
  z-index: 1;
  width: 2.5rem;
  height: 1.75rem;
  border-radius: 0.5rem;
}
.glide-btn[aria-pressed='true'] {
  color: var(--color-primary-content);
}
.glide-btn:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}
.glide-pill {
  position: absolute;
  top: 0.125rem;
  left: 0.125rem;
  width: 2.5rem;
  height: 1.75rem;
  border-radius: 0.5rem;
  background: var(--color-primary);
  transition: transform 320ms var(--ease);
}
</style>
