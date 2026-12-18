# Custom Hotkey Recording — Overview

[Guide and prerequisites](./hotkeys-docs-framework-react-guides-custom-hotkey-recording-md-376391c6.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

`useHotkeyRecorder` lets users customize a shortcut by pressing keys directly, just like an IDE or operating system settings panel. You only need it when your app supports user-customizable shortcuts. Pair it with [App (Global) Hotkeys](./hotkeys-docs-framework-react-guides-app-hotkeys-md-211e92b7.md#source-hotkeys-docs-framework-react-guides-app-hotkeys-md) and [Custom (User) Hotkeys](./hotkeys-docs-framework-react-guides-custom-hotkeys-md-0035b1a7.md#source-hotkeys-docs-framework-react-guides-custom-hotkeys-md) to validate, persist, and display customized bindings across your entire app.

While a recorder is listening, registered hotkeys pause automatically so pressing `Mod+S` to bind it does not also trigger Save.
