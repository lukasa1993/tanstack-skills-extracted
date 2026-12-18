# Custom Hotkey Recording — Keys the recorder handles

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-custom-hotkey-recording-md-580c3d9c.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Keys the recorder handles

| Key | Behavior while recording |
| --- | --- |
| Standalone modifier (`Shift`, `Control`, `Alt`, `Meta`) | Waits for a non-modifier key |
| Key press (with or without modifiers) | Captures a chord (`Mod+S`, `F1`) |
| `Enter` | Commits a sequence. With `maxSteps: 1` or `commitKeys: 'none'`, records `Enter` instead. |
| `Escape` | Cancels recording and calls `onCancel`. Modified Escape (such as `Shift+Escape`) records as a shortcut. |
| `Tab` or `Shift+Tab` (without `Control`, `Alt`, or `Meta`) | Cancels and moves focus normally so keyboard users are never trapped. In a text field, `Tab` moves focus without cancelling. Set `recordTab: true` to record `Tab` instead (and tell users to press Escape to cancel). |
| `Backspace` or `Delete` (no modifiers) | Removes the last sequence step, or stops and calls `onClear` when empty |

A few built-in safeguards keep recording predictable:

- **Window blur cancels.** Switching apps or tabs, clicking into an iframe, or triggering an OS shortcut cancels recording and calls `onCancel` so the first key pressed upon returning is not captured by mistake. Set `cancelOnBlur: false` to keep recording across focus changes.
- **Auto-repeat, IME, and text fields.** Key repeats and IME compositions never add steps. Typing inside other text inputs passes through while recording (`Escape` alone still cancels), unless you pass `ignoreInputs: false`.
- **Browser and OS chords.** Shortcuts intercepted before they reach the page (such as `Mod+W`, `Mod+T`, `Mod+N`, or `Command+Tab`) never reach the recorder, so consider noting them next to your shortcut input.
- **Clearing is up to you.** `onClear` does not delete state on its own; decide in your callback whether clearing unbinds the shortcut (`null`) or restores the default.
