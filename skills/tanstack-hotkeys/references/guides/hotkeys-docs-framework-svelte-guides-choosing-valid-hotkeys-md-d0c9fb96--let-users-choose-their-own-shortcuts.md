# Choosing Valid Hotkeys — Let users choose their own shortcuts

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-choosing-valid-hotkeys-md-d0c9fb96.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Let users choose their own shortcuts

Often the most reliable shortcut is the one a user chooses on their own keyboard. The [hotkey recorder](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md#source-hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md) follows all of the rules in this guide automatically:

- It only captures presses that actually reach the page, so browser-reserved chords are skipped naturally in browser tabs.
- It never outputs `Shift` with a symbol (`Shift+/` records as `?`, German `Shift+7` records as `/`, or physical codes under `recordBy: 'code'`).
- On macOS, when `Command+Shift` on a non-US layout hides the shifted symbol, the recorder falls back to the physical code so the binding still fires when pressed again.

If your app syncs custom shortcuts across machines, see [Keep recorded shortcuts portable across platforms](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md#source-hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md). You can also reject specific chords (such as browser tab shortcuts in an Electron app that also ships on the web) with `validate`:

```svelte
<script lang="ts">
  import { createHotkeyRecorder } from '@tanstack/svelte-hotkeys'

  let { onSave }: { onSave: (hotkey: string) => void } = $props()

  const browserTabShortcuts = new Set([
    'Mod+W',
    'Mod+T',
    'Mod+N',
    'Mod+Shift+N',
    'Mod+Shift+T',
    'Mod+Shift+W',
  ])

  const recorder = createHotkeyRecorder({
    validate: (hotkey) =>
      !browserTabShortcuts.has(hotkey) || 'The browser uses this shortcut.',
    onRecord: (hotkey) => onSave(hotkey),
  })
</script>

<button onclick={recorder.startRecording}>Record a shortcut</button>
```
