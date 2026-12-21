# Formatting Display — Label physical keys for the user's keyboard

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Label physical keys for the user's keyboard

Physical bindings follow key position (`[KeyW]` is always the US W slot, which prints `Z` on a French AZERTY keyboard). `injectFormatForDisplay()` automatically swaps physical codes to the character printed on the user's keyboard where supported:

```ts
import { Component } from '@angular/core'
import { injectFormatForDisplay } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-move-up',
  // 'W' on QWERTY, 'Z' on AZERTY
  template: `<kbd>{{ formatForDisplay('[KeyW]') }}</kbd>`,
})
export class MoveUpComponent {
  readonly formatForDisplay = injectFormatForDisplay()
}
```

> [!IMPORTANT]
> **Browser support:** `navigator.keyboard.getLayoutMap()` works only in **Chromium browsers** (Chrome and Edge). Firefox and Safari fall back to US QWERTY labels. Inside cross-origin iframes, Chromium also requires `allow="keyboard-map"`.

A few details on how layout loading behaves:

- The layout loads asynchronously after the first label renders, so the initial or server render shows the US fallback before updating; subsequent components get the resolved map immediately.
- Only physical bindings (`[KeyQ]`) change. Logical bindings (`Mod+Q`) always display their character, and key matching never depends on the layout map.
- The layout refreshes whenever the window regains focus, because browsers do not emit a layout-change event.

To read the loaded map directly (for example, to render an on-screen keyboard), call `injectKeyboardLayout()`. To disable browser layout detection across your app, pass `keyboardLayout: false` to `provideHotkeys`:

```ts
provideHotkeys({ defaultOptions: { keyboardLayout: false } })
```

If your app already tracks the user's layout, pass any `Map`-like `{ get(code): string | undefined }` object as `layoutMap` to override browser detection:

```ts
const layoutMap = new Map([['KeyQ', 'a']])

formatForDisplay('Mod+[KeyQ]', { platform: 'mac', layoutMap }) // '⌘ A'
formatForDisplay('Mod+Q', { platform: 'mac', layoutMap }) // '⌘ Q' (logical key unchanged)
```
