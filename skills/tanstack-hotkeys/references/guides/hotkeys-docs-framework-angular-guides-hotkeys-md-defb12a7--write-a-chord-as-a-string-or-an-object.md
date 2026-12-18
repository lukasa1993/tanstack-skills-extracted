# Hotkeys — Write a chord as a string or an object

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Write a chord as a string or an object

Most chords are written as strings, which gives you editor autocomplete and compile-time checks for typos, modifier order, and ambiguous `Shift` combinations:

```ts
injectHotkey('Escape', () => this.close())
injectHotkey('Mod+S', () => this.save()) // Command+S on macOS, Control+S elsewhere
injectHotkey('Mod+Alt+Shift+K', () => this.openCommandLog()) // Order: Mod or Control, Alt, Shift, Meta
injectHotkey('[KeyW]', () => this.moveUp()) // Physical W position, regardless of layout

injectHotkey('Shift+Mod+S', () => this.saveAs()) // Type error: Mod must come first
injectHotkey('Mod+Meta+S', () => this.saveAs()) // Type error: Mod already maps to Meta on macOS
```

Strings type-check against US QWERTY keys by default. To type-check layout-specific characters such as `Ö` or `§`, see [Keyboard Layouts](./hotkeys-docs-framework-angular-guides-keyboard-layouts-md-864b9422.md#source-hotkeys-docs-framework-angular-guides-keyboard-layouts-md). For why physical codes like `[KeyW]` use brackets, see [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

When building a binding from UI state (such as checkboxes for modifiers), pass a `RawHotkeyChord` object instead of concatenating strings:

```ts
injectHotkey({ key: 'S', mod: true, shift: true }, () => this.saveAs()) // Same as 'Mod+Shift+S'
injectHotkey({ code: 'KeyW' }, () => this.moveUp()) // Same as '[KeyW]'

injectHotkey(
  () => {
    const { key, mod, shift } = this.binding()
    return { key, mod, shift }
  },
  () => this.runAction(),
)
```

`key` and `code` accept the same names as a chord string, so type the key in your binding state as `LogicalKey` and the code as `PhysicalKeyCode`. Modifier rules aren't checked for objects: `{ key: '/', shift: true }` compiles, though `'Shift+/'` doesn't. A key typed only as `string`, such as one read from storage, is a type error. Check it against the keys your app offers before you cast it: `validateHotkey` checks how a key is written, not whether it exists, so it accepts names such as `Esc`.

Sequence steps accept strings, objects, or a mix of both (`['G', { key: 'H', shift: true }]`). Internally, objects normalize to canonical strings, so `context.hotkey` and devtools report `'Mod+Shift+S'` for `{ key: 'S', mod: true, shift: true }`.
