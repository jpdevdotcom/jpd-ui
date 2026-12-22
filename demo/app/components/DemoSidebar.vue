<script setup lang="ts">
import { repo, sections } from '~/data/demo'

const props = defineProps<{ active: string | null }>()
const install = useInstall()

// One highlight for the whole menu that glides to the current section. It
// lands without sliding the first time, so it doesn't sweep in on load.
const nav = ref<HTMLElement | null>(null)
const pill = reactive({ y: 0, h: 0, shown: false, ready: false })
function place() {
  const link = nav.value?.querySelector<HTMLElement>(`[data-id="${props.active}"]`)
  if (!link || !nav.value) return (pill.shown = false)
  pill.y = link.getBoundingClientRect().top - nav.value.getBoundingClientRect().top
  pill.h = link.offsetHeight
  pill.shown = true
}
watch(() => props.active, place, { flush: 'post' })
onMounted(() => {
  place()
  requestAnimationFrame(() => (pill.ready = true))
  window.addEventListener('resize', place)
})
onBeforeUnmount(() => window.removeEventListener('resize', place))
</script>

<template>
  <aside class="enter flex flex-col gap-6 px-5 pt-6 sm:px-8 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:py-8 lg:pl-2 lg:pr-6">
    <div class="flex items-start gap-4 lg:flex-col">
      <div class="flex shrink-0 items-start justify-between lg:self-stretch">
        <img src="/jpd_logo.webp" alt="JPD UI logo" width="80" height="80" class="mark w-16 rounded-2xl lg:w-20" />
        <div class="hidden lg:block"><ThemeToggle /></div>
      </div>
      <div class="min-w-0">
        <h1 class="type-title">{{ repo.name }}</h1>
        <p class="text-muted mt-0.5 text-balance text-[0.9rem]">{{ repo.summary }}</p>
        <div class="-ml-2 mt-1.5 flex items-center gap-0.5">
          <a :href="repo.href" target="_blank" rel="noopener" class="btn btn-ghost btn-square btn-sm" aria-label="GitHub" title="GitHub">
            <AppIcon name="github" :size="16" />
          </a>
        </div>
      </div>
    </div>

    <ul class="flex flex-col gap-1.5 text-sm">
      <li class="flex items-center gap-2">
        <span class="status status-success" aria-hidden="true" />
        Version {{ repo.version }}, ready to install
      </li>
      <li class="text-muted flex items-center gap-2">
        <AppIcon name="box" :size="15" />
        {{ repo.license }} licensed, for Nuxt and DaisyUI
      </li>
    </ul>

    <div class="grid max-w-md grid-cols-2 gap-2">
      <button type="button" class="btn btn-primary btn-sm col-span-2" aria-haspopup="dialog" @click="install.show($event.currentTarget as HTMLElement)">
        <AppIcon name="download" :size="15" />
        Install the skill
      </button>
      <a :href="repo.href" target="_blank" rel="noopener" class="btn btn-sm btn-outline border-base-300 bg-base-100 col-span-2">
        <AppIcon name="github" :size="15" />
        View on GitHub
      </a>
    </div>

    <nav ref="nav" class="relative hidden lg:block" aria-label="Sections">
      <span class="pill" :class="{ shown: pill.shown, ready: pill.ready }" :style="{ transform: `translateY(${pill.y}px)`, height: `${pill.h}px` }" aria-hidden="true" />
      <ul class="menu w-full p-0">
        <li v-for="s in sections" :key="s.id">
          <a :href="`#${s.id}`" :data-id="s.id" class="side-link" :class="{ 'menu-active': active === s.id }" :aria-current="active === s.id ? 'true' : undefined">
            <AppIcon :name="s.icon" :size="15" />
            <span class="flex-1">{{ s.title }}</span>
          </a>
        </li>
      </ul>
    </nav>

    <p class="text-faint mt-auto hidden text-[0.8rem] lg:block">Built with Nuxt and DaisyUI, in the style it describes.</p>
  </aside>
</template>

<style scoped>
.mark {
  box-shadow: 0 0 0 1px var(--hairline);
}
.side-link {
  border-radius: 0.5rem;
  padding-block: 0.45rem;
  color: color-mix(in oklab, var(--color-base-content) 72%, transparent);
}
.side-link.menu-active {
  background: transparent;
  color: var(--color-base-content);
  font-weight: 550;
}
.side-link.menu-active :deep(svg) {
  color: var(--color-primary);
}
.side-link:active,
.side-link:focus {
  background: color-mix(in oklab, var(--color-base-content) 10%, transparent);
  color: var(--color-base-content);
}
.side-link.menu-active:focus:not(:active),
.side-link:focus:not(:active, :hover, .menu-active) {
  background: transparent;
}
.side-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}
/* The shared highlight: quick to leave, soft to settle, no overshoot. */
.pill {
  position: absolute;
  inset-inline: 0;
  top: 0;
  border-radius: 0.5rem;
  background: color-mix(in oklab, var(--color-base-content) 6%, transparent);
  opacity: 0;
  pointer-events: none;
}
.pill.shown {
  opacity: 1;
}
.pill.ready {
  transition: transform 380ms var(--ease), height 380ms var(--ease), opacity 200ms ease;
}
@media (prefers-reduced-motion: reduce) {
  .pill.ready {
    transition: opacity 150ms ease;
  }
}
</style>
