# Sensible Defaults — `Mod` follows the platform

[Guide and prerequisites](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md) · Release-matched documentation · `@tanstack/hotkeys@0.40.2`.

## `Mod` follows the platform

`Mod` resolves to the platform's primary shortcut modifier: Command (`Meta`) on macOS, and Control on Windows and Linux. A single `Mod+S` binding adapts to each user's operating system automatically.

- **Platform detection.** Detected from `navigator` in the browser, defaulting to `'linux'` during server rendering where `navigator` doesn't exist. Pass `platform: 'mac' | 'windows' | 'linux'` to override detection in tests or when previewing another OS.
- **Same chord, different spellings.** On Windows and Linux, `Mod+S`, `Control+S`, and `ctrl+s` parse to the same chord, so they match the same press and collide as duplicates. On macOS, `Control+S` and `Mod+S` stay separate, because Control isn't the primary modifier there. A registration keeps a string hotkey as you wrote it. A chord object registers in normalized form, such as `Mod+S` for `{ key: 'S', mod: true }`.
