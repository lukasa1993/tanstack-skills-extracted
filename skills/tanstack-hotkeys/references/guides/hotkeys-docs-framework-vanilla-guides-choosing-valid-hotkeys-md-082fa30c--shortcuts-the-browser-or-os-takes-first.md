# Choosing Valid Hotkeys — Shortcuts the browser or OS takes first

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md-082fa30c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Shortcuts the browser or OS takes first

Some chords never reach your web page. The browser or operating system intercepts them first, so your handler never runs and the user gets the built-in action instead.

TypeScript deliberately still accepts these chords. The same shortcut that a browser tab reserves can be completely free in an installed PWA window, in fullscreen mode, or in Electron. The types cannot know where your app runs, so they leave the choice to you.

### Browser tab shortcuts

In a normal browser tab, avoid relying on tab and window management shortcuts. Chrome reserves all of these in regular tabs, and Firefox and Safari reserve most of them as well:

| Chord | Browser action | Notes |
| --- | --- | --- |
| `Mod+W` | Close tab | Reserved across browsers |
| `Mod+T` | New tab | Reserved across browsers |
| `Mod+N` | New window | Reserved across browsers |
| `Mod+Shift+W` | Close window | Reserved in Chrome and Firefox |
| `Mod+Shift+T` | Reopen closed tab | Reserved in Chrome |
| `Mod+Shift+N` | New private window | Reserved in Chrome |
| `Control+Tab`, `Control+Shift+Tab` | Next and previous tab | Reserved across browsers |
| `Control+PageUp`, `Control+PageDown` | Next and previous tab (Windows/Linux) | Reserved in Chrome |
| `Mod+Q` | Quit app (macOS) | Reserved in Chrome and Safari on macOS |

In an installed web app (PWA) window, Chrome releases these shortcuts, and in fullscreen mode it keeps only the keys that exit fullscreen. If your app runs in a normal browser tab, choose different chords.

### Operating system shortcuts

Each operating system also reserves a handful of chords globally:

- **Windows:** `Control+Alt+Delete` and most shortcuts using the Windows key (`Meta`), such as `Windows+L`.
- **macOS:** `Command+Tab`, `Command+Space`, and `Command+Option+Escape`.
- **Linux:** `Control+Alt+F1` through `F12` (virtual terminals), plus desktop shortcuts on the Super key (such as in GNOME).

Because users can customize system shortcuts, no list is exhaustive. Prefer `Mod`, `Shift`, and `Alt` chords over `Meta` chords, which Windows largely reserves. When a chord is only reserved on one OS (such as `Mod+Q` on macOS), or when operating systems expect different native shortcuts, pass a [platform hotkey object](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md) to give that OS its own binding:

```ts
getHotkeyManager().register({ default: 'Mod+Q', mac: 'Control+Q' }, () =>
  toggleQuickActions(),
)
```

### Combinations that cannot fire on some layouts

These modifier combinations collide with character input on certain platforms:

- **macOS `Option` with a shifted symbol:** On a US Mac, `Option+Shift+/` types `¿` rather than `?`, so `Alt+?` and `Mod+Alt+?` never fire there. Choose a letter or offer an alternate shortcut.
- **`Control+Alt` on Windows layouts with `AltGr`:** Windows treats `Control+Alt` as `AltGr`. On a German keyboard, `Control+Alt+Q` types `@`, so a `Control+Alt+Q` binding never fires while an `@` binding does.
