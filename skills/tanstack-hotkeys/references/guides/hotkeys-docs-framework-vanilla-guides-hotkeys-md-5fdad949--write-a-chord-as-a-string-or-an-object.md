# Hotkeys — Write a chord as a string or an object

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Write a chord as a string or an object

Most chords are written as strings, which gives you editor autocomplete and compile-time checks for typos, modifier order, and ambiguous `Shift` combinations:

```ts
manager.register('Escape', () => close())
manager.register('Mod+S', () => save()) // Command+S on macOS, Control+S elsewhere
manager.register('Mod+Alt+Shift+K', () => openCommandLog()) // Order: Mod or Control, Alt, Shift, Meta
manager.register('[KeyW]', () => moveUp()) // Physical W position, regardless of layout

manager.register('Shift+Mod+S', () => saveAs()) // Type error: Mod must come first
manager.register('Mod+Meta+S', () => saveAs()) // Type error: Mod already maps to Meta on macOS
```

Strings type-check against US QWERTY keys by default. To type-check layout-specific characters such as `Ö` or `§`, see [Keyboard Layouts](./hotkeys-docs-framework-vanilla-guides-keyboard-layouts-md-b9776ffb.md#source-hotkeys-docs-framework-vanilla-guides-keyboard-layouts-md). For why physical codes like `[KeyW]` use brackets, see [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

When building a binding from UI state (such as checkboxes for modifiers), pass a `RawHotkeyChord` object instead of concatenating strings:

```ts
manager.register({ key: 'S', mod: true, shift: true }, () => saveAs()) // Same as 'Mod+Shift+S'
manager.register({ code: 'KeyW' }, () => moveUp()) // Same as '[KeyW]'

manager.register(
  { key: binding.key, mod: binding.mod, shift: binding.shift },
  () => runAction(),
)
```

`key` and `code` accept the same names as a chord string, so type the key in your binding state as `LogicalKey` and the code as `PhysicalKeyCode`. Modifier rules aren't checked for objects: `{ key: '/', shift: true }` compiles, though `'Shift+/'` doesn't. A key typed only as `string`, such as one read from storage, is a type error. Check it against the keys your app offers before you cast it: `validateHotkey` checks how a key is written, not whether it exists, so it accepts names such as `Esc`.

Sequence steps accept strings, objects, or a mix of both (`['G', { key: 'H', shift: true }]`). Internally, objects normalize to canonical strings, so `context.hotkey` and devtools report `'Mod+Shift+S'` for `{ key: 'S', mod: true, shift: true }`.
