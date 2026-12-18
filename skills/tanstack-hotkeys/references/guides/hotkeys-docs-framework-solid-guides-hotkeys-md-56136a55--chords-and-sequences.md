# Hotkeys — Chords and sequences

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Chords and sequences

Every hotkey is either a single chord or a multi-step sequence:

- **Chord:** keys pressed together (`'Mod+S'`) or a single key (`'Escape'`).
- **Sequence:** chords pressed one after another (`['G', 'H']`), written as an array.

```tsx
createHotkey('Mod+K', () => openSearch()) // Mod and K together
createHotkey(['G', 'H'], () => goHome()) // G, then H
```

Every primitive and option in this guide works with both. For sequence-specific behavior such as timeouts and shared prefixes, see [Sequences](./hotkeys-docs-framework-solid-guides-sequences-md-ea3dff4a.md#source-hotkeys-docs-framework-solid-guides-sequences-md).
