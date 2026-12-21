# Cheat Sheet Ui Helpers — Build a command palette with `trigger()`

[Guide and prerequisites](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Build a command palette with `trigger()`

Every registration view includes a `trigger()` method that runs its registered callback without a key press. That lets you build a command palette directly from your current hotkeys:

```ts
const palette = document.querySelector<HTMLUListElement>('#palette-commands')!

function renderPalette() {
  const commands = getRegistrations().filter(
    (reg) => reg.options.meta?.name && reg.status !== 'disabled',
  )

  palette.replaceChildren(
    ...commands.map((reg) => {
      const item = document.createElement('li')
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = reg.options.meta?.name ?? ''
      button.addEventListener('click', () => reg.trigger())
      item.append(button)
      return item
    }),
  )
}

// Each time the palette opens
renderPalette()
```

Render the list when the palette opens instead of subscribing to the store. The store updates each time a hotkey fires, and rebuilding the list would take focus from the button the user is on.

Notice the filter uses `status !== 'disabled'` instead of `status === 'active'`. A command palette usually opens in its own `exclusive` scope, which marks page hotkeys as `'suspended'`. `trigger()` checks only `enabled` so suspended page actions can still run when chosen from the palette. It returns whether the callback ran, increments `triggerCount`, and, for a sequence, ends its attempt in progress.

By default, `trigger()` passes a synthetic `KeyboardEvent` (with `target: null`) and does not call `preventDefault` or `stopPropagation`. Pass your own event (`reg.trigger(event)`) if your callback inspects it. To run a registration by ID instead, call `manager.trigger(id, event?)` or `handle.trigger(event?)` on the handle that `register` returned.
