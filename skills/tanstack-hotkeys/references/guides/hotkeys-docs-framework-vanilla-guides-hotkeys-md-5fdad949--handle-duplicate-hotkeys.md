# Hotkeys — Handle duplicate hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Handle duplicate hotkeys

Registering the same canonical binding on the same target, scope, and `eventType` logs a console warning in development and runs both callbacks (`Mod+S` and `Meta+S` are identical on macOS). Change this with `conflictBehavior`:

- `'warn'` (default): logs a development warning and keeps both registrations
- `'error'`: throws an error from `register`
- `'allow'`: keeps both silently

Two sequences conflict only when all steps match (`['G', 'H']` and `['G', 'S']` do not). Registrations in different [scopes](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md) never conflict either. When both scopes are active, the higher-precedence scope handles overlapping chords and sequences that complete in both.
