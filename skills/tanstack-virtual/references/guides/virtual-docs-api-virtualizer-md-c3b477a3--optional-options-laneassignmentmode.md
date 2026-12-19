# Virtualizer — Optional Options: `laneAssignmentMode`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Optional Options: `laneAssignmentMode`


```tsx
laneAssignmentMode?: 'estimate' | 'measured'
```

**Default**: `'estimate'`

Controls when lane assignments are cached in a masonry layout.

- `'estimate'` (default): lane assignments are cached immediately based on `estimateSize`. This keeps items from jumping between lanes, but assignments may be suboptimal when the estimate is inaccurate.
- `'measured'`: lane caching is deferred until items are measured via `measureElement`, so assignments reflect actual measured sizes. After the initial measurement, lanes are cached and remain stable.

With `'estimate'`, measured sizes that differ from `estimateSize` make the lanes drift apart as the list grows. Items next to each other on screen then have indexes far apart, and since the rendered range is one block of consecutive indexes, it also includes the off-screen items between them. For example, with 4 lanes, 5,000 items estimated at 250px and measured between 100px and 400px, about 90 items render while about 22 are visible. If your item sizes vary a lot and you measure them with `measureElement`, use `'measured'`, which assigns lanes from the first measured sizes and avoids most of this drift. Lanes stay fixed after that, so items that change size later can still make the lanes uneven.
