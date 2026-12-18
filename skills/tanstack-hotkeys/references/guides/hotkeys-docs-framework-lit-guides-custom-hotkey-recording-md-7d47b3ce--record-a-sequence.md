# Custom Hotkey Recording — Record a sequence

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Record a sequence

Set `maxSteps: Infinity` to capture multi-step sequences. Each chord appends to `steps`, and the recording commits when the user presses `Enter` (or stops typing for `idleTimeoutMs`, if configured):

```ts
@customElement('sequence-recorder')
class SequenceRecorder extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)
  private recorder = new HotkeyRecorderController(this, {
    maxSteps: Infinity,
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // 'Mod+S' or ['G', 'G']
  })

  render() {
    const { isRecording, steps, recordedHotkey } = this.recorder
    return html`
      <button
        @click=${() =>
          isRecording
            ? this.recorder.cancelRecording()
            : this.recorder.startRecording()}
      >
        ${isRecording
          ? this.formatForDisplay.format(steps) || 'Press chords, then Enter...'
          : recordedHotkey
            ? this.formatForDisplay.format(recordedHotkey)
            : 'Click to record'}
      </button>
    `
  }
}
```

If the user commits after a single chord, the recorder simplifies it to a chord string rather than a one-element array. With `maxSteps: Infinity`, `onRecord` and `validate` receive a `Hotkey` (`HotkeyChord | HotkeySequence`).
