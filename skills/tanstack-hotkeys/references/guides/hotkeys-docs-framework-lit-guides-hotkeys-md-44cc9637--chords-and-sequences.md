# Hotkeys — Chords and sequences

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Chords and sequences

Every hotkey is either a single chord or a multi-step sequence:

- **Chord:** keys pressed together (`'Mod+S'`) or a single key (`'Escape'`).
- **Sequence:** chords pressed one after another (`['G', 'H']`), written as an array.

```ts
@hotkey('Mod+K') // Mod and K together
openSearch() {}

@hotkey(['G', 'H']) // G, then H
goHome() {}
```

Every decorator, controller, and option in this guide works with both. For sequence-specific behavior such as timeouts and shared prefixes, see [Sequences](./hotkeys-docs-framework-lit-guides-sequences-md-8de222df.md#source-hotkeys-docs-framework-lit-guides-sequences-md).
