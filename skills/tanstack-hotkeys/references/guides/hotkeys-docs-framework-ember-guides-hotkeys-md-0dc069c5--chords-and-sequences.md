# Hotkeys — Chords and sequences

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Chords and sequences

Every hotkey is either a single chord or a multi-step sequence:

- **Chord:** keys pressed together (`'Mod+S'`) or a single key (`'Escape'`).
- **Sequence:** chords pressed one after another (`['G', 'H']`), written as an array. In a template, build the array with the `array` helper from `@ember/helper`.

```hbs
{{useHotkey 'Mod+K' this.openSearch}} {{! Mod and K together }}
{{useHotkey (array 'G' 'H') this.goHome}} {{! G, then H }}
```

Every helper, modifier, and option in this guide works with both. For sequence-specific behavior such as timeouts and shared prefixes, see [Sequences](./hotkeys-docs-framework-ember-guides-sequences-md-0637d856.md#source-hotkeys-docs-framework-ember-guides-sequences-md).
