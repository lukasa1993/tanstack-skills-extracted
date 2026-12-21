# Custom Hotkey Recording — Build a shortcut settings screen

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Build a shortcut settings screen

For app-wide settings screens that persist overrides to `localStorage` or a backend and check conflicts across unmounted views, pair `HotkeyRecorderController` with [Custom (User) Hotkeys](./hotkeys-docs-framework-lit-guides-custom-hotkeys-md-572b350d.md#source-hotkeys-docs-framework-lit-guides-custom-hotkeys-md).

For shortcuts that live in one element and are not saved, Lit reactive state is enough:

```ts
import { LitElement, html } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import {
  FormatForDisplayController,
  HotkeyController,
  HotkeyRecorderController,
} from '@tanstack/lit-hotkeys'
import type { Hotkey } from '@tanstack/lit-hotkeys'

type Action = 'save' | 'undo' | 'search'

@customElement('shortcut-settings')
class ShortcutSettings extends LitElement {
  @state() private shortcuts: Record<Action, Hotkey> = {
    save: 'Mod+S',
    undo: 'Mod+Z',
    search: ['G', 'S'],
  }
  @state() private editing: Action | null = null

  private formatForDisplay = new FormatForDisplayController(this)
  private recorder = new HotkeyRecorderController(this, {
    maxSteps: Infinity,
    onRecord: (hotkey) => {
      if (this.editing) {
        this.shortcuts = { ...this.shortcuts, [this.editing]: hotkey }
      }
      this.editing = null
    },
    onCancel: () => {
      this.editing = null
    },
  })

  constructor() {
    super()
    for (const action of ['save', 'undo', 'search'] as const) {
      new HotkeyController(
        this,
        () => this.shortcuts[action],
        () => this.run(action),
      )
    }
  }

  render() {
    return Object.entries(this.shortcuts).map(
      ([action, hotkey]) => html`
        <button
          @click=${() => {
            this.editing = action as Action
            this.recorder.startRecording()
          }}
        >
          ${action}:
          ${this.editing === action && this.recorder.isRecording
            ? 'Press keys...'
            : this.formatForDisplay.format(hotkey)}
        </button>
      `,
    )
  }

  run(action: Action) {
    /* ... */
  }
}
```
