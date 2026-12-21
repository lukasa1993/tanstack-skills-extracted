# Formatting Display — Overview

[Guide and prerequisites](./hotkeys-docs-framework-octane-guides-formatting-display-md-13293bb7.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

Always store and register raw hotkey strings (like `'Mod+S'`), and format them only at render time. Labels are for humans, never for storage or registration.

`useFormatForDisplay()` returns a formatter that automatically matches the user's operating system (`⌘ S` on macOS, `Ctrl+S` elsewhere) and keyboard layout:

| Where labels render | Extra setup |
| --- | --- |
| Browser-only SPA (Vite, client apps) | None |
| Server-rendered then hydrated | Pass `platform` to `HotkeysProvider` from the request ([SSR & Hydration](./hotkeys-docs-framework-octane-guides-ssr-md-afdbc3de.md#source-hotkeys-docs-framework-octane-guides-ssr-md)) |
| Static or prerendered pages | None, or wrap labels in a client-only component ([Static pages](./hotkeys-docs-framework-octane-guides-ssr-md-afdbc3de.md#source-hotkeys-docs-framework-octane-guides-ssr-md)) |
