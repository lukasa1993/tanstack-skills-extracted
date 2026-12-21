# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register multiple hotkeys

Use `useHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one call:

```tsx
import { useHotkeys } from '@tanstack/octane-hotkeys'

function Editor() @{
  useHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
    { hotkey: ['G', 'G'], callback: () => scrollToTop(), options: { timeout: 500 } },
  ])

  <textarea />
}
```

Chords and sequences can share the same array. Inside `useHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```tsx
useHotkeys([
  {
    hotkey: 'Mod+S',
    callback: (event, context) => {
      if (context.kind === 'chord') console.log(context.parsedChord.modifiers)
    },
  },
])
```

### Share options across the list

Pass shared options as the second argument. Options merge in layers: provider defaults first, then shared `useHotkeys` options, then per-item options:

```tsx
import { useRef } from 'octane'

function RichTextEditor() @{
  const editorRef = useRef<HTMLDivElement | null>(null)

  useHotkeys(
    [
      { hotkey: 'Mod+B', callback: () => toggleBold() },
      { hotkey: 'Mod+I', callback: () => toggleItalic() },
      { hotkey: 'Mod+Z', callback: () => undo(), options: { enabled: canUndo } },
    ],
    { target: editorRef },
  )

  <div ref={editorRef} contentEditable />
}
```

### Build the list from dynamic data

Because Octane hooks cannot be called inside loops, `useHotkeys` is the right tool whenever your shortcuts come from props or state:

```tsx
function MenuShortcuts({ items }: { items: Array<MenuItem> }) @{
  useHotkeys(
    items.map((item) => ({
      hotkey: item.shortcut,
      callback: item.action,
      options: { enabled: item.enabled },
    })),
  )

  <menu>...</menu>
}
```

`useHotkeys` diffs the array by index and hotkey between renders, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because a `useHotkeys([...])` array can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```tsx
import { defineHotkey, useHotkeys } from '@tanstack/octane-hotkeys'

const redo = defineHotkey({
  hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
  callback: (event, context) => console.log(context.parsedChord.modifiers),
  options: { requireReset: true }, // `timeout` here would be a type error
})

function Editor() @{
  useHotkeys([
    redo,
    defineHotkey({
      hotkey: ['G', 'G'],
      callback: (event, context) => console.log(context.parsedSequence.length),
      options: { timeout: 500 }, // `requireReset` here would be a type error
    }),
    { hotkey: 'Mod+S', callback: () => save() },
  ])

  <textarea />
}
```

`defineHotkey` returns the definition unchanged at runtime, and you can mix it freely with plain objects in the same array.
