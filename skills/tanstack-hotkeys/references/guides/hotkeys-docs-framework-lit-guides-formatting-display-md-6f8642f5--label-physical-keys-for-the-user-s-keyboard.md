# Formatting Display — Label physical keys for the user's keyboard

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-formatting-display-md-6f8642f5.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Label physical keys for the user's keyboard

Physical bindings follow key position (`[KeyW]` is always the US W slot, which prints `Z` on a French AZERTY keyboard). `FormatForDisplayController` automatically swaps physical codes to the character printed on the user's keyboard where supported:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { FormatForDisplayController } from '@tanstack/lit-hotkeys'

@customElement('move-up')
class MoveUp extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)

  render() {
    // 'W' on QWERTY, 'Z' on AZERTY
    return html`<kbd>${this.formatForDisplay.format('[KeyW]')}</kbd>`
  }
}
```

> [!IMPORTANT]
> **Browser support:** `navigator.keyboard.getLayoutMap()` works only in **Chromium browsers** (Chrome and Edge). Firefox and Safari fall back to US QWERTY labels. Inside cross-origin iframes, Chromium also requires `allow="keyboard-map"`.

A few details on how layout loading behaves:

- The layout loads asynchronously when the first element with a controller connects, so the initial or server render shows the US fallback before updating; subsequent elements get the resolved map right after their first render so server-rendered elements hydrate unchanged.
- Only physical bindings (`[KeyQ]`) change. Logical bindings (`Mod+Q`) always display their character, and key matching never depends on the layout map.
- The layout refreshes whenever the window regains focus while a controller is connected, because browsers do not emit a layout-change event.

To read the loaded map directly (for example, to render an on-screen keyboard), add a `KeyboardLayoutController`. To disable browser layout detection on a controller, pass `keyboardLayout: false` (Lit has no provider, so set it on each formatter controller and do not create a `KeyboardLayoutController`):

```ts
private formatForDisplay = new FormatForDisplayController(this, {
  keyboardLayout: false,
})
```

If your app already tracks the user's layout, pass any `Map`-like `{ get(code): string | undefined }` object as `layoutMap` to override browser detection:

```ts
const layoutMap = new Map([['KeyQ', 'a']])

formatForDisplay('Mod+[KeyQ]', { platform: 'mac', layoutMap }) // '⌘ A'
formatForDisplay('Mod+Q', { platform: 'mac', layoutMap }) // '⌘ Q' (logical key unchanged)
```
