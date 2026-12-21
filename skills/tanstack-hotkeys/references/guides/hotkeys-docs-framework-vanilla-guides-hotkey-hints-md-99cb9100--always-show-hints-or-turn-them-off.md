# Hotkey Hints — Always show hints, or turn them off

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Always show hints, or turn them off

The hint mode decides when hints show across the whole app:

| Mode | When hints show | Which hotkeys |
| --- | --- | --- |
| `'off'` | Never | None |
| `'matching'` (default) | While a modifier is held or a sequence is in progress | The ones that can fire |
| `'active'` | Always | The ones that can fire |
| `'all'` | Always | Every registered hotkey |

`'all'` includes hotkeys that are disabled, suspended by a scope or a user setting, or on an element without focus. Use it to show the shortcuts of the whole page from a [cheat sheet](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md#source-hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md), even one whose exclusive scope suspends them. Hotkeys that nothing registers show no hint in any mode.

Set the mode with `setHotkeyHintMode`. Read the current mode from the store of `getHotkeyHintModeSetting()`, and subscribe to it to keep a control in sync:

```ts
import { getHotkeyHintModeSetting, setHotkeyHintMode } from '@tanstack/hotkeys'

const checkbox = document.querySelector<HTMLInputElement>('#show-all-hints')!
const mode = getHotkeyHintModeSetting().store

checkbox.checked = mode.state === 'all'
mode.subscribe((value) => {
  checkbox.checked = value === 'all'
})

checkbox.addEventListener('change', () => {
  setHotkeyHintMode(checkbox.checked ? 'all' : 'matching')
})
```

```html
<label>
  <input type="checkbox" id="show-all-hints" />
  Always show shortcuts
</label>
```

The mode starts as `'matching'` each time the page loads. To keep the user's choice, save it when it changes and call `setHotkeyHintMode` with the saved mode when the app starts.
