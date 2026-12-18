# Choosing Valid Hotkeys — Why `Mod` with a symbol misses some Macs

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-choosing-valid-hotkeys-md-3ef47b58.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Why `Mod` with a symbol misses some Macs

`Mod+?` represents `Control+Shift+/` on Windows and `Command+Shift+/` on macOS. On Windows and Linux it works across layouts, but macOS is less predictable.

When `Command` is held, macOS browsers report a different character for some shifted punctuation keys than the one they normally type. `Command+Shift` on the key that types `?` reports `/` on German and Dvorak, `'` on Spanish, and `+` on Swedish. As a result, `Mod+?` works on US, UK, French, and Italian Macs, but not on German, Dvorak, Spanish, or Swedish Macs.

No single symbol spelling covers every Mac layout under `Command`. You have three ways to handle this:

- **Use a letter or digit across platforms** (such as `Mod+Shift+K` or `Mod+Shift+1`) for critical shortcuts like opening a command palette.
- **Give macOS its own override** with a [platform hotkey object](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md) while keeping `Mod+?` on Windows and Linux.
- **Add fallback [`alternates`](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md)** so users on affected Mac layouts still have a working shortcut alongside the primary binding:

```ts
// Keep Mod+? on Windows/Linux, and use a letter chord on macOS
this.hotkeys.createHotkey({ default: 'Mod+?', mac: 'Mod+Shift+H' }, () => openHelp())

// Or keep Mod+? primary and add alternates that work on every Mac layout
this.hotkeys.createHotkey(
  { default: 'Mod+?', alternates: ['Mod+Shift+H', '?'] },
  () => openHelp(),
)
```

See [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md) for the full mechanics.
