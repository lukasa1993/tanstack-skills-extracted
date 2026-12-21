# Hotkeys — Enable and disable hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Enable and disable hotkeys

When a shortcut belongs to conditional UI like a dialog, register it when the UI opens and unregister it when the UI closes.

When the UI stays on the page and the shortcut depends on state, pass `enabled` and update it with `setOptions`:

```ts
const saveHotkey = getHotkeyManager().register('Mod+S', () => save(), {
  enabled: false,
})

function onDocumentChange(hasUnsavedChanges: boolean) {
  saveHotkey.setOptions({ enabled: hasUnsavedChanges })
}
```

Toggling `enabled` keeps the hotkey registered and visible in devtools without tearing down listeners.

### Reading external state with an `enabled` getter

`enabled` also accepts a function that runs on each keypress, so the hotkey always reads current state without `setOptions` calls:

```ts
getHotkeyManager().register('Mod+B', () => editor.toggleBold(), {
  enabled: () => editor.hasFocus(),
})
```

Keep getters cheap since they run on every keypress. A getter that throws is treated as `false`. If a getter flips from `false` to `true` during a keypress, a `keydown` hotkey skips that press (while a `keyup` chord still fires on release). A getter's result changing does not notify `manager.registrations` subscribers, so a list that shows `status` reflects the getter's result as of the last registration change. Call `setOptions({ enabled })` with a boolean when a list must update right away.

### Blocking browser defaults while disabled

While a hotkey is disabled or its scope is suspended, it hands the key back to the browser by default, so pressing `Mod+S` opens the browser's Save Page dialog. Set `preventDefault: 'always'` to keep blocking the browser action even while disabled:

```ts
getHotkeyManager().register('Mod+S', () => save(), {
  enabled: () => hasUnsavedChanges,
  preventDefault: 'always',
})
```

Avoid `'always'` on clipboard and editing chords (`Mod+C`, `Mod+Z`), single-key accessibility shortcuts, and `Tab`. See [Hotkeys that cannot fire leave the key alone](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md).

> [!NOTE]
> To toggle a group of shortcuts together, use [scopes](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md) instead of updating `enabled` on every handle. For single-key shortcuts like `K`, remember WCAG 2.1.4 requires a way to disable or remap them (see [Accessibility](./hotkeys-docs-framework-vanilla-guides-accessibility-md-302278af.md#source-hotkeys-docs-framework-vanilla-guides-accessibility-md)).
