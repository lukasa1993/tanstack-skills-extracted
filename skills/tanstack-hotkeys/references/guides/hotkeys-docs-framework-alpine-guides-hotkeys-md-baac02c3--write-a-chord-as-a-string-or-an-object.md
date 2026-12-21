# Hotkeys — Write a chord as a string or an object

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Write a chord as a string or an object

Most chords are written as strings, which gives you editor autocomplete and compile-time checks for typos, modifier order, and ambiguous `Shift` combinations:

```ts
this.hotkeys.createHotkey('Escape', () => close())
this.hotkeys.createHotkey('Mod+S', () => save()) // Command+S on macOS, Control+S elsewhere
this.hotkeys.createHotkey('Mod+Alt+Shift+K', () => openCommandLog()) // Order: Mod or Control, Alt, Shift, Meta
this.hotkeys.createHotkey('[KeyW]', () => moveUp()) // Physical W position, regardless of layout

this.hotkeys.createHotkey('Shift+Mod+S', () => saveAs()) // Type error: Mod must come first
this.hotkeys.createHotkey('Mod+Meta+S', () => saveAs()) // Type error: Mod already maps to Meta on macOS
```

Strings type-check against US QWERTY keys by default. To type-check layout-specific characters such as `Ö` or `§`, see [Keyboard Layouts](./hotkeys-docs-framework-alpine-guides-keyboard-layouts-md-7e67b106.md#source-hotkeys-docs-framework-alpine-guides-keyboard-layouts-md). For why physical codes like `[KeyW]` use brackets, see [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

When building a binding from UI state (such as checkboxes for modifiers), pass a `RawHotkeyChord` object instead of concatenating strings:

```ts
this.hotkeys.createHotkey({ key: 'S', mod: true, shift: true }, () => saveAs()) // Same as 'Mod+Shift+S'
this.hotkeys.createHotkey({ code: 'KeyW' }, () => moveUp()) // Same as '[KeyW]'

this.hotkeys.createHotkey(
  () => ({ key: this.binding.key, mod: this.binding.mod, shift: this.binding.shift }),
  () => runAction(),
)
```

`key` and `code` accept the same names as a chord string, so type the key in your binding state as `LogicalKey` and the code as `PhysicalKeyCode`. Modifier rules aren't checked for objects: `{ key: '/', shift: true }` compiles, though `'Shift+/'` doesn't. A key typed only as `string`, such as one read from storage, is a type error. Check it against the keys your app offers before you cast it: `validateHotkey` checks how a key is written, not whether it exists, so it accepts names such as `Esc`.

Sequence steps accept strings, objects, or a mix of both (`['G', { key: 'H', shift: true }]`). Internally, objects normalize to canonical strings, so `context.hotkey` and devtools report `'Mod+Shift+S'` for `{ key: 'S', mod: true, shift: true }`.
