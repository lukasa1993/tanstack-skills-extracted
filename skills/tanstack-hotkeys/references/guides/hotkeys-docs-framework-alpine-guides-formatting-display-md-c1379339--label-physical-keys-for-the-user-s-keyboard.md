# Formatting Display — Label physical keys for the user's keyboard

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-formatting-display-md-c1379339.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Label physical keys for the user's keyboard

Physical bindings follow key position (`[KeyW]` is always the US W slot, which prints `Z` on a French AZERTY keyboard). `createFormatForDisplay()` automatically swaps physical codes to the character printed on the user's keyboard where supported:

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope } from '@tanstack/alpine-hotkeys'

Alpine.data('moveUp', () => {
  const hotkeys = createHotkeysScope()
  const formatForDisplay = hotkeys.createFormatForDisplay()

  return {
    get label() {
      return formatForDisplay('[KeyW]') // 'W' on QWERTY, 'Z' on AZERTY
    },
    destroy() {
      hotkeys.destroy()
    },
  }
})
```

```html
<kbd x-data="moveUp" x-text="label"></kbd>
```

> [!IMPORTANT]
> **Browser support:** `navigator.keyboard.getLayoutMap()` works only in **Chromium browsers** (Chrome and Edge). Firefox and Safari fall back to US QWERTY labels. Inside cross-origin iframes, Chromium also requires `allow="keyboard-map"`.

A few details on how layout loading behaves:

- The layout loads asynchronously when the first `createFormatForDisplay()` runs, so format inside a getter or template expression (`x-text`) so Alpine re-evaluates it once the layout arrives. A plain static property (`label: formatForDisplay('[KeyW]')`) keeps its initial fallback.
- Only physical bindings (`[KeyQ]`) change. Logical bindings (`Mod+Q`) always display their character, and key matching never depends on the layout map.
- The layout refreshes whenever the window regains focus, because browsers do not emit a layout-change event.

To read the loaded map directly (for example, to render an on-screen keyboard), call `hotkeys.createKeyboardLayout()`. To disable browser layout detection, pass `keyboardLayout: false` in the default options of `createHotkeysScope`:

```ts
const hotkeys = createHotkeysScope({ keyboardLayout: false })
```

If your app already tracks the user's layout, pass any `Map`-like `{ get(code): string | undefined }` object as `layoutMap` to override browser detection:

```ts
const layoutMap = new Map([['KeyQ', 'a']])

formatForDisplay('Mod+[KeyQ]', { platform: 'mac', layoutMap }) // '⌘ A'
formatForDisplay('Mod+Q', { platform: 'mac', layoutMap }) // '⌘ Q' (logical key unchanged)
```
