# Hotkeys — Enable and disable hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Enable and disable hotkeys

When a shortcut belongs to conditional UI like a dialog, call `injectHotkey` inside that component so creation and destruction handle registration automatically.

When the component stays created and the shortcut depends on state, pass `enabled` from an options getter:

```ts
injectHotkey('Mod+S', () => this.save(), () => ({
  enabled: this.hasUnsavedChanges(),
}))
```

Toggling `enabled` keeps the hotkey registered and visible in devtools without tearing down listeners.

### Reading external state with an `enabled` getter

If the condition lives outside Angular signals (such as an imperative editor instance), `enabled` also accepts a function that runs on each keypress:

```ts
injectHotkey('Mod+B', () => editor.toggleBold(), {
  enabled: () => editor.hasFocus(),
})
```

Keep getters cheap since they run on every keypress. A getter that throws is treated as `false`. If a getter flips from `false` to `true` during a keypress, a `keydown` hotkey skips that press (while a `keyup` chord still fires on release). Note that UI lists showing `status` reflect the getter's result from their last update.

### Blocking browser defaults while disabled

While a hotkey is disabled or its scope is suspended, it hands the key back to the browser by default, so pressing `Mod+S` opens the browser's Save Page dialog. Set `preventDefault: 'always'` to keep blocking the browser action even while disabled:

```ts
injectHotkey('Mod+S', () => this.save(), () => ({
  enabled: this.hasUnsavedChanges(),
  preventDefault: 'always',
}))
```

Avoid `'always'` on clipboard/editing chords (`Mod+C`, `Mod+Z`), single-key accessibility shortcuts, and `Tab`. See [Hotkeys that cannot fire leave the key alone](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md).

> [!NOTE]
> To toggle a group of shortcuts together, use [scopes](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md#source-hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md) instead of threading `enabled` through every registration. For single-key shortcuts like `K`, remember WCAG 2.1.4 requires a way to disable or remap them (see [Accessibility](./hotkeys-docs-framework-angular-guides-accessibility-md-acf0aad2.md#source-hotkeys-docs-framework-angular-guides-accessibility-md)).
