# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-custom-hotkey-recording-md-580c3d9c.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```ts
export class ShortcutRecorderComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)
  readonly recorder = injectHotkeyRecorder({
    onRecord: (hotkey) => this.saveHotkey(hotkey),
  })

  constructor() {
    effect((onCleanup) => {
      if (!this.recorder.isRecording()) return
      const onPointerDown = (event: PointerEvent) => {
        if (!this.host.nativeElement.contains(event.target as Node)) {
          this.recorder.cancelRecording()
        }
      }
      const doc = this.host.nativeElement.ownerDocument
      doc.addEventListener('pointerdown', onPointerDown, true)
      onCleanup(() => doc.removeEventListener('pointerdown', onPointerDown, true))
    })
  }
}
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-angular-guides-held-key-state-helpers-md-6b5f521d.md#source-hotkeys-docs-framework-angular-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
