# Hotkeys — Options and shared defaults

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Options and shared defaults

Pass an options object (or a getter returning one) as the third argument to `createHotkey`:

```ts
// Send with Enter from the message box. Shift+Enter still adds a line.
this.hotkeys.createHotkey('Enter', () => send(), () => ({
  target: this.$refs.messageBox,
}))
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
| `scope` | `'global'` | The [scope](./hotkeys-docs-framework-alpine-guides-hotkey-manager-md-37a873d6.md#source-hotkeys-docs-framework-alpine-guides-hotkey-manager-md) this hotkey belongs to. |
| `platform` | Detected | Override `'mac'`, `'windows'`, or `'linux'` for `Mod` resolution (useful in tests). |
| `meta` | None | Arbitrary metadata (`name`, `description`, `group`, or custom fields). See [Attach custom metadata with `meta`](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#attach-custom-metadata-with-meta). |

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for why each default behaves the way it does, and [`AlpineHotkeyCommonOptions`](https://github.com/TanStack/hotkeys/blob/406dba96f729d0d8b4f022aa90de7b707228425c/docs/framework/alpine/reference/type-aliases/AlpineHotkeyCommonOptions.md) for full type definitions. TypeScript enforces `requireReset` (chords only) and `timeout` (sequences only) per `createHotkey` call; if a hotkey's kind is only known at runtime, only shared options are accepted.

### Set shared defaults with `createHotkeysScope`

Because Alpine has no provider component, pass shared defaults to `createHotkeysScope` and reuse that options object across components. Call-level options always win over owner defaults:

```ts
const hotkeyDefaults = { hotkey: { requireReset: true, timeout: 1500 } }

Alpine.data('editor', () => ({
  hotkeys: createHotkeysScope(hotkeyDefaults),
  // ...
}))
```

In shared defaults (and shared `createHotkeys` options), `requireReset` applies only to chords and `timeout` applies only to sequences.
