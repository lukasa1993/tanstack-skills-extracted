# Custom Hotkey Recording — Recorder options

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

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

Set defaults for all recorders via `HotkeysProvider` using `defaultOptions.hotkeyRecorder`. See [Set default options](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md) and [`createHotkeyRecorder`](https://github.com/TanStack/hotkeys/blob/406dba96f729d0d8b4f022aa90de7b707228425c/docs/framework/svelte/reference/functions/createHotkeyRecorder.md).

Try the [create-hotkey-recorder example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/svelte/create-hotkey-recorder) or [sequences recorder example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/svelte/create-hotkey-recorder-sequences).
