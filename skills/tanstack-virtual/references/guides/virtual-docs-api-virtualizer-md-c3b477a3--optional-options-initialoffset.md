# Virtualizer — Optional Options: `initialOffset`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.19.14`.

## Optional Options: `initialOffset`


```tsx
initialOffset?: number | ((instance: Virtualizer<TScrollElement, TItemElement>) => number)
```

The position where the list is scrolled to on render. This is useful if you are rendering the virtualizer in a SSR environment or are conditionally rendering the virtualizer. A function is passed the virtualizer instance, and must not call methods that read the scroll offset, such as `getVirtualItems`.
