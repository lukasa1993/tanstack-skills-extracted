# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register multiple hotkeys

Use `createHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one call:

```tsx
import { createHotkeys } from '@tanstack/solid-hotkeys'

function Editor() {
  createHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
    { hotkey: ['G', 'G'], callback: () => scrollToTop(), options: { timeout: 500 } },
  ])

  return <textarea />
}
```

Chords and sequences can share the same array. Inside `createHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```tsx
createHotkeys([
  {
    hotkey: 'Mod+S',
    callback: (event, context) => {
      if (context.kind === 'chord') console.log(context.parsedChord.modifiers)
    },
  },
])
```

### Share options across the list

Pass shared options (or an accessor returning them) as the second argument. Options merge in layers: provider defaults first, then shared `createHotkeys` options, then per-item options:

```tsx
import { createSignal } from 'solid-js'

function RichTextEditor() {
  const [editor, setEditor] = createSignal<HTMLDivElement | null>(null)

  createHotkeys(
    [
      { hotkey: 'Mod+B', callback: () => toggleBold() },
      { hotkey: 'Mod+I', callback: () => toggleItalic() },
      {
        hotkey: 'Mod+Z',
        callback: () => undo(),
        options: { get enabled() { return canUndo() } },
      },
    ],
    () => ({ target: editor() }),
  )

  return <div ref={setEditor} contenteditable />
}
```

### Build the list from dynamic data

Because a Solid component runs once, a plain array never updates after registration. Pass an accessor whenever your shortcuts come from props, signals, or stores whose items can change:

```tsx
function MenuShortcuts(props: { items: Array<MenuItem> }) {
  createHotkeys(() =>
    props.items.map((item) => ({
      hotkey: item.shortcut,
      callback: item.action,
      options: { enabled: item.enabled },
    })),
  )

  return <menu>...</menu>
}
```

`createHotkeys` diffs the array by index and hotkey whenever the accessor re-runs, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because a `createHotkeys([...])` array can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```tsx
import { createHotkeys, defineHotkey } from '@tanstack/solid-hotkeys'

const redo = defineHotkey({
  hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
  callback: (event, context) => console.log(context.parsedChord.modifiers),
  options: { requireReset: true }, // `timeout` here would be a type error
})

function Editor() {
  createHotkeys([
    redo,
    defineHotkey({
      hotkey: ['G', 'G'],
      callback: (event, context) => console.log(context.parsedSequence.length),
      options: { timeout: 500 }, // `requireReset` here would be a type error
    }),
    { hotkey: 'Mod+S', callback: () => save() },
  ])

  return <textarea />
}
```

`defineHotkey` returns the definition unchanged at runtime, and you can mix it freely with plain objects in the same array. As in the array, its `hotkey` and `options` are plain values (not accessors); for a reactive list, wrap the whole array in an accessor passed to `createHotkeys`.
