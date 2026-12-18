# Hotkeys Provider And Scopes — Turn a scope off with `enabled`

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Turn a scope off with `enabled`

Pass `:enabled="false"` to pause a scope without unmounting its component tree. This fits tabs, split views, and background panels that need to preserve DOM state:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { HotkeysProvider } from '@tanstack/vue-hotkeys'

const current = ref('inbox')
</script>

<template>
  <HotkeysProvider
    v-for="name in folders"
    :key="name"
    :scope="name"
    :enabled="current === name"
  >
    <!-- Only the active FolderPane handles Alt+N -->
    <FolderPane :name="name" />
  </HotkeysProvider>
</template>
```

`FolderPane` does not need to know which tab is active. Disabling a provider cascades downward to every nested scope inside it (even if that provider sets no `scope` of its own, though `'global'` itself can never be disabled). Hotkeys in paused scopes stay visible in devtools and report `'suspended'` in [`useAppHotkeyList`](./hotkeys-docs-framework-vue-guides-cheat-sheet-ui-helpers-md-fb272afb.md#source-hotkeys-docs-framework-vue-guides-cheat-sheet-ui-helpers-md).

### Pages cached by `<KeepAlive>`

Components cached by `<KeepAlive>` automatically unregister their hotkeys and release their provider scopes while deactivated, so a hidden dialog's exclusive scope cannot block the active view. Everything restores automatically when the view activates again. This also applies to `<RouterView>` and `<NuxtPage keepalive>` pages that use `<KeepAlive>`. A hotkey created in a Pinia store or another `effectScope` made outside the component belongs to that scope, so it stays on.
