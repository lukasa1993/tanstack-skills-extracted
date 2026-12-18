# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register a hotkey

Pass a hotkey and a callback to `createHotkey`:

```tsx
import { createHotkey } from '@tanstack/solid-hotkeys'

function Editor() {
  createHotkey('Mod+S', () => saveDocument())

  return <textarea />
}
```

Solid runs a component once, and callbacks read signals and props when triggered, so your handler always sees current values:

```tsx
import { createSignal } from 'solid-js'

function Counter() {
  const [count, setCount] = createSignal(0)

  // Always logs the current count
  createHotkey('Mod+Shift+C', () => console.log(count()))

  return <button onClick={() => setCount(count() + 1)}>Count: {count()}</button>
}
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding:

```tsx
createHotkey('Mod+S', (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
})
```

Both the hotkey and its options can react to signals and props by passing accessor functions. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it. That makes wiring dynamic bindings from user settings or [App (Global) Hotkeys](./hotkeys-docs-framework-solid-guides-app-hotkeys-md-acd9069d.md#source-hotkeys-docs-framework-solid-guides-app-hotkeys-md) straightforward:

```tsx
function Editor(props: EditorProps) {
  createHotkey(
    () => props.saveHotkey,
    () => save(),
    () => ({ enabled: !props.readOnly }),
  )

  return <textarea />
}
```

A plain options object is evaluated once when the component runs, so `{ enabled: !props.readOnly }` keeps its initial value. Pass an accessor `() => ({ enabled: !props.readOnly })` or an object with getters (`{ get enabled() { return !props.readOnly } }`) whenever options depend on reactive state.

### Optional hotkeys

Passing `undefined`, `null`, or `''` registers nothing, which works well for components with optional shortcut props. Switching to a falsy value unregisters the hotkey and hides any hints; passing a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey string defined and pass `enabled: false` instead.

### Register after an `await`

A hotkey unregisters when the component or reactive owner that created it is disposed. Solid tracks that owner synchronously while the component runs, so call `createHotkey` directly in the component body rather than after an `await` or inside a timer.

When a shortcut depends on data that loads asynchronously, register it immediately, read the loaded value inside the callback, and keep `enabled` false until the data is ready:

```tsx
import { createSignal } from 'solid-js'
import { createHotkey } from '@tanstack/solid-hotkeys'

function Editor() {
  const [commands, setCommands] = createSignal<Commands>()
  loadCommands().then(setCommands)

  createHotkey(
    'Mod+S',
    () => commands()?.save(),
    () => ({ enabled: !!commands() }),
  )

  return <textarea />
}
```

If you must register a hotkey asynchronously, capture `getOwner()` synchronously during setup and call `createHotkey` inside `runWithOwner` (skipping the call if the owner was already disposed).
