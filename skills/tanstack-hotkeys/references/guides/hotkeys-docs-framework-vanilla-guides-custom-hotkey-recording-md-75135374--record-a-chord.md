# Custom Hotkey Recording — Record a chord

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Record a chord

Create a `HotkeyRecorder`, call `start()` to listen, and render from its `store`:

```ts
import { HotkeyRecorder, formatForDisplay } from '@tanstack/hotkeys'

const button = document.querySelector<HTMLButtonElement>('#record')!
const cancel = document.querySelector<HTMLButtonElement>('#cancel')!

const recorder = new HotkeyRecorder({
  onRecord: (hotkey) => console.log('Recorded:', hotkey), // e.g. 'Mod+Shift+S'
})

const render = () => {
  const { isRecording, recordedHotkey } = recorder.store.state
  button.textContent = isRecording
    ? 'Press a key combination...'
    : recordedHotkey
      ? formatForDisplay(recordedHotkey)
      : 'Click to record'
  cancel.hidden = !isRecording
}

button.addEventListener('click', () => recorder.start())
cancel.addEventListener('click', () => recorder.cancel())
const subscription = recorder.store.subscribe(render)
render()

// Later, when the recorder UI goes away
subscription.unsubscribe()
recorder.destroy()
```

With the default `recordBy: 'auto'`, the recorder outputs portable hotkey strings just like you write by hand: `Mod+S` for Command+S on macOS or Control+S on Windows and Linux, `?` for `Shift+/`, and `Mod+1` for AZERTY `Ctrl+&`. When a browser reports characters inconsistently across platforms (such as macOS `Option+/` or non-Latin layouts), it falls back to physical bracketed codes (`Alt+[Slash]`) so the saved shortcut still fires reliably.

You can switch modes when your app needs different behavior: pass `recordBy: 'code'` to always record physical positions (ideal for games) or `recordBy: 'key'` to always record typed characters.

Options can also be passed as a getter function (for example `() => ({ recordBy: mode, onRecord })`), which the recorder reads each time it needs an option during recording. To replace some options later, call `recorder.setOptions(options)`, which merges them over the earlier ones.

| Property or method | Description |
| --- | --- |
| `store.state.isRecording` | Whether the recorder is currently listening |
| `store.state.steps` | Chords captured so far while recording a sequence |
| `store.state.recordedHotkey` | Last committed hotkey. It is `null` while recording, after a stop or clear, and after a cancelled recording. |
| `start()` | Starts listening |
| `stop()` | Stops listening without calling `onRecord` or `onCancel` |
| `cancel()` | Stops listening and calls `onCancel`. Does nothing while the recorder is not recording. |
| `commit()` | Commits the current `steps` immediately |
| `setOptions(options)` | Merges new options over the current ones |
| `destroy()` | Stops listening and removes the recorder's listeners. Call it when you no longer need the recorder. |

`store` is compatible with [TanStack Store](https://tanstack.com/store). Read `store.state`, and call `store.subscribe(fn)` to run `fn` after every change. `subscribe` returns `{ unsubscribe }`.
