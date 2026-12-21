# Hotkeys Provider And Scopes — Provide App (Global) Hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Provide App (Global) Hotkeys

Pass your declared [App (Global) Hotkeys](./hotkeys-docs-framework-vue-guides-app-hotkeys-md-a950ea41.md#source-hotkeys-docs-framework-vue-guides-app-hotkeys-md) along with any saved [Custom (User) Hotkeys](./hotkeys-docs-framework-vue-guides-custom-hotkeys-md-b3e36b7c.md#source-hotkeys-docs-framework-vue-guides-custom-hotkeys-md) overrides and change listener to the root `HotkeysProvider`:

```vue
<template>
  <HotkeysProvider
    :app-hotkeys="appHotkeys"
    :custom-hotkeys="savedHotkeys"
    @custom-hotkeys-change="saveHotkeys"
  >
    <AppContent />
  </HotkeysProvider>
</template>
```

Nested providers inherit `appHotkeys` and `customHotkeys` from above, so configure them once at the root.

### Scopes with App (Global) Hotkeys

An app hotkey declaration can specify a `scope`, which overrides the provider where it registers:

```ts
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save' }, scope: 'document' },
  'comment.post': { hotkey: 'Mod+S', meta: { name: 'Post comment' }, scope: 'comments' },
  'palette.open': { hotkey: 'Mod+K', meta: { name: 'Command palette' }, scope: 'global' },
})
```

Declarations without a `scope` inherit the provider's scope when mounted. Because [app-wide conflict checks](./hotkeys-docs-framework-vue-guides-custom-hotkeys-md-b3e36b7c.md#source-hotkeys-docs-framework-vue-guides-custom-hotkeys-md) (`findConflicts` and `setCustomHotkey`) allow different named scopes to share keys while treating `'global'` and unscoped declarations as conflicting with everything, declare `scope` on any app hotkeys meant to reuse the same key.
