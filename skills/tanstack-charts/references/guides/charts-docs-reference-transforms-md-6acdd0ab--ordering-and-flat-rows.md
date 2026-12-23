# Transforms — Ordering and flat rows

[Guide and prerequisites](./charts-docs-reference-transforms-md-6acdd0ab.md) · Release-matched documentation · `@tanstack/charts@1.6.1`.

## Ordering and flat rows

`rollingWindow` and `cumulative` accept `orderBy` and ascending or descending `order`.
Input order is used when `orderBy` is omitted. `rank` orders by its `value` and
supports competition, dense, and ordinal ties.

`rollingWindow` includes shorter windows at group boundaries by default.
Set `partial: false` to emit only full windows. For a trailing window of 14
rows, the first result is on row 14 of each group.

When every `cumulative` output uses a built-in string reducer, the transform
keeps running aggregates. Each row builds and caches its `source` and
`sourceIndexes` arrays on first access. Spreading or serializing every row
reads both arrays and creates O(n²) entries for a group of `n` rows.
Keeping every history or working with many small groups can use more memory
than building the arrays eagerly.

If any output uses a reducer function, `cumulative` builds both arrays for
each row before calling the function. The function receives the full history
through the current row, with the row's `sourceIndexes` array as `indexes`.
For predictable results, treat the input as read-only until `cumulative`
returns.

One-to-one transforms spread the input row and add named outputs:

```ts
const trends = rollingWindow(daily, {
  by: 'region',
  orderBy: 'day',
  size: 28,
  partial: false,
  outputs: {
    revenue28d: { value: 'revenue', reduce: 'sum' },
    averageOrder28d: { value: 'averageOrder', reduce: 'mean' },
  },
})

lineY(trends, { x: 'day', y: 'revenue28d', color: 'region' })
```

There is no nested `datum.datum` path. A named output may intentionally replace
an input field; the original rows remain available through lineage. Structural
`source` and `sourceIndexes` names are reserved.
