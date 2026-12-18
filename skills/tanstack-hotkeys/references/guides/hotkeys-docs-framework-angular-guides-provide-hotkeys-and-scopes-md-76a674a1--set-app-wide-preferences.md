# Provide Hotkeys And Scopes — Set app-wide preferences

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Set app-wide preferences

These settings apply to the whole app, whichever provider sets them, so set them on your root `provideHotkeys`:

- **`suspendCharacterKeys`** pauses document-level single-key shortcuts (`K`, `['G', 'H']`) for users who turn them off. `onSuspendCharacterKeysChange` runs when `injectSuspendCharacterKeys` changes it. See [Accessibility](./hotkeys-docs-framework-angular-guides-accessibility-md-acf0aad2.md#source-hotkeys-docs-framework-angular-guides-accessibility-md).
- **`hotkeyHintMode`** decides when hints show. `onHotkeyHintModeChange` runs when `injectHotkeyHintMode` changes it. See [Hotkey Hints](./hotkeys-docs-framework-angular-guides-hotkey-hints-md-7e437993.md#source-hotkeys-docs-framework-angular-guides-hotkey-hints-md).
