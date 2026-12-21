# Hotkeys Provider And Scopes — Set default options

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Set default options

Pass `:default-options` to configure defaults for everything nested inside the provider:

```vue
<!-- App.vue -->
<script setup lang="ts">
import { HotkeysProvider } from '@tanstack/vue-hotkeys'
</script>

<template>
  <HotkeysProvider
    :default-options="{
      hotkey: { requireReset: true, timeout: 1500 },
      hotkeyRecorder: { idleTimeoutMs: 2000 },
    }"
  >
    <AppContent />
  </HotkeysProvider>
</template>
```

- **`hotkey`:** sets defaults for every `useHotkey` and `useHotkeys` below the provider (`requireReset` applies to chords, `timeout` applies to sequences). Composable-level options always override provider defaults.
- **`hotkeyRecorder`:** sets defaults for every `useHotkeyRecorder` below the provider.
- **`hotkeyHint`:** sets defaults, such as `delay`, for every `useHotkeyHint` and `useHotkeyHints` below the provider (see [Hotkey Hints](./hotkeys-docs-framework-vue-guides-hotkey-hints-md-bd147de8.md#source-hotkeys-docs-framework-vue-guides-hotkey-hints-md)).
- **`formatForDisplay`:** sets defaults, such as `useSymbols`, `keyLabels`, or `alternatesSeparator`, for every label from `useFormatForDisplay` below the provider (see [Formatting & Display](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md#source-hotkeys-docs-framework-vue-guides-formatting-display-md)).
- **`keyboardLayout: false`:** stops display formatters from querying the browser's keyboard layout map (see [Formatting & Display](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md#source-hotkeys-docs-framework-vue-guides-formatting-display-md)).

Nested providers merge their `defaultOptions` on top of their parent's, so a feature subtree can customize one setting without replacing the root configuration.
