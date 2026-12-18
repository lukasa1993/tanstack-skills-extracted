# Virtualizer — Optional Options: `getItemKey`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.1`.

## Optional Options: `getItemKey`


```tsx
getItemKey?: (index: number) => Key
```

This function is passed the index of each item and should return a unique key for that item. The default functionality of this function is to return the index of the item, but you should override this when possible to return a unique identifier for each item across the entire set.

`Key` is `number | string | bigint`. To narrow the type of `virtualItem.key`, pass the key type as the third type parameter, for example when Vue's `key` or your version of `@types/react` does not accept `bigint` keys. The key type is not inferred from `getItemKey`, so it stays `Key` unless you pass it:

```tsx
const virtualizer = useVirtualizer<HTMLDivElement, HTMLDivElement, string>({
  count: items.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 35,
  getItemKey: (index) => items[index].id,
})
```

A virtualizer with a narrowed key type is not assignable to `Virtualizer<TScrollElement, TItemElement>`. If your own helpers accept any virtualizer, type them with `Virtualizer<TScrollElement, TItemElement, any>`.

**Note:** The virtualizer automatically invalidates its measurement cache when measurement-affecting options change, ensuring `getTotalSize()` and other measurements return fresh values. While the virtualizer intelligently tracks which options actually affect measurements, it's still better to memoize `getItemKey` (e.g., using `useCallback` in React) to avoid unnecessary recalculations.
