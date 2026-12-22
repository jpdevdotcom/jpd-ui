<script setup lang="ts">
import { repo } from '~/data/demo'

// Grows out of the button that opened it and shrinks back into it.
const { open, from } = useInstall()
const dialog = ref<HTMLDialogElement | null>(null)
const box = ref<HTMLElement | null>(null)
let closing = false

watch(open, async (isOpen) => {
  if (!isOpen) return close()
  closing = false
  await nextTick()
  if (!dialog.value?.open) dialog.value?.showModal()
  if (box.value) zoomIn(box.value, from.value)
})
async function close() {
  if (closing || !dialog.value?.open) return
  closing = true
  await zoomOut(box.value, from.value)
  dialog.value?.close()
}
function onClosed() {
  box.value?.getAnimations().forEach((a) => a.cancel())
  open.value = false
  closing = false
  from.value?.focus({ preventScroll: true })
}
</script>

<template>
  <dialog ref="dialog" class="modal" aria-labelledby="install-title" @cancel.prevent="close" @close="onClosed">
    <div ref="box" class="modal-box install max-w-xl p-0">
      <div class="flex items-start gap-3 py-4 pl-5 pr-3 sm:pl-6">
        <div class="min-w-0 flex-1">
          <h2 id="install-title" class="font-semibold leading-snug">Install the skill</h2>
          <p class="text-muted text-sm">Run these two commands in Claude Code.</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm btn-square" aria-label="Close" @click="close">
          <AppIcon name="close" :size="16" />
        </button>
      </div>
      <ol class="steps-list">
        <li v-for="(cmd, i) in repo.install" :key="cmd" class="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-3.5 sm:px-6">
          <span class="text-faint w-4 text-sm tabular-nums">{{ i + 1 }}</span>
          <code class="cmd min-w-0 flex-1 text-[0.85rem]">{{ cmd }}</code>
          <CopyButton small :text="cmd" label="Copy" what="Command copied" />
        </li>
      </ol>
      <p class="text-faint px-5 py-3.5 text-[0.8rem] sm:px-6">Or copy <code>skills/jpd-ui</code> from the repository into <code>~/.claude/skills</code>.</p>
    </div>
    <form method="dialog" class="modal-backdrop" @submit.prevent="close"><button tabindex="-1">Close</button></form>
  </dialog>
</template>

<style scoped>
.install {
  /* Motion comes from zoomIn/zoomOut, not DaisyUI's own pop-in. */
  scale: 1;
  translate: none;
  transition: none;
  border-radius: 0.875rem;
  background: var(--surface);
}
.steps-list > li,
.steps-list + p {
  border-top: 1px solid var(--hairline);
}
.cmd {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
</style>
