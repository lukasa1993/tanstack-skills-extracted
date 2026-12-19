# Virtualizer — Virtualizer Instance: `measureElement`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `measureElement`


```tsx
measureElement: (el: TItemElement | null) => void
```

Measures the element using your configured `measureElement` virtualizer option. You are responsible for calling this in your virtualizer markup when the component is rendered (eg. using something like React's ref callback prop) also adding `data-index`

Call it each time an item's element mounts, not later. The first ResizeObserver report of an element registered for an item that left the range and came back counts as a first measurement, since its cached size may be out of date. An element registered later (for example only when the user first interacts with it) would apply that rule to an unrelated size change.

```tsx
 <div
  key={virtualRow.key}
  data-index={virtualRow.index}
  ref={virtualizer.measureElement}
  style={...}
>...</div>
```

By default the `measureElement` virtualizer option is configured to measure elements with `getBoundingClientRect()`.

> ⚠️ Give columns that size to their content a fixed width, or a minimum width that fits every row. This applies to a table with `table-layout: auto` and to grid columns sized `auto`, `min-content` or `max-content`. Only the rendered rows decide how wide such a column is, so scrolling changes the column width, which changes how rows wrap and how tall they are, which changes the rendered range again. That layout can't settle, and the list can jump back and forth near the same offset. `table-layout: fixed` or fixed `grid-template-columns` widths break the loop.
