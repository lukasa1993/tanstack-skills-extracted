# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording with an element modifier instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```gts
import { modifier } from 'ember-modifier'

export default class ShortcutRecorder extends Component {
  recorder = useHotkeyRecorder(this, { onRecord })

  // Passing isRecording as an argument reruns the modifier when recording toggles
  cancelOnPointerDownOutside = modifier(
    (element: HTMLElement, [isRecording]: [boolean]) => {
      if (!isRecording) return
      const onPointerDown = (event: PointerEvent) => {
        if (!element.contains(event.target as Node)) {
          this.recorder.cancelRecording()
        }
      }
      // Listen on the button's document (which can be a Picture-in-Picture window)
      const doc = element.ownerDocument
      doc.addEventListener('pointerdown', onPointerDown, true)
      return () => doc.removeEventListener('pointerdown', onPointerDown, true)
    },
  )

  <template>
    <div {{this.cancelOnPointerDownOutside this.recorder.isRecording}}>
      <button type="button" {{on 'click' this.recorder.startRecording}}>
        {{this.label}}
      </button>
    </div>
  </template>
}
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-ember-guides-held-key-state-helpers-md-100a9cec.md#source-hotkeys-docs-framework-ember-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
