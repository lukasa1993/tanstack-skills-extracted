# Hotkey Hints — Hints for App (Global) Hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Hints for App (Global) Hotkeys

For an [App (Global) Hotkey](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md), check the hint against its current binding, so hints stay in sync when users rebind or unbind shortcuts. Read the binding from the `AppHotkeysStore` that `provideAppHotkeys` returned at startup ([Provide app hotkeys](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md)), and subscribe to that store as well:

```ts
import {
  formatForDisplay,
  getHotkeyHintStore,
  getHotkeyManager,
} from '@tanstack/hotkeys'
import { isHintVisible } from './hints'
import { appHotkeysStore } from './main'

const hints = getHotkeyHintStore()
const keycap = document.querySelector<HTMLElement>('#save kbd')!

function update() {
  const appHotkey = appHotkeysStore.appHotkeys['doc.save']
  const binding = appHotkey.hotkey
  // Pass the app hotkey so another action on the same keys doesn't show this hint
  keycap.hidden = !isHintVisible(binding, hints.state, {}, appHotkey)
  keycap.textContent = binding ? formatForDisplay(binding) : ''
}

const subscriptions = [
  hints.subscribe(update),
  getHotkeyManager().registrations.subscribe(update),
  appHotkeysStore.store.subscribe(update),
]
update()

// Later, when the button goes away
subscriptions.forEach((subscription) => subscription.unsubscribe())
```

An unbound app hotkey has a `null` binding, so its hint stays hidden.
