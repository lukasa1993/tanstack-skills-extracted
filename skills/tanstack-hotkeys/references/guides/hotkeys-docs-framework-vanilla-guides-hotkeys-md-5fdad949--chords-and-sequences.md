# Hotkeys — Chords and sequences

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Chords and sequences

Every hotkey is either a single chord or a multi-step sequence:

- **Chord:** keys pressed together (`'Mod+S'`) or a single key (`'Escape'`).
- **Sequence:** chords pressed one after another (`['G', 'H']`), written as an array.

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

manager.register('Mod+K', () => openSearch()) // Mod and K together
manager.register(['G', 'H'], () => goHome()) // G, then H
```

Every option in this guide works with both. For sequence-specific behavior such as timeouts and shared prefixes, see [Sequences](./hotkeys-docs-framework-vanilla-guides-sequences-md-bde749c8.md#source-hotkeys-docs-framework-vanilla-guides-sequences-md).
