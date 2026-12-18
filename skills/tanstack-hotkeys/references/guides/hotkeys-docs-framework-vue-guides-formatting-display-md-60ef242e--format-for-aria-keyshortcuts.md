# Formatting Display — Format for `aria-keyshortcuts`

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format for `aria-keyshortcuts`

`useFormatForAria()` formats a hotkey for the [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute so screen readers announce it properly, using the same platform and keyboard layout as `useFormatForDisplay()`. See [Accessibility](./hotkeys-docs-framework-vue-guides-accessibility-md-1f6185d7.md#source-hotkeys-docs-framework-vue-guides-accessibility-md) for placement rules.

```vue
<script setup lang="ts">
import {
  useFormatForAria,
  useFormatForDisplay,
  useHotkey,
} from '@tanstack/vue-hotkeys'

const emit = defineEmits<{ search: [] }>()

useHotkey('Mod+K', () => emit('search'))
const formatForAria = useFormatForAria()
const formatForDisplay = useFormatForDisplay()
</script>

<template>
  <button
    @click="emit('search')"
    :aria-keyshortcuts="formatForAria('Mod+K')"
  >
    Search <kbd>{{ formatForDisplay('Mod+K') }}</kbd>
  </button>
</template>
```

Output follows the ARIA specification:

- **Modifiers** resolve `Mod` to `Meta` on macOS and `Control` elsewhere, ordered `Control`, `Alt`, `Shift`, `Meta` (`Mod+Shift+P` becomes `Shift+Meta+P` on macOS).
- **Keys** use `KeyboardEvent.key` values (`K`, `/`, `Escape`, `ArrowUp`), with `Space` for space and `Plus` for `+`. Physical bindings resolve through the user's keyboard layout when available. Logical punctuation stays as written (`'?'` formats as `?`).
- **Multiple shortcuts:** a hotkey object with alternates formats every chord for the platform separated by spaces (`Control+K /`), omitting sequences.
- **When it returns `undefined`:** returns `undefined` (so Vue omits the attribute) for multi-step sequences (which ARIA does not support), standalone modifiers, empty/`null` hotkeys, or any hotkey that currently has no active registration (disabled, suspended scope, or suspended character keys).
