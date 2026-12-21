# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Register a hotkey

Invoke `useHotkey` in a component's template with a hotkey and a callback:

```gts
import Component from '@glimmer/component'
import { useHotkey } from '@tanstack/ember-hotkeys'

export default class Editor extends Component {
  save = () => saveDocument()

  <template>
    {{useHotkey 'Mod+S' this.save}}
    <textarea></textarea>
  </template>
}
```

`useHotkey` is a template helper, not a JavaScript function you call. Because callbacks read tracked component properties through `this`, your handler always sees the latest state:

```gts
import Component from '@glimmer/component'
import { tracked } from '@glimmer/tracking'
import { on } from '@ember/modifier'
import { useHotkey } from '@tanstack/ember-hotkeys'

export default class Counter extends Component {
  @tracked count = 0
  increment = () => this.count++

  // Always logs the latest count
  logCount = () => console.log(this.count)

  <template>
    {{useHotkey 'Mod+Shift+C' this.logCount}}
    <button type="button" {{on 'click' this.increment}}>
      Count: {{this.count}}
    </button>
  </template>
}
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding. Because a template helper accepts both chords and sequences, check `context.kind` before reading `context.parsedChord`:

```ts
import type { HotkeyCallback } from '@tanstack/ember-hotkeys'

save: HotkeyCallback = (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  if (context.kind === 'chord') {
    console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
  }
}
```

Both the hotkey and its options can come from tracked properties or arguments. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it. That makes wiring dynamic bindings from user settings or [App (Global) Hotkeys](./hotkeys-docs-framework-ember-guides-app-hotkeys-md-c66d9482.md#source-hotkeys-docs-framework-ember-guides-app-hotkeys-md) straightforward:

```gts
import Component from '@glimmer/component'
import { useHotkey } from '@tanstack/ember-hotkeys'
import type { Hotkey } from '@tanstack/ember-hotkeys'

interface EditorSignature {
  Args: { saveHotkey: Hotkey; readOnly: boolean }
}

export default class Editor extends Component<EditorSignature> {
  save = () => saveDocument()

  get canSave() {
    return !this.args.readOnly
  }

  <template>
    {{useHotkey @saveHotkey this.save enabled=this.canSave}}
    <textarea></textarea>
  </template>
}
```

### Optional hotkeys

Passing `undefined`, `null`, or `''` registers nothing, which works well for components with optional shortcut arguments. Switching to a falsy value unregisters the hotkey and hides any hints; passing a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey string defined and pass `enabled=false` instead.
