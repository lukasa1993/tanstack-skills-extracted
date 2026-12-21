# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a DOM element, `document`, or `window` as `target` to limit a shortcut to one area of the page:

```html
<div id="panel" tabindex="0">Panel content</div>
```

```ts
const panel = document.querySelector<HTMLElement>('#panel')

// Fires only while the panel or a descendant has focus
getHotkeyManager().register('Escape', () => closePanel(), { target: panel })
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

A `null` target, such as a `querySelector` that found nothing, registers nothing and returns a handle whose `isActive` is `false`. Omitting `target` (or passing `undefined` or `document`) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Elements that appear later

The manager listens on the element you pass when you register. If the element is created later, register once it exists. If your code replaces the element with a new one, unregister and register again with the new element, because `setOptions` does not move a registration to another target:

```ts
let closeHotkey: HotkeyRegistrationHandle | undefined

function showPanel(panel: HTMLElement) {
  closeHotkey?.unregister()
  closeHotkey = getHotkeyManager().register('Escape', () => closePanel(), {
    target: panel,
  })
}

function hidePanel() {
  closeHotkey?.unregister()
  closeHotkey = undefined
}
```

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [scopes](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md) are active regardless of focus).

A single hotkey can use both together.
