# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register a hotkey

Create an owner with `createHotkeysScope`, register hotkeys in `init()`, and destroy the owner in `destroy()`:

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope } from '@tanstack/alpine-hotkeys'

Alpine.data('editor', () => ({
  hotkeys: createHotkeysScope(),
  init() {
    this.hotkeys.createHotkey('Mod+S', () => saveDocument())
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

Destroying the owner unregisters every hotkey it created. Note that `createHotkeysScope` only creates an owner for registrations and effects; it does not create or activate a hotkey scope.

A callback defined in `init()` reads live Alpine component state through `this`, so your handler always sees current values:

```ts
Alpine.data('counter', () => ({
  count: 0,
  hotkeys: createHotkeysScope(),
  init() {
    // Always logs the latest count
    this.hotkeys.createHotkey('Mod+Shift+C', () => console.log(this.count))
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding:

```ts
this.hotkeys.createHotkey('Mod+S', (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
})
```

Both the hotkey and its options can follow Alpine state when passed as getters. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it. That makes wiring dynamic bindings from user settings or [App (Global) Hotkeys](./hotkeys-docs-framework-alpine-guides-app-hotkeys-md-06d36fd9.md#source-hotkeys-docs-framework-alpine-guides-app-hotkeys-md) straightforward:

```ts
this.hotkeys.createHotkey(
  () => this.saveHotkey,
  () => save(),
  () => ({ enabled: !this.readOnly }),
)
```

A plain options object is read only once when `init()` runs, so wrap reactive values like `this.readOnly` in a getter (`() => ({ enabled: !this.readOnly })`).

### Registering from markup with `$hotkeys` or `x-hotkey`

With `hotkeysPlugin` installed, you can call the same methods on the element-scoped `$hotkeys` magic inside `x-init`:

```html
<div x-data="{ count: 0 }" x-init="$hotkeys.createHotkey('Mod+S', () => count++)">
  Saved <span x-text="count"></span> times
</div>
```

For a fixed hotkey with default options, the separate `hotkeyDirective` plugin offers a shorter syntax (`x-hotkey.mod.s="count++"`) that also stays clean across Livewire and `Alpine.morph` updates. See [Use the `x-hotkey` directive](./hotkeys-docs-framework-alpine-quick-start-md-3845b066.md#source-hotkeys-docs-framework-alpine-quick-start-md) and [Use the `$hotkeys` magic](./hotkeys-docs-framework-alpine-quick-start-md-3845b066.md#source-hotkeys-docs-framework-alpine-quick-start-md). The rest of this guide uses an owner from `createHotkeysScope`.

### Optional hotkeys

Passing `undefined`, `null`, or `''` registers nothing, which works well for components with optional shortcuts. Switching a getter to a falsy value unregisters the hotkey and hides any hints; returning a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey string defined and pass `enabled: false` instead.
