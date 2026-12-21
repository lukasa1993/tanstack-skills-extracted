# Choosing Valid Hotkeys — Appendix: Migrating existing `Shift+symbol` strings

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md-082fa30c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Appendix: Migrating existing `Shift+symbol` strings

If you are updating existing code that wrote `Shift+` with a symbol, the right replacement depends on the layout the author used when writing it. For instance, `Shift+,` types `<` on US QWERTY, `;` on German, and `?` on French AZERTY. Look up the old string in the first column and pick the replacement from the layout it was authored on:

| Ambiguous | US QWERTY | German (Windows) | French AZERTY (Windows) |
| --- | --- | --- | --- |
| `` Shift+` `` | `~` | `` ` `` | `` ` `` |
| `Shift+-` | `_` | `_` | `Shift+6` |
| `Shift+=` | `+` | `=` | `+` |
| `Shift+[` | `{` | `[` | `[` |
| `Shift+]` | `}` | `]` | `]` |
| `Shift+\` | `\|` | `\` | `\` |
| `Shift+;` | `:` | `;` | `.` |
| `Shift+'` | `"` | `'` | `Shift+4` |
| `Shift+,` | `<` | `;` | `?` |
| `Shift+.` | `>` | `:` | `.` |
| `Shift+/` | `?` | `/` | `/` |
| `Shift+_` | `_` | `_` | `Shift+8` |
| `Shift++` | `+` | `*` | `+` |
| `Shift+:` | `:` | `:` | `/` |
| `Shift+"` | `"` | `"` | `Shift+3` |
| `Shift+<` | `<` | `>` | `>` |
| `Shift+!` | `!` | `!` | `§` |
| `Shift+#` | `#` | `'` | `#` |
| `Shift+$` | `$` | `$` | `£` |
| `Shift+&` | `&` | `&` | `Shift+1` |
| `Shift+*` | `*` | `*` | `Shift+[Backslash]` |
| `Shift+(` | `(` | `(` | `Shift+5` |
| `Shift+)` | `)` | `)` | `°` |

Reading the table:

- Strings whose replacement is identical on all three layouts (such as `Shift+?` or `Shift+@`) are omitted. Write the symbol directly (`?` or `@`).
- Keep any additional modifiers: on US QWERTY, `Mod+Shift+/` becomes `Mod+?`.
- Where `Shift` types a digit (such as on the French AZERTY digit row), keep `Shift` so `1` does not also fire on `&`.
- Non-US symbols like `§`, `£`, and `°` require registering the corresponding layout set in [Keyboard Layouts](./hotkeys-docs-framework-vanilla-guides-keyboard-layouts-md-b9776ffb.md#source-hotkeys-docs-framework-vanilla-guides-keyboard-layouts-md). (On French AZERTY, `Shift+*` types `µ`, which is mapped by physical position `Shift+[Backslash]`.)
- Use the intended character for ordinary shortcuts. Only use a physical code if the position itself is required.
