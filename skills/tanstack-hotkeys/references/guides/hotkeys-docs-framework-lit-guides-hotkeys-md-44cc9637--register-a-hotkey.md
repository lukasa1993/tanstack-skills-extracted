# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register a hotkey

Decorate the method that handles the shortcut with `@hotkey`:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { hotkey } from '@tanstack/lit-hotkeys'

@customElement('my-editor')
class MyEditor extends LitElement {
  @hotkey('Mod+S')
  save() {
    saveDocument()
  }

  render() {
    return html`<textarea></textarea>`
  }
}
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding. Type `context` to match the hotkey (`HotkeyChordCallbackContext` for a chord):

```ts
import type { HotkeyChordCallbackContext } from '@tanstack/lit-hotkeys'

@hotkey('Mod+S')
save(event: KeyboardEvent, context: HotkeyChordCallbackContext) {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
}
```

The method runs with the element as `this`, so it always reads the element's current properties. `@hotkey` looks up the method on every press, so a subclass that overrides it runs the override. When a subclass also decorates the override with `@hotkey`, the subclass's decorators replace the parent's for that method (`@hotkey('K')` on both registers `K` once, and `@hotkey('J')` on the override moves the method from `K` to `J`; to keep `K` and add `J`, apply both decorators on the override). `@hotkey` supports both standard and legacy decorators, including `#private` methods with standard decorators.

Because decorator arguments are fixed when the class is defined, use `HotkeyController` whenever the hotkey or options change at runtime. Pass getter functions so the controller re-reads them on connection and after each host update. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it:

```ts
import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { HotkeyController } from '@tanstack/lit-hotkeys'
import type { Hotkey } from '@tanstack/lit-hotkeys'

@customElement('my-editor')
class MyEditor extends LitElement {
  @property({ attribute: false }) saveHotkey: Hotkey = 'Mod+S'
  @property({ type: Boolean }) readOnly = false

  private saveController = new HotkeyController(
    this,
    () => this.saveHotkey,
    () => this.save(),
    () => ({ enabled: !this.readOnly }),
  )

  save() {
    saveDocument()
  }

  render() {
    return html`<textarea></textarea>`
  }
}
```

Keep any values read by controller getters in `@property` or `@state` fields so changes trigger a host update. When a `HotkeyController` accepts a dynamic `Hotkey` whose kind may be a chord or sequence, check `context.kind` before reading `context.parsedChord`. That makes wiring dynamic bindings from user settings or [App (Global) Hotkeys](./hotkeys-docs-framework-lit-guides-app-hotkeys-md-6d116aa2.md#source-hotkeys-docs-framework-lit-guides-app-hotkeys-md) straightforward.

### Optional hotkeys

Passing `undefined`, `null`, or `''` to `HotkeyController` registers nothing, which works well for elements with optional shortcut properties. (The `@hotkey` decorator always requires a hotkey.) Switching to a falsy value unregisters the hotkey and hides any hints; passing a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey defined and pass `enabled: false` instead.
