# Formatting Display — Render individual keycaps

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Render individual keycaps

Pass `parts: true` to receive an array of key strings instead of a joined label, which makes styling individual `<kbd>` badges straightforward:

```ts
const parts = formatForDisplay('Mod+[KeyS]', { platform: 'mac', parts: true })
// ['⌘', 'S']
```

`parts: true` preserves literal `+` keys and ignores `separatorToken`. Note that passing a dynamic boolean variable for `parts` widens the return type to `string | string[] | string[][]`.
