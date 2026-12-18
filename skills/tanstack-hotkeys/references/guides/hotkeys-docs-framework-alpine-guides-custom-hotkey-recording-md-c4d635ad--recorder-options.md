# Custom Hotkey Recording — Recorder options

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Recorder options

| Option | Default | Description |
| --- | --- | --- |
| `onRecord` | Required | Called with `(hotkey, context)` when committed |
| `onCancel` | None | Called on `Escape`, `Tab`, `Shift+Tab`, window blur, or `cancelRecording()` |
| `cancelOnBlur` | `true` | Cancels when the window loses focus |
| `target` | `window` | Window or document to listen on |
| `onClear` | None | Called when `Backspace` or `Delete` is pressed with no recorded steps |
| `maxSteps` | `1` | `1` for chords, `Infinity` for sequences |
| `commitKeys` | `'enter'` | With `maxSteps: Infinity`, whether `Enter` commits (`'enter'`) or records (`'none'`) |
| `idleTimeoutMs` | None | With `maxSteps: Infinity`, auto-commits after idle ms following the first chord |
| `recordBy` | `'auto'` | `'auto'` (portable names with physical fallbacks), `'code'` (physical), or `'key'` (typed char) |
| `ignoreInputs` | `true` | Lets typing in text fields pass through while recording |
| `recordTab` | `false` | Records `Tab` and `Shift+Tab` instead of cancelling |
| `validate` | None | Custom validator returning `true`, `false`, or an error message |
| `detectConflicts` | `false` | Rejects conflicts with mounted registrations |
| `onReject` | None | Called with `{ reason, hotkey?, conflicts?, message? }` when rejected |
| `platform` | Detected | Override `'mac'`, `'windows'`, or `'linux'` for `Mod` output |

Set defaults for all recorders on an owner via `createHotkeysScope({ hotkeyRecorder: { idleTimeoutMs: 2000 } })`. See [`createHotkeyRecorder`](https://github.com/TanStack/hotkeys/blob/bb097e91c5d9b62346f41a96785246d232c148d9/docs/framework/alpine/reference/functions/createHotkeyRecorder.md) for full type definitions.

Try the [createHotkeyRecorder example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/alpine/createHotkeyRecorder) or [sequences recorder example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/alpine/createHotkeyRecorder-sequences).
