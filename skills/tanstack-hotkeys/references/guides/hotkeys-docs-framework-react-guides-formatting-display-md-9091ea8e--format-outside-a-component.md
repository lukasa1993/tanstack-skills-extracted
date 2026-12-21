# Formatting Display — Format outside a component

[Guide and prerequisites](./hotkeys-docs-framework-react-guides-formatting-display-md-9091ea8e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format outside a component

Hooks cannot run inside React Server Components, plain modules, or unit tests. Call `formatForDisplay` or `formatForAria` directly and pass `platform` yourself:

```ts
import { formatForAria, formatForDisplay } from '@tanstack/react-hotkeys'

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForAria('Mod+S', { platform: 'mac' }) // 'Meta+S'
```

The standalone functions do not read `HotkeysProvider` or check active registrations, and they use only the `layoutMap` you pass (use `loadKeyboardLayout()` and `getKeyboardLayoutStore()` to read the browser layout outside React).

> [!NOTE]
> Both `formatForDisplay` and `formatForAria` are marked `@deprecated` on `@tanstack/react-hotkeys` solely so editor autocomplete steers component code toward `useFormatForDisplay()` and `useFormatForAria()`. Calling them directly outside components is supported and expected.

For low-level hotkey string parsing, normalization, equality checks, and validation, see [Core hotkey utilities](./hotkeys-docs-framework-react-guides-hotkey-manager-md-8041d892.md#source-hotkeys-docs-framework-react-guides-hotkey-manager-md). For server-rendered platform detection, see [SSR & Hydration](./hotkeys-docs-framework-react-guides-ssr-md-35086cce.md#source-hotkeys-docs-framework-react-guides-ssr-md).

Try these formatting options interactively in the [TanStack Start example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/react/useFormatForDisplay-tanstack-start), or continue to [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-react-guides-cheat-sheet-ui-helpers-md-5cace2b3.md#source-hotkeys-docs-framework-react-guides-cheat-sheet-ui-helpers-md).
