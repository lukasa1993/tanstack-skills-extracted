# Hotkeys — Attach custom metadata with `meta`

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Attach custom metadata with `meta`

`meta` lets you store arbitrary metadata alongside any hotkey registration for later use, whether that is rendering a [cheat sheet or command palette](./hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md-db8cc71d.md#source-hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md), driving analytics, attaching icons, or tagging shortcuts for custom UI. It has no effect on key matching, and appears in devtools and registration lists (`createHotkeyRegistrations` and `createAppHotkeyList`).

Out of the box, `HotkeyMeta` includes optional `name`, `description`, and `group` properties:

```tsx
createHotkey('Mod+S', () => save(), {
  meta: { name: 'Save', description: 'Save the document', group: 'File' },
})
```

### Extending `meta` with custom properties

The main power of `meta` is adding your own strongly typed fields via TypeScript declaration merging. Augment `HotkeyMeta` on `@tanstack/solid-hotkeys` anywhere in your project:

```ts
// hotkeys-meta.d.ts (or any TypeScript file in your project)
export {} // Makes this file a module, so it extends the package instead of replacing it

declare module '@tanstack/solid-hotkeys' {
  interface HotkeyMeta {
    icon?: string
    category?: 'navigation' | 'editing' | 'view'
    analyticsId?: string
    hidden?: boolean
  }
}
```

Once declared, your custom properties are type-checked and autocompleted everywhere `meta` is accepted or read, including `createHotkey`, `createHotkeys`, `defineAppHotkeys`, `createHotkeyRegistrations()`, and `createAppHotkeyList()`:

```tsx
createHotkey('Mod+S', () => save(), {
  meta: {
    name: 'Save',
    icon: 'save',
    category: 'editing',
    analyticsId: 'doc.save',
  },
})
```

Augment the adapter package you import from (`@tanstack/solid-hotkeys`), not `@tanstack/hotkeys` directly, so package managers like pnpm resolve the module reliably. Keep `meta` fields primitive (`string`, `number`, `boolean`) so reactive lists update cleanly whenever a field changes.

To build help dialogs, grouped shortcut lists, or command palettes from `meta`, see [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md-db8cc71d.md#source-hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md).
