# Custom Hotkey Recording — Record a chord

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Record a chord

```ts
import { LitElement, html, nothing } from 'lit'
import { customElement } from 'lit/decorators.js'
import {
  FormatForDisplayController,
  HotkeyRecorderController,
} from '@tanstack/lit-hotkeys'

@customElement('shortcut-recorder')
class ShortcutRecorder extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)
  private recorder = new HotkeyRecorderController(this, {
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // e.g. 'Mod+Shift+S'
  })

  render() {
    const { isRecording, recordedHotkey } = this.recorder
    return html`
      <div>
        <button @click=${() => this.recorder.startRecording()}>
          ${isRecording
            ? 'Press a key combination...'
            : recordedHotkey
              ? this.formatForDisplay.format(recordedHotkey)
              : 'Click to record'}
        </button>
        ${isRecording
          ? html`<button @click=${() => this.recorder.cancelRecording()}>
              Cancel
            </button>`
          : nothing}
      </div>
    `
  }
}
```

With the default `recordBy: 'auto'`, the recorder outputs portable hotkey strings just like you write by hand: `Mod+S` for Command+S on macOS or Control+S on Windows and Linux, `?` for `Shift+/`, and `Mod+1` for AZERTY `Ctrl+&`. When a browser reports characters inconsistently across platforms (such as macOS `Option+/` or non-Latin layouts), it falls back to physical bracketed codes (`Alt+[Slash]`) so the saved shortcut still fires reliably.

You can switch modes when your app needs different behavior: pass `recordBy: 'code'` to always record physical positions (ideal for games) or `recordBy: 'key'` to always record typed characters.

Options can also be passed as a getter function (for example `() => ({ recordBy: this.mode, onRecord })`), which the controller reads during recording.

| Property or method | Description |
| --- | --- |
| `isRecording` | Whether the recorder is currently listening |
| `steps` | Chords captured so far while recording a sequence |
| `recordedHotkey` | Last committed hotkey. It is `null` while recording, after a stop or clear, and after a cancelled recording |
| `startRecording()` | Starts listening |
| `stopRecording()` | Stops listening without calling `onRecord` or `onCancel` |
| `cancelRecording()` | Stops listening and calls `onCancel` |
| `commitRecording()` | Commits the current `steps` immediately |
