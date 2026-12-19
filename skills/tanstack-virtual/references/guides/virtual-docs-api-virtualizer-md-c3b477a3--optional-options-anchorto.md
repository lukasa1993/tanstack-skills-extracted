# Virtualizer — Optional Options: `anchorTo`

[Guide and prerequisites](./virtual-docs-api-virtualizer-md-c3b477a3.md) · Release-matched documentation · `@tanstack/virtual-core@3.22.2`.

## Optional Options: `anchorTo`


```tsx
anchorTo?: 'start' | 'end'
```

**Default:** `'start'`

Controls which side of the scrollable content should be treated as the stable anchor when list data changes. The default `'start'` preserves TanStack Virtual's existing top/left anchored behavior.

Set `anchorTo: 'end'` for chat, logs, and reverse/inverted feeds. In end-anchored mode, the virtualizer keeps the current visible item stable when older items are prepended, and keeps an end-pinned viewport pinned when the last item grows during streaming output. See the [Chat guide](./virtual-docs-chat-md-213070d1.md#source-virtual-docs-chat-md) for the full pattern.

For prepend stability, use a stable `getItemKey` based on each item's persistent id. Index keys cannot distinguish prepends from appends after items shift.

The current visible item also stays in place when `paddingStart` changes. Put content above the items whose height can change, such as a "Load earlier messages" header, in `paddingStart`.

The virtualizer does not anchor a `scrollMargin` change. When content above the list changes height and `scrollMargin` follows it, the browser's own scroll anchoring keeps the rows in place in Chromium and Firefox (except at a scroll offset of 0). Safari does not support scroll anchoring, and `overflow-anchor: none` on the scroll element (or on `html` or `body` for a window virtualizer) turns it off. There the rows move by that change in height, unless the app moves the scroll position itself (see [`scrollMargin`](./virtual-docs-api-virtualizer-md-c3b477a3.md#scrollmargin)).
