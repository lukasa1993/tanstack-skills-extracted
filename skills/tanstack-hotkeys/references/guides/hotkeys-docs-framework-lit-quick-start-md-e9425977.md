# Quick Start

<a id="source-hotkeys-docs-framework-lit-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../framework-lit.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts to Lit elements. If you have not installed `@tanstack/lit-hotkeys` yet, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

You do not need a provider or global setup to start. Decorate the method that handles the shortcut with `@hotkey`:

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

With no extra options, this single decorator handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing inside the `<textarea>`. When `my-editor` disconnects from the document, the listener cleans itself up.

`@hotkey` works with both standard decorators and TypeScript's legacy decorators (`experimentalDecorators: true`). Lit's own decorators have their own compiler requirements (with standard decorators, declare `@property` and `@state` fields with `accessor`; with legacy decorators, set `useDefineForClassFields: false`). The examples in these guides use legacy decorators. See Lit's [decorators guide](https://lit.dev/docs/components/decorators/).

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

## Register several hotkeys

When an element needs more than one shortcut, decorate one method for each:

```ts
@customElement('my-editor')
class MyEditor extends LitElement {
  @hotkey('Mod+S')
  save() {
    saveDocument()
  }

  @hotkey('Mod+Enter')
  publish() {
    publishDocument()
  }

  @hotkey('Mod+D')
  duplicate() {
    duplicateDocument()
  }
}
```

For shortcuts that change at runtime or are created dynamically, use `HotkeyController` (shown [below](./hotkeys-docs-framework-lit-quick-start-md-e9425977.md#control-when-hotkeys-run)).

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another:

```ts
@hotkey(['G', 'G'])
scrollToTop() {
  window.scrollTo({ top: 0 })
}
```

By default, the user has 1 second between steps. Chords and sequences can live side by side on the same element:

```ts
@customElement('my-app')
class MyApp extends LitElement {
  @hotkey('Mod+K')
  openSearch() {}

  @hotkey(['G', 'H'])
  goHome() {}

  @hotkey(['G', 'S'])
  goToSettings() {}
}
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `FormatForDisplayController`:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { FormatForDisplayController, hotkey } from '@tanstack/lit-hotkeys'
import type { HotkeyChord } from '@tanstack/lit-hotkeys'

const saveHotkey: HotkeyChord = 'Mod+S'

@customElement('save-button')
class SaveButton extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)

  @hotkey(saveHotkey)
  save() {
    saveDocument()
  }

  render() {
    return html`
      <button @click=${this.save}>
        Save <kbd>${this.formatForDisplay.format(saveHotkey)}</kbd>
      </button>
    `
  }
}
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. Typing the constant as `HotkeyChord` catches typos and invalid modifier order at compile time. Use `Hotkey` if the binding can also be a sequence.

In server-rendered apps using Lit SSR, pass the request's platform to `FormatForDisplayController` so server HTML matches the browser on the first paint. See [SSR & Hydration](./hotkeys-docs-framework-lit-guides-ssr-md-92c130bb.md#source-hotkeys-docs-framework-lit-guides-ssr-md).

## Control when hotkeys run

Hotkeys follow element lifecycles: they register when their element connects to the document and unregister when it disconnects. Put a shortcut on the element it belongs to so it only exists while that UI is connected:

```ts
import { LitElement, html, nothing } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { hotkey } from '@tanstack/lit-hotkeys'

@customElement('settings-dialog')
class SettingsDialog extends LitElement {
  // Active only while the dialog is connected
  @hotkey('Escape')
  close() {
    this.dispatchEvent(new CustomEvent('close'))
  }

  render() {
    return html`<div role="dialog">...</div>`
  }
}

@customElement('my-app')
class MyApp extends LitElement {
  @state() private isOpen = false

  render() {
    return html`
      <button @click=${() => (this.isOpen = true)}>Settings</button>
      ${this.isOpen
        ? html`<settings-dialog
            @close=${() => (this.isOpen = false)}
          ></settings-dialog>`
        : nothing}
    `
  }
}
```

When an element stays connected but its shortcut should pause under certain conditions, use `HotkeyController` with an options getter so `enabled` updates whenever reactive properties change:

```ts
import { LitElement } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { HotkeyController } from '@tanstack/lit-hotkeys'

@customElement('my-editor')
class MyEditor extends LitElement {
  @state() private hasUnsavedChanges = false

  private saveHotkey = new HotkeyController(
    this,
    'Mod+S',
    () => this.save(),
    () => ({ enabled: this.hasUnsavedChanges }),
  )
}
```

A controller registers itself with the host element you pass, so declaring it as a class field is all you need. It re-reads getter arguments after each host update, so keep reactive values in `@property` or `@state` fields.

During server rendering, controllers register nothing and subscribe to nothing, even with `@lit-labs/ssr`'s `connectedCallback: true` option and its global DOM shim.

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work regardless of focus. To limit a shortcut to a single region of the page, pass that element as `target` from a `HotkeyController` options getter:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { createRef, ref } from 'lit/directives/ref.js'
import { HotkeyController } from '@tanstack/lit-hotkeys'

@customElement('my-panel')
class MyPanel extends LitElement {
  private panel = createRef<HTMLDivElement>()

  // Fires only while the panel or something inside it has focus
  private closeHotkey = new HotkeyController(
    this,
    'Escape',
    () => this.closePanel(),
    () => ({ target: this.panel.value ?? null }),
  )

  render() {
    return html`<div ${ref(this.panel)} tabindex="0">...</div>`
  }
}
```

An element only receives keyboard events while it or a descendant has focus, so add `tabindex="0"` if the container is not natively focusable. Passing `null` waits until the element renders. If the target is rendered by another element, see [Elements rendered outside the host](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md#source-hotkeys-docs-framework-lit-guides-hotkeys-md).

## Add scopes (optional)

Everything above uses the built-in defaults and belongs to the `'global'` scope. Lit has no provider component, so pass shared options explicitly and manage scopes through `getHotkeyManager().activateScope`.

To turn a group of shortcuts on and off together, assign a `scope` to those hotkeys and activate it while the owning element is connected. Adding `exclusive: true` suspends every other scope while active, which keeps modals and confirmation dialogs from triggering background shortcuts:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { getHotkeyManager, hotkey } from '@tanstack/lit-hotkeys'

@customElement('confirm-dialog')
class ConfirmDialog extends LitElement {
  private releaseScope?: () => void

  connectedCallback() {
    super.connectedCallback()
    this.releaseScope = getHotkeyManager().activateScope('confirm-dialog', {
      exclusive: true,
    })
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    this.releaseScope?.()
  }

  @hotkey('Enter', { scope: 'confirm-dialog' })
  confirm() {
    this.dispatchEvent(new CustomEvent('confirm'))
  }

  @hotkey('Escape', { scope: 'confirm-dialog' })
  cancel() {
    this.dispatchEvent(new CustomEvent('cancel'))
  }

  render() {
    return html`<div role="dialog">...</div>`
  }
}
```

While `confirm-dialog` is connected, `Enter` and `Escape` belong exclusively to it, and background shortcuts resume automatically when it disconnects.

`activateScope` returns a release function, and a scope stays active until every activation of it is released. See [Activate a scope](./hotkeys-docs-framework-lit-guides-hotkey-manager-md-506c8dcc.md#source-hotkeys-docs-framework-lit-guides-hotkey-manager-md) for scope precedence, nested exclusive scopes, and reading active scope state with `HotkeyScopesStateController`.

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md#source-hotkeys-docs-framework-lit-guides-hotkeys-md): chords, options, dynamic controllers, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-lit-guides-sequences-md-8de222df.md#source-hotkeys-docs-framework-lit-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-lit-guides-choosing-valid-hotkeys-md-2d4b393a.md#source-hotkeys-docs-framework-lit-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-lit-guides-app-hotkeys-md-6d116aa2.md#source-hotkeys-docs-framework-lit-guides-app-hotkeys-md): declare shortcuts in one place across routes
- [Custom (User) Hotkeys](./hotkeys-docs-framework-lit-guides-custom-hotkeys-md-572b350d.md#source-hotkeys-docs-framework-lit-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md#source-hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-lit-guides-formatting-display-md-6f8642f5.md#source-hotkeys-docs-framework-lit-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-lit-guides-cheat-sheet-ui-helpers-md-a557e5c4.md#source-hotkeys-docs-framework-lit-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-lit-guides-hotkey-hints-md-581ca99a.md#source-hotkeys-docs-framework-lit-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-lit-guides-held-key-state-helpers-md-613e44c6.md#source-hotkeys-docs-framework-lit-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-lit-guides-key-lock-state-md-d52456d3.md#source-hotkeys-docs-framework-lit-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-lit-guides-accessibility-md-fbdd0cf1.md#source-hotkeys-docs-framework-lit-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [SSR & Hydration](./hotkeys-docs-framework-lit-guides-ssr-md-92c130bb.md#source-hotkeys-docs-framework-lit-guides-ssr-md): server-render platform labels with Lit SSR
- [Keyboard Layouts](./hotkeys-docs-framework-lit-guides-keyboard-layouts-md-03534b14.md#source-hotkeys-docs-framework-lit-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-lit-guides-testing-md-1e7f8a93.md#source-hotkeys-docs-framework-lit-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-lit-guides-hotkey-manager-md-506c8dcc.md#source-hotkeys-docs-framework-lit-guides-hotkey-manager-md): register hotkeys, activate scopes, and use core utilities outside Lit elements
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with Shoelace, Material Web, native `<dialog>`, and editors
