# Custom Hotkey Recording — Record a chord

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-custom-hotkey-recording-md-580c3d9c.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Record a chord

```ts
import { Component } from '@angular/core'
import {
  injectFormatForDisplay,
  injectHotkeyRecorder,
} from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-shortcut-recorder',
  template: `
    <div>
      <button (click)="recorder.startRecording()">
        {{
          recorder.isRecording()
            ? 'Press a key combination...'
            : recorder.recordedHotkey()
              ? formatForDisplay(recorder.recordedHotkey()!)
              : 'Click to record'
        }}
      </button>
      @if (recorder.isRecording()) {
        <button (click)="recorder.cancelRecording()">Cancel</button>
      }
    </div>
  `,
})
export class ShortcutRecorderComponent {
  readonly formatForDisplay = injectFormatForDisplay()
  readonly recorder = injectHotkeyRecorder({
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // e.g. 'Mod+Shift+S'
  })
}
```

With the default `recordBy: 'auto'`, the recorder outputs portable hotkey strings just like you write by hand: `Mod+S` for Command+S on macOS or Control+S on Windows and Linux, `?` for `Shift+/`, and `Mod+1` for AZERTY `Ctrl+&`. When a browser reports characters inconsistently across platforms (such as macOS `Option+/` or non-Latin layouts), it falls back to physical bracketed codes (`Alt+[Slash]`) so the saved shortcut still fires reliably.

You can switch modes when your app needs different behavior: pass `recordBy: 'code'` to always record physical positions (ideal for games) or `recordBy: 'key'` to always record typed characters. Options also accept a getter (`injectHotkeyRecorder(() => ({ recordBy: this.mode(), onRecord }))`) so the recorder follows signals.

`injectHotkeyRecorder` returns state signals and control methods:

| Member | Description |
| --- | --- |
| `isRecording()` | Whether the recorder is currently listening |
| `steps()` | Chords captured so far while recording a sequence |
| `recordedHotkey()` | Last committed hotkey. It is `null` while recording, after a stop or clear, and after a cancelled recording |
| `startRecording()` | Starts listening |
| `stopRecording()` | Stops listening without calling `onRecord` or `onCancel` |
| `cancelRecording()` | Stops listening and calls `onCancel` |
| `commitRecording()` | Commits the current `steps` immediately |
