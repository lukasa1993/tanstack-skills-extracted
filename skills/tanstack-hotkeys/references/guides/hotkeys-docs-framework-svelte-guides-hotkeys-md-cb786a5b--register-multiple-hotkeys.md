# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register multiple hotkeys

Use `createHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one call:

```svelte
<script lang="ts">
  import { createHotkeys } from '@tanstack/svelte-hotkeys'

  createHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
    { hotkey: ['G', 'G'], callback: () => scrollToTop(), options: { timeout: 500 } },
  ])
</script>

<textarea></textarea>
```

Chords and sequences can share the same array. Inside `createHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```ts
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

Pass shared options as the second argument (plain object or getter). Options merge in layers: provider defaults first, then shared `createHotkeys` options, then per-item options:

```svelte
<script lang="ts">
  import { createHotkeysAttachment } from '@tanstack/svelte-hotkeys'

  let canUndo = $state(false)

  const editorHotkeys = createHotkeysAttachment(
    [
      { hotkey: 'Mod+B', callback: () => toggleBold() },
      { hotkey: 'Mod+I', callback: () => toggleItalic() },
      {
        hotkey: 'Mod+Z',
        callback: () => undo(),
        options: () => ({ enabled: canUndo }),
      },
    ],
    { requireReset: true },
  )
</script>

<div contenteditable {@attach editorHotkeys}></div>
```

### Build the list from dynamic data

Because `<script>` runs once, pass a getter to `createHotkeys` whenever your shortcuts come from reactive `$props` or `$state`:

```svelte
<script lang="ts">
  import { createHotkeys } from '@tanstack/svelte-hotkeys'

  let { items }: { items: Array<MenuItem> } = $props()

  createHotkeys(() =>
    items.map((item) => ({
      hotkey: item.shortcut,
      callback: item.action,
      options: { enabled: item.enabled },
    })),
  )
</script>
```

`createHotkeys` diffs the array by index and hotkey whenever the getter re-runs, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because a `createHotkeys([...])` array can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```svelte
<script lang="ts">
  import { createHotkeys, defineHotkey } from '@tanstack/svelte-hotkeys'

  const redo = defineHotkey({
    hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
    callback: (event, context) => console.log(context.parsedChord.modifiers),
    options: { requireReset: true }, // `timeout` here would be a type error
  })

  createHotkeys([
    redo,
    defineHotkey({
      hotkey: ['G', 'G'],
      callback: (event, context) => console.log(context.parsedSequence.length),
      options: { timeout: 500 }, // `requireReset` here would be a type error
    }),
    { hotkey: 'Mod+S', callback: () => save() },
  ])
</script>

<textarea></textarea>
```

`defineHotkey` returns the definition unchanged at runtime, and you can mix it freely with plain objects in the same array.
