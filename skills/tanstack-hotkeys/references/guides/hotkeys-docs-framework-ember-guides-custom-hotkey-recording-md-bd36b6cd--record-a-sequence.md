# Custom Hotkey Recording — Record a sequence

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Record a sequence

Set `maxSteps: Infinity` to capture multi-step sequences. Each chord appends to `steps`, and the recording commits when the user presses `Enter` (or stops typing for `idleTimeoutMs`, if configured):

```gts
export default class SequenceRecorder extends Component {
  formatForDisplay = useFormatForDisplay()
  recorder = useHotkeyRecorder(this, {
    maxSteps: Infinity,
    onRecord: (hotkey) => console.log('Recorded:', hotkey), // 'Mod+S' or ['G', 'G']
  })

  get label() {
    const { isRecording, steps, recordedHotkey } = this.recorder
    if (isRecording) {
      return this.formatForDisplay(steps) || 'Press chords, then Enter...'
    }
    return recordedHotkey
      ? this.formatForDisplay(recordedHotkey)
      : 'Click to record'
  }

  toggle = () => {
    if (this.recorder.isRecording) {
      this.recorder.cancelRecording()
    } else {
      this.recorder.startRecording()
    }
  }

  <template>
    <button type="button" {{on 'click' this.toggle}}>{{this.label}}</button>
  </template>
}
```

If the user commits after a single chord, the recorder simplifies it to a chord string rather than a one-element array. With `maxSteps: Infinity`, `onRecord` and `validate` receive a `Hotkey` (`HotkeyChord | HotkeySequence`).

Options can also be a getter function (such as `useHotkeyRecorder(this, () => ({ maxSteps: Infinity, recordBy: this.mode, onRecord }))`), which is read dynamically during recording and commit.
