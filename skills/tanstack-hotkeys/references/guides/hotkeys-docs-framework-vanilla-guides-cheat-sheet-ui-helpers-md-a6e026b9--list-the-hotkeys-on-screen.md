# Cheat Sheet Ui Helpers — List the hotkeys on screen

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## List the hotkeys on screen

`manager.registrations` is a TanStack Store-compatible store whose state is a `Map` of internal registrations, keyed by ID. Pass each one to `toHotkeyRegistrationView` to get its public view, which adds `status` and `trigger()` and leaves out the callback. Subscribe to the store to render again as hotkeys register, unregister, or change scopes:

```ts
import {
  formatForDisplay,
  getHotkeyManager,
  toHotkeyRegistrationView,
} from '@tanstack/hotkeys'

const manager = getHotkeyManager()
const list = document.querySelector<HTMLDListElement>('#shortcut-list')!

function getRegistrations() {
  return [...manager.registrations.state.values()].map(toHotkeyRegistrationView)
}

function render() {
  const active = getRegistrations().filter(
    (reg) => reg.options.meta?.name && reg.status === 'active',
  )

  list.replaceChildren(
    ...active.map((reg) => {
      const row = document.createElement('div')
      const name = document.createElement('dt')
      const keys = document.createElement('dd')
      const kbd = document.createElement('kbd')
      name.textContent = reg.options.meta?.name ?? ''
      kbd.textContent = formatForDisplay(reg.hotkey)
      keys.append(kbd)
      row.append(name, keys)
      return row
    }),
  )
}

const subscription = manager.registrations.subscribe(render)
render()

// Later, when the list goes away
subscription.unsubscribe()
```

Filtering by `meta?.name` leaves out unnamed helper shortcuts like a dialog's `Escape`. Each registration's `status` tells you whether it can currently fire:

- **`'active'`:** enabled and nothing suspends it.
- **`'suspended'`:** enabled, but its [scope](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md) is inactive or suspended, or [character keys are suspended](./hotkeys-docs-framework-vanilla-guides-accessibility-md-302278af.md#source-hotkeys-docs-framework-vanilla-guides-accessibility-md).
- **`'disabled'`:** `enabled` is `false`, or its getter returned `false`.

The store notifies subscribers when registrations or scopes change. A change to the result of an `enabled` getter alone does not notify them.

Each view also includes `id`, `hotkey`, `options`, `target`, `triggerCount`, `trigger()`, and (for platform-object registrations) `platformHotkeys`. Chord views (`kind === 'chord'`) add `parsedChord`. Sequence views (`kind === 'sequence'`) add `parsedSequence` and `matchedStepCount`.

### Deduplicating alternates in a list

When a hotkey declares [alternates](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md), each active binding registers as its own entry, and every alternate entry sets `alternateOf` to the primary entry's `id`. To display one row per action, filter first and keep the first entry per `alternateOf ?? id` group:

```ts
const seen = new Set<string>()
const active = getRegistrations().filter((reg) => reg.status === 'active')
const unique = active.filter((reg) => {
  const groupId = reg.alternateOf ?? reg.id
  if (seen.has(groupId)) return false
  seen.add(groupId)
  return true
})
```

Filtering by `status` before deduplicating ensures an active alternate still appears if the primary binding is suspended.
