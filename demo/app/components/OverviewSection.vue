<script setup lang="ts">
import { facts } from '~/data/demo'
</script>

<template>
  <PanelSection id="overview" title="Overview" meta="One page, every piece">
    <div class="row enter-late">
      <p class="type-body max-w-[65ch]">
        JPD UI is a quiet interface style for work that has to be trusted at a glance: portfolios, résumés, settings screens, dashboards and docs.
        Panels sit on the page, set apart by a 1px edge instead of a shadow. Text is one ink color, and one blue carries every signal.
      </p>
      <p class="text-muted type-body mt-3 max-w-[65ch]">
        Everything on this page is built with DaisyUI components and the theme file that ships with the skill. Switch the theme, press the buttons and open the dialogs to see how it behaves.
      </p>
    </div>
    <dl class="facts grid sm:grid-cols-2">
      <div v-for="f in facts" :key="f.label" class="fact px-5 py-4 sm:px-6">
        <dt class="text-faint text-sm">{{ f.label }}</dt>
        <dd class="mt-1 font-medium">{{ f.value }}</dd>
      </div>
    </dl>
  </PanelSection>
</template>

<style scoped>
.facts {
  gap: 1px;
  background: var(--hairline);
  border-top: 1px solid var(--hairline);
}
.fact {
  background: var(--surface);
}
</style>
