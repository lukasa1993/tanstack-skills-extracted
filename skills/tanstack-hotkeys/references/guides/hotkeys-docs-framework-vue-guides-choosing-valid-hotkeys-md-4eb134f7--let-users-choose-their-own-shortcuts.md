# Choosing Valid Hotkeys — Let users choose their own shortcuts

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-choosing-valid-hotkeys-md-4eb134f7.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Let users choose their own shortcuts

Often the most reliable shortcut is the one a user chooses on their own keyboard. The [hotkey recorder](./hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md-c0532132.md#source-hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md) follows all of the rules in this guide automatically:

- It only captures presses that actually reach the page, so browser-reserved chords are skipped naturally in browser tabs.
- It never outputs `Shift` with a symbol (`Shift+/` records as `?`, German `Shift+7` records as `/`, or physical codes under `recordBy: 'code'`).
- On macOS, when `Command+Shift` on a non-US layout hides the shifted symbol, the recorder falls back to the physical code so the binding still fires when pressed again.

If your app syncs custom shortcuts across machines, see [Keep recorded shortcuts portable across platforms](./hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md-c0532132.md#source-hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md). You can also reject specific chords (such as browser tab shortcuts in an Electron app that also ships on the web) with `validate`:

```vue
<script setup lang="ts">
import { useHotkeyRecorder } from '@tanstack/vue-hotkeys'

const emit = defineEmits<{ save: [hotkey: string] }>()

const browserTabShortcuts = new Set([
  'Mod+W',
  'Mod+T',
  'Mod+N',
  'Mod+Shift+N',
  'Mod+Shift+T',
  'Mod+Shift+W',
])

const { startRecording } = useHotkeyRecorder({
  validate: (hotkey) =>
    !browserTabShortcuts.has(hotkey) || 'The browser uses this shortcut.',
  onRecord: (hotkey) => emit('save', hotkey),
})
</script>

<template>
  <button @click="startRecording">Record a shortcut</button>
</template>
```
