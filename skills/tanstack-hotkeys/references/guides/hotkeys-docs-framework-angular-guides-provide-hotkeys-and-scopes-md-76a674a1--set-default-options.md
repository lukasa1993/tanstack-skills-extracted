# Provide Hotkeys And Scopes — Set default options

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Set default options

Pass `defaultOptions` to configure defaults for everything below the provider:

```ts
import { ApplicationConfig } from '@angular/core'
import { provideHotkeys } from '@tanstack/angular-hotkeys'

export const appConfig: ApplicationConfig = {
  providers: [
    provideHotkeys({
      defaultOptions: {
        hotkey: { requireReset: true, timeout: 1500 },
        hotkeyRecorder: { idleTimeoutMs: 2000 },
      },
    }),
  ],
}
```

- **`hotkey`:** sets defaults for every `injectHotkey` and `injectHotkeys` below the provider (`requireReset` applies to chords, `timeout` applies to sequences). Call-site options always override provider defaults.
- **`hotkeyRecorder`:** sets defaults for every `injectHotkeyRecorder` below the provider.
- **`hotkeyHint`:** sets defaults, such as `delay`, for every `injectHotkeyHint` and `injectHotkeyHints` below the provider (see [Hotkey Hints](./hotkeys-docs-framework-angular-guides-hotkey-hints-md-7e437993.md#source-hotkeys-docs-framework-angular-guides-hotkey-hints-md)).
- **`formatForDisplay`:** sets defaults, such as `useSymbols`, `keyLabels`, or `alternatesSeparator`, for every label from `injectFormatForDisplay` below the provider (see [Formatting & Display](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md#source-hotkeys-docs-framework-angular-guides-formatting-display-md)).
- **`keyboardLayout: false`:** stops display formatters from querying the browser's keyboard layout map (see [Formatting & Display](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md#source-hotkeys-docs-framework-angular-guides-formatting-display-md)).

Nested `provideHotkeys` entries in a component's `providers` merge their `defaultOptions` on top of their parent's, so a feature subtree can customize one setting without replacing the root configuration.
