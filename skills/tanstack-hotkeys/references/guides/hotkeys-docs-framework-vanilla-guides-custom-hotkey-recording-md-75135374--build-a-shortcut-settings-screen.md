# Custom Hotkey Recording — Build a shortcut settings screen

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Build a shortcut settings screen

For app-wide settings screens that persist overrides to `localStorage` or a backend and check conflicts across app hotkeys that nothing has registered yet, pair `HotkeyRecorder` with [Custom (User) Hotkeys](./hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md-8cd9e913.md#source-hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md).

For shortcuts that live on one page and are not saved, keep each action's handle and register it again after the user records a new hotkey:

```ts
import {
  HotkeyRecorder,
  formatForDisplay,
  getHotkeyManager,
} from '@tanstack/hotkeys'
import type { Hotkey, HotkeyRegistrationHandle } from '@tanstack/hotkeys'

type Action = 'save' | 'undo' | 'search'

const shortcuts: Record<Action, Hotkey> = {
  save: 'Mod+S',
  undo: 'Mod+Z',
  search: ['G', 'S'],
}
const handles = new Map<Action, HotkeyRegistrationHandle>()
const buttons = new Map<Action, HTMLButtonElement>()
let editing: Action | null = null

function bind(action: Action) {
  handles.get(action)?.unregister()
  handles.set(
    action,
    getHotkeyManager().register(shortcuts[action], () => run(action)),
  )
}

const recorder = new HotkeyRecorder({
  maxSteps: Infinity,
  onRecord: (hotkey) => {
    if (editing) {
      shortcuts[editing] = hotkey
      bind(editing)
    }
    editing = null
    // The recorder notifies its store before it calls onRecord
    render()
  },
  onCancel: () => {
    editing = null
  },
})

function render() {
  for (const [action, button] of buttons) {
    button.textContent = `${action}: ${
      editing === action && recorder.store.state.isRecording
        ? 'Press keys...'
        : formatForDisplay(shortcuts[action])
    }`
  }
}

const list = document.querySelector('#shortcut-settings')!
for (const action of Object.keys(shortcuts) as Array<Action>) {
  const button = document.createElement('button')
  button.addEventListener('click', () => {
    // End a recording that another button started
    recorder.cancel()
    editing = action
    recorder.start()
  })
  buttons.set(action, button)
  list.append(button)
  bind(action)
}
recorder.store.subscribe(render)
render()
```
