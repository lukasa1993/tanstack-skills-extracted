# Hotkeys — Enable and disable hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Enable and disable hotkeys

When a shortcut belongs to conditional UI like a dialog, call `createHotkey` inside that component so mounting and unmounting handle registration automatically.

When the component stays mounted and the shortcut depends on state, pass `enabled` inside a reactive getter:

```ts
createHotkey('Mod+S', () => save(), () => ({ enabled: hasUnsavedChanges }))
```

Toggling `enabled` keeps the hotkey registered and visible in devtools without tearing down listeners.

### Reading external state with an `enabled` getter

If the condition lives outside Svelte's reactivity (such as an imperative editor instance), `enabled` also accepts a function that runs on each keypress:

```ts
createHotkey('Mod+B', () => editor.toggleBold(), {
  enabled: () => editor.hasFocus(),
})
```

Keep getters cheap since they run on every keypress. A getter that throws is treated as `false`. If a getter flips from `false` to `true` during a keypress, a `keydown` hotkey skips that press (while a `keyup` chord still fires on release). Note that UI lists showing `status` reflect the getter's result from their last update.

### Blocking browser defaults while disabled

While a hotkey is disabled or its scope is suspended, it hands the key back to the browser by default, so pressing `Mod+S` opens the browser's Save Page dialog. Set `preventDefault: 'always'` to keep blocking the browser action even while disabled:

```ts
createHotkey('Mod+S', () => save(), () => ({
  enabled: hasUnsavedChanges,
  preventDefault: 'always',
}))
```

Avoid `'always'` on clipboard/editing chords (`Mod+C`, `Mod+Z`), single-key accessibility shortcuts, and `Tab`. See [Hotkeys that cannot fire leave the key alone](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md).

> [!NOTE]
> To toggle a group of shortcuts together, use [scopes](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md) instead of threading `enabled` through every registration. For single-key shortcuts like `K`, remember WCAG 2.1.4 requires a way to disable or remap them (see [Accessibility](./hotkeys-docs-framework-svelte-guides-accessibility-md-5d8cdb45.md#source-hotkeys-docs-framework-svelte-guides-accessibility-md)).
