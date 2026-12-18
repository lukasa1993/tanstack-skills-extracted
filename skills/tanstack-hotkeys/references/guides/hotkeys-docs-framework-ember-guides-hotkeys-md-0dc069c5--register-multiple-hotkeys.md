# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register multiple hotkeys

Use `useHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one helper call:

```gts
import Component from '@glimmer/component'
import { useHotkeys } from '@tanstack/ember-hotkeys'
import type { EmberHotkeyDefinition } from '@tanstack/ember-hotkeys'

export default class Editor extends Component {
  shortcuts: Array<EmberHotkeyDefinition> = [
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
    {
      hotkey: ['G', 'G'],
      callback: () => scrollToTop(),
      options: { timeout: 500 },
    },
  ]

  <template>
    {{useHotkeys this.shortcuts}}
    <textarea></textarea>
  </template>
}
```

Chords and sequences can share the same array. Inside `useHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```ts
shortcuts: Array<EmberHotkeyDefinition> = [
  {
    hotkey: 'Mod+S',
    callback: (event, context) => {
      if (context.kind === 'chord') {
        console.log(context.parsedChord.modifiers)
      }
    },
  },
]
```

### Share options across the list

Pass shared options as named arguments to `useHotkeys` or `onHotkeys`. Options merge in layers: `createHotkeysScope` defaults first, then shared helper/modifier options, then per-item options:

```gts
import Component from '@glimmer/component'
import { onHotkeys } from '@tanstack/ember-hotkeys'
import type { EmberHotkeyDefinition } from '@tanstack/ember-hotkeys'

export default class RichTextEditor extends Component {
  shortcuts: Array<EmberHotkeyDefinition> = [
    { hotkey: 'Mod+B', callback: () => toggleBold() },
    { hotkey: 'Mod+I', callback: () => toggleItalic() },
    {
      hotkey: 'Mod+Z',
      callback: () => undo(),
      options: { requireReset: false },
    },
  ]

  <template>
    <div contenteditable {{onHotkeys this.shortcuts requireReset=true}}></div>
  </template>
}
```

### Build the list from data

When shortcuts come from component arguments or tracked state whose length can change, compute the array in a getter (or tracked array):

```ts
get shortcuts(): Array<EmberHotkeyDefinition> {
  return this.args.items.map((item) => ({
    hotkey: item.shortcut,
    callback: item.action,
    options: { enabled: item.enabled },
  }))
}
```

`useHotkeys` diffs the array by index and hotkey whenever it updates, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because an `Array<EmberHotkeyDefinition>` can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```gts
import Component from '@glimmer/component'
import { defineHotkey, useHotkeys } from '@tanstack/ember-hotkeys'

const redo = defineHotkey({
  hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
  callback: (event, context) => console.log(context.parsedChord.modifiers),
  options: { requireReset: true }, // `timeout` here would be a type error
})

export default class Editor extends Component {
  shortcuts = [
    redo,
    defineHotkey({
      hotkey: ['G', 'G'],
      callback: (event, context) => console.log(context.parsedSequence.length),
      options: { timeout: 500 }, // `requireReset` here would be a type error
    }),
    defineHotkey({ hotkey: 'Mod+S', callback: () => save() }),
  ]

  <template>
    {{useHotkeys this.shortcuts}}
    <textarea></textarea>
  </template>
}
```

`defineHotkey` returns the definition unchanged at runtime. To mix `defineHotkey` entries with plain objects in the same array, keep the `Array<EmberHotkeyDefinition>` annotation on the property.
