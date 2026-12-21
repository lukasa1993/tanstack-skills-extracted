# Hotkeys Provider And Scopes — Nested scopes win

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Nested scopes win

When two active scopes bind the same chord on the same target (or a sequence that completes in both), only the highest-precedence scope runs:

1. A nested scope beats its parent scopes.
2. Sibling scopes resolve by activation order, so the most recently activated scope wins.

```vue
<!-- DocumentView.vue, rendered inside <HotkeysProvider scope="document"> -->
<script setup lang="ts">
import { HotkeysProvider, useHotkey } from '@tanstack/vue-hotkeys'

useHotkey('Mod+S', () => saveDocument())
</script>

<template>
  <HotkeysProvider scope="comments">
    <!-- CommentBox registers Mod+S too, and wins while mounted -->
    <CommentBox />
  </HotkeysProvider>
</template>
```

When `CommentBox` unmounts, `Mod+S` immediately returns to saving the document. Because registrations in different scopes do not collide, `conflictBehavior` never warns about them. Element-targeted hotkeys still fire before `document` hotkeys when focus is inside that element, as long as their scope is active.
