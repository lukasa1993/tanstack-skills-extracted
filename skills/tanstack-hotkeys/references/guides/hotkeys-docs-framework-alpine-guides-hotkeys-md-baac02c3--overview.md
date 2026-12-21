# Hotkeys — Overview

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

`createHotkey` registers a keyboard shortcut on an owner from `createHotkeysScope`, and `createHotkeys` registers a list of them. Both methods accept chords, sequences, and the same set of options, and clean up automatically when you call `destroy()` on the owner. To register shortcuts outside Alpine components or activate scopes, see [Hotkey Manager](./hotkeys-docs-framework-alpine-guides-hotkey-manager-md-37a873d6.md#source-hotkeys-docs-framework-alpine-guides-hotkey-manager-md).
