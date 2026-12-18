# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a DOM element, `document`, or `window` as `target` to limit a shortcut to one area of the page. For an element inside your shadow DOM, read a Lit ref inside a `HotkeyController` options getter:

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { createRef, ref } from 'lit/directives/ref.js'
import { HotkeyController } from '@tanstack/lit-hotkeys'

@customElement('my-panel')
class MyPanel extends LitElement {
  private panel = createRef<HTMLDivElement>()

  // Fires only while the panel or a descendant has focus
  private closeHotkey = new HotkeyController(
    this,
    'Escape',
    () => this.closePanel(),
    () => ({ target: this.panel.value }),
  )

  render() {
    return html`<div ${ref(this.panel)} tabindex="0">Panel content</div>`
  }
}
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

Passing `null` or `undefined` registers nothing until an element exists. Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element (including inside a Lit shadow root), its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Elements rendered outside the host

`HotkeyController` re-reads its options getter when its host connects and after each update of its own host element. That means `createRef()` works when the target element renders inside the same Lit element, but misses a target rendered conditionally inside another element whose updates do not re-render the host.

When another element owns the target, store that element in a reactive `@state()` property (updated via a custom event or callback when the target mounts or unmounts), call `this.requestUpdate()` when it changes, or register the `HotkeyController` directly inside the child element that renders the target.

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [scopes](./hotkeys-docs-framework-lit-guides-hotkey-manager-md-506c8dcc.md#source-hotkeys-docs-framework-lit-guides-hotkey-manager-md) are active regardless of focus).

A single hotkey can use both together.
