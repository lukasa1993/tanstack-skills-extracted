# Virtualizer — Required Options

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.1`.

## Required Options

### `count`

```tsx
count: number
```

The total number of items to virtualize.

### `getScrollElement`

```tsx
getScrollElement: () => TScrollElement
```

A function that returns the scrollable element for the virtualizer. It may return null if the element is not available yet.

### `estimateSize`

```tsx
estimateSize: (index: number) => number
```

> 🧠 If you are dynamically measuring your elements, it's recommended to estimate the largest possible size (width/height, within comfort) of your items. This will help the virtualizer calculate more accurate initial positions.

This function is passed the index of each item and should return the actual size (or estimated size if you will be dynamically measuring items with `virtualItem.measureElement`) for each item. This measurement should return either the width or height depending on the orientation of your virtualizer.

Passing a new `estimateSize` function does not recalculate the item sizes the virtualizer already has. If the estimate depends on something that changes, such as the window width, call [`measure({ keepMeasured: true })`](./virtual-docs-api-virtualizer-md-c3b477a3.md#measure) when it changes. The virtualizer then lays the items out again with the new estimate and keeps the sizes it measured with `measureElement`.

```tsx
const { width } = useWindowSize()

const virtualizer = useVirtualizer({
  // ...
  estimateSize: () => width / 10,
})

useLayoutEffect(() => {
  virtualizer.measure({ keepMeasured: true })
}, [virtualizer, width])
```

In React, call it in `useLayoutEffect`. In `useEffect`, the old layout can show for one frame.
