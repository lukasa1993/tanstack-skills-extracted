# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Hotkey targets

Hotkeys listen on `document` by default. To limit a shortcut to one area of the page, attach the `onHotkey` modifier to that element:

```gts
import Component from '@glimmer/component'
import { onHotkey } from '@tanstack/ember-hotkeys'

export default class Panel extends Component {
  close = () => closePanel()

  <template>
    {{! Fires only while the panel or a descendant has focus }}
    <div tabindex="0" {{onHotkey 'Escape' this.close}}>Panel content</div>
  </template>
}
```

The modifier registers the hotkey when the element renders and unregisters it when the element is removed. `onHotkeys` does the same for an array of hotkeys. The `useHotkey` and `useHotkeys` helpers also accept a `target` named argument (an `HTMLElement`, `document`, or `window`).

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

Passing `null` or `undefined` as `target` registers nothing until an element exists. Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences attached with `onHotkey` or a `target` advance only on key presses inside that element.

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target` (or `onHotkey`)** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [active scopes](./hotkeys-docs-framework-ember-guides-hotkey-manager-md-124cc37b.md#source-hotkeys-docs-framework-ember-guides-hotkey-manager-md) are enabled regardless of focus).

A single hotkey can use both together.
