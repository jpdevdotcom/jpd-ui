<script setup lang="ts">
import { typeScale } from '~/data/demo'
</script>

<template>
  <PanelSection id="type" title="Type" meta="Geist, one family">
    <div v-for="t in typeScale" :key="t.role" class="row grid gap-2 sm:grid-cols-[13.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-5 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <div>
        <p class="text-sm font-medium">{{ t.role }}</p>
        <p class="text-faint text-[0.8rem] tabular-nums">{{ t.spec }}</p>
      </div>
      <p :class="t.cls">{{ t.sample }}</p>
    </div>
  </PanelSection>
</template>
