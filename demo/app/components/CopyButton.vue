<script setup lang="ts">
// Copies `text`. The label swaps to "Copied" on the button itself, and a toast
// confirms it for screen readers.
const props = withDefaults(defineProps<{ text: string; label?: string; small?: boolean; what?: string }>(), { label: 'Copy', what: 'Copied' })
const { show } = useToast()
const state = ref<'idle' | 'copied' | 'failed'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined
async function copy() {
  const ok = await copyText(props.text)
  state.value = ok ? 'copied' : 'failed'
  show(ok ? { tone: 'success', text: props.what, detail: props.text } : { tone: 'error', text: "Couldn't copy.", detail: props.text })
  clearTimeout(timer)
  timer = setTimeout(() => (state.value = 'idle'), 2000)
}
onBeforeUnmount(() => clearTimeout(timer))
const labels = computed(() => ({ idle: props.label, copied: 'Copied', failed: 'Copy failed' }))
</script>

<template>
  <button
    type="button"
    class="btn"
    :class="[small && 'btn-sm', state === 'copied' ? 'btn-success btn-soft' : state === 'failed' ? 'btn-error btn-soft' : 'btn-outline border-base-300 bg-base-100']"
    @click="copy"
  >
    <AppIcon :name="state === 'copied' ? 'check' : 'copy'" :size="15" />
    <!-- Every label shares one grid cell, so the width never jumps. -->
    <span class="grid text-left">
      <span v-for="(text, key) in labels" :key="key" class="[grid-area:1/1]" :class="{ invisible: state !== key }" :aria-hidden="state !== key">{{ text }}</span>
    </span>
  </button>
</template>
