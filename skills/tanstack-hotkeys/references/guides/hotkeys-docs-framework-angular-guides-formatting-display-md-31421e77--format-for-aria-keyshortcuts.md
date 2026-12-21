# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format for `aria-keyshortcuts`

`injectFormatForAria()` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `injectFormatForDisplay()`. See [Accessibility](./hotkeys-docs-framework-angular-guides-accessibility-md-acf0aad2.md#source-hotkeys-docs-framework-angular-guides-accessibility-md) for placement rules.

```ts
import { Component } from '@angular/core'
import {
  injectFormatForAria,
  injectFormatForDisplay,
  injectHotkey,
} from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-search-button',
  template: `
    <button
      (click)="openSearch()"
      [attr.aria-keyshortcuts]="formatForAria('Mod+K')"
    >
      Search <kbd>{{ formatForDisplay('Mod+K') }}</kbd>
    </button>
  `,
})
export class SearchButtonComponent {
  readonly formatForAria = injectFormatForAria()
  readonly formatForDisplay = injectFormatForDisplay()

  constructor() {
    injectHotkey('Mod+K', () => this.openSearch())
  }

  openSearch() {
    // ...
  }
}
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so `[attr.aria-keyshortcuts]` omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
