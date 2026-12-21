# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register multiple hotkeys

Use `injectHotkeys` to register an array of `{ hotkey, callback, options? }` definitions in one call:

```ts
import { Component } from '@angular/core'
import { injectHotkeys } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-editor',
  template: `<textarea></textarea>`,
})
export class EditorComponent {
  constructor() {
    injectHotkeys([
      { hotkey: 'Mod+S', callback: () => this.save() },
      { hotkey: 'Mod+Enter', callback: () => this.publish() },
      { hotkey: 'Mod+D', callback: () => this.duplicate() },
      { hotkey: ['G', 'G'], callback: () => this.scrollToTop(), options: { timeout: 500 } },
    ])
  }
}
```

Chords and sequences can share the same array. Inside `injectHotkeys` callbacks, `context` can be either a chord or a sequence, so check `context.kind` before reading `context.parsedChord`:

```ts
injectHotkeys([
  {
    hotkey: 'Mod+S',
    callback: (event, context) => {
      if (context.kind === 'chord') console.log(context.parsedChord.modifiers)
    },
  },
])
```

### Share options across the list

Pass shared options as the second argument. Options merge in layers: provider defaults first, then shared `injectHotkeys` options, then per-item options:

```ts
import { Component, ElementRef, viewChild } from '@angular/core'
import { injectHotkeys } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-rich-text-editor',
  template: `<div #editor contenteditable></div>`,
})
export class RichTextEditorComponent {
  private readonly editor = viewChild<ElementRef<HTMLDivElement>>('editor')

  constructor() {
    injectHotkeys(
      () => [
        { hotkey: 'Mod+B', callback: () => this.toggleBold() },
        { hotkey: 'Mod+I', callback: () => this.toggleItalic() },
        {
          hotkey: 'Mod+Z',
          callback: () => this.undo(),
          options: { enabled: this.canUndo() },
        },
      ],
      { target: this.editor },
    )
  }
}
```

### Build the list from dynamic data

Because a component constructor runs once, pass a getter function that reads signals whenever your shortcuts come from dynamic data whose length can change:

```ts
import { Component, input } from '@angular/core'
import { injectHotkeys } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-menu-shortcuts',
  template: ``,
})
export class MenuShortcutsComponent {
  readonly items = input.required<Array<MenuItem>>()

  constructor() {
    injectHotkeys(() =>
      this.items().map((item) => ({
        hotkey: item.shortcut,
        callback: item.action,
        options: { enabled: item.enabled },
      })),
    )
  }
}
```

`injectHotkeys` diffs the array by index and hotkey whenever the signal changes, adding new entries, removing deleted ones, and re-registering items that moved.

### Strict typing and reusable definitions with `defineHotkey`

Because an `injectHotkeys([...])` array can mix chords and sequences, plain objects in the array accept options for both kinds and leave `context` as a union. Wrap an entry in `defineHotkey` to restore strict per-hotkey checking (rejecting `timeout` on chords, `requireReset` on sequences, and invalid platform keys, while narrowing `context` automatically), whether inline or extracted into a reusable variable or helper function:

```ts
import { Component } from '@angular/core'
import { defineHotkey, injectHotkeys } from '@tanstack/angular-hotkeys'

const redo = defineHotkey({
  hotkey: { default: 'Mod+Y', mac: 'Mod+Shift+Z' },
  callback: (event, context) => console.log(context.parsedChord.modifiers),
  options: { requireReset: true }, // `timeout` here would be a type error
})

@Component({
  selector: 'app-editor',
  template: `<textarea></textarea>`,
})
export class EditorComponent {
  constructor() {
    injectHotkeys([
      redo,
      defineHotkey({
        hotkey: ['G', 'G'],
        callback: (event, context) => console.log(context.parsedSequence.length),
        options: { timeout: 500 }, // `requireReset` here would be a type error
      }),
      { hotkey: 'Mod+S', callback: () => this.save() },
    ])
  }
}
```

`defineHotkey` returns the definition unchanged at runtime, and you can mix it freely with plain objects in the same array. As in the array itself, the hotkey and options inside `defineHotkey` are values, not getters; for a reactive list, pass a getter for the whole array to `injectHotkeys`.
