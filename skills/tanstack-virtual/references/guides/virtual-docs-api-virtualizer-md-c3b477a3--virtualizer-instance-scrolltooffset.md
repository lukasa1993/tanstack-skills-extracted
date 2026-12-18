# Virtualizer — Virtualizer Instance: `scrollToOffset`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.1`.

## Virtualizer Instance: `scrollToOffset`


```tsx
scrollToOffset: (
  toOffset: number,
  options?: {
    align?: 'start' | 'center' | 'end' | 'auto',
    behavior?: 'auto' | 'smooth',
    onSettled?: (reached: boolean) => void
  }
) => void
```

Scrolls the virtualizer to the pixel offset provided. You can optionally pass an alignment mode to anchor the scroll to a specific part of the scrollElement. Pass [`onSettled`](./virtual-docs-api-virtualizer-md-c3b477a3.md#onsettled) to be told when the scroll is over.
