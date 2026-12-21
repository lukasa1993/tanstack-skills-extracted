# Hotkeys — Attach custom metadata with `meta`

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Attach custom metadata with `meta`

`meta` lets you store arbitrary metadata alongside any hotkey registration for later use, whether that is rendering a [cheat sheet or command palette](./hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md-c2bc3613.md#source-hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md), driving analytics, attaching icons, or tagging shortcuts for custom UI. It has no effect on key matching, and appears in devtools and registration lists (`createHotkeyRegistrations` and `createAppHotkeyList`).

Out of the box, `HotkeyMeta` includes optional `name`, `description`, and `group` properties:

```ts
this.hotkeys.createHotkey('Mod+S', () => save(), {
  meta: { name: 'Save', description: 'Save the document', group: 'File' },
})
```

### Extending `meta` with custom properties

The main power of `meta` is adding your own strongly typed fields via TypeScript declaration merging. Augment `HotkeyMeta` on `@tanstack/alpine-hotkeys` anywhere in your project:

```ts
// hotkeys-meta.d.ts (or any TypeScript file in your project)
export {} // Makes this file a module, so it extends the package instead of replacing it

declare module '@tanstack/alpine-hotkeys' {
  interface HotkeyMeta {
    icon?: string
    category?: 'navigation' | 'editing' | 'view'
    analyticsId?: string
    hidden?: boolean
  }
}
```

Once declared, your custom properties are type-checked and autocompleted everywhere `meta` is accepted or read, including `createHotkey`, `createHotkeys`, `defineAppHotkeys`, `createHotkeyRegistrations()`, and `createAppHotkeyList()`:

```ts
this.hotkeys.createHotkey('Mod+S', () => save(), {
  meta: {
    name: 'Save',
    icon: 'save',
    category: 'editing',
    analyticsId: 'doc.save',
  },
})
```

Augment the adapter package you import from (`@tanstack/alpine-hotkeys`), not `@tanstack/hotkeys` directly, so package managers like pnpm resolve the module reliably. Keep `meta` fields primitive (`string`, `number`, `boolean`) so reactive lists update cleanly whenever a field changes.

To build help dialogs, grouped shortcut lists, or command palettes from `meta`, see [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md-c2bc3613.md#source-hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md).
