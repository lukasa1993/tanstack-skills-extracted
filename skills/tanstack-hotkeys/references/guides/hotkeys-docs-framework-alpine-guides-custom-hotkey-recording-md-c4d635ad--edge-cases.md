# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Use Alpine's `.outside` modifier on `pointerdown` instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```html
<div
  x-data="shortcutRecorder"
  @pointerdown.outside.capture="recorder.isRecording && recorder.cancelRecording()"
>
  <button type="button" @click="recorder.startRecording()" x-text="label"></button>
</div>
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-alpine-guides-held-key-state-helpers-md-45f4cbc6.md#source-hotkeys-docs-framework-alpine-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
