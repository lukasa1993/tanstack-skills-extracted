# Quick Start

<a id="source-hotkeys-docs-framework-ember-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../framework-ember.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts to an Ember app. If you have not installed `@tanstack/ember-hotkeys` yet, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

You do not need a provider or global setup to start. Import the `useHotkey` helper into a strict-mode `.gts` component and invoke it in the template:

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

`useHotkey` is a template helper, not a JavaScript function you call. With no extra options, this single helper handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing inside the `<textarea>`. When the helper is removed from the template, the listener cleans itself up.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

## Register several hotkeys at once

When a component needs more than one shortcut, register them together with the `useHotkeys` helper:

```gts
import Component from '@glimmer/component'
import { useHotkeys } from '@tanstack/ember-hotkeys'
import type { EmberHotkeyDefinition } from '@tanstack/ember-hotkeys'

export default class Editor extends Component {
  shortcuts: Array<EmberHotkeyDefinition> = [
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
  ]

  <template>
    {{useHotkeys this.shortcuts}}
    <textarea></textarea>
  </template>
}
```

Because `useHotkeys` takes an array, you can also drive shortcuts from a tracked array or getter whose length changes as state updates.

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another. In a template, build the array with the `array` helper from `@ember/helper`:

```hbs
{{useHotkey (array 'G' 'G') this.scrollToTop}}
```

By default, the user has 1 second between steps. `useHotkeys` accepts chords and sequences in the same array:

```ts
shortcuts: Array<EmberHotkeyDefinition> = [
  { hotkey: 'Mod+K', callback: () => openSearch() },
  { hotkey: ['G', 'H'], callback: () => goHome() },
  { hotkey: ['G', 'S'], callback: () => goToSettings() },
]
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `useFormatForDisplay`:

```gts
import Component from '@glimmer/component'
import { on } from '@ember/modifier'
import { useFormatForDisplay, useHotkey } from '@tanstack/ember-hotkeys'
import type { HotkeyChord } from '@tanstack/ember-hotkeys'

const saveHotkey: HotkeyChord = 'Mod+S'

export default class SaveButton extends Component {
  formatForDisplay = useFormatForDisplay()
  save = () => saveDocument()

  <template>
    {{useHotkey saveHotkey this.save}}
    <button type="button" {{on 'click' this.save}}>
      Save <kbd>{{this.formatForDisplay saveHotkey}}</kbd>
    </button>
  </template>
}
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. Typing the constant as `HotkeyChord` catches typos and invalid modifier order at compile time. Use `Hotkey` if the binding can also be a sequence.

With FastBoot, pass `useFormatForDisplay` a scope from `createHotkeysScope` whose `platform` is set from the request, so server HTML matches the browser on the first paint. Prember builds pages ahead of time with no request, so render labels in the browser instead. See [SSR & Hydration](./hotkeys-docs-framework-ember-guides-ssr-md-78704d49.md#source-hotkeys-docs-framework-ember-guides-ssr-md).

## Control when hotkeys run

Hotkeys follow component lifecycles. Put a shortcut inside the component it belongs to so it only exists while that UI is rendered:

```gts
// settings-dialog.gts
import Component from '@glimmer/component'
import { useHotkey } from '@tanstack/ember-hotkeys'

interface SettingsDialogSignature {
  Args: { onClose: () => void }
}

export default class SettingsDialog extends Component<SettingsDialogSignature> {
  <template>
    {{! Active only while the dialog is rendered }}
    {{useHotkey 'Escape' @onClose}}
    <div role="dialog">...</div>
  </template>
}
```

```gts
// settings-button.gts
import Component from '@glimmer/component'
import { tracked } from '@glimmer/tracking'
import { on } from '@ember/modifier'
import SettingsDialog from './settings-dialog'

export default class SettingsButton extends Component {
  @tracked isOpen = false
  open = () => (this.isOpen = true)
  close = () => (this.isOpen = false)

  <template>
    <button type="button" {{on 'click' this.open}}>Settings</button>
    {{#if this.isOpen}}
      <SettingsDialog @onClose={{this.close}} />
    {{/if}}
  </template>
}
```

When a component stays rendered but its shortcut should pause under certain conditions, pass `enabled`:

```hbs
{{useHotkey 'Mod+S' this.save enabled=this.hasUnsavedChanges}}
```

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work regardless of focus. To limit a shortcut to a single region of the page, attach the `onHotkey` modifier to that element:

```gts
import Component from '@glimmer/component'
import { onHotkey } from '@tanstack/ember-hotkeys'

export default class Panel extends Component {
  close = () => closePanel()

  <template>
    {{! Fires only while the panel or something inside it has focus }}
    <div tabindex="0" {{onHotkey 'Escape' this.close}}>...</div>
  </template>
}
```

`onHotkeys` does the same for an array of hotkeys. An element only receives keyboard events while it or a descendant has focus, so add `tabindex="0"` if the container is not natively focusable.

## Add defaults and scopes (optional)

Everything above works without shared configuration. When you want to change default options across a group of components, pass defaults to `createHotkeysScope` and use the helpers and modifiers it returns:

```gts
import Component from '@glimmer/component'
import { array } from '@ember/helper'
import { createHotkeysScope } from '@tanstack/ember-hotkeys'

export default class Editor extends Component {
  hotkeys = createHotkeysScope({ hotkey: { timeout: 1500 } })
  scrollToTop = () => window.scrollTo({ top: 0 })

  <template>
    {{this.hotkeys.useHotkey (array 'G' 'G') this.scrollToTop}}
  </template>
}
```

Pass the scope to child components (for example `@hotkeys={{this.hotkeys}}`) so they share the same defaults.

To turn a group of shortcuts on and off together, assign them a `scope` and activate it through `getHotkeyManager().activateScope`. Passing `exclusive: true` suspends every other scope while that scope is active, which keeps modals and confirmation dialogs from triggering background shortcuts:

```gts
import Component from '@glimmer/component'
import { registerDestructor } from '@ember/destroyable'
import { getHotkeyManager, useHotkeys } from '@tanstack/ember-hotkeys'
import type Owner from '@ember/owner'
import type { EmberHotkeyDefinition } from '@tanstack/ember-hotkeys'

interface ConfirmDialogSignature {
  Args: { onConfirm: () => void; onCancel: () => void }
}

export default class ConfirmDialog extends Component<ConfirmDialogSignature> {
  shortcuts: Array<EmberHotkeyDefinition> = [
    { hotkey: 'Enter', callback: () => this.args.onConfirm() },
    { hotkey: 'Escape', callback: () => this.args.onCancel() },
  ]

  constructor(owner: Owner, args: ConfirmDialogSignature['Args']) {
    super(owner, args)
    const releaseScope = getHotkeyManager().activateScope('confirm-dialog', {
      exclusive: true,
    })
    registerDestructor(this, releaseScope)
  }

  <template>
    {{useHotkeys this.shortcuts scope='confirm-dialog'}}
    <div role="dialog">...</div>
  </template>
}
```

While `ConfirmDialog` is rendered, `Enter` and `Escape` belong exclusively to it, and background shortcuts resume automatically when the component is destroyed and `releaseScope` runs.

> [!NOTE]
> Despite its name, `createHotkeysScope` only sets shared defaults for the helpers and modifiers it returns. It does not create or activate a hotkey scope. Use `getHotkeyManager().activateScope` to manage runtime scopes.

See [Activate a scope](./hotkeys-docs-framework-ember-guides-hotkey-manager-md-124cc37b.md#source-hotkeys-docs-framework-ember-guides-hotkey-manager-md) for scope activation, reference counting, and reading active scopes with `useHotkeyScopesState`.

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md#source-hotkeys-docs-framework-ember-guides-hotkeys-md): chords, options, dynamic lists, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-ember-guides-sequences-md-0637d856.md#source-hotkeys-docs-framework-ember-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-ember-guides-choosing-valid-hotkeys-md-d808573c.md#source-hotkeys-docs-framework-ember-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-ember-guides-app-hotkeys-md-c66d9482.md#source-hotkeys-docs-framework-ember-guides-app-hotkeys-md): declare shortcuts in one place across routes
- [Custom (User) Hotkeys](./hotkeys-docs-framework-ember-guides-custom-hotkeys-md-f16b83fd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-ember-guides-formatting-display-md-6723570e.md#source-hotkeys-docs-framework-ember-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-ember-guides-cheat-sheet-ui-helpers-md-5bcba5e0.md#source-hotkeys-docs-framework-ember-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-ember-guides-hotkey-hints-md-12a744d3.md#source-hotkeys-docs-framework-ember-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-ember-guides-held-key-state-helpers-md-100a9cec.md#source-hotkeys-docs-framework-ember-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-ember-guides-key-lock-state-md-096f3d16.md#source-hotkeys-docs-framework-ember-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-ember-guides-accessibility-md-63e1477f.md#source-hotkeys-docs-framework-ember-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [SSR & Hydration](./hotkeys-docs-framework-ember-guides-ssr-md-78704d49.md#source-hotkeys-docs-framework-ember-guides-ssr-md): server-render platform labels with FastBoot and Prember
- [Keyboard Layouts](./hotkeys-docs-framework-ember-guides-keyboard-layouts-md-6c92481b.md#source-hotkeys-docs-framework-ember-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-ember-guides-testing-md-db143563.md#source-hotkeys-docs-framework-ember-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-ember-guides-hotkey-manager-md-124cc37b.md#source-hotkeys-docs-framework-ember-guides-hotkey-manager-md): register hotkeys, activate scopes, and use core utilities outside Ember components
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with dialog libraries and editors
- [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md): inspect registered hotkeys, scopes, and held keys live
