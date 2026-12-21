# Hotkey Hints — Show a hint next to a button

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Show a hint next to a button

Subscribe to the hint store and to the manager's registrations, and update the badge whenever either changes:

```ts
import {
  formatForDisplay,
  getHotkeyHintStore,
  getHotkeyManager,
} from '@tanstack/hotkeys'
import { isHintVisible } from './hints'

const saveHotkey = 'Mod+S'
const manager = getHotkeyManager()
const hints = getHotkeyHintStore()

const button = document.querySelector<HTMLButtonElement>('#save')!
const keycap = document.createElement('kbd')
keycap.textContent = formatForDisplay(saveHotkey)
button.append(' ', keycap)

const handle = manager.register(saveHotkey, () => saveDocument())

function update() {
  keycap.hidden = !isHintVisible(saveHotkey, hints.state)
}

const subscriptions = [
  hints.subscribe(update),
  manager.registrations.subscribe(update),
]
update()

// When the button goes away
subscriptions.forEach((subscription) => subscription.unsubscribe())
handle.unregister()
```

Holding `Command` on macOS or `Control` on Windows and Linux for a moment reveals `Save ⌘ S` or `Save Ctrl+S`. Releasing the modifier, or leaving the window, hides it again. On right-to-left pages, add `dir="ltr"` to the `<kbd>` element so symbols stay in order (see [Formatting & Display](./hotkeys-docs-framework-vanilla-guides-formatting-display-md-8f083d95.md#source-hotkeys-docs-framework-vanilla-guides-formatting-display-md)).

The hint store follows key presses only while something subscribes to it. The first subscription starts it, and the last `unsubscribe()` stops it and clears its timers. Reading `hints.state` without a subscription returns a snapshot, and its delay never passes, so always subscribe before you read it.
