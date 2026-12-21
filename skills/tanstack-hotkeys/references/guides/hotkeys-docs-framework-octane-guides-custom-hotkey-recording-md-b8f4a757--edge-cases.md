# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-octane-guides-custom-hotkey-recording-md-b8f4a757.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```tsx
import { useEffect, useRef } from 'octane'

const ref = useRef<HTMLButtonElement | null>(null) // Attach to the recorder button: <button ref={ref}>

useEffect(() => {
  if (!recorder.isRecording) return
  const onPointerDown = (event: PointerEvent) => {
    if (!ref.current?.contains(event.target as Node)) recorder.cancelRecording()
  }
  const doc = ref.current?.ownerDocument ?? document
  doc.addEventListener('pointerdown', onPointerDown, true)
  return () => doc.removeEventListener('pointerdown', onPointerDown, true)
}, [recorder.isRecording, recorder.cancelRecording])
```

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter held modifier keys from [Held Keys](./hotkeys-docs-framework-octane-guides-held-key-state-helpers-md-8f82c6a9.md#source-hotkeys-docs-framework-octane-guides-held-key-state-helpers-md), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`. `parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
