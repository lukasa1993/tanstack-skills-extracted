# Overview — Why not write your own `keydown` listeners?

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Why not write your own `keydown` listeners?

On the surface, a keyboard shortcut looks like a three-line `addEventListener('keydown', ...)` call. For one shortcut on a US Mac in Chrome, it works. Then real users show up, and a pile of browser, OS, and accessibility edge cases hits all at once.

Here is what TanStack Hotkeys handles for you under the hood:

1. **Cross-platform `Mod` resolution:** maps `Mod` to `Command` on macOS and `Control` on Windows and Linux without manual `isMac` checks.
2. **Smart text-input protection:** ignores typing keys like `K` or `?` inside `<input>`, `<textarea>`, `<select>`, `contenteditable`, and open shadow roots while letting `Mod+S`, `Escape`, function keys, and media keys through.
3. **Native control and ARIA widget safety:** stops global shortcuts from hijacking `Space`, `Enter`, and arrow keys when focus is on buttons, checkboxes, sliders, links, menus, listboxes, tabs, or grids.
4. **International keyboard layouts:** matches logical characters on QWERTY, AZERTY, QWERTZ, and Dvorak, and falls back cleanly on Russian, Greek, Hebrew, and other non-Latin layouts so shortcuts keep working without switching languages.
5. **macOS `Option` and `Command+Shift` quirks:** compensates for macOS transforming characters when `Option` is held (`Option+S` typing `ß`) and reporting unshifted keys under `Command+Shift`.
6. **Dead keys and the digit row:** keeps `Mod+1` working on layouts like French AZERTY where unshifted number keys type `&` or `é`, without breaking browser zoom (`Mod+-` / `Mod++`).
7. **`AltGr` character input:** prevents Windows and Linux `AltGr` characters like `@` or `€` from accidentally firing `Control+Alt` shortcuts while typing.
8. **IME composition safety:** pauses hotkeys while users compose Japanese, Chinese, or Korean text, including the extra `Enter` Safari fires right after composition finishes.
9. **Stuck-key recovery:** clears held keys when the user switches apps, hides the tab, opens a native context menu, or releases `Command` on macOS (where the OS swallows `keyup` events).
10. **Exact modifier matching and auto-repeat control:** keeps `Mod+Z` from firing on `Mod+Shift+Z`, prevents key repeat on toggles with `requireReset`, and supports reliable `keyup` triggers.
11. **Multi-key sequence state machines:** tracks Vim-style sequences (`G H`, `Mod+K` then `Mod+C`) with timeouts, shared prefixes, and automatic resets without auto-repeat double-triggering.
12. **Open overlay and UI library coordination:** lets native `<dialog>`, `popover`, and ARIA dialogs or menus claim `Escape` first, and, with `ignoreDefaultPrevented`, skips keys already handled by libraries like Radix UI, shadcn/ui, Tiptap, or CodeMirror.
13. **Nested and exclusive scopes:** lets dialogs, drawers, and tabs override `Escape` or `Mod+S` cleanly and pause background shortcuts without threading `enabled` flags everywhere.
14. **WCAG 2.1.4 accessibility compliance:** provides a single `suspendCharacterKeys` switch so speech-input users and people with motor tremors can disable single-key shortcuts without breaking `Mod` shortcuts.
15. **Screen reader announcements:** formats valid `aria-keyshortcuts` attributes that appear only while a shortcut can actually fire.
16. **Platform and layout-aware display labels:** renders `⌘ S` on macOS and `Ctrl+S` elsewhere, translates physical codes like `[KeyW]` to the user's real layout in Chromium, and prevents label reversal on right-to-left (`dir="rtl"`) pages.
17. **SSR and hydration safety:** pass `detectPlatform(userAgent)` from the request on the server, and server-rendered shortcut labels match the browser without hydration warnings or layout flashes.
18. **Single shared DOM listeners and fresh closures:** attaches at most one `keydown` and `keyup` listener per target regardless of how many shortcuts you register, and always calls your latest framework callback without dependency arrays.
19. **App-wide registries and user rebinding:** keeps cheat sheets, command palettes, and conflict checks accurate even for shortcuts on routes that have not mounted yet.

...and much, much more that you do not even want to think about. Did your eyes start to glaze over while reading this? 😴

You should not have to think about problems like these, but today's browsers make them unavoidable. Let TanStack Hotkeys handle these edge cases so you can focus on building your app instead of debugging keyboard shortcuts.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) to read the reasoning behind every default.
