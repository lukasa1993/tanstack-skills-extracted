# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-formatting-display-md-6f8642f5.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format for `aria-keyshortcuts`

`FormatForAriaController` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `FormatForDisplayController`. Wrap the value in Lit's `ifDefined` directive so Lit omits the attribute when the formatter returns `undefined`. See [Accessibility](./hotkeys-docs-framework-lit-guides-accessibility-md-fbdd0cf1.md#source-hotkeys-docs-framework-lit-guides-accessibility-md) for placement rules.

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'
import {
  FormatForAriaController,
  FormatForDisplayController,
  hotkey,
} from '@tanstack/lit-hotkeys'

@customElement('search-button')
class SearchButton extends LitElement {
  private formatForAria = new FormatForAriaController(this)
  private formatForDisplay = new FormatForDisplayController(this)

  @hotkey('Mod+K')
  openSearch() {
    openSearchDialog()
  }

  render() {
    return html`
      <button
        @click=${this.openSearch}
        aria-keyshortcuts=${ifDefined(this.formatForAria.format('Mod+K'))}
      >
        Search <kbd>${this.formatForDisplay.format('Mod+K')}</kbd>
      </button>
    `
  }
}
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so `ifDefined` omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
