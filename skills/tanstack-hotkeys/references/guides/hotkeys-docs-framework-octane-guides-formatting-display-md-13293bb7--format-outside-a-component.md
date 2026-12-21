# Formatting Display — Format outside a component

[Guide and prerequisites](./hotkeys-docs-framework-octane-guides-formatting-display-md-13293bb7.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format outside a component

Hooks cannot run inside plain modules, server code, or unit tests. Call `formatForDisplay` or `formatForAria` directly and pass `platform` yourself:

```ts
import { formatForAria, formatForDisplay } from '@tanstack/octane-hotkeys'

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForAria('Mod+S', { platform: 'mac' }) // 'Meta+S'
```

The standalone functions do not read `HotkeysProvider` or check active registrations, and they use only the `layoutMap` you pass (use `loadKeyboardLayout()` and `getKeyboardLayoutStore()` to read the browser layout outside Octane).

> [!NOTE]
> Both `formatForDisplay` and `formatForAria` are marked `@deprecated` on `@tanstack/octane-hotkeys` solely so editor autocomplete steers component code toward `useFormatForDisplay()` and `useFormatForAria()`. Calling them directly outside components is supported and expected.

For low-level hotkey string parsing, normalization, equality checks, and validation, see [Core hotkey utilities](./hotkeys-docs-framework-octane-guides-hotkey-manager-md-1ee89e7f.md#source-hotkeys-docs-framework-octane-guides-hotkey-manager-md). For server-rendered platform detection, see [SSR & Hydration](./hotkeys-docs-framework-octane-guides-ssr-md-afdbc3de.md#source-hotkeys-docs-framework-octane-guides-ssr-md).

Try these formatting options interactively in the [Astro example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/octane/useFormatForDisplay-astro), or continue to [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-octane-guides-cheat-sheet-ui-helpers-md-3e802195.md#source-hotkeys-docs-framework-octane-guides-cheat-sheet-ui-helpers-md).
