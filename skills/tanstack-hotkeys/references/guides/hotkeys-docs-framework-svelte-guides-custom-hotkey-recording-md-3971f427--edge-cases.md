# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```svelte
<script lang="ts">
  let button: HTMLButtonElement | undefined

  $effect(() => {
    if (!recorder.isRecording) return
    const onPointerDown = (event: PointerEvent) => {
      if (!button?.contains(event.target as Node)) recorder.cancelRecording()
    }
    const doc = button?.ownerDocument ?? document
    doc.addEventListener('pointerdown', onPointerDown, true)
    return () => doc.removeEventListener('pointerdown', onPointerDown, true)
  })
</script>

<button bind:this={button} onclick={recorder.startRecording}>...</button>
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md-878bc5cb.md#source-hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
