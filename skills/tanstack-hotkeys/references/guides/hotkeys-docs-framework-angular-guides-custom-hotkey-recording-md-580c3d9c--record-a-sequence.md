# Custom Hotkey Recording — Record a sequence

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-custom-hotkey-recording-md-580c3d9c.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Record a sequence

Set `maxSteps: Infinity` to capture multi-step sequences. Each chord appends to `steps`, and the recording commits when the user presses `Enter` (or stops typing for `idleTimeoutMs`, if configured):

```ts
@Component({
  selector: 'app-sequence-recorder',
  template: `
    <button
      (click)="
        recorder.isRecording()
          ? recorder.cancelRecording()
          : recorder.startRecording()
      "
    >
      {{
        recorder.isRecording()
          ? formatForDisplay(recorder.steps()) || 'Press chords, then Enter...'
          : recorder.recordedHotkey()
            ? formatForDisplay(recorder.recordedHotkey()!)
            : 'Click to record'
      }}
    </button>
  `,
})
export class SequenceRecorderComponent {
  readonly formatForDisplay = injectFormatForDisplay()
  readonly recorder = injectHotkeyRecorder({
    maxSteps: Infinity,
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // 'Mod+S' or ['G', 'G']
  })
}
```

If the user commits after a single chord, the recorder simplifies it to a chord string rather than a one-element array. With `maxSteps: Infinity`, `onRecord` and `validate` receive a `Hotkey` (`HotkeyChord | HotkeySequence`).
