# Hotkeys — Hotkey options

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Hotkey options

Pass an options object as the third argument to `register`:

```ts
// Toggle once per press, not again and again while the keys are held
manager.register('Mod+B', () => toggleSidebar(), { requireReset: true })
```

| Option | Default | Description |
| --- | --- | --- |
| `enabled` | `true` | Whether the hotkey fires. Accepts a boolean or a getter function. |
| `target` | `document` | Element, `document`, or `window` where the hotkey listens. |
| `preventDefault` | `true` | Prevents the browser's default action. `'always'` keeps blocking while disabled or suspended. |
| `stopPropagation` | `true` | Stops the event from reaching outer listeners. |
| `ignoreInputs` | `'auto'` | Protects text fields and interactive controls. See [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md). |
| `ignoreDefaultPrevented` | `false` | Skips events already prevented by another listener. See [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md). |
| `eventType` | `'keydown'` | Fires on `'keydown'` or `'keyup'`. |
| `capture` | `false` | Runs in the capture phase before widget handlers inside `target`. |
| `requireReset` | `false` | Chords only. Fires once per press instead of repeating while held. |
| `timeout` | `1000` | Sequences only. Milliseconds allowed between steps. |
| `conflictBehavior` | `'warn'` | How duplicate registrations are handled (`'warn'`, `'error'`, or `'allow'`). |
| `scope` | `'global'` | The [scope](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md) this hotkey belongs to. |
| `platform` | Detected | Override `'mac'`, `'windows'`, or `'linux'` for `Mod` resolution (useful in tests and SSR). |
| `meta` | None | Arbitrary metadata (`name`, `description`, `group`, or custom fields). See [Attach custom metadata with `meta`](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#attach-custom-metadata-with-meta). |

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for why each default behaves the way it does, and [`HotkeyOptions`](https://github.com/TanStack/hotkeys/blob/406dba96f729d0d8b4f022aa90de7b707228425c/docs/reference/interfaces/HotkeyOptions.md) for full type definitions. TypeScript enforces `requireReset` (chords only) and `timeout` (sequences only) per `register` call. For a hotkey typed as `Hotkey`, whose kind is known only at runtime, TypeScript accepts both and each applies to its own kind. `context` is then either kind, so check `context.kind` before reading `context.parsedChord`.

There are no app-wide default options. Pass options to each hotkey, or reuse a shared options object (see [Share options across hotkeys](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#share-options-across-hotkeys)).
