# Virtualizer — Virtualizer Instance: `cancelScroll`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `cancelScroll`


```tsx
cancelScroll: () => void
```

Cancels an in-flight `scrollToIndex`, `scrollToOffset`, `scrollBy` or `scrollToEnd`. After those calls, the virtualizer keeps correcting toward the target for a short time while items are measured. Call `cancelScroll` when the user starts their own scroll (for example from `wheel`, `touchstart` or `keydown` handlers) so the viewport stays where the user takes it.

The current scroll position is not changed. It does nothing when no scroll is in flight.
