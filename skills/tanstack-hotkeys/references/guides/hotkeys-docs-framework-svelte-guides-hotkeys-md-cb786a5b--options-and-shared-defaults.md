# Hotkeys — Options and shared defaults

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Options and shared defaults

Pass an options object (or a getter returning one) as the third argument to `createHotkey`:

```ts
// Toggle once per press, not again and again while the keys are held
createHotkey('Mod+B', () => toggleSidebar(), { requireReset: true })
```

| Option | Default | Description |
| --- | --- | --- |
| `enabled` | `true` | Whether the hotkey fires. Accepts a boolean or a getter function. |
| `target` | `document` | `document` or `window` where the hotkey listens. For elements, use `createHotkeyAttachment`. |
| `preventDefault` | `true` | Prevents the browser's default action. `'always'` keeps blocking while disabled or suspended. |
| `stopPropagation` | `true` | Stops the event from reaching outer listeners. |
| `ignoreInputs` | `'auto'` | Protects text fields and interactive controls. See [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md). |
| `ignoreDefaultPrevented` | `false` | Skips events already prevented by another listener. See [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md). |
| `eventType` | `'keydown'` | Fires on `'keydown'` or `'keyup'`. |
| `capture` | `false` | Runs in the capture phase before widget handlers inside `target`. |
| `requireReset` | `false` | Chords only. Fires once per press instead of repeating while held. |
| `timeout` | `1000` | Sequences only. Milliseconds allowed between steps. |
| `conflictBehavior` | `'warn'` | How duplicate registrations are handled (`'warn'`, `'error'`, or `'allow'`). |
| `scope` | Nearest provider | The [scope](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md) this hotkey belongs to. |
| `platform` | Detected | Override `'mac'`, `'windows'`, or `'linux'` for `Mod` resolution (useful in tests and SSR). |
| `meta` | None | Arbitrary metadata (`name`, `description`, `group`, or custom fields). See [Attach custom metadata with `meta`](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md#attach-custom-metadata-with-meta). |

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for why each default behaves the way it does, and [`CreateHotkeyOptions`](https://github.com/TanStack/hotkeys/blob/bb097e91c5d9b62346f41a96785246d232c148d9/docs/framework/svelte/reference/type-aliases/CreateHotkeyOptions.md) for full type definitions. TypeScript enforces `requireReset` (chords only) and `timeout` (sequences only) per `createHotkey` call; if a hotkey's kind is only known at runtime, only shared options are accepted.

### Set shared defaults with `HotkeysProvider`

To change defaults across your app or a subtree, pass `defaultOptions` to `HotkeysProvider`. Call-site options always win over provider defaults:

```svelte
<!-- App.svelte -->
<script lang="ts">
  import { HotkeysProvider } from '@tanstack/svelte-hotkeys'
  import Editor from './Editor.svelte'
</script>

<HotkeysProvider
  defaultOptions={{ hotkey: { requireReset: true, timeout: 1500 } }}
>
  <Editor />
</HotkeysProvider>
```

In shared defaults (and shared `createHotkeys` options), `requireReset` applies only to chords and `timeout` applies only to sequences. See [HotkeysProvider & Scopes](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md) for nested overrides.
