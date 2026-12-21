# Custom Hotkey Recording — Keep recorded shortcuts portable across platforms

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Keep recorded shortcuts portable across platforms

`Mod`, `Shift`, and `Alt` travel cleanly between macOS, Windows, and Linux because the recorder normalizes Command on macOS and Control elsewhere to `Mod`. Two modifiers remain platform-specific: `Control` recorded on a Mac (`Control+S`) collides with `Mod+S` on Windows, and the Windows key (`Meta`) becomes Command on macOS.

If your app syncs user shortcuts across devices, pick one approach:

- Store `context.platform` alongside each saved shortcut and apply it only on that OS.
- Reject platform-specific modifiers in `validate` so every saved binding works everywhere:

```ts
private recorder = new HotkeyRecorderController(this, {
  validate: (_hotkey, { parsedChord, platform }) =>
    !(platform === 'mac' ? parsedChord.ctrl : parsedChord.meta) ||
    'Use Ctrl or Cmd, Shift, and Alt.',
  onRecord: (hotkey) => this.saveHotkey(hotkey),
})
```
