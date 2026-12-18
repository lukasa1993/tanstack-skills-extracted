# Custom Hotkey Recording — Build a shortcut settings screen

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Build a shortcut settings screen

For app-wide settings screens that persist overrides to `localStorage` or a backend and check conflicts across unmounted views, pair `createHotkeyRecorder` with [Custom (User) Hotkeys](./hotkeys-docs-framework-alpine-guides-custom-hotkeys-md-9eb32f97.md#source-hotkeys-docs-framework-alpine-guides-custom-hotkeys-md).

For shortcuts that live in one component and are not saved, Alpine state is enough:

```ts
import Alpine from 'alpinejs'
import { createHotkeyRecorder, createHotkeysScope } from '@tanstack/alpine-hotkeys'
import type { AlpineHotkeyRecorder, Hotkey } from '@tanstack/alpine-hotkeys'

type Action = 'save' | 'undo' | 'search'

Alpine.data('shortcutSettings', () => {
  const hotkeys = createHotkeysScope()
  const formatForDisplay = hotkeys.createFormatForDisplay()

  return {
    formatForDisplay,
    shortcuts: { save: 'Mod+S', undo: 'Mod+Z', search: ['G', 'S'] } as Record<
      Action,
      Hotkey
    >,
    editing: null as Action | null,
    recorder: null as AlpineHotkeyRecorder | null,
    init() {
      this.recorder = createHotkeyRecorder(hotkeys, {
        maxSteps: Infinity,
        onRecord: (hotkey) => {
          if (this.editing) {
            this.shortcuts = { ...this.shortcuts, [this.editing]: hotkey }
          }
          this.editing = null
        },
        onCancel: () => (this.editing = null),
      })

      hotkeys.createHotkeys(() =>
        Object.entries(this.shortcuts).map(([action, hotkey]) => ({
          hotkey,
          callback: () => this.run(action as Action),
        })),
      )
    },
    edit(action: Action) {
      this.editing = action
      this.recorder?.startRecording()
    },
    run(action: Action) {
      /* ... */
    },
    destroy() {
      hotkeys.destroy()
    },
  }
})
```

```html
<div x-data="shortcutSettings">
  <template x-for="(hotkey, action) in shortcuts" :key="action">
    <button
      type="button"
      @click="edit(action)"
      x-text="`${action}: ${editing === action && recorder?.isRecording ? 'Press keys...' : formatForDisplay(hotkey)}`"
    ></button>
  </template>
</div>
```
