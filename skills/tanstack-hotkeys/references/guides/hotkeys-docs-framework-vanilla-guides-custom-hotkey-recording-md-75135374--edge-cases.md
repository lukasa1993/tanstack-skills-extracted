# Custom Hotkey Recording — Edge cases

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Edge cases

### Cancel when clicking outside the recorder

Clicking elsewhere on the same page does not cancel automatically because the recorder does not know which DOM element represents your UI. Listen for `pointerdown` while recording instead of relying on button `blur` (Safari and Firefox on macOS do not focus buttons on click):

```ts
const container = document.querySelector<HTMLElement>('#shortcut-editor')!

const onPointerDown = (event: PointerEvent) => {
  if (!event.composedPath().includes(container)) recorder.cancel()
}

recorder.store.subscribe(() => {
  if (recorder.store.state.isRecording) {
    document.addEventListener('pointerdown', onPointerDown, true)
  } else {
    document.removeEventListener('pointerdown', onPointerDown, true)
  }
})
```

`event.composedPath()` includes elements inside shadow roots, so the check also works when the recorder UI lives in a web component.

### Show held modifiers while recording

To preview modifiers as the user holds them before pressing the final key, filter the held modifier keys from `getKeyStateTracker().store.state.heldKeys` (see [Held Keys](./hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md-70730f37.md#source-hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md)), join them with `+`, and pass `parseHotkey(joined)` to `formatForDisplay`:

```ts
import {
  MODIFIER_KEYS,
  formatForDisplay,
  getKeyStateTracker,
  parseHotkey,
} from '@tanstack/hotkeys'

const preview = document.querySelector('#held-modifiers')!
const tracker = getKeyStateTracker()

tracker.store.subscribe(() => {
  const modifiers = tracker.store.state.heldKeys.filter((key) =>
    MODIFIER_KEYS.has(key),
  )
  preview.textContent = modifiers.length
    ? formatForDisplay(parseHotkey(modifiers.join('+')))
    : ''
})
```

`parseHotkey` accepts any string, and the formatter lists the modifiers in canonical order (`⌃ ⌥ ⇧ ⌘` on macOS, `Ctrl+Alt+Shift+Win` on Windows, `Ctrl+Alt+Shift+Super` on Linux).

### Record inside another window

To record inside a secondary window (such as a popup or Picture-in-Picture window), pass that `window` or its `document` as `target`. The recorder reads `target` when recording starts and cancels if that window loses focus or closes.
