# Cheat Sheet Ui Helpers — List every app hotkey

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## List every app hotkey

`store.getList(registrations)` returns every declared [App (Global) Hotkey](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md) in declaration order, even when nothing has registered it yet, with one item per ID. Pass it the registration views so it can report each app hotkey's live status, and subscribe to both the app hotkeys store and `manager.registrations`:

```ts
import {
  formatForDisplay,
  getHotkeyManager,
  toHotkeyRegistrationView,
} from '@tanstack/hotkeys'
import { appHotkeysStore } from './main'

const manager = getHotkeyManager()
const list = document.querySelector<HTMLUListElement>('#cheat-sheet')!

function render() {
  const items = appHotkeysStore.getList(
    [...manager.registrations.state.values()].map(toHotkeyRegistrationView),
  )

  list.replaceChildren(
    ...items.map(({ appHotkey, status, isCustom }) => {
      const item = document.createElement('li')
      item.dataset.status = status
      const keys =
        (appHotkey.hotkey && formatForDisplay(appHotkey.hotkey)) ||
        'Unassigned'
      item.textContent = `${appHotkey.meta?.name}: ${keys}${isCustom ? ' (custom)' : ''}`
      return item
    }),
  )
}

const subscriptions = [
  appHotkeysStore.store.subscribe(render),
  manager.registrations.subscribe(render),
]
render()

// Later, when the list goes away
subscriptions.forEach((subscription) => subscription.unsubscribe())
```

| Status | Meaning |
| --- | --- |
| `'active'` | At least one registration is `'active'` |
| `'suspended'` | Enabled registrations exist, but none can fire (scope or character keys suspended) |
| `'disabled'` | Registered, but every registration is disabled |
| `'inactive'` | Has a hotkey assigned, but nothing has registered it yet |
| `'unbound'` | No hotkey assigned (`null`), or none for the current platform |

`getList` matches registrations to app hotkeys by `options.appHotkeyId`, which [`getAppHotkeyRegistrationOptions`](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md) sets. Each item also includes `registrations`, the views of that app hotkey's live registrations. If your app mixes declared app hotkeys with local hotkeys, combine both lists by filtering out registrations that already have an `appHotkeyId`:

```ts
const localOnly = getRegistrations().filter(
  (reg) => reg.options.appHotkeyId === undefined && reg.options.meta?.name,
)
```

### Group the list by section

Group items by `meta.group` for scannable cheat sheet sections:

```ts
import type { AppHotkeyListItem } from '@tanstack/hotkeys'

function renderGroups(items: Array<AppHotkeyListItem>) {
  const groups = [...new Set(items.map((item) => item.appHotkey.meta?.group))]

  return groups.map((group) => {
    const section = document.createElement('section')
    const heading = document.createElement('h3')
    const list = document.createElement('ul')
    heading.textContent = group ?? 'Other'
    for (const item of items) {
      if (item.appHotkey.meta?.group !== group) continue
      const row = document.createElement('li')
      row.textContent = item.appHotkey.meta?.name ?? item.appHotkey.id
      list.append(row)
    }
    section.append(heading, list)
    return section
  })
}
```

For individual keycap styling, pass `parts: true` to `formatForDisplay(...)`. On RTL pages, add `dir="ltr"` to `<kbd>` or the keycap wrapper (see [Keep labels in order on right-to-left pages](./hotkeys-docs-framework-vanilla-guides-formatting-display-md-8f083d95.md#source-hotkeys-docs-framework-vanilla-guides-formatting-display-md)).
