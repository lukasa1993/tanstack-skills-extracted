# Virtualizer — Virtualizer Instance: `scrollToEnd`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Virtualizer Instance: `scrollToEnd`


```tsx
scrollToEnd: (
  options?: {
    behavior?: 'auto' | 'smooth' | 'instant',
    onSettled?: (reached: boolean) => void
  }
) => void
```

Scrolls the virtualizer to the end of the content. For vertical lists this is the bottom; for horizontal lists this is the right edge.

This is useful for "Jump to latest" controls in chat and log views. Pass [`onSettled`](./virtual-docs-api-virtualizer-md-c3b477a3.md#onsettled) to be told when the scroll is over.
