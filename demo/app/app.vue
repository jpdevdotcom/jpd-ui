<script setup lang="ts">
import { sections } from '~/data/demo'

const active = useActiveSection(sections.map((s) => s.id))
</script>

<template>
  <div class="page min-h-dvh text-base-content" :class="useDemoSettings().classes.value">
    <a href="#overview" class="btn btn-primary btn-sm absolute left-4 top-2 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>

    <DemoHeader :active="active" />

    <div class="mx-auto grid max-w-[1180px] lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-10 lg:px-6">
      <DemoSidebar :active="active" />

      <main id="main" class="flex min-w-0 flex-col gap-12 px-5 pb-24 pt-8 sm:px-8 sm:pb-16 lg:px-0 lg:py-8">
        <OverviewSection />
        <PaletteSection />
        <TypeSection />
        <ComponentsSection />
        <PatternsSection />
        <MotionSection />

        <footer class="text-faint flex flex-wrap justify-between gap-2 px-1 text-[0.8rem]">
          <p>JPD UI, MIT licensed</p>
          <p>Built with Nuxt and DaisyUI</p>
        </footer>
      </main>
    </div>

    <InstallDialog />
    <AppToast />
  </div>
</template>

<style>
/* Demo-only type roles from the skill's foundations. */
.type-title {
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.022em;
}
.type-item {
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.375;
  letter-spacing: -0.012em;
}
.type-body {
  font-size: 0.9375rem;
  line-height: 1.6;
}
/* Settings from the Patterns section that change the whole page. */
.compact .surface .row {
  padding-block: 0.75rem;
}
.calm *,
.calm *::before,
.calm *::after {
  transition-duration: 0.001ms !important;
  animation-duration: 0.001ms !important;
}
</style>
