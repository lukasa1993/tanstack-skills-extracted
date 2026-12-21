# Choosing Valid Hotkeys — Physical codes name a physical key, not a character

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md-082fa30c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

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

Pass a `layoutMap` to [`formatForDisplay`](./hotkeys-docs-framework-vanilla-guides-formatting-display-md-8f083d95.md#source-hotkeys-docs-framework-vanilla-guides-formatting-display-md) to translate physical codes into the character printed on the user's keyboard (so `Shift+[Slash]` displays as `Shift+-` on a German keyboard). Without one, it shows the US label. Only Chromium browsers can report the user's layout.
