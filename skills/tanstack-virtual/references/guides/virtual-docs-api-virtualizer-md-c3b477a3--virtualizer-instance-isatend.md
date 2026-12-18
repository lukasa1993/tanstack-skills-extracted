# Virtualizer — Virtualizer Instance: `isAtEnd`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.1`.

## Virtualizer Instance: `isAtEnd`


```tsx
isAtEnd: (threshold?: number) => boolean
```

Returns whether the viewport is within `threshold` pixels of the end. If no threshold is provided, `scrollEndThreshold` is used.

Use this to decide whether to show "Jump to latest" UI or whether incoming output should be treated as pinned.
