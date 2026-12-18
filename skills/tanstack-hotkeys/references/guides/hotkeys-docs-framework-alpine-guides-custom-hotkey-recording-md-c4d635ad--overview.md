# Custom Hotkey Recording — Overview

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

`createHotkeyRecorder` lets users customize a shortcut by pressing keys directly, just like an IDE or operating system settings panel. Pass it an owner from `createHotkeysScope` so it cleans up automatically in `destroy()`. You only need it when your app supports user-customizable shortcuts. Pair it with [App (Global) Hotkeys](./hotkeys-docs-framework-alpine-guides-app-hotkeys-md-06d36fd9.md#source-hotkeys-docs-framework-alpine-guides-app-hotkeys-md) and [Custom (User) Hotkeys](./hotkeys-docs-framework-alpine-guides-custom-hotkeys-md-9eb32f97.md#source-hotkeys-docs-framework-alpine-guides-custom-hotkeys-md) to validate, persist, and display customized bindings across your entire app.

While a recorder is listening, registered hotkeys pause automatically so pressing `Mod+S` to bind it does not also trigger Save.
