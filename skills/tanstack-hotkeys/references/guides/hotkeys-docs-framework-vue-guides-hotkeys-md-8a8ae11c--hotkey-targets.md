# Hotkeys — Hotkey targets

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Hotkey targets

Hotkeys listen on `document` by default. Pass a template ref, DOM element, component ref, `document`, or `window` as `target` to limit a shortcut to one area of the page:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useHotkey } from '@tanstack/vue-hotkeys'

const panel = ref<HTMLDivElement | null>(null)

// Fires only while the panel or a descendant has focus
useHotkey('Escape', () => closePanel(), { target: panel })
</script>

<template>
  <div ref="panel" tabindex="0">Panel content</div>
</template>
```

> [!NOTE]
> An element only receives key events while it or a descendant has focus. Add `tabindex="0"` if the container is not natively focusable.

Passing `null`, `undefined`, or an unset template ref registers nothing until an element exists. Because Vue template refs are reactive, elements mounted conditionally with `v-if` attach and detach automatically when the ref updates. Only omitting `target` (or passing `document` explicitly) listens on `document`.

When focus is inside a targeted element, its hotkeys run before `document` hotkeys. With the default `stopPropagation: true`, a matching `document` hotkey for the same key will not fire. Sequences with a `target` advance only on key presses inside that element.

### Component template refs

A template ref on a child component listens on that component's root element (`$el`):

```vue
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useHotkey } from '@tanstack/vue-hotkeys'
import PanelCard from './PanelCard.vue'

const card = useTemplateRef<InstanceType<typeof PanelCard>>('card')

useHotkey('Escape', () => closePanel(), { target: card })
</script>

<template>
  <PanelCard ref="card" tabindex="0" />
</template>
```

The composable reads the root element when the component ref is set and does not track root elements that swap later behind an internal `v-if`. A component with multiple root nodes (a fragment) or only text has no single root element, so it registers nothing; put the ref directly on an element instead.

### Target vs. scope

Both limit when a hotkey fires, using different signals:

- **`target`** filters by DOM focus (which element received the event).
- **`scope`** filters by UI state (which [provider scopes](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md#source-hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md) are active regardless of focus).

A single hotkey can use both together.
