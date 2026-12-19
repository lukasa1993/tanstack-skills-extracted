# Virtualizer — Virtualizer Instance: `measure`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `measure`


```tsx
measure: (options?: { keepMeasured?: boolean }) => void
```

Resets any prev item measurements. Every item uses `estimateSize` again, including measured ones. A rendered item is measured again only when its size changes, so it can keep the estimated size. Call it when the real item sizes can change, for example after the width or the fonts change.

With `keepMeasured: true`, the virtualizer keeps the sizes it measured and lays out the other items again with the current `estimateSize`. Use it when only the estimate changed. See [`estimateSize`](./virtual-docs-api-virtualizer-md-c3b477a3.md#estimatesize).
