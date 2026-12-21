# Formatting Display — Keep labels in order on right-to-left pages

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Keep labels in order on right-to-left pages

On a page with `dir="rtl"` (such as Hebrew or Arabic), the browser reverses many shortcut labels (`Ctrl+/` becomes `/+Ctrl`, `⇧ ⌘ S` becomes `S ⌘ ⇧`) and mirrors brackets (`Ctrl+[` becomes `]+Ctrl`, naming a different key).

Set `dir="ltr"` on the element holding the label (or on the wrapper around keycaps when using `parts: true`):

```vue
<template>
  <kbd dir="ltr">{{ formatForDisplay('Mod+S') }}</kbd>
</template>
```

Avoid `<bdi>` here: it infers direction from the first letter, so a label with a Hebrew or Arabic letter (`⌘ ש`) still reverses.

When a label sits inside a plain string where you cannot add HTML attributes (such as an input `placeholder`, an `<option>`, or canvas text), pass `isolate: true`:

```ts
const placeholder = `${searchLabel} ${formatForDisplay('Mod+K', { isolate: true })}`
```

`isolate: true` wraps the label (and each step of a sequence) in Unicode left-to-right isolate characters (`U+2066` / `U+2069`) so surrounding RTL text cannot reorder it. It has no effect with `parts: true`. Both `dir="ltr"` and `isolate: true` are harmless on left-to-right pages, so shared UI components can always apply them.
