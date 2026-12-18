# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-formatting-display-md-505d4885.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format for `aria-keyshortcuts`

`getFormatForAria()` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `getFormatForDisplay()`. See [Accessibility](./hotkeys-docs-framework-svelte-guides-accessibility-md-5d8cdb45.md#source-hotkeys-docs-framework-svelte-guides-accessibility-md) for placement rules.

```svelte
<script lang="ts">
  import {
    createHotkey,
    getFormatForAria,
    getFormatForDisplay,
  } from '@tanstack/svelte-hotkeys'

  let { onsearch }: { onsearch: () => void } = $props()
  createHotkey('Mod+K', () => onsearch())
  const formatForAria = getFormatForAria()
  const formatForDisplay = getFormatForDisplay()
</script>

<button onclick={onsearch} aria-keyshortcuts={formatForAria('Mod+K')}>
  Search <kbd>{formatForDisplay('Mod+K')}</kbd>
</button>
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so Svelte omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
