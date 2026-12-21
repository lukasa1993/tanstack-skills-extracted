# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Format for `aria-keyshortcuts`

`useFormatForAria()` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `useFormatForDisplay()`. See [Accessibility](./hotkeys-docs-framework-preact-guides-accessibility-md-48d09c9d.md#source-hotkeys-docs-framework-preact-guides-accessibility-md) for placement rules.

```tsx
import {
  useFormatForAria,
  useFormatForDisplay,
  useHotkey,
} from '@tanstack/preact-hotkeys'

function SearchButton({ onSearch }: { onSearch: () => void }) {
  useHotkey('Mod+K', onSearch)
  const formatForAria = useFormatForAria()
  const formatForDisplay = useFormatForDisplay()

  return (
    <button onClick={onSearch} aria-keyshortcuts={formatForAria('Mod+K')}>
      Search <kbd>{formatForDisplay('Mod+K')}</kbd>
    </button>
  )
}
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so Preact omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
