# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a DOM element, `document`, or `window` as `target` to limit a shortcut to one area of the page. Store the element in a signal and pass options as an accessor:

```tsx
import { createSignal } from 'solid-js'

function Panel() {
  const [panel, setPanel] = createSignal<HTMLDivElement | null>(null)

  // Fires only while the panel or a descendant has focus
  createHotkey('Escape', () => closePanel(), () => ({ target: panel() }))

  return (
    <div ref={setPanel} tabindex={0}>
      Panel content
    </div>
  )
}
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex={0}` if the container is not natively focusable.

Passing `null` or `undefined` registers nothing until an element exists. Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Elements that are removed

For an element rendered conditionally inside `<Show>`, `<For>`, or another control flow that removes it, place the element and its `createHotkey` call inside their own child component. Do not call `createHotkey` inside a `ref` callback, because `ref` callbacks run outside the component's reactive owner:

```tsx
import { Show, createSignal } from 'solid-js'

function PanelBody() {
  const [panel, setPanel] = createSignal<HTMLDivElement | null>(null)

  createHotkey('Escape', () => closePanel(), () => ({ target: panel() }))

  return (
    <div ref={setPanel} tabindex={0}>
      Panel content
    </div>
  )
}

function Panel(props: { open: boolean }) {
  return (
    <Show when={props.open}>
      <PanelBody />
    </Show>
  )
}
```

The hotkey registers each time `<Show>` mounts `PanelBody` and cleans up automatically when Solid disposes it.

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [provider scopes](./hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md-aa492c2f.md#source-hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md) are active regardless of focus).

A single hotkey can use both together.
