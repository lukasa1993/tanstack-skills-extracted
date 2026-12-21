# Choosing Valid Hotkeys — Let users choose their own shortcuts

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-choosing-valid-hotkeys-md-d808573c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Let users choose their own shortcuts

Often the most reliable shortcut is the one a user chooses on their own keyboard. The [hotkey recorder](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md) follows all of the rules in this guide automatically:

- It only captures presses that actually reach the page, so browser-reserved chords are skipped naturally in browser tabs.
- It never outputs `Shift` with a symbol (`Shift+/` records as `?`, German `Shift+7` records as `/`, or physical codes under `recordBy: 'code'`).
- On macOS, when `Command+Shift` on a non-US layout hides the shifted symbol, the recorder falls back to the physical code so the binding still fires when pressed again.

If your app syncs custom shortcuts across machines, see [Keep recorded shortcuts portable across platforms](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md). You can also reject specific chords (such as browser tab shortcuts in an Electron app that also ships on the web) with `validate`:

```gts
import Component from '@glimmer/component'
import { on } from '@ember/modifier'
import { useHotkeyRecorder } from '@tanstack/ember-hotkeys'

const browserTabShortcuts = new Set([
  'Mod+W',
  'Mod+T',
  'Mod+N',
  'Mod+Shift+N',
  'Mod+Shift+T',
  'Mod+Shift+W',
])

interface ShortcutInputSignature {
  Args: { onSave: (hotkey: string) => void }
}

export default class ShortcutInput extends Component<ShortcutInputSignature> {
  recorder = useHotkeyRecorder(this, {
    validate: (hotkey) =>
      !browserTabShortcuts.has(hotkey) || 'The browser uses this shortcut.',
    onRecord: (hotkey) => this.args.onSave(hotkey),
  })

  <template>
    <button type="button" {{on 'click' this.recorder.startRecording}}>
      Record a shortcut
    </button>
  </template>
}
```
