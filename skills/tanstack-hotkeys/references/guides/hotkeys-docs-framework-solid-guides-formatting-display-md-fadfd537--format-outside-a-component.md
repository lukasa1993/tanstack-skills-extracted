# Formatting Display — Format outside a component

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-formatting-display-md-fadfd537.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format outside a component

Primitives cannot run inside plain modules or unit tests. Call `formatForDisplay` or `formatForAria` directly and pass `platform` yourself:

```ts
import { formatForAria, formatForDisplay } from '@tanstack/solid-hotkeys'

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForAria('Mod+S', { platform: 'mac' }) // 'Meta+S'
```

The standalone functions do not read `HotkeysProvider` or check active registrations, and they use only the `layoutMap` you pass (use `loadKeyboardLayout()` and `getKeyboardLayoutStore()` to read the browser layout outside Solid).

> [!NOTE]
> Both `formatForDisplay` and `formatForAria` are marked `@deprecated` on `@tanstack/solid-hotkeys` solely so editor autocomplete steers component code toward `createFormatForDisplay()` and `createFormatForAria()`. Calling them directly outside components is supported and expected.

For low-level hotkey string parsing, normalization, equality checks, and validation, see [Core hotkey utilities](./hotkeys-docs-framework-solid-guides-hotkey-manager-md-d1ae34aa.md#source-hotkeys-docs-framework-solid-guides-hotkey-manager-md). For server-rendered platform detection, see [SSR & Hydration](./hotkeys-docs-framework-solid-guides-ssr-md-d6a11382.md#source-hotkeys-docs-framework-solid-guides-ssr-md).

Try these formatting options interactively in the [TanStack Start example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/solid/createFormatForDisplay-tanstack-start), or continue to [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md-db8cc71d.md#source-hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md).
