# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-formatting-display-md-c1379339.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format for `aria-keyshortcuts`

`hotkeys.createFormatForAria()` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `createFormatForDisplay()`. See [Accessibility](./hotkeys-docs-framework-alpine-guides-accessibility-md-5823d5ab.md#source-hotkeys-docs-framework-alpine-guides-accessibility-md) for placement rules.

```ts
Alpine.data('searchButton', () => {
  const hotkeys = createHotkeysScope()
  const formatForAria = hotkeys.createFormatForAria()
  const formatForDisplay = hotkeys.createFormatForDisplay()

  return {
    init() {
      hotkeys.createHotkey('Mod+K', () => this.search())
    },
    search() {
      openSearch()
    },
    get shortcut() {
      return formatForAria('Mod+K')
    },
    get label() {
      return formatForDisplay('Mod+K')
    },
    destroy() {
      hotkeys.destroy()
    },
  }
})
```

```html
<button x-data="searchButton" @click="search()" :aria-keyshortcuts="shortcut">
  Search <kbd x-text="label"></kbd>
</button>
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so `:aria-keyshortcuts` omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
