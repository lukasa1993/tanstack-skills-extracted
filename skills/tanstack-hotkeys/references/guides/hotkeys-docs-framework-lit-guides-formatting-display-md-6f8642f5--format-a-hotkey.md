# Formatting Display — Format a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-formatting-display-md-6f8642f5.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format a hotkey

Create a `FormatForDisplayController` as a class field, then call `this.formatForDisplay.format(...)` anywhere in `render()`, including inside loops and conditionals:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { FormatForDisplayController } from '@tanstack/lit-hotkeys'

@customElement('save-button')
class SaveButton extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)

  render() {
    return html`
      <button>
        Save <kbd>${this.formatForDisplay.format('Mod+S')}</kbd>
      </button>
    `
  }
}
```

The controller uses its `platform` option (or detects the platform from `navigator` when unset) and loads the browser's keyboard layout map for physical codes in Chromium browsers. `format` does not depend on `this`, so you can store it in a local variable.

Pass a second argument to override options for a single call:

```ts
const formatForDisplay = this.formatForDisplay.format

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForDisplay('Mod+[KeyS]', { platform: 'mac' }) // '⌘ S'
formatForDisplay({ code: 'KeyS', mod: true }, { platform: 'windows' }) // 'Ctrl+S'
formatForDisplay('Mod+[Digit2]', { platform: 'windows' }) // 'Ctrl+2'
```

By default:

- **macOS** uses symbols joined with spaces in Control, Option, Shift, Command order (`Mod+Shift+S` formats as `⇧ ⌘ S`).
- **Windows and Linux** use text names joined with `+` (`Ctrl+Shift+S`).
- **Physical codes** strip brackets and shorten prefixes (`KeyS` becomes `S`, `Digit2` becomes `2`), keeping readable numpad, punctuation, and ISO/JIS legends (`[IntlBackslash]` shows `\`, `[IntlYen]` shows `¥`).
- **Any hotkey input works:** chords, sequences, chord objects, single keys (`'Escape'`), or standalone modifiers (`'Shift'`). To format a raw key string from a `KeyboardEvent` outside the strict `Key` union, wrap it as `{ key }`.
