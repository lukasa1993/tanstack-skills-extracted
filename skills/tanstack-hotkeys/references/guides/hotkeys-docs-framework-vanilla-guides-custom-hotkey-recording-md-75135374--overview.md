# Custom Hotkey Recording — Overview

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

`HotkeyRecorder` lets users customize a shortcut by pressing keys directly, just like an IDE or operating system settings panel. You only need it when your app supports user-customizable shortcuts. Pair it with [App (Global) Hotkeys](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md) and [Custom (User) Hotkeys](./hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md-8cd9e913.md#source-hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md) to validate, persist, and display customized bindings across your entire app.

While a recorder is listening, registered hotkeys pause automatically so pressing `Mod+S` to bind it does not also trigger Save.
