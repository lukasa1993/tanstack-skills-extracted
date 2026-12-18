# Formatting Display — Label physical keys for the user's keyboard

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-formatting-display-md-6723570e.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Label physical keys for the user's keyboard

Physical bindings follow key position (`[KeyW]` is always the US W slot, which prints `Z` on a French AZERTY keyboard). `useFormatForDisplay()` automatically swaps physical codes to the character printed on the user's keyboard where supported:

```gts
import Component from '@glimmer/component'
import { useFormatForDisplay } from '@tanstack/ember-hotkeys'

export default class MoveUp extends Component {
  formatForDisplay = useFormatForDisplay()

  <template>
    {{! 'W' on QWERTY, 'Z' on AZERTY }}
    <kbd>{{this.formatForDisplay '[KeyW]'}}</kbd>
  </template>
}
```

> [!IMPORTANT]
> **Browser support:** `navigator.keyboard.getLayoutMap()` works only in **Chromium browsers** (Chrome and Edge). Firefox and Safari fall back to US QWERTY labels. Inside cross-origin iframes, Chromium also requires `allow="keyboard-map"`.

A few details on how layout loading behaves in Ember:

- The layout loads asynchronously after the first render that formats a physical binding, so the initial or FastBoot render shows the US fallback before updating; subsequent components get the resolved map immediately.
- Only physical bindings (`[KeyQ]`) change. Logical bindings (`Mod+Q`) always display their character, and key matching never depends on the layout map.
- Because `useFormatForDisplay()` has no component owner, it reads the layout once and does not re-read on window focus by itself. Call `useKeyboardLayout(this)` in a root component (such as your application shell) to keep the layout refreshed whenever the window regains focus, or to read the layout map directly for custom UI like an on-screen keyboard:

```gts
import Component from '@glimmer/component'
import { useKeyboardLayout } from '@tanstack/ember-hotkeys'

export default class AppShell extends Component {
  layout = useKeyboardLayout(this)

  <template>{{yield}}</template>
}
```

To disable browser layout detection across components, set `keyboardLayout: false` in `createHotkeysScope` and pass that scope to `useFormatForDisplay` and `useKeyboardLayout`:

```ts
hotkeys = createHotkeysScope({ keyboardLayout: false })
formatForDisplay = useFormatForDisplay(this.hotkeys)
```

If your app already tracks the user's layout, pass any `Map`-like `{ get(code): string | undefined }` object as `layoutMap` to override browser detection:

```ts
const layoutMap = new Map([['KeyQ', 'a']])

formatForDisplay('Mod+[KeyQ]', { platform: 'mac', layoutMap }) // '⌘ A'
formatForDisplay('Mod+Q', { platform: 'mac', layoutMap }) // '⌘ Q' (logical key unchanged)
```
