# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register a hotkey

Pass a hotkey and a callback to `useHotkey`:

```tsx
import { useHotkey } from '@tanstack/octane-hotkeys'

function Editor() @{
  useHotkey('Mod+S', () => saveDocument())

  <textarea />
}
```

Write hook calls in compiler-enabled `.tsrx` components. The Octane compiler gives each hook call site its own slot, so a hook can sit behind a condition, but not inside a plain JavaScript loop. To register a list, use [`useHotkeys`](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md#register-multiple-hotkeys).

The hook reads its latest callback and options after each commit, so your handler always sees fresh props and state without needing a dependency array or `useCallback`:

```tsx
import { useState } from 'octane'

function Counter() @{
  const [count, setCount] = useState(0)

  // Always logs the latest count
  useHotkey('Mod+Shift+C', () => console.log(count))

  <button onClick={() => setCount(count + 1)}>Count: {count}</button>
}
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding:

```tsx
useHotkey('Mod+S', (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
})
```

Both the hotkey and its options can change between renders. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it. That makes wiring dynamic bindings from user settings or [App (Global) Hotkeys](./hotkeys-docs-framework-octane-guides-app-hotkeys-md-ade4f49f.md#source-hotkeys-docs-framework-octane-guides-app-hotkeys-md) straightforward:

```tsx
function Editor({ saveHotkey, readOnly }: EditorProps) @{
  useHotkey(saveHotkey, () => save(), { enabled: !readOnly })

  <textarea />
}
```

### Optional hotkeys

Passing `undefined`, `null`, or `''` registers nothing, which works well for components with optional shortcut props. Switching to a falsy value unregisters the hotkey and hides any hints; passing a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey string defined and pass `enabled: false` instead.

### Custom hooks

Group hotkeys in a custom hook. The compiler gives each hook call its own slot only in modules it compiles:

- `.tsrx` and `.tsx` files.
- `.ts` and `.js` files that import a value from `octane`, such as `useState` (a type-only import does not count).
- `.ts` and `.js` files that start with `/** @jsxImportSource octane */`.

Calls from any other `.ts` or `.js` file get no slot of their own. In one component, all such calls to the same hook share one slot, even when they come from different custom hooks, so only the last call works. Add the pragma to every plain `.ts` or `.js` file with a custom hook:

```ts
/** @jsxImportSource octane */
import { useHotkey } from '@tanstack/octane-hotkeys'

export function useEditorShortcuts(editor: Editor) {
  useHotkey('Mod+B', () => editor.toggleBold())
  useHotkey('Mod+I', () => editor.toggleItalic())
}
```

Without the pragma, only `Mod+I` would register. The same happens when one component uses two such custom hooks that each call `useHotkey` once. To register a list in one call, use [`useHotkeys`](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md#register-multiple-hotkeys).
