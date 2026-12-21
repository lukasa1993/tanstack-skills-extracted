# Custom Hotkey Recording — Record a sequence

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Record a sequence

Set `maxSteps: Infinity` to capture multi-step sequences. Each chord appends to `steps`, and the recording commits when the user presses `Enter` (or stops typing for `idleTimeoutMs`, if configured):

```ts
import { HotkeyRecorder, formatForDisplay } from '@tanstack/hotkeys'

const button = document.querySelector<HTMLButtonElement>('#record-sequence')!

const recorder = new HotkeyRecorder({
  maxSteps: Infinity,
  onRecord: (hotkey) => console.log('Recorded:', hotkey), // 'Mod+S' or ['G', 'G']
})

button.addEventListener('click', () => {
  if (recorder.store.state.isRecording) recorder.cancel()
  else recorder.start()
})

recorder.store.subscribe(() => {
  const { isRecording, steps, recordedHotkey } = recorder.store.state
  button.textContent = isRecording
    ? formatForDisplay(steps) || 'Press chords, then Enter...'
    : recordedHotkey
      ? formatForDisplay(recordedHotkey)
      : 'Click to record'
})
```

If the user commits after a single chord, the recorder simplifies it to a chord string rather than a one-element array. With `maxSteps: Infinity`, `onRecord` and `validate` receive a `Hotkey` (`HotkeyChord | HotkeySequence`).
