# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register multiple hotkeys

Call `register` once for each hotkey, and keep the handles in an array so you can remove them together:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

const handles = [
  manager.register('Mod+S', () => save()),
  manager.register('Mod+Enter', () => publish()),
  manager.register('Mod+D', () => duplicate()),
  manager.register(['G', 'G'], () => scrollToTop(), { timeout: 500 }),
]

// When the editor closes
handles.forEach((handle) => handle.unregister())
```

Chords and sequences can be registered side by side.

### Share options across hotkeys

Keep options shared by several hotkeys in one typed object and pass or spread it on each hotkey:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'
import type { HotkeyChordOptions } from '@tanstack/hotkeys'

const manager = getHotkeyManager()
const editor = document.querySelector<HTMLElement>('#editor')
const editorOptions: HotkeyChordOptions = { target: editor, requireReset: true }

const handles = [
  manager.register('Mod+B', () => toggleBold(), editorOptions),
  manager.register('Mod+I', () => toggleItalic(), editorOptions),
  manager.register('Mod+U', () => toggleUnderline(), {
    ...editorOptions,
    meta: { name: 'Underline' },
  }),
]
```

Type a shared object as `HotkeyChordOptions` for chords, `HotkeySequenceOptions` for sequences, or `HotkeyOptions` when it is used with both.

### Build hotkeys from dynamic data

When the list of shortcuts changes at runtime, keep the handles in a `Map` keyed by your own IDs. Unregister the old handle before you register a replacement:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'
import type { Hotkey, HotkeyRegistrationHandle } from '@tanstack/hotkeys'

const tools = new Map<string, HotkeyRegistrationHandle>()

function addTool(id: string, binding: Hotkey, run: () => void) {
  removeTool(id)
  tools.set(id, getHotkeyManager().register(binding, run))
}

function removeTool(id: string) {
  tools.get(id)?.unregister()
  tools.delete(id)
}
```
