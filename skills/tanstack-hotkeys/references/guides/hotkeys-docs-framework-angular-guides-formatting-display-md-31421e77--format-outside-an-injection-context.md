# Formatting Display — Format outside an injection context

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format outside an injection context

`injectFormatForDisplay` and `injectFormatForAria` require an injection context. In plain modules or unit tests without `TestBed`, call `formatForDisplay` or `formatForAria` directly and pass `platform` yourself:

```ts
import { formatForAria, formatForDisplay } from '@tanstack/angular-hotkeys'

formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForAria('Mod+S', { platform: 'mac' }) // 'Meta+S'
```

The standalone functions do not read `provideHotkeys` or check active registrations, and they use only the `layoutMap` you pass (use `loadKeyboardLayout()` and `getKeyboardLayoutStore()` to read the browser layout outside Angular).

> [!NOTE]
> Both `formatForDisplay` and `formatForAria` are marked `@deprecated` on `@tanstack/angular-hotkeys` solely so editor autocomplete steers component code toward `injectFormatForDisplay()` and `injectFormatForAria()`. Calling them directly outside injection contexts is supported and expected.

For low-level hotkey string parsing, normalization, equality checks, and validation, see [Core hotkey utilities](./hotkeys-docs-framework-angular-guides-hotkey-manager-md-190fe5ab.md#source-hotkeys-docs-framework-angular-guides-hotkey-manager-md). For server-rendered platform detection, see [SSR & Hydration](./hotkeys-docs-framework-angular-guides-ssr-md-05bcc1b5.md#source-hotkeys-docs-framework-angular-guides-ssr-md).

Try these formatting options interactively in the [Angular SSR cheat sheet example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/angular/injectFormatForDisplay-angular-ssr), or continue to [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-angular-guides-cheat-sheet-ui-helpers-md-725426f1.md#source-hotkeys-docs-framework-angular-guides-cheat-sheet-ui-helpers-md).
