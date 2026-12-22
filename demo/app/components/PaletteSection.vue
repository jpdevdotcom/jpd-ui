<script setup lang="ts">
import { mixes, swatches } from '~/data/demo'

const { show } = useToast()
async function copyHex(hex: string) {
  const ok = await copyText(hex)
  show(ok ? { tone: 'success', text: 'Color copied', detail: hex } : { tone: 'error', text: "Couldn't copy.", detail: hex })
}
</script>

<template>
  <PanelSection id="palette" title="Palette" meta="Light and dark">
    <div class="row row-tight hidden grid-cols-[minmax(0,1fr)_7.5rem_7.5rem] gap-4 sm:grid">
      <span class="text-faint text-sm">Token</span>
      <span class="text-faint text-sm">Light</span>
      <span class="text-faint text-sm">Dark</span>
    </div>
    <div v-for="s in swatches" :key="s.name" class="row row-tight grid grid-cols-2 items-center gap-x-4 gap-y-2 sm:grid-cols-[minmax(0,1fr)_7.5rem_7.5rem]">
      <div class="col-span-2 min-w-0 sm:col-span-1">
        <p class="font-medium">{{ s.name }}</p>
        <p class="text-muted text-sm">{{ s.use }}</p>
      </div>
      <button v-for="hex in [s.light, s.dark]" :key="hex + s.name" type="button" class="hex tap flex items-center gap-2.5 text-left" :title="`Copy ${hex}`" @click="copyHex(hex)">
        <span class="chip size-7 shrink-0 rounded-lg" :style="{ background: hex }" aria-hidden="true" />
        <span class="text-[0.85rem] tabular-nums">{{ hex }}</span>
      </button>
    </div>
    <div class="row">
      <p class="font-medium">Mixed from the ink</p>
      <p class="text-muted text-sm">Every tint is a mix of the current ink or accent, so these follow the theme you're viewing.</p>
      <ul class="mixes mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <li v-for="m in mixes" :key="m.name" class="mix flex items-center gap-3 rounded-[0.625rem] p-2.5">
          <span class="swatch grid size-9 shrink-0 place-items-center rounded-lg text-sm font-semibold" :class="m.cls">Aa</span>
          <span class="min-w-0">
            <span class="block text-sm font-medium">{{ m.name }}</span>
            <span class="text-faint block text-[0.8rem]">{{ m.formula }}</span>
          </span>
        </li>
      </ul>
    </div>
  </PanelSection>
</template>

<style scoped>
.chip {
  box-shadow: 0 0 0 1px var(--hairline);
}
.hex {
  border-radius: 0.5rem;
  transition: color 150ms ease;
}
.hex:hover {
  color: var(--color-primary);
}
.mix {
  box-shadow: inset 0 0 0 1px var(--hairline);
}
.swatch {
  background: var(--page);
  box-shadow: 0 0 0 1px var(--hairline);
}
.swatch.mix-line {
  color: transparent;
  background: var(--hairline);
}
.swatch.mix-hover {
  color: transparent;
  background: color-mix(in oklab, var(--color-base-content) 3%, transparent);
}
.swatch.mix-press {
  color: transparent;
  background: color-mix(in oklab, var(--color-base-content) 6%, transparent);
}
.swatch.mix-wash {
  color: transparent;
  background: color-mix(in oklab, var(--color-primary) 6%, transparent);
}
</style>
