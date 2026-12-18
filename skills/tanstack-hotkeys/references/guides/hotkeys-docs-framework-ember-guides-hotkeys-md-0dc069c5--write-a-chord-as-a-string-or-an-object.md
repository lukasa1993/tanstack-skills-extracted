# Hotkeys — Write a chord as a string or an object

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Write a chord as a string or an object

Most chords are written as strings, which gives you editor autocomplete and Glint compile-time checks for typos, modifier order, and ambiguous `Shift` combinations:

```hbs
{{useHotkey 'Escape' this.close}}
{{useHotkey 'Mod+S' this.save}} {{! Command+S on macOS, Control+S elsewhere }}
{{useHotkey 'Mod+Alt+Shift+K' this.openCommandLog}} {{! Order: Mod or Control, Alt, Shift, Meta }}
{{useHotkey '[KeyW]' this.moveUp}} {{! Physical W position, regardless of layout }}

{{! Type error: Mod must come first }}
{{useHotkey 'Shift+Mod+S' this.saveAs}}
```

Strings type-check against US QWERTY keys by default. To type-check layout-specific characters such as `Ö` or `§`, see [Keyboard Layouts](./hotkeys-docs-framework-ember-guides-keyboard-layouts-md-6c92481b.md#source-hotkeys-docs-framework-ember-guides-keyboard-layouts-md). For why physical codes like `[KeyW]` use brackets, see [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

When building a binding from UI state (such as checkboxes for modifiers), pass a `RawHotkeyChord` object instead of concatenating strings. Build it in the template with the `hash` helper from `@ember/helper`, or return it from a getter:

```gts
import Component from '@glimmer/component'
import { hash } from '@ember/helper'
import { useHotkey } from '@tanstack/ember-hotkeys'
import type { RawHotkeyChord } from '@tanstack/ember-hotkeys'

export default class Shortcuts extends Component {
  saveAs = () => saveDocumentAs()
  runAction = () => run()

  get binding(): RawHotkeyChord {
    return { key: settings.key, mod: settings.mod, shift: settings.shift }
  }

  <template>
    {{! Same as 'Mod+Shift+S' }}
    {{useHotkey (hash key='S' mod=true shift=true) this.saveAs}}
    {{useHotkey this.binding this.runAction}}
  </template>
}
```

`key` and `code` accept the same names as a chord string, so type the key in your binding state as `LogicalKey` and the code as `PhysicalKeyCode`. Modifier rules aren't checked for objects: `{ key: '/', shift: true }` compiles, though `'Shift+/'` doesn't. A key typed only as `string`, such as one read from storage, is a type error. Check it against the keys your app offers before you cast it: `validateHotkey` checks how a key is written, not whether it exists, so it accepts names such as `Esc`.

Sequence steps accept strings, objects, or a mix of both (`(array 'G' (hash key='H' shift=true))`). Internally, objects normalize to canonical strings, so `context.hotkey` and devtools report `'Mod+Shift+S'` for `{ key: 'S', mod: true, shift: true }`.
