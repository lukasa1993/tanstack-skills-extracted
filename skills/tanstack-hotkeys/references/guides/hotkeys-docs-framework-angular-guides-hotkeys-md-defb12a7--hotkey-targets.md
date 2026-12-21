# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a `viewChild` signal, `ElementRef`, DOM element, `document`, or `window` as `target` to limit a shortcut to one area of the page:

```ts
import { Component, ElementRef, viewChild } from '@angular/core'
import { injectHotkey } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-panel',
  template: `<div #panel tabindex="0">Panel content</div>`,
})
export class PanelComponent {
  private readonly panel = viewChild<ElementRef<HTMLDivElement>>('panel')

  constructor() {
    // Fires only while the panel or a descendant has focus
    injectHotkey('Escape', () => this.closePanel(), { target: this.panel })
  }
}
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

`injectHotkey` tracks the signal, so it registers once the element renders (even inside an `@if` block) and updates if the element changes. Passing `null`, `undefined`, or a signal of either registers nothing until an element exists, including when returned from an options getter (`() => ({ target: this.panel()?.nativeElement })`). Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [provider scopes](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md#source-hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md) are active regardless of focus).

A single hotkey can use both together.
