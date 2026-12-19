# Virtualizer — Virtualizer Instance: `takeSnapshot`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `takeSnapshot`


```tsx
takeSnapshot: () => Array<VirtualItem>
```

Returns a snapshot of currently-measured items as plain `VirtualItem`
objects, suitable for round-tripping through state storage and feeding
back as `initialMeasurementsCache` on remount. Pair with the current
`scrollOffset` to restore exact scroll position after navigation.

Only items the consumer has actually rendered (and thus measured) appear
in the snapshot; unmeasured items will fall back to `estimateSize` on
restore. Returns an empty array if no items have been measured.

```tsx
// Capture state on unmount
const snapshot = virtualizer.takeSnapshot()
const offset = virtualizer.scrollOffset
sessionStorage.setItem('myList', JSON.stringify({ snapshot, offset }))

// Restore on remount
const saved = JSON.parse(sessionStorage.getItem('myList') ?? 'null')
useVirtualizer({
  count: items.length,
  estimateSize: () => 50,
  getScrollElement: () => parentRef.current,
  initialMeasurementsCache: saved?.snapshot,
  initialOffset: saved?.offset,
})
```
