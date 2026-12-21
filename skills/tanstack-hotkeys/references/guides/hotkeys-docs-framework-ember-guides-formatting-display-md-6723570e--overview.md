# Formatting Display — Overview

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-formatting-display-md-6723570e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

Always store and register raw hotkey strings (like `'Mod+S'`), and format them only at render time. Labels are for humans, never for storage or registration.

`useFormatForDisplay()` returns a formatter function that automatically matches the user's operating system (`⌘ S` on macOS, `Ctrl+S` elsewhere) and keyboard layout:

| Where labels render | Extra setup |
| --- | --- |
| Browser-only SPA | None |
| FastBoot server-rendered then rehydrated | Pass `platform` on a `createHotkeysScope` scope from the request ([SSR & Hydration](./hotkeys-docs-framework-ember-guides-ssr-md-78704d49.md#source-hotkeys-docs-framework-ember-guides-ssr-md)) |
| Static or Prember prerendered pages | None, or gate labels on browser rendering ([Static pages](./hotkeys-docs-framework-ember-guides-ssr-md-78704d49.md#source-hotkeys-docs-framework-ember-guides-ssr-md)) |
