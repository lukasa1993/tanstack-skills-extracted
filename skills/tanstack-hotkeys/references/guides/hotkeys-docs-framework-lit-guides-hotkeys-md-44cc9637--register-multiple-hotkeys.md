# Hotkeys — Register multiple hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register multiple hotkeys

Decorate one method for each hotkey on the element:

```ts
@customElement('my-editor')
class MyEditor extends LitElement {
  @hotkey('Mod+S')
  save() {}

  @hotkey('Mod+Enter')
  publish() {}

  @hotkey('Mod+D')
  duplicate() {}

  @hotkey(['G', 'G'], { timeout: 500 })
  scrollToTop() {}
}
```

Chords and sequences can sit side by side on the same element.

### Share options across hotkeys

Keep options shared by several hotkeys in one typed object and pass or spread it on each hotkey:

```ts
import type { HotkeyControllerChordOptions } from '@tanstack/lit-hotkeys'

const toggle: HotkeyControllerChordOptions = { requireReset: true }

@customElement('my-editor')
class MyEditor extends LitElement {
  @hotkey('Mod+B', toggle)
  toggleBold() {}

  @hotkey('Mod+I', toggle)
  toggleItalic() {}

  @hotkey('Mod+U', { ...toggle, meta: { name: 'Underline' } })
  toggleUnderline() {}
}
```

### Build hotkeys from dynamic data

Each decorator and `HotkeyController` registers one hotkey. When the list of shortcuts changes at runtime, manage a map of `HotkeyController` instances. Creating a controller on a connected element registers it immediately; removing one requires calling `controller.dispose()`, which unregisters the hotkey and removes the controller from the host (Lit's `removeController` alone leaves the registration active):

```ts
import { LitElement } from 'lit'
import { customElement } from 'lit/decorators.js'
import { HotkeyController } from '@tanstack/lit-hotkeys'
import type { Hotkey } from '@tanstack/lit-hotkeys'

@customElement('tool-palette')
class ToolPalette extends LitElement {
  private tools = new Map<string, HotkeyController>()

  addTool(id: string, binding: Hotkey, run: () => void) {
    this.removeTool(id)
    this.tools.set(id, new HotkeyController(this, binding, run))
  }

  removeTool(id: string) {
    this.tools.get(id)?.dispose()
    this.tools.delete(id)
  }
}
```

Every Lit controller in `@tanstack/lit-hotkeys` provides `dispose()` for early cleanup.
