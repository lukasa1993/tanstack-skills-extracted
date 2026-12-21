# Hotkeys Provider And Scopes — Group hotkeys into scopes

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Group hotkeys into scopes

Real apps reuse keys all the time. `Escape` should close the active dialog instead of the sidebar behind it, and `Mod+S` inside a comment drawer should post the comment instead of saving the document. Rather than threading `enabled` props through dozens of composables, wrap each UI region in a scoped `HotkeysProvider`.

Every `useHotkey` and `useHotkeys` call inherits the `scope` of its nearest scoped ancestor provider. Composables outside any scoped provider belong to `'global'`, which is always active:

```vue
<!-- App.vue -->
<script setup lang="ts">
import { HotkeysProvider } from '@tanstack/vue-hotkeys'
</script>

<template>
  <HotkeysProvider>
    <Toolbar />
    <HotkeysProvider scope="editor">
      <Editor />
    </HotkeysProvider>
  </HotkeysProvider>
</template>
```

```vue
<!-- Editor.vue -->
<script setup lang="ts">
import { useHotkey } from '@tanstack/vue-hotkeys'

// Automatically belongs to the 'editor' scope
useHotkey('Mod+B', () => toggleBold())
</script>

<template>
  <div>...</div>
</template>
```

To provide a scope to children without adding a `<HotkeysProvider>` wrapper in the template, call `provideHotkeysContext` in `setup`. Its options mirror `HotkeysProvider` props and accept refs or getters:

```vue
<!-- EditorPane.vue -->
<script setup lang="ts">
import { provideHotkeysContext } from '@tanstack/vue-hotkeys'

const props = defineProps<{ active: boolean }>()

provideHotkeysContext({ scope: 'editor', enabled: () => props.active })
</script>

<template>
  <!-- Editor's hotkeys belong to the 'editor' scope -->
  <Editor />
</template>
```

Like Vue's `provide`, `provideHotkeysContext` applies to descendant components, not to the component calling it.

Two rules keep scopes predictable:

- **Providers without `scope` inherit.** A nested provider that only sets `defaultOptions` stays in its parent's scope.
- **Scopes are identified by name.** Two mounted providers with `scope="editor"` share the `'editor'` scope, which remains active until both unmount. Give independent regions unique scope names so they toggle separately.
