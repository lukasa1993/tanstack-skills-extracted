# Hotkeys — Register a hotkey

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Register a hotkey

Pass a hotkey and a callback to `useHotkey` inside `setup`:

```vue
<script setup lang="ts">
import { useHotkey } from '@tanstack/vue-hotkeys'

useHotkey('Mod+S', () => saveDocument())
</script>

<template>
  <textarea />
</template>
```

Because `setup` runs once and your callback reads refs and props when invoked, your handler always sees the latest reactive state:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useHotkey } from '@tanstack/vue-hotkeys'

const count = ref(0)

// Always logs the latest count
useHotkey('Mod+Shift+C', () => console.log(count.value))
</script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>
```

Callbacks receive the DOM `KeyboardEvent` and a `context` object describing the matched binding:

```ts
useHotkey('Mod+S', (event, context) => {
  console.log(context.hotkey) // 'Mod+S'
  console.log(context.parsedChord.modifiers) // ['Meta'] on macOS, ['Control'] elsewhere
})
```

Both the hotkey and its options accept refs or getters (`MaybeRefOrGetter`), so the composable reacts when they change. Updating options edits the existing registration in place, while changing the hotkey or `target` cleanly replaces it. That makes wiring dynamic bindings from props, user settings, or [App (Global) Hotkeys](./hotkeys-docs-framework-vue-guides-app-hotkeys-md-a950ea41.md#source-hotkeys-docs-framework-vue-guides-app-hotkeys-md) straightforward:

```vue
<script setup lang="ts">
import { useHotkey } from '@tanstack/vue-hotkeys'
import type { Hotkey } from '@tanstack/vue-hotkeys'

const props = defineProps<{ saveHotkey: Hotkey; readOnly: boolean }>()

useHotkey(
  () => props.saveHotkey,
  () => save(),
  () => ({ enabled: !props.readOnly }),
)
</script>
```

A plain options object is evaluated once during `setup`, so pass a getter (`() => ({ enabled: !props.readOnly })`) or pass a ref directly for `enabled` (`{ enabled: isEditing }`). When storing a hotkey in a `ref`, annotate its type (`const saveHotkey = ref<Hotkey>('Mod+S')`) so TypeScript does not widen it to `Ref<string>`.

### Optional hotkeys

Passing `undefined`, `null`, or `''` registers nothing, which works well for components with optional shortcut props. Switching to a falsy value unregisters the hotkey and hides any hints; passing a valid hotkey later registers it again.

If you want a paused shortcut to stay visible in devtools and cheat sheets, keep the hotkey string defined and pass `enabled: false` instead.
