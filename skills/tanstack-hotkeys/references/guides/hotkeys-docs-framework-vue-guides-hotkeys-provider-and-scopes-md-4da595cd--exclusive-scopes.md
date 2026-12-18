# Hotkeys Provider And Scopes — Exclusive scopes

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Exclusive scopes

An `exclusive` scope suspends every other scope, including `'global'`, while active. Use it for modals, command palettes, and confirmation dialogs that should own the keyboard until dismissed:

```vue
<!-- EditDialog.vue -->
<script setup lang="ts">
import { HotkeysProvider } from '@tanstack/vue-hotkeys'
</script>

<template>
  <HotkeysProvider scope="edit-dialog" exclusive>
    <Teleport to="body">
      <!-- DialogBody registers Escape to close and Mod+S to save -->
      <DialogBody />
    </Teleport>
  </HotkeysProvider>
</template>
```

While the dialog is open, `Mod+S` saves the dialog and background shortcuts pause. Because Vue's `provide`/`inject` follows the component tree rather than the DOM, `<Teleport>` content still inherits `'edit-dialog'`, and nested scopes inside the dialog keep working.

### Allow specific scopes alongside an exclusive one

Pass `:exclusive="{ allow: [...] }"` to keep selected scopes active while an exclusive scope is open:

```vue
<HotkeysProvider
  scope="edit-dialog"
  :exclusive="{ allow: ['global', 'command-palette'] }"
>
  <DialogBody />
</HotkeysProvider>
```

Allowed scopes still follow normal precedence (for example, a command palette opened on top of the dialog gets `Escape` first) and only run if mounted and enabled. Inline `allow` arrays are compared by value, so recreating the array on re-render does not reactivate the scope.

### Stacked exclusive scopes

If a second exclusive scope opens on top of the first (such as a confirmation dialog inside an edit dialog), the higher-precedence exclusive scope takes over and only its `allow` list applies. Give each exclusive dialog a distinct `scope` name, because activating the same exclusive scope twice logs a dev warning.
