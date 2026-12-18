# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register multiple hotkeys

Use `createHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one call:

```ts
init() {
  this.hotkeys.createHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
    { hotkey: ['G', 'G'], callback: () => scrollToTop(), options: { timeout: 500 } },
  ])
},
```

Chords and sequences can share the same array. Inside `createHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```ts
this.hotkeys.createHotkeys([
  {
    hotkey: 'Mod+S',
    callback: (event, context) => {
      if (context.kind === 'chord') console.log(context.parsedChord.modifiers)
    },
  },
])
```

### Share options across the list

Pass shared options (or a getter) as the second argument. Options merge in layers: owner defaults first, then shared `createHotkeys` options, then per-item options:

```ts
Alpine.data('richTextEditor', () => ({
  canUndo: false,
  hotkeys: createHotkeysScope(),
  init() {
    this.hotkeys.createHotkeys(
      () => [
        { hotkey: 'Mod+B', callback: () => toggleBold() },
        { hotkey: 'Mod+I', callback: () => toggleItalic() },
        { hotkey: 'Mod+Z', callback: () => undo(), options: { enabled: this.canUndo } },
      ],
      () => ({ target: this.$refs.editor }),
    )
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

```html
<div x-data="richTextEditor">
  <div x-ref="editor" contenteditable></div>
</div>
```

### Build the list from dynamic data

Because `init()` runs once, pass a getter to `createHotkeys` whenever your shortcuts come from reactive Alpine state whose length or items can change:

```ts
this.hotkeys.createHotkeys(() =>
  this.items.map((item) => ({
    hotkey: item.shortcut,
    callback: item.action,
    options: { enabled: item.enabled },
  })),
)
```

The owner diffs the array by index and hotkey whenever state updates, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because a `createHotkeys([...])` array can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```ts
import { defineHotkey } from '@tanstack/alpine-hotkeys'

const redo = defineHotkey({
  hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
  callback: (event, context) => console.log(context.parsedChord.modifiers),
  options: { requireReset: true }, // `timeout` here would be a type error
})

// Inside init():
this.hotkeys.createHotkeys([
  redo,
  defineHotkey({
    hotkey: ['G', 'G'],
    callback: (event, context) => console.log(context.parsedSequence.length),
    options: { timeout: 500 }, // `requireReset` here would be a type error
  }),
  { hotkey: 'Mod+S', callback: () => save() },
])
```

`defineHotkey` returns the definition unchanged at runtime, and you can mix it freely with plain objects in the same array. As in the array, its `hotkey` and `options` are plain values (not getters); pass a getter for the entire array to `createHotkeys` when definitions depend on reactive state.
