# Hotkeys — Enable and disable hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md) · Release-matched documentation · `@tanstack/hotkeys@0.40.2`.

## Enable and disable hotkeys

A hotkey is on while its element is connected. Most hotkeys need no other on and off logic, so put each one on the element it belongs to:

```ts
@customElement('settings-dialog')
class SettingsDialog extends LitElement {
  // Registered only while the dialog is connected
  @hotkey('Escape')
  close() {
    this.dispatchEvent(new CustomEvent('close'))
  }

  render() {
    return html`<div role="dialog">...</div>`
  }
}
```

`enabled` also takes a function, read each time a key is pressed, for state that lives outside your framework, such as `enabled: () => editor.hasFocus()`. A `keydown` hotkey whose function turns true during a key press doesn't fire on that press, as with `enabled: true` set then; a `keyup` chord still fires on that press's release, to end a mode. A function that throws counts as `false`. Lists that show `status`, such as a cheat sheet, show the function's result as of their last update. Keep the function cheap, because it runs on every key press.

For a condition that doesn't match an element, pass `enabled` from a `HotkeyController` options function:

```ts
private saveHotkey = new HotkeyController(this, 'Mod+S', () => this.save(), () => ({
  enabled: this.hasUnsavedChanges,
}))
```

A disabled hotkey stays registered, and changing `enabled` doesn't register it again. While disabled, it ignores key presses, so pressing `Mod+S` opens the browser's Save dialog. To keep the dialog closed, set `preventDefault: 'always'`:

```ts
private saveHotkey = new HotkeyController(this, 'Mod+S', () => this.save(), () => ({
  enabled: this.hasUnsavedChanges,
  preventDefault: 'always',
}))
```

With `'always'`, a hotkey that can't fire, because it's disabled or its scope is inactive or suspended, still prevents the browser's action. It doesn't stop propagation, and when another hotkey handles the key, that hotkey's options apply instead. Sequences treat `'always'` as `true`. To apply it to several hotkeys, put it in a [shared options object](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md#share-options). We recommend it for most hotkeys, but not for hotkeys you turn off to hand the key back to the browser, such as `Mod+C` or `Tab`. See [Hotkeys that can't fire leave the key alone](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md).

`enabled` works the same way for sequences. A disabled sequence ignores its steps.

> [!NOTE]
> Single-key hotkeys, such as `K`, need a setting that lets users turn them off. Pass that setting as `enabled`. See [Single-key shortcuts need an off switch](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md).

When a group of hotkeys turns on and off together, put them in a scope instead of passing `enabled` to each one. A scope can turn off the hotkeys in a tab panel that stays connected, or suspend the rest of the page while a dialog is open. See [Add scopes](./hotkeys-docs-framework-lit-quick-start-md-e9425977.md#source-hotkeys-docs-framework-lit-quick-start-md).
