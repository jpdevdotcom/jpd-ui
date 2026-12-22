<script setup lang="ts">
import { repo, sections } from '~/data/demo'

// Phones: a translucent bar with the theme switch, and a strip of section
// chips that keeps the current one in view. The name appears once the
// sidebar content has scrolled away.
const props = defineProps<{ active: string | null }>()
const past = useScrolled(150)
const strip = ref<HTMLElement | null>(null)
watch(
  () => props.active,
  (id) => {
    const chip = strip.value?.querySelector<HTMLElement>(`[data-id="${id}"]`)
    if (!chip || !strip.value) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.value.scrollTo({ left: chip.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' })
  },
)
</script>

<template>
  <header class="bar sticky top-0 z-40 lg:hidden">
    <div class="flex h-14 items-center gap-3 px-5 sm:px-8">
      <a href="#overview" class="title flex min-w-0 flex-1 items-center gap-2.5 font-semibold" :class="{ shown: past }" :tabindex="past ? undefined : -1">
        <img src="/jpd_logo.webp" alt="" width="28" height="28" class="size-7 rounded-lg" />
        <span class="truncate">{{ repo.name }}</span>
      </a>
      <ThemeToggle />
    </div>
    <nav ref="strip" class="strip flex gap-2 overflow-x-auto px-5 pb-3 sm:px-8" aria-label="Sections">
      <a v-for="s in sections" :key="s.id" :href="`#${s.id}`" :data-id="s.id" class="chip tap shrink-0" :class="{ on: active === s.id }" :aria-current="active === s.id ? 'true' : undefined">
        {{ s.title }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.bar {
  background: color-mix(in oklab, var(--page) 78%, transparent);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
}
.title {
  opacity: 0;
  translate: 0 0.25rem;
  transition: opacity 200ms ease, translate 260ms var(--ease);
}
.title.shown {
  opacity: 1;
  translate: none;
}
.strip {
  scrollbar-width: none;
}
.strip::-webkit-scrollbar {
  display: none;
}
.chip {
  display: inline-flex;
  align-items: center;
  height: 2rem;
  padding-inline: 0.85rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 500;
  color: color-mix(in oklab, var(--color-base-content) 70%, transparent);
  background: var(--surface);
  box-shadow: inset 0 0 0 1px var(--hairline);
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, color 160ms ease, scale 100ms ease-out;
}
.chip:active {
  scale: 0.95;
}
.chip.on {
  background: var(--color-base-content);
  color: var(--color-base-100);
  box-shadow: none;
}
@media (prefers-reduced-transparency: reduce) {
  .bar {
    background: var(--page);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
</style>
