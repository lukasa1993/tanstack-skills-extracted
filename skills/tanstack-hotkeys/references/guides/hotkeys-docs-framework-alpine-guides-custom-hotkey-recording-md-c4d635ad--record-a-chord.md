# Custom Hotkey Recording — Record a chord

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Record a chord

```ts
import Alpine from 'alpinejs'
import { createHotkeyRecorder, createHotkeysScope } from '@tanstack/alpine-hotkeys'

Alpine.data('shortcutRecorder', () => {
  const hotkeys = createHotkeysScope()
  const formatForDisplay = hotkeys.createFormatForDisplay()
  const recorder = createHotkeyRecorder(hotkeys, {
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // e.g. 'Mod+Shift+S'
  })

  return {
    recorder,
    get label() {
      if (recorder.isRecording) return 'Press a key combination...'
      return recorder.recordedHotkey
        ? formatForDisplay(recorder.recordedHotkey)
        : 'Click to record'
    },
    destroy() {
      hotkeys.destroy()
    },
  }
})
```

```html
<div x-data="shortcutRecorder">
  <button type="button" @click="recorder.startRecording()" x-text="label"></button>
  <button
    type="button"
    x-show="recorder.isRecording"
    @click="recorder.cancelRecording()"
  >
    Cancel
  </button>
</div>
```

With the default `recordBy: 'auto'`, the recorder outputs portable hotkey strings just like you write by hand: `Mod+S` for Command+S on macOS or Control+S on Windows and Linux, `?` for `Shift+/`, and `Mod+1` for AZERTY `Ctrl+&`. When a browser reports characters inconsistently across platforms (such as macOS `Option+/` or non-Latin layouts), it falls back to physical bracketed codes (`Alt+[Slash]`) so the saved shortcut still fires reliably.

You can switch modes when your app needs different behavior: pass `recordBy: 'code'` to always record physical positions (ideal for games) or `recordBy: 'key'` to always record typed characters.

State members (`isRecording`, `steps`, `recordedHotkey`) are reactive getters on the recorder object, so read them through `recorder` rather than destructuring them once:

| Property or method | Description |
| --- | --- |
| `isRecording` | Whether the recorder is currently listening |
| `steps` | Chords captured so far while recording a sequence |
| `recordedHotkey` | Last committed hotkey. It is `null` while recording, after a stop or clear, and after a cancelled recording |
| `startRecording()` | Starts listening |
| `stopRecording()` | Stops listening without calling `onRecord` or `onCancel` |
| `cancelRecording()` | Stops listening and calls `onCancel` |
| `commitRecording()` | Commits the current `steps` immediately |

### Use the `$hotkeyRecorder` magic

Install the separate `hotkeyRecorderPlugin` to add the `$hotkeyRecorder` magic (kept separate from `hotkeysPlugin` so apps that do not record shortcuts never ship the recorder). The plugin destroys recorders automatically with their element:

```ts
import Alpine from 'alpinejs'
import { hotkeyRecorderPlugin, hotkeysPlugin } from '@tanstack/alpine-hotkeys'

Alpine.plugin(hotkeysPlugin)
Alpine.plugin(hotkeyRecorderPlugin)
```

```html
<div
  x-data="{ recorder: null, hotkey: null }"
  x-init="recorder = $hotkeyRecorder({ onRecord: (value) => (hotkey = value) })"
>
  <button
    type="button"
    @click="recorder.startRecording()"
    x-text="recorder.isRecording ? 'Press keys...' : 'Record'"
  ></button>
  <span x-text="hotkey"></span>
</div>
```

`$hotkeyRecorder` uses built-in defaults. Call it in `x-init` or `init()`, not in a reactive expression.
