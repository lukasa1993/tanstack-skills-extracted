# Hotkey Hints — Show what the user can press next

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Show what the user can press next

To build a panel that appears when the user pauses partway through a sequence, or a list of what the held modifier can do, filter the manager's registrations with the hint state. `toHotkeyRegistrationView` gives each registration its `status`, `meta`, and sequence progress:

```ts
import {
  formatForDisplay,
  getHotkeyHintStore,
  getHotkeyManager,
  matchesHeldModifiers,
  toHotkeyRegistrationView,
} from '@tanstack/hotkeys'
import type { HotkeyRegistrationView } from '@tanstack/hotkeys'

const manager = getHotkeyManager()
const hints = getHotkeyHintStore()
const list = document.querySelector<HTMLUListElement>('#next-keys')!

function isVisible(view: HotkeyRegistrationView): boolean {
  const { mode, heldKeys, startedSequences } = hints.state
  if (mode === 'off' || view.alternateOf !== undefined) return false
  if (mode === 'all') return true
  const target = view.target
  const focused =
    !(target instanceof HTMLElement) || target.contains(document.activeElement)
  return (
    view.status === 'active' &&
    focused &&
    (mode === 'active' ||
      startedSequences.includes(view.id) ||
      matchesHeldModifiers(view.hotkey, heldKeys, {
        platform: view.options.platform,
      }))
  )
}

function render() {
  const visible = [...manager.registrations.state.values()]
    .map(toHotkeyRegistrationView)
    .filter(isVisible)
  list.replaceChildren(
    ...visible.map((view) => {
      const item = document.createElement('li')
      const keycap = document.createElement('kbd')
      keycap.textContent = formatForDisplay(view.hotkey, {
        platform: view.options.platform,
      })
      item.append(keycap, ` ${view.options.meta?.name ?? ''}`)
      return item
    }),
  )
}

const subscriptions = [
  hints.subscribe(render),
  manager.registrations.subscribe(render),
]
render()

// Later, when the list goes away
subscriptions.forEach((subscription) => subscription.unsubscribe())
```

With `['G', 'I']` and `['G', 'S']` registered, pressing `G` and pausing lists both. Completing a sequence, pressing a key that isn't in one, or waiting out the `timeout` clears the list.

Each view has the same fields as in a [cheat sheet](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md#source-hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md). For a sequence, `matchedStepCount` is the number of steps already pressed, so a label can dim them. The filter leaves out [alternates](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md), so each action appears once. The focus check reads `document.activeElement`, so for a target inside a shadow root, follow `shadowRoot.activeElement` down as well.
