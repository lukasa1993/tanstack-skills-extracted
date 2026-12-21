# Quick Start

<a id="source-hotkeys-docs-framework-vanilla-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../other-guides.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts with the core `@tanstack/hotkeys` package and plain DOM code. If you have not installed it yet, or want to load it from a CDN, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

Every shortcut on the page goes through one shared `HotkeyManager`. Get it with `getHotkeyManager()` and call `register`:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

manager.register('Mod+S', () => {
  saveDocument()
})
```

With no extra options, this one call handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing in a text field.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

## Register several hotkeys

Call `register` once for each shortcut. Each call returns a handle, so keep the handles when you need to remove the shortcuts later:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

const handles = [
  manager.register('Mod+S', () => saveDocument()),
  manager.register('Mod+Enter', () => publishDocument()),
  manager.register('Mod+D', () => duplicateDocument()),
]

// Later, when the editor goes away
handles.forEach((handle) => handle.unregister())
```

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another:

```ts
manager.register(['G', 'G'], () => {
  window.scrollTo({ top: 0 })
})
```

By default, the user has 1 second between steps. Chords and sequences can be registered side by side:

```ts
manager.register('Mod+K', () => openSearch())
manager.register(['G', 'H'], () => goHome())
manager.register(['G', 'S'], () => goToSettings())
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `formatForDisplay`:

```ts
import { formatForDisplay, getHotkeyManager, hotkey } from '@tanstack/hotkeys'

const saveHotkey = hotkey('Mod+S')

getHotkeyManager().register(saveHotkey, () => saveDocument())

const button = document.querySelector<HTMLButtonElement>('#save')!
const keycap = document.createElement('kbd')
keycap.textContent = formatForDisplay(saveHotkey)
button.append(' ', keycap)
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. `hotkey()` returns the binding unchanged, but type-checks it the same way `register` does, so a typo or an invalid modifier order is a compile error wherever you reuse the constant.

If you render HTML on a server, pass the request's platform to `formatForDisplay` so the server HTML matches the browser. See [SSR & Hydration](./hotkeys-docs-framework-vanilla-guides-ssr-md-f39b93de.md#source-hotkeys-docs-framework-vanilla-guides-ssr-md).

## Control when hotkeys run

A registration stays active until you call `unregister()`. Tie it to the life of the UI it belongs to: register when the UI opens and unregister when it closes.

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const dialog = document.querySelector<HTMLDialogElement>('#settings')!

function openSettings() {
  dialog.show()
  const closeHotkey = getHotkeyManager().register('Escape', () => dialog.close())
  dialog.addEventListener('close', () => closeHotkey.unregister(), {
    once: true,
  })
}
```

When a shortcut should stay registered but pause under some condition, pass a function as `enabled`. The manager calls it on each key press, so it always reads current state:

```ts
let hasUnsavedChanges = false

getHotkeyManager().register('Mod+S', () => saveDocument(), {
  enabled: () => hasUnsavedChanges,
})
```

The manager reads every other option once. To change one later, call `setOptions` on the handle, which merges the new values into the existing options:

```ts
const handle = getHotkeyManager().register('Mod+S', () => saveDocument())

handle.setOptions({ preventDefault: false })
handle.callback = () => saveDraft() // Swap the callback in place
```

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work wherever focus is. To limit a shortcut to one region of the page, pass that element as `target`:

```ts
const panel = document.querySelector<HTMLElement>('#panel')

// Fires only while the panel or something inside it has focus
getHotkeyManager().register('Escape', () => closePanel(), { target: panel })
```

An element only receives keyboard events while it or a descendant has focus, so add `tabindex="0"` if the container is not natively focusable. If `querySelector` finds nothing and returns `null`, `register` registers nothing and returns an inactive handle.

## Add scopes (optional)

Everything above belongs to the `'global'` scope. To turn a group of shortcuts on and off together, assign a `scope` to those hotkeys and activate it with `manager.activateScope`. Adding `exclusive: true` suspends every other scope while it is active, which keeps modals and confirmation dialogs from triggering background shortcuts:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

function openConfirmDialog(dialog: HTMLDialogElement) {
  const manager = getHotkeyManager()
  dialog.show()

  const releaseScope = manager.activateScope('confirm-dialog', {
    exclusive: true,
  })
  const handles = [
    manager.register('Enter', () => confirmAction(), { scope: 'confirm-dialog' }),
    manager.register('Escape', () => dialog.close(), {
      scope: 'confirm-dialog',
    }),
  ]

  dialog.addEventListener(
    'close',
    () => {
      handles.forEach((handle) => handle.unregister())
      releaseScope()
    },
    { once: true },
  )
}
```

While the dialog is open, `Enter` and `Escape` belong to it alone. Background shortcuts resume when it closes and the scope is released.

`activateScope` returns a release function, and a scope stays active until every activation of it is released. See [Activate a scope](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md) for scope precedence, nested exclusive scopes, and reading active scope state.

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md): chords, options, handles, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-vanilla-guides-sequences-md-bde749c8.md#source-hotkeys-docs-framework-vanilla-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md-082fa30c.md#source-hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md): declare shortcuts in one place across pages
- [Custom (User) Hotkeys](./hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md-8cd9e913.md#source-hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md#source-hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-vanilla-guides-formatting-display-md-8f083d95.md#source-hotkeys-docs-framework-vanilla-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md#source-hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md-70730f37.md#source-hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-vanilla-guides-key-lock-state-md-c98360f2.md#source-hotkeys-docs-framework-vanilla-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-vanilla-guides-accessibility-md-302278af.md#source-hotkeys-docs-framework-vanilla-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [SSR & Hydration](./hotkeys-docs-framework-vanilla-guides-ssr-md-f39b93de.md#source-hotkeys-docs-framework-vanilla-guides-ssr-md): render platform labels on a server
- [Keyboard Layouts](./hotkeys-docs-framework-vanilla-guides-keyboard-layouts-md-b9776ffb.md#source-hotkeys-docs-framework-vanilla-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-vanilla-guides-testing-md-0b8e158d.md#source-hotkeys-docs-framework-vanilla-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md): inspect registrations, activate scopes, and use the core string utilities
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with component libraries, native `<dialog>`, and editors
