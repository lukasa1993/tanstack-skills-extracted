# Formatting Display — Format outside a component

[Guide and prerequisites](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format outside a component

Hooks cannot run inside plain modules or unit tests. Call `formatForDisplay` or `formatForAria` directly and pass `platform` yourself:

```ts
import { formatForAria, formatForDisplay } from '@tanstack/preact-hotkeys'

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForAria('Mod+S', { platform: 'mac' }) // 'Meta+S'
```

The standalone functions do not read `HotkeysProvider` or check active registrations, and they use only the `layoutMap` you pass (use `loadKeyboardLayout()` and `getKeyboardLayoutStore()` to read the browser layout outside Preact).

> [!NOTE]
> Both `formatForDisplay` and `formatForAria` are marked `@deprecated` on `@tanstack/preact-hotkeys` solely so editor autocomplete steers component code toward `useFormatForDisplay()` and `useFormatForAria()`. Calling them directly outside components is supported and expected.

For low-level hotkey string parsing, normalization, equality checks, and validation, see [Core hotkey utilities](./hotkeys-docs-framework-preact-guides-hotkey-manager-md-60f997b1.md#source-hotkeys-docs-framework-preact-guides-hotkey-manager-md). For server-rendered platform detection, see [SSR & Hydration](./hotkeys-docs-framework-preact-guides-ssr-md-41b38694.md#source-hotkeys-docs-framework-preact-guides-ssr-md).

Try these formatting options interactively in the [Astro example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/preact/useFormatForDisplay-astro), or continue to [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md).
