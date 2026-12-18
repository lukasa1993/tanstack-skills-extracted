# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Hotkey targets

Hotkeys listen on `document` by default (`createHotkey` and `createHotkeys` also accept `target: window`). To limit a shortcut to one element on the page, create an attachment with `createHotkeyAttachment` or `createHotkeysAttachment` and apply it with `{@attach}`:

```svelte
<script lang="ts">
  import { createHotkeyAttachment } from '@tanstack/svelte-hotkeys'

  // Fires only while the panel or a descendant has focus
  const closeOnEscape = createHotkeyAttachment('Escape', () => closePanel())
</script>

<div tabindex="0" {@attach closeOnEscape}>Panel content</div>
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

Svelte runs the attachment when the element mounts and cleans it up when the element unmounts, including elements rendered conditionally inside `{#if}` blocks.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences attached to an element advance only on key presses inside that element.

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** (or `{@attach}`) filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [provider scopes](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md) are active regardless of focus).

A single hotkey can use both together.
