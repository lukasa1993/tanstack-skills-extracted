# Virtualizer — Optional Options: `useScrollendEvent`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.5`.

## Optional Options: `useScrollendEvent`


```tsx
useScrollendEvent: boolean
```

When enabled, the virtualizer listens for the native `scrollend` event on the scroll target. If the target does not support `scrollend` or this option is disabled, the virtualizer resets `isScrolling` after `isScrollingResetDelay` milliseconds without a scroll event. The default value is `false`.
