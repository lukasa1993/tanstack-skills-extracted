# Hotkeys Provider And Scopes — Overview

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

`HotkeysProvider` is optional. Without one, every hotkey uses the built-in defaults and belongs to the `'global'` scope, staying active whenever its component is mounted.

Add `HotkeysProvider` (or call `provideHotkeysContext` in `setup`) when you want to:

- Override default options for hotkeys or recorders across your app or a feature subtree
- Group shortcuts into **scopes** that turn on and off with dialogs, panels, or tabs
- Provide centralized [App (Global) Hotkeys](./hotkeys-docs-framework-vue-guides-app-hotkeys-md-a950ea41.md#source-hotkeys-docs-framework-vue-guides-app-hotkeys-md) and user overrides
