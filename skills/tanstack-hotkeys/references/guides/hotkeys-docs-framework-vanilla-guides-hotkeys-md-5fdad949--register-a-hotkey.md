# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register a hotkey

Pass a hotkey and a callback to `register`:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const handle = getHotkeyManager().register('Mod+S', () => saveDocument())
```

The registration stays active until you call `handle.unregister()`. Unregister it when the UI it belongs to goes away.

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding. TypeScript types `context` from the hotkey you pass, so a chord's callback can read `context.parsedChord`:

```ts
getHotkeyManager().register('Mod+S', (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
})
```

When you write the callback separately, type `context` as `HotkeyChordCallbackContext` for a chord or `HotkeySequenceCallbackContext` for a sequence.

### Change a registration later

The manager reads the hotkey and options once, when you call `register`. Use the handle to change the registration afterward:

```ts
const handle = getHotkeyManager().register('Mod+S', () => saveDocument())

handle.setOptions({ preventDefault: false }) // Merges into the existing options
handle.callback = () => saveDraft() // Replaces the callback in place
handle.trigger() // Runs the callback now, as a command palette entry would
handle.unregister() // Removes the registration
```

The handle has these members:

- `callback`: the function that runs. Assign a new one to replace it without registering again.
- `setOptions(options)`: merges new options into the registration. Listeners and sequence progress stay in place.
- `trigger(event?)`: runs the callback without a key press and returns whether it ran. It checks only `enabled`, not scopes or focus.
- `unregister()`: removes the registration.
- `id`: the registration's ID, as it appears in `manager.registrations`.
- `isActive`: `true` while the registration exists, and `false` after `unregister()` or when nothing was registered.

To use a different hotkey, call `unregister()` and register the new one. `setOptions` does not move a registration to another `target`, so do the same to change the target.

### Optional hotkeys

`register` needs a hotkey. When a binding is optional, such as a shortcut a user can clear in settings, check it before you register:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'
import type { Hotkey } from '@tanstack/hotkeys'

function registerSave(binding: Hotkey | null) {
  return binding ? getHotkeyManager().register(binding, () => save()) : null
}
```

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep it registered and set `enabled: false` instead.
