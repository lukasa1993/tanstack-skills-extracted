# Virtualizer — Virtualizer Instance: `onSettled`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `onSettled`


```tsx
onSettled?: (reached: boolean) => void
```

An option of `scrollToOffset`, `scrollToIndex`, `scrollBy` and `scrollToEnd`. These do not finish when they return: the virtualizer writes the position, waits for the browser to report it, and keeps correcting toward the target while items are measured. Pass `onSettled` to be told when that is over:

```tsx
virtualizer.scrollToIndex(index, {
  align: 'start',
  onSettled: (reached) => {
    if (reached) highlightRow(index)
  },
})
```

`onSettled` is called once for the command it was passed to:

- `reached` is `true` when the virtualizer arrived at the target. At that moment `scrollOffset` is within a pixel of it, and `getVirtualItems()` returns the items for it.
- `reached` is `false` when the command ended any other way: the user scrolled, another scroll command replaced it, `cancelScroll()` was called, the scroll element went away, or the virtualizer gave up on a target it could not reach.

It runs in a microtask, so never inside the call that started the command, and it is safe to start another scroll command from it. `reached` describes how the command ended, not where the list is when `onSettled` runs: a command started in the same task as the one that ended, for example from `onChange`, can have moved it again by then. A command is finished on an animation frame, so in a tab the browser is not painting `onSettled` waits until it does.

A few cases to know about:

- The scroll element going away includes the component unmounting, so `onSettled(false)` can run after it has. Guard anything that must not run then.
- A command made before the virtualizer has its scroll element, or with `enabled: false`, reports `false`: nothing is scrolled.
- A target is clamped to what the list can scroll to, so a `scrollToOffset` past the end reports `true` at the end.
- The scroll that [`followOnAppend`](./virtual-docs-api-virtualizer-md-c3b477a3.md#followonappend) makes for appended items replaces a command in flight. A `scrollToEnd` carries on as that scroll and reports when it lands; any other command reports `false`. While items keep being appended before each of these scrolls has landed, the `scrollToEnd` does not report: it reports once they stop.
- On an empty list `scrollToIndex` reports `false`, as there is no item to go to. It also reports `false` if the list is empty on a frame before the command settles. `scrollToEnd` reports `true` on an empty list. If items arrive before that `scrollToEnd` is over, it goes to their end and reports from there.
- A user scroll ends an instant `scrollToIndex` or `scrollToEnd` straight away. It does not end a `scrollToOffset`, a `scrollBy`, or a smooth scroll that is still travelling: `onSettled` then reports `false` only when the virtualizer gives up on the target, about five seconds later, or `true` if the position is back at the target before that.
