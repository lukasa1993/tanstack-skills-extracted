# Custom Hotkey Recording — Overview

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md-c0532132.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

`useHotkeyRecorder` lets users customize a shortcut by pressing keys directly, just like an IDE or operating system settings panel. You only need it when your app supports user-customizable shortcuts. Pair it with [App (Global) Hotkeys](./hotkeys-docs-framework-vue-guides-app-hotkeys-md-a950ea41.md#source-hotkeys-docs-framework-vue-guides-app-hotkeys-md) and [Custom (User) Hotkeys](./hotkeys-docs-framework-vue-guides-custom-hotkeys-md-b3e36b7c.md#source-hotkeys-docs-framework-vue-guides-custom-hotkeys-md) to validate, persist, and display customized bindings across your entire app.

While a recorder is listening, registered hotkeys pause automatically so pressing `Mod+S` to bind it does not also trigger Save. Components cached by `<KeepAlive>` also stop recording automatically while deactivated.
