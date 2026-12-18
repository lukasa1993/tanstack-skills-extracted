# Custom Hotkey Recording — Record a chord

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Record a chord

Pass the component (`this`) as the owner so the recorder cleans up automatically when the component is destroyed:

```gts
import Component from '@glimmer/component'
import { on } from '@ember/modifier'
import { useFormatForDisplay, useHotkeyRecorder } from '@tanstack/ember-hotkeys'

export default class ShortcutRecorder extends Component {
  formatForDisplay = useFormatForDisplay()
  recorder = useHotkeyRecorder(this, {
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // e.g. 'Mod+Shift+S'
  })

  get label() {
    const { isRecording, recordedHotkey } = this.recorder
    if (isRecording) return 'Press a key combination...'
    return recordedHotkey
      ? this.formatForDisplay(recordedHotkey)
      : 'Click to record'
  }

  <template>
    <div>
      <button type="button" {{on 'click' this.recorder.startRecording}}>
        {{this.label}}
      </button>
      {{#if this.recorder.isRecording}}
        <button type="button" {{on 'click' this.recorder.cancelRecording}}>
          Cancel
        </button>
      {{/if}}
    </div>
  </template>
}
```

With the default `recordBy: 'auto'`, the recorder outputs portable hotkey strings just like you write by hand: `Mod+S` for Command+S on macOS or Control+S on Windows and Linux, `?` for `Shift+/`, and `Mod+1` for AZERTY `Ctrl+&`. When a browser reports characters inconsistently across platforms (such as macOS `Option+/` or non-Latin layouts), it falls back to physical bracketed codes (`Alt+[Slash]`) so the saved shortcut still fires reliably.

You can switch modes when your app needs different behavior: pass `recordBy: 'code'` to always record physical positions (ideal for games) or `recordBy: 'key'` to always record typed characters.

The recorder's state properties are tracked getters:

| Property or method | Description |
| --- | --- |
| `isRecording` | Whether the recorder is currently listening |
| `steps` | Chords captured so far while recording a sequence |
| `recordedHotkey` | Last committed hotkey. It is `null` while recording, after a stop or clear, and after a cancelled recording |
| `startRecording()` | Starts listening |
| `stopRecording()` | Stops listening without calling `onRecord` or `onCancel` |
| `cancelRecording()` | Stops listening and calls `onCancel` |
| `commitRecording()` | Commits the current `steps` immediately |
