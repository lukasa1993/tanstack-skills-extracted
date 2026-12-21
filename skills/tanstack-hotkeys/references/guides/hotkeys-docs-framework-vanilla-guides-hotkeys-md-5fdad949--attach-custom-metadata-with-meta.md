# Hotkeys — Attach custom metadata with `meta`

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Attach custom metadata with `meta`

`meta` lets you store arbitrary metadata alongside any hotkey registration for later use, whether that is rendering a [cheat sheet or command palette](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md#source-hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md), driving analytics, attaching icons, or tagging shortcuts for custom UI. It has no effect on key matching, and appears in devtools and in `manager.registrations`.

Out of the box, `HotkeyMeta` includes optional `name`, `description`, and `group` properties:

```ts
getHotkeyManager().register('Mod+S', () => save(), {
  meta: { name: 'Save', description: 'Save the document', group: 'File' },
})
```

### Extending `meta` with custom properties

Add your own typed fields to `meta` with TypeScript declaration merging. Augment `HotkeyMeta` on `@tanstack/hotkeys` anywhere in your project:

```ts
// hotkeys-meta.d.ts (or any TypeScript file in your project)
export {} // Makes this file a module, so it extends the package instead of replacing it

declare module '@tanstack/hotkeys' {
  interface HotkeyMeta {
    icon?: string
    category?: 'navigation' | 'editing' | 'view'
    analyticsId?: string
    hidden?: boolean
  }
}
```

Once declared, your custom properties are type-checked and autocompleted everywhere `meta` is accepted or read, including `register`, `setOptions`, `defineAppHotkeys`, and the registrations in `manager.registrations`:

```ts
getHotkeyManager().register('Mod+S', () => save(), {
  meta: {
    name: 'Save',
    icon: 'save',
    category: 'editing',
    analyticsId: 'doc.save',
  },
})
```

Keep `meta` fields primitive (`string`, `number`, `boolean`). A new `meta` object with a changed primitive field notifies `manager.registrations` subscribers, while editing the object in place does not.

To build help dialogs, grouped shortcut lists, or command palettes from `meta`, see [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md#source-hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md).
