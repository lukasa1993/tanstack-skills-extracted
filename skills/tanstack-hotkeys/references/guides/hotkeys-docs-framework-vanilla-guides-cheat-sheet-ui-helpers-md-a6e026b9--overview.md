# Cheat Sheet Ui Helpers — Overview

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

Hand-maintained shortcut tables almost always drift out of sync with real handlers. Instead, build cheat sheets and command palettes directly from the hotkeys TanStack Hotkeys already tracks, formatted with `formatForDisplay` (see [Formatting & Display](./hotkeys-docs-framework-vanilla-guides-formatting-display-md-8f083d95.md#source-hotkeys-docs-framework-vanilla-guides-formatting-display-md)).

The following sources cover the two common setups:

- **`manager.registrations`** holds every current registration from `manager.register`. Use it for smaller apps, context-sensitive help lists, and command palettes that run active actions.
- **`store.getList(...)`** on the `AppHotkeysStore` from `provideAppHotkeys` returns every declared [App (Global) Hotkey](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md), including shortcuts that nothing has registered yet. Use it for app-wide cheat sheets and settings screens.
