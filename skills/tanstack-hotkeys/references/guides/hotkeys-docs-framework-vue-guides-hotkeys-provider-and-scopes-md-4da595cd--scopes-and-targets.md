# Hotkeys Provider And Scopes — Scopes and targets

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Scopes and targets

Scopes and [`target`](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md#source-hotkeys-docs-framework-vue-guides-hotkeys-md) both restrict when a hotkey fires, but they watch different signals:

| | Scope | Target |
| --- | --- | --- |
| Controls | Whether the hotkey is active | Which DOM events reach the hotkey |
| Driven by | Mounted and enabled providers | Keyboard focus location |
| Follows | Vue component tree (including `<Teleport>`) | DOM hierarchy |
| Configured via | `HotkeysProvider scope`, `provideHotkeysContext`, or `scope` option | `target` option |
| Best for | Dialogs, panels, tabs, views | Focusable widgets (lists, code editors) |

You can combine both on the same shortcut:

```vue
<!-- Editor.vue, rendered inside <HotkeysProvider scope="editor"> -->
<script setup lang="ts">
import { ref } from 'vue'
import { useHotkey } from '@tanstack/vue-hotkeys'

const outline = ref<HTMLElement | null>(null)

// Active anywhere while the 'editor' scope is active
useHotkey('Mod+B', () => toggleBold())

// Active in 'editor' AND only while focus is inside the outline
useHotkey('Delete', () => deleteHeading(), { target: outline })
</script>

<template>
  <nav ref="outline" tabindex="0">...</nav>
</template>
```
