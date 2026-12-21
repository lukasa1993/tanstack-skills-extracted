# Formatting Display — Customize symbols, separators, and key labels

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Customize symbols, separators, and key labels

Customize modifier and key symbols with `useSymbols`, separators with `separatorToken` and `sequenceSeparator`, and custom key names with `keyLabels`:

```ts
formatForDisplay('Shift+[ArrowUp]', {
  platform: 'mac',
  useSymbols: { modifiers: false, keys: true },
  parts: true,
}) // ['Shift', '↑']

formatForDisplay('Mod+[KeyS]', {
  platform: 'mac',
  useSymbols: false,
}) // 'Cmd+S'

formatForDisplay('Control++', {
  platform: 'windows',
  separatorToken: ' · ',
}) // 'Ctrl · +'

formatForDisplay('Mod+[KeyQ]', {
  platform: 'mac',
  keyLabels: { KeyQ: 'Action' },
}) // '⌘ Action'

formatForDisplay('Mod+Shift+Z', {
  platform: 'windows',
  keyLabels: { Control: 'Strg', Shift: 'Umschalt' },
}) // 'Strg+Umschalt+Z'
```

`useSymbols` accepts a boolean or `{ modifiers?, keys? }` (omitted fields default to `true`; `modifiers` affects macOS only). `keyLabels` matches physical codes or logical key names, works during SSR, and overrides both browser layout maps and built-in labels. Modifiers match by their canonical names, `Control`, `Shift`, `Alt`, and `Meta`, so `Mod` takes the `Control` label on Windows and Linux and the `Meta` label on macOS. A modifier label also replaces the macOS symbol, so to localize modifiers on Windows and Linux only, pass different `keyLabels` for each platform. On macOS, labels join with a space while modifier symbols are on, so a word label such as `Befehl` needs `useSymbols: { modifiers: false }` or `separatorToken: '+'` to read `Umschalt+Befehl+Z`.

To use the same options for every label, set them once in the provider's `defaultOptions.formatForDisplay`. Every formatter from `useFormatForDisplay()` applies them. Options passed to a call replace the provider's value whole, including a `keyLabels` or `useSymbols` object. To show only the first hotkey in one call when the provider sets `alternatesSeparator`, pass `alternatesSeparator: null`. A nested provider's options replace its parent's one at a time.

```vue
<HotkeysProvider
  :default-options="{
    formatForDisplay: {
      useSymbols: false,
      alternatesSeparator: ' or ',
      keyLabels: { Enter: 'Return' },
    },
  }"
>
  <AppContent />
</HotkeysProvider>
```
