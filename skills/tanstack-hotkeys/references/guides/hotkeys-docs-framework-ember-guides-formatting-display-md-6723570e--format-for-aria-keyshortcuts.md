# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-formatting-display-md-6723570e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format for `aria-keyshortcuts`

`useFormatForAria()` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `useFormatForDisplay()`. See [Accessibility](./hotkeys-docs-framework-ember-guides-accessibility-md-63e1477f.md#source-hotkeys-docs-framework-ember-guides-accessibility-md) for placement rules.

```gts
import Component from '@glimmer/component'
import { on } from '@ember/modifier'
import {
  useFormatForAria,
  useFormatForDisplay,
  useHotkey,
} from '@tanstack/ember-hotkeys'

export default class SearchButton extends Component {
  formatForAria = useFormatForAria()
  formatForDisplay = useFormatForDisplay()
  search = () => openSearch()

  <template>
    {{useHotkey 'Mod+K' this.search}}
    <button
      type="button"
      aria-keyshortcuts={{this.formatForAria 'Mod+K'}}
      {{on 'click' this.search}}
    >
      Search <kbd>{{this.formatForDisplay 'Mod+K'}}</kbd>
    </button>
  </template>
}
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so Glimmer omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
