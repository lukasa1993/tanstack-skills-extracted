# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register a hotkey

Pass a hotkey and a callback to `createHotkey` in a component's `<script>`:

```svelte
<script lang="ts">
  import { createHotkey } from '@tanstack/svelte-hotkeys'

  createHotkey('Mod+S', () => saveDocument())
</script>

<textarea></textarea>
```

Because `<script>` runs once and callbacks read reactive `$state` and `$props` at call time, your handler always sees the latest values:

```svelte
<script lang="ts">
  import { createHotkey } from '@tanstack/svelte-hotkeys'

  let count = $state(0)

  // Always logs the latest count
  createHotkey('Mod+Shift+C', () => console.log(count))
</script>

<button onclick={() => count++}>Count: {count}</button>
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding:

```ts
createHotkey('Mod+S', (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
})
```

Both the hotkey and its options can react to state. Pass them as getters (`() => ...`), and `createHotkey` tracks any reactive values read inside. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it. That makes wiring dynamic bindings from user settings or [App (Global) Hotkeys](./hotkeys-docs-framework-svelte-guides-app-hotkeys-md-bdf9b10d.md#source-hotkeys-docs-framework-svelte-guides-app-hotkeys-md) straightforward:

```svelte
<script lang="ts">
  import { createHotkey } from '@tanstack/svelte-hotkeys'
  import type { Hotkey } from '@tanstack/svelte-hotkeys'

  let { saveHotkey, readOnly }: { saveHotkey: Hotkey; readOnly: boolean } =
    $props()

  createHotkey(
    () => saveHotkey,
    () => save(),
    () => ({ enabled: !readOnly }),
  )
</script>
```

A plain options object such as `{ enabled: !readOnly }` is read once when `<script>` runs and will not update. Wrap reactive values in a getter function (or an object with `get` properties such as `{ get enabled() { return !readOnly } }`).

### Optional hotkeys

Passing `undefined`, `null`, or `''` registers nothing, which works well for components with optional shortcut props. Switching to a falsy value unregisters the hotkey and hides any hints; passing a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey string defined and pass `enabled: false` instead.
