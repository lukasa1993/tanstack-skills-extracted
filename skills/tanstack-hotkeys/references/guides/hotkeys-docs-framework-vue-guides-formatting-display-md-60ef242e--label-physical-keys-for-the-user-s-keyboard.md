# Formatting Display — Label physical keys for the user's keyboard

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Label physical keys for the user's keyboard

Physical bindings follow key position (`[KeyW]` is always the US W slot, which prints `Z` on a French AZERTY keyboard). `useFormatForDisplay()` automatically swaps physical codes to the character printed on the user's keyboard where supported:

```vue
<script setup lang="ts">
import { useFormatForDisplay } from '@tanstack/vue-hotkeys'

const formatForDisplay = useFormatForDisplay()
</script>

<template>
  <!-- 'W' on QWERTY, 'Z' on AZERTY -->
  <kbd>{{ formatForDisplay('[KeyW]') }}</kbd>
</template>
```

> [!IMPORTANT]
> **Browser support:** `navigator.keyboard.getLayoutMap()` works only in **Chromium browsers** (Chrome and Edge). Firefox and Safari fall back to US QWERTY labels. Inside cross-origin iframes, Chromium also requires `allow="keyboard-map"`.

A few details on how layout loading behaves:

- The layout loads asynchronously when the first label mounts, so the initial or server render shows the US fallback before updating; subsequent components get the resolved map immediately.
- Only physical bindings (`[KeyQ]`) change. Logical bindings (`Mod+Q`) always display their character, and key matching never depends on the layout map.
- The layout refreshes whenever the window regains focus, because browsers do not emit a layout-change event.

To read the loaded map directly (for example, to render an on-screen keyboard), call `useKeyboardLayout()`. To disable browser layout detection across your app, pass `keyboardLayout: false` to `HotkeysProvider`:

```vue
<HotkeysProvider :default-options="{ keyboardLayout: false }">
  <AppContent />
</HotkeysProvider>
```

If your app already tracks the user's layout, pass any `Map`-like `{ get(code): string | undefined }` object as `layoutMap` to override browser detection:

```ts
const layoutMap = new Map([['KeyQ', 'a']])

formatForDisplay('Mod+[KeyQ]', { platform: 'mac', layoutMap }) // '⌘ A'
formatForDisplay('Mod+Q', { platform: 'mac', layoutMap }) // '⌘ Q' (logical key unchanged)
```
