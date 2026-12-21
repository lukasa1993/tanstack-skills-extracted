# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md-c0532132.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```vue
<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { useHotkeyRecorder } from '@tanstack/vue-hotkeys'

const button = ref<HTMLButtonElement | null>(null)
const { isRecording, startRecording, cancelRecording } = useHotkeyRecorder({
  onRecord,
})

watchEffect((onCleanup) => {
  if (!isRecording.value) return
  const onPointerDown = (event: PointerEvent) => {
    if (!button.value?.contains(event.target as Node)) cancelRecording()
  }
  const doc = button.value?.ownerDocument ?? document
  doc.addEventListener('pointerdown', onPointerDown, true)
  onCleanup(() => doc.removeEventListener('pointerdown', onPointerDown, true))
})
</script>

<template>
  <button ref="button" @click="startRecording">
    {{ isRecording ? 'Press keys...' : 'Record' }}
  </button>
</template>
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-vue-guides-held-key-state-helpers-md-c74aa1be.md#source-hotkeys-docs-framework-vue-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
