# Custom Hotkey Recording — Record a sequence

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Record a sequence

Set `maxSteps: Infinity` to capture multi-step sequences. Each chord appends to `steps`, and the recording commits when the user presses `Enter` (or stops typing for `idleTimeoutMs`, if configured):

```svelte
<script lang="ts">
  import {
    createHotkeyRecorder,
    getFormatForDisplay,
  } from '@tanstack/svelte-hotkeys'

  const formatForDisplay = getFormatForDisplay()
  const recorder = createHotkeyRecorder({
    maxSteps: Infinity,
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // 'Mod+S' or ['G', 'G']
  })
</script>

<button
  onclick={recorder.isRecording
    ? recorder.cancelRecording
    : recorder.startRecording}
>
  {#if recorder.isRecording}
    {formatForDisplay(recorder.steps) || 'Press chords, then Enter...'}
  {:else if recorder.recordedHotkey}
    {formatForDisplay(recorder.recordedHotkey)}
  {:else}
    Click to record
  {/if}
</button>
```

If the user commits after a single chord, the recorder simplifies it to a chord string rather than a one-element array. With `maxSteps: Infinity`, `onRecord` and `validate` receive a `Hotkey` (`HotkeyChord | HotkeySequence`).
