# Hotkeys Provider And Scopes — Set app-wide preferences

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Set app-wide preferences

These settings apply to the whole app, whichever provider sets them, so set them on your root `HotkeysProvider`:

- **`:suspend-character-keys`** pauses document-level single-key shortcuts (`K`, `['G', 'H']`) for users who turn them off. `@suspend-character-keys-change` runs when `useSuspendCharacterKeys` changes it. See [Accessibility](./hotkeys-docs-framework-vue-guides-accessibility-md-1f6185d7.md#source-hotkeys-docs-framework-vue-guides-accessibility-md).
- **`:hotkey-hint-mode`** decides when hints show. `@hotkey-hint-mode-change` runs when `useHotkeyHintMode` changes it. See [Hotkey Hints](./hotkeys-docs-framework-vue-guides-hotkey-hints-md-bd147de8.md#source-hotkeys-docs-framework-vue-guides-hotkey-hints-md). `provideHotkeysContext` takes the same options as refs or getters.
