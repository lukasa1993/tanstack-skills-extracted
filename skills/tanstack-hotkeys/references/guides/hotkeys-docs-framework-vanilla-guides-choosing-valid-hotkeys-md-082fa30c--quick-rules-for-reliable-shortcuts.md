# Choosing Valid Hotkeys — Quick rules for reliable shortcuts

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md-082fa30c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Quick rules for reliable shortcuts

When picking shortcuts for a new app, these habits avoid almost every cross-platform surprise:

- **Use `Mod` with letters or digits for core actions.** Chords like `Mod+S`, `Mod+K`, `Mod+Shift+K`, and `Mod+1` work across Windows, macOS, Linux, and international layouts.
- **Write the symbol directly instead of `Shift+symbol`.** Write `'?'` instead of `'Shift+/'`, and `'_'` instead of `'Shift+-'`.
- **Reserve physical codes for fixed positions.** Use them only as a last resort when the control must stay in the same place across layouts, such as movement keys in a game.
- **Stay clear of browser tab and OS shortcuts.** Chords like `Mod+W`, `Mod+T`, `Mod+N`, and `Control+Tab` belong to the browser in normal tabs.
- **Use platform overrides and `alternates` when one binding cannot cover every OS or layout.** Give a platform its own shortcut or supply fallback `alternates` instead of forcing every user onto a lowest-common-denominator key. See [Platform-specific hotkeys and alternates](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md).
