# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a DOM element, `document`, or `window` as `target` (via a getter so Alpine resolves `$refs` or reactive elements) to limit a shortcut to one area of the page:

```ts
Alpine.data('panel', () => ({
  hotkeys: createHotkeysScope(),
  init() {
    // Fires only while the panel or a descendant has focus
    this.hotkeys.createHotkey('Escape', () => closePanel(), () => ({
      target: this.$refs.panel,
    }))
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

```html
<div x-data="panel">
  <div x-ref="panel" tabindex="0">Panel content</div>
</div>
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

Passing `null` or `undefined` as `target` registers nothing until an element exists. Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Elements that mount later

`$refs` holds elements that already exist when `init()` runs, so reading `this.$refs.panel` works for elements rendered with the component. For an element that Alpine inserts later (such as inside `<template x-if="open">`), store the element in reactive component state and return it from the options getter:

```ts
Alpine.data('sidebar', () => ({
  open: false,
  panelEl: null as HTMLDivElement | null,
  hotkeys: createHotkeysScope(),
  init() {
    this.hotkeys.createHotkey('Escape', () => (this.open = false), () => ({
      target: this.open ? this.panelEl : null,
    }))
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

```html
<div x-data="sidebar">
  <button type="button" @click="open = !open">Toggle</button>
  <template x-if="open">
    <div
      tabindex="0"
      x-init="panelEl = $el"
    >
      Panel content
    </div>
  </template>
</div>
```

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [manager scopes](./hotkeys-docs-framework-alpine-guides-hotkey-manager-md-37a873d6.md#source-hotkeys-docs-framework-alpine-guides-hotkey-manager-md) are active regardless of focus).

A single hotkey can use both together.
