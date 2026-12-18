# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register multiple hotkeys

Use `useHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one call:

```vue
<script setup lang="ts">
import { useHotkeys } from '@tanstack/vue-hotkeys'

useHotkeys([
  { hotkey: 'Mod+S', callback: () => save() },
  { hotkey: 'Mod+Enter', callback: () => publish() },
  { hotkey: 'Mod+D', callback: () => duplicate() },
  { hotkey: ['G', 'G'], callback: () => scrollToTop(), options: { timeout: 500 } },
])
</script>

<template>
  <textarea />
</template>
```

Chords and sequences can share the same array. Inside `useHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```ts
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

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useHotkeys } from '@tanstack/vue-hotkeys'

const editor = ref<HTMLDivElement | null>(null)

useHotkeys(
  [
    { hotkey: 'Mod+B', callback: () => toggleBold() },
    { hotkey: 'Mod+I', callback: () => toggleItalic() },
    { hotkey: 'Mod+Z', callback: () => undo(), options: { enabled: canUndo } },
  ],
  { target: editor },
)
</script>

<template>
  <div ref="editor" contenteditable />
</template>
```

### Build the list from dynamic data

Because `setup` runs once, pass a getter or `computed` ref to `useHotkeys` whenever your shortcut list comes from props or reactive state:

```vue
<script setup lang="ts">
import { useHotkeys } from '@tanstack/vue-hotkeys'

const props = defineProps<{ items: Array<MenuItem> }>()

useHotkeys(() =>
  props.items.map((item) => ({
    hotkey: item.shortcut,
    callback: item.action,
    options: { enabled: item.enabled },
  })),
)
</script>
```

`useHotkeys` diffs the array by index and hotkey whenever the reactive source updates, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because a `useHotkeys([...])` array can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```vue
<script setup lang="ts">
import { defineHotkey, useHotkeys } from '@tanstack/vue-hotkeys'

const redo = defineHotkey({
  hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
  callback: (event, context) => console.log(context.parsedChord.modifiers),
  options: { requireReset: true }, // `timeout` here would be a type error
})

useHotkeys([
  redo,
  defineHotkey({
    hotkey: ['G', 'G'],
    callback: (event, context) => console.log(context.parsedSequence.length),
    options: { timeout: 500 }, // `requireReset` here would be a type error
  }),
  { hotkey: 'Mod+S', callback: () => save() },
])
</script>

<template>
  <textarea />
</template>
```

`defineHotkey` returns the definition unchanged at runtime, and you can mix it freely with plain objects in the same array.
