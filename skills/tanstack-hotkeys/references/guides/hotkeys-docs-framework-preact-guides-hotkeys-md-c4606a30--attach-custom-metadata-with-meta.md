# Hotkeys — Attach custom metadata with `meta`

[Guide and prerequisites](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Attach custom metadata with `meta`

`meta` lets you store arbitrary metadata alongside any hotkey registration for later use, whether that is rendering a [cheat sheet or command palette](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md), driving analytics, attaching icons, or tagging shortcuts for custom UI. It has no effect on key matching, and appears in devtools and registration lists (`useHotkeyRegistrations` and `useAppHotkeyList`).

Out of the box, `HotkeyMeta` includes optional `name`, `description`, and `group` properties:

```tsx
useHotkey('Mod+S', () => save(), {
  meta: { name: 'Save', description: 'Save the document', group: 'File' },
})
```

### Extending `meta` with custom properties

The main power of `meta` is adding your own strongly typed fields via TypeScript declaration merging. Augment `HotkeyMeta` on `@tanstack/preact-hotkeys` anywhere in your project:

```ts
// hotkeys-meta.d.ts (or any TypeScript file in your project)
export {} // Makes this file a module, so it extends the package instead of replacing it

declare module '@tanstack/preact-hotkeys' {
  interface HotkeyMeta {
    icon?: string
    category?: 'navigation' | 'editing' | 'view'
    analyticsId?: string
    hidden?: boolean
  }
}
```

Once declared, your custom properties are type-checked and autocompleted everywhere `meta` is accepted or read, including `useHotkey`, `useHotkeys`, `defineAppHotkeys`, `useHotkeyRegistrations()`, and `useAppHotkeyList()`:

```tsx
useHotkey('Mod+S', () => save(), {
  meta: {
    name: 'Save',
    icon: 'save',
    category: 'editing',
    analyticsId: 'doc.save',
  },
})
```

Augment the adapter package you import from (`@tanstack/preact-hotkeys`), not `@tanstack/hotkeys` directly, so package managers like pnpm resolve the module reliably. Keep `meta` fields primitive (`string`, `number`, `boolean`) so reactive lists re-render cleanly whenever a field changes.

To build help dialogs, grouped shortcut lists, or command palettes from `meta`, see [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md).
