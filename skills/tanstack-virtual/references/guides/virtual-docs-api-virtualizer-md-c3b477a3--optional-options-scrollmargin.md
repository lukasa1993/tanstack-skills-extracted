# Virtualizer — Optional Options: `scrollMargin`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.1`.

## Optional Options: `scrollMargin`


```tsx
scrollMargin?: number
```

With this option, you can specify where the scroll offset should originate. Typically, this value represents the space between the beginning of the scrolling element and the start of the list. This is especially useful in common scenarios such as when you have a header preceding a window virtualizer or when multiple virtualizers are utilized within a single scrolling element. If you are using absolute positioning of elements, you should take into account the `scrollMargin` in your CSS transform:
```tsx
transform: `translateY(${
   virtualRow.start - rowVirtualizer.options.scrollMargin
}px)`
```
To dynamically measure value for `scrollMargin` you can use `getBoundingClientRect()` or ResizeObserver. This is helpful in scenarios when items above your virtual list might change their height.

With several lists in one scroller, put an empty `<div>` right before each list and use its top as that list's `scrollMargin`. Read `offsetTop` (give the scroller `position: relative`) from a `ResizeObserver` on the scroller's content.

The virtualizer does not move the scroll position when `scrollMargin` changes. When content above the visible area changes height, Chromium and Firefox keep the rows in place with their scroll anchoring. Safari does not support it, and `overflow-anchor: none` turns it off. There, move the scroll position yourself, once, from the element that changed:

```ts
function keepScrollOnResize(scroller: HTMLElement, el: HTMLElement) {
  const nativeAnchoring =
    CSS.supports('overflow-anchor', 'auto') &&
    getComputedStyle(scroller).overflowAnchor !== 'none'
  let height = el.getBoundingClientRect().height
  const observer = new ResizeObserver(() => {
    const rect = el.getBoundingClientRect()
    const delta = rect.height - height
    height = rect.height
    if (nativeAnchoring || delta === 0) return
    // Only content that was entirely above the visible area.
    if (rect.bottom - delta <= scroller.getBoundingClientRect().top) {
      scroller.scrollTop += delta
    }
  })
  observer.observe(el)
  return () => observer.disconnect()
}
```

Do it once per changed element, not once per list: every list below it shares the same scroll position.
