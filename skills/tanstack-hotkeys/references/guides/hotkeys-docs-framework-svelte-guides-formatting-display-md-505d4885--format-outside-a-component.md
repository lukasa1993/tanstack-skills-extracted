# Formatting Display — Format outside a component

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-formatting-display-md-505d4885.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format outside a component

Context helpers like `getFormatForDisplay()` must run during component initialization. In SvelteKit `load` functions, plain modules, or unit tests, call `formatForDisplay` or `formatForAria` directly and pass `platform` yourself:

```ts
import { formatForAria, formatForDisplay } from '@tanstack/svelte-hotkeys'

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForAria('Mod+S', { platform: 'mac' }) // 'Meta+S'
```

The standalone functions do not read `HotkeysProvider` or check active registrations, and they use only the `layoutMap` you pass (use `loadKeyboardLayout()` and `getKeyboardLayoutStore()` to read the browser layout outside Svelte).

> [!NOTE]
> Both `formatForDisplay` and `formatForAria` are marked `@deprecated` on `@tanstack/svelte-hotkeys` solely so editor autocomplete steers component code toward `getFormatForDisplay()` and `getFormatForAria()`. Calling them directly outside components is supported and expected.

For low-level hotkey string parsing, normalization, equality checks, and validation, see [Core hotkey utilities](./hotkeys-docs-framework-svelte-guides-hotkey-manager-md-b315025c.md#source-hotkeys-docs-framework-svelte-guides-hotkey-manager-md). For server-rendered platform detection, see [SSR & Hydration](./hotkeys-docs-framework-svelte-guides-ssr-md-7ec58d3e.md#source-hotkeys-docs-framework-svelte-guides-ssr-md).

Try these formatting options interactively in the [SvelteKit example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/svelte/getFormatForDisplay-sveltekit), or continue to [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-svelte-guides-cheat-sheet-ui-helpers-md-95cb1921.md#source-hotkeys-docs-framework-svelte-guides-cheat-sheet-ui-helpers-md).
