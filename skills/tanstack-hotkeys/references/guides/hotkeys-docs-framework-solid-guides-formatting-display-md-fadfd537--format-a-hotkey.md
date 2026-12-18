# Formatting Display — Format a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-formatting-display-md-fadfd537.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format a hotkey

Call `createFormatForDisplay()` at the top of your component, then call the returned function anywhere in JSX, including inside `<For>` loops and conditionals:

```tsx
import { createFormatForDisplay } from '@tanstack/solid-hotkeys'

function SaveButton() {
  const formatForDisplay = createFormatForDisplay()

  return (
    <button>
      Save <kbd>{formatForDisplay('Mod+S')}</kbd>
    </button>
  )
}
```

The primitive reads the platform from your nearest `HotkeysProvider` (or `navigator` if there is none) and loads the browser's keyboard layout map for physical codes in Chromium browsers.

Pass a second argument to override options for a single call:

```ts
formatForDisplay('Mod+S', { platform: 'mac' }) // '⌘ S'
formatForDisplay('Mod+[KeyS]', { platform: 'mac' }) // '⌘ S'
formatForDisplay({ code: 'KeyS', mod: true }, { platform: 'windows' }) // 'Ctrl+S'
formatForDisplay('Mod+[Digit2]', { platform: 'windows' }) // 'Ctrl+2'
```

By default:

- **macOS** uses symbols joined with spaces in Control, Option, Shift, Command order (`Mod+Shift+S` formats as `⇧ ⌘ S`).
- **Windows and Linux** use text names joined with `+` (`Ctrl+Shift+S`).
- **Physical codes** strip brackets and shorten prefixes (`KeyS` becomes `S`, `Digit2` becomes `2`), keeping readable numpad, punctuation, and ISO/JIS legends (`[IntlBackslash]` shows `\`, `[IntlYen]` shows `¥`).
- **Any hotkey input works:** chords, sequences, chord objects, single keys (`'Escape'`), or standalone modifiers (`'Shift'`). To format a raw key string from a `KeyboardEvent` outside the strict `Key` union, wrap it as `{ key }`.
