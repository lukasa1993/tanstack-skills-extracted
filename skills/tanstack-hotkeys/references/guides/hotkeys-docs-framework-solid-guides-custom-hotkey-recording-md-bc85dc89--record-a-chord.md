# Custom Hotkey Recording — Record a chord

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-custom-hotkey-recording-md-bc85dc89.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Record a chord

```tsx
import { Show } from 'solid-js'
import {
  createFormatForDisplay,
  createHotkeyRecorder,
} from '@tanstack/solid-hotkeys'

function ShortcutRecorder() {
  const formatForDisplay = createFormatForDisplay()
  const recorder = createHotkeyRecorder({
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // e.g. 'Mod+Shift+S'
  })

  return (
    <div>
      <button onClick={recorder.startRecording}>
        {recorder.isRecording()
          ? 'Press a key combination...'
          : recorder.recordedHotkey()
            ? formatForDisplay(recorder.recordedHotkey()!)
            : 'Click to record'}
      </button>
      <Show when={recorder.isRecording()}>
        <button onClick={recorder.cancelRecording}>Cancel</button>
      </Show>
    </div>
  )
}
```

With the default `recordBy: 'auto'`, the recorder outputs portable hotkey strings just like you write by hand: `Mod+S` for Command+S on macOS or Control+S on Windows and Linux, `?` for `Shift+/`, and `Mod+1` for AZERTY `Ctrl+&`. When a browser reports characters inconsistently across platforms (such as macOS `Option+/` or non-Latin layouts), it falls back to physical bracketed codes (`Alt+[Slash]`) so the saved shortcut still fires reliably.

You can switch modes when your app needs different behavior: pass `recordBy: 'code'` to always record physical positions (ideal for games) or `recordBy: 'key'` to always record typed characters. Options may also be passed as an accessor so the recorder tracks reactive signals.

| Property or method | Description |
| --- | --- |
| `isRecording()` | Accessor returning whether the recorder is currently listening |
| `steps()` | Accessor returning chords captured so far while recording a sequence |
| `recordedHotkey()` | Accessor returning last committed hotkey. It is `null` while recording, after a stop or clear, and after a cancelled recording |
| `startRecording()` | Starts listening |
| `stopRecording()` | Stops listening without calling `onRecord` or `onCancel` |
| `cancelRecording()` | Stops listening and calls `onCancel` |
| `commitRecording()` | Commits the current `steps` immediately |
