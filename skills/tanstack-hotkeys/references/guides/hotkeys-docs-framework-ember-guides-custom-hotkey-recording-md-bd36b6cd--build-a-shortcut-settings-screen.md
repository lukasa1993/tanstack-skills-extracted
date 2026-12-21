# Custom Hotkey Recording — Build a shortcut settings screen

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Build a shortcut settings screen

For app-wide settings screens that persist overrides to `localStorage` or a backend and check conflicts across unrendered routes, pair `useHotkeyRecorder` with [Custom (User) Hotkeys](./hotkeys-docs-framework-ember-guides-custom-hotkeys-md-f16b83fd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkeys-md).

For shortcuts that live in one component and are not saved, tracked component state is enough:

```gts
import Component from '@glimmer/component'
import { tracked } from '@glimmer/tracking'
import { fn } from '@ember/helper'
import { on } from '@ember/modifier'
import {
  useFormatForDisplay,
  useHotkeyRecorder,
  useHotkeys,
} from '@tanstack/ember-hotkeys'
import type { EmberHotkeyDefinition, Hotkey } from '@tanstack/ember-hotkeys'

type Action = 'save' | 'undo' | 'search'

export default class ShortcutSettings extends Component {
  formatForDisplay = useFormatForDisplay()
  @tracked shortcuts: Record<Action, Hotkey> = {
    save: 'Mod+S',
    undo: 'Mod+Z',
    search: ['G', 'S'],
  }
  @tracked editing: Action | null = null

  recorder = useHotkeyRecorder(this, {
    maxSteps: Infinity,
    onRecord: (hotkey) => {
      if (this.editing) {
        this.shortcuts = { ...this.shortcuts, [this.editing]: hotkey }
      }
      this.editing = null
    },
    onCancel: () => (this.editing = null),
  })

  get definitions(): Array<EmberHotkeyDefinition> {
    return Object.entries(this.shortcuts).map(([action, hotkey]) => ({
      hotkey,
      callback: () => this.run(action as Action),
    }))
  }

  get entries() {
    return Object.entries(this.shortcuts).map(([action, hotkey]) => ({
      action: action as Action,
      label:
        this.editing === action && this.recorder.isRecording
          ? 'Press keys...'
          : this.formatForDisplay(hotkey),
    }))
  }

  edit = (action: Action) => {
    this.editing = action
    this.recorder.startRecording()
  }

  run(action: Action) {
    /* ... */
  }

  <template>
    {{useHotkeys this.definitions}}
    <div>
      {{#each this.entries as |entry|}}
        <button type="button" {{on 'click' (fn this.edit entry.action)}}>
          {{entry.action}}: {{entry.label}}
        </button>
      {{/each}}
    </div>
  </template>
}
```
