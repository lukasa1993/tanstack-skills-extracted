# Cheat Sheet Ui Helpers — Open a cheat sheet with a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Open a cheat sheet with a hotkey

Activate an `exclusive` scope while your cheat sheet dialog is open so pressing shortcuts while browsing the list does not trigger actions behind the modal. This example uses the [`registerAppHotkey` helper](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md):

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'
import { appHotkeys } from './app-hotkeys'
import { appHotkeysStore } from './main'
import { registerAppHotkey } from './register-app-hotkey'

// Declared with defineAppHotkeys:
// 'help.shortcuts': { hotkey: 'Mod+/', meta: { name: 'Keyboard shortcuts', group: 'Help' } }

const dialog = document.querySelector<HTMLDialogElement>('#cheat-sheet-dialog')!

registerAppHotkey(appHotkeysStore, appHotkeys['help.shortcuts'], () =>
  openCheatSheet(),
)

function openCheatSheet() {
  if (dialog.open) return
  dialog.showModal() // The browser closes a modal dialog on Escape

  const releaseScope = getHotkeyManager().activateScope('cheat-sheet', {
    exclusive: true,
  })
  // Register the toggle inside too because exclusive suspends outer hotkeys
  const removeToggle = registerAppHotkey(
    appHotkeysStore,
    appHotkeys['help.shortcuts'],
    () => dialog.close(),
    { scope: 'cheat-sheet' },
  )

  dialog.addEventListener(
    'close',
    () => {
      removeToggle()
      releaseScope()
    },
    { once: true },
  )
}
```

While the dialog is open, `store.getList` still lists every shortcut (marking background ones as `'suspended'`). If you bind `?` to open your cheat sheet, remember WCAG 2.1.4 requires a way to turn off or remap single-key shortcuts (see [Accessibility](./hotkeys-docs-framework-vanilla-guides-accessibility-md-302278af.md#source-hotkeys-docs-framework-vanilla-guides-accessibility-md)).

### Show every shortcut on the page

While a cheat sheet is open, the page behind it can show its shortcuts too, next to the buttons they belong to. Set the [hint mode](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-hints-md) to `'all'` while the dialog is open, and put the earlier mode back when it closes:

```ts
import { setHotkeyHintMode } from '@tanstack/hotkeys'
import type { HotkeyHintMode } from '@tanstack/hotkeys'

// In openCheatSheet, after dialog.showModal()
let previousMode: HotkeyHintMode = 'matching'
setHotkeyHintMode((mode) => {
  previousMode = mode
  return 'all'
})
dialog.addEventListener('close', () => setHotkeyHintMode(previousMode), {
  once: true,
})
```

`'all'` shows every hint on the page, including hints for hotkeys that the exclusive scope suspends.
