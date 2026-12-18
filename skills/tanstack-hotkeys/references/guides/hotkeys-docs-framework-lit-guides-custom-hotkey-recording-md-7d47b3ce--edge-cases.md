# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click). Check `event.composedPath()` because `document` sees a click inside a Lit shadow root as targeting the host element:

```ts
private onPointerDown = (event: PointerEvent) => {
  if (!event.composedPath().includes(this)) this.recorder.cancelRecording()
}

private listeningIn: Document | null = null

private stopListening() {
  this.listeningIn?.removeEventListener('pointerdown', this.onPointerDown, true)
  this.listeningIn = null
}

updated() {
  if (!this.recorder.isRecording) return this.stopListening()
  if (this.listeningIn) return
  this.listeningIn = this.ownerDocument
  this.listeningIn.addEventListener('pointerdown', this.onPointerDown, true)
}

disconnectedCallback() {
  super.disconnectedCallback()
  this.stopListening()
}
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-lit-guides-held-key-state-helpers-md-613e44c6.md#source-hotkeys-docs-framework-lit-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `this.formatForDisplay.format(...)`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
