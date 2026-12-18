# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a ref, DOM element, `document`, or `window` as `target` to limit a shortcut to one area of the page:

```tsx
import { useRef } from 'preact/hooks'
import { useHotkey } from '@tanstack/preact-hotkeys'

function Panel() {
  const panelRef = useRef<HTMLDivElement>(null)

  // Fires only while the panel or a descendant has focus
  useHotkey('Escape', () => closePanel(), { target: panelRef })

  return (
    <div ref={panelRef} tabIndex={0}>
      Panel content
    </div>
  )
}
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabIndex={0}` if the container is not natively focusable.

Passing `null`, `undefined`, or an unset ref registers nothing until an element exists. Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Elements that mount later

`useHotkey` reads `ref.current` after render, and assigning a ref does not trigger a re-render. That means `useRef` works when the element renders in the same component, but misses an element mounted conditionally later inside a child.

For elements that mount later, store the element in `useState` using a callback ref so Preact re-renders as soon as it mounts or unmounts:

```tsx
import { useState } from 'preact/hooks'
import { useHotkey } from '@tanstack/preact-hotkeys'

function Sidebar() {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null)

  useHotkey('Escape', () => closePanel(), { target: panel })

  return <CollapsiblePanel panelRef={setPanel} />
}

function CollapsiblePanel({
  panelRef,
}: {
  panelRef: (element: HTMLDivElement | null) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {open && (
        <div ref={panelRef} tabIndex={0}>
          Panel content
        </div>
      )}
    </>
  )
}
```

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [provider scopes](./hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md-830bfdea.md#source-hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md) are active regardless of focus).

A single hotkey can use both together.
