# Cheat Sheet Ui Helpers — Add display metadata with `meta`

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Add display metadata with `meta`

Attach `meta` (`name`, plus optional `description` and `group`) to shortcuts you want to display:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

manager.register('Mod+S', () => save(), {
  meta: { name: 'Save', group: 'File' },
})
manager.register('Mod+Shift+S', () => saveAs(), {
  meta: { name: 'Save as', group: 'File' },
})
manager.register(['G', 'H'], () => goHome(), {
  meta: { name: 'Go home', group: 'Navigation' },
})
```

`meta` has no effect on key matching. You can pass it inline. Keep its fields primitive (`string`, `number`, `boolean`) so cheat sheets update cleanly whenever a label changes.

To add custom fields such as `icon`, augment `HotkeyMeta`:

```ts
export {} // Makes this file a module, so it extends the package instead of replacing it

declare module '@tanstack/hotkeys' {
  interface HotkeyMeta {
    icon?: string
  }
}
```
