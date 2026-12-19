# Virtualizer — Optional Options: `useCachedMeasurements`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Optional Options: `useCachedMeasurements`


```tsx
useCachedMeasurements?: boolean
```

**Default:** `false`

When enabled, the default `measureElement` implementation skips DOM measurement and returns the previously cached size for each item (falling back to `estimateSize` if no cached size exists).

While enabled, the virtualizer also ignores every size the scroll element reports and keeps the size it holds: the last measured one, or `initialRect` if it has none, the same way items keep their cached size or `estimateSize`.

This is useful when the virtualized list is temporarily hidden (e.g. via `display: none` on a parent element, like an inactive tab). Without this option, the ResizeObserver reports size `0` for the scroll element and all items when hidden, which unmounts the items and resets all measurements. When the list becomes visible again, items are rendered and measured again, which can cause layout shifts.

**Usage:** turning the option on and off at the right time is up to you:

- Turn it on in the same update that hides the list, and off in the same update that shows it.
- Sizes reported while the option is on are dropped, not applied later. A ResizeObserver reports a size only when it changes, so if you turn the option off after the list is shown, the virtualizer keeps the old sizes until the next resize.
- A list that mounts with the option on has no measured size, so it uses `initialRect`. Set it if the list should render items; with the default (`0` x `0`) it renders nothing until the option is off and the next resize comes.

```tsx
const virtualizer = useVirtualizer({
  // ...
  useCachedMeasurements: tab !== currentTab,
})
```

> ⚠️ For items, this option only affects the default `measureElement`. If you provide a custom `measureElement`, you are responsible for handling this case yourself.
