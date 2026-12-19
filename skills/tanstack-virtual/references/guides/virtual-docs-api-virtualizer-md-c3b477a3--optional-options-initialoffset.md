# Virtualizer — Optional Options: `initialOffset`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Optional Options: `initialOffset`


```tsx
initialOffset?: number | ((instance: Virtualizer<TScrollElement, TItemElement>) => number)
```

The position where the list is scrolled to on render. This is useful if you are rendering the virtualizer in a SSR environment or are conditionally rendering the virtualizer. A function is passed the virtualizer instance, and must not call methods that read the scroll offset, such as `getVirtualItems`.

When it is not set, the virtualizer starts at the position the scroll element already has when it attaches, so mounting into an element that is already scrolled does not move it. An explicit `initialOffset` is written even when the element is scrolled.
