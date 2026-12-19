# Virtualizer — Virtualizer Instance: `scrollBy`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `scrollBy`


```tsx
scrollBy: (
  delta: number,
  options?: {
    behavior?: 'auto' | 'smooth',
    onSettled?: (reached: boolean) => void
  }
) => void
```

Scrolls the virtualizer by the specified number of pixels relative to the current scroll position. Pass [`onSettled`](./virtual-docs-api-virtualizer-md-c3b477a3.md#onsettled) to be told when the scroll is over.
