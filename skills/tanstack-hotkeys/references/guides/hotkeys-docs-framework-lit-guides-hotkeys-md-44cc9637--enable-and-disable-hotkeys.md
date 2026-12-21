# Hotkeys — Enable and disable hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Enable and disable hotkeys

When a shortcut belongs to conditional UI like a dialog, register it on that element so connecting and disconnecting handle registration automatically.

When the element stays connected and the shortcut depends on state, pass `enabled` from a `HotkeyController` options getter:

```ts
private saveHotkey = new HotkeyController(
  this,
  'Mod+S',
  () => this.save(),
  () => ({ enabled: this.hasUnsavedChanges }),
)
```

Toggling `enabled` keeps the hotkey registered and visible in devtools without tearing down listeners.

### Reading external state with an `enabled` getter

If the condition lives outside Lit (such as an imperative editor instance), `enabled` also accepts a function that runs on each keypress, so it works with `@hotkey` too:

```ts
@hotkey('Mod+B', { enabled: () => editor.hasFocus() })
toggleBold() {
  editor.toggleBold()
}
```

Keep getters cheap since they run on every keypress. A getter that throws is treated as `false`. If a getter flips from `false` to `true` during a keypress, a `keydown` hotkey skips that press (while a `keyup` chord still fires on release). Note that UI lists showing `status` reflect the getter's result from their last update.

### Blocking browser defaults while disabled

While a hotkey is disabled or its scope is suspended, it hands the key back to the browser by default, so pressing `Mod+S` opens the browser's Save Page dialog. Set `preventDefault: 'always'` to keep blocking the browser action even while disabled:

```ts
private saveHotkey = new HotkeyController(
  this,
  'Mod+S',
  () => this.save(),
  () => ({
    enabled: this.hasUnsavedChanges,
    preventDefault: 'always',
  }),
)
```

Avoid `'always'` on clipboard/editing chords (`Mod+C`, `Mod+Z`), single-key accessibility shortcuts, and `Tab`. See [Hotkeys that cannot fire leave the key alone](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md).

> [!NOTE]
> To toggle a group of shortcuts together, use [scopes](./hotkeys-docs-framework-lit-guides-hotkey-manager-md-506c8dcc.md#source-hotkeys-docs-framework-lit-guides-hotkey-manager-md) instead of threading `enabled` through every controller. For single-key shortcuts like `K`, remember WCAG 2.1.4 requires a way to disable or remap them (see [Accessibility](./hotkeys-docs-framework-lit-guides-accessibility-md-fbdd0cf1.md#source-hotkeys-docs-framework-lit-guides-accessibility-md)).
