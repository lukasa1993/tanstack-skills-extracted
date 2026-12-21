# Choosing Valid Hotkeys — Physical codes name a physical key, not a character

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-choosing-valid-hotkeys-md-f7920e31.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Physical codes name a physical key, not a character

Use a physical code when keyboard geometry matters more than key legends, such as WASD movement or a row of tool buttons. The trade-off is display labels: on another layout the same physical slot prints a different character.

| Physical code | US QWERTY | US Dvorak | German |
| --- | --- | --- | --- |
| `Shift+[Backquote]` | `~` | `~` | `°` |
| `Shift+[Minus]` | `_` | `{` | `?` |
| `Shift+[Equal]` | `+` | `}` | a dead key |
| `Shift+[BracketLeft]` | `{` | `?` | `Ü` |
| `Shift+[BracketRight]` | `}` | `+` | `*` |
| `Shift+[Backslash]` | `\|` | `\|` | `'` |
| `Shift+[Semicolon]` | `:` | `S` | `Ö` |
| `Shift+[Quote]` | `"` | `_` | `Ä` |
| `Shift+[Comma]` | `<` | `W` | `;` |
| `Shift+[Period]` | `>` | `V` | `:` |
| `Shift+[Slash]` | `?` | `Z` | `_` |

In Chromium browsers (or when you pass a `layoutMap`), [`injectFormatForDisplay`](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md#source-hotkeys-docs-framework-angular-guides-formatting-display-md) translates physical codes into the character printed on the user's keyboard (so `Shift+[Slash]` displays as `Shift+-` on a German keyboard). Firefox and Safari fall back to the US label.
