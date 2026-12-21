# Provide Hotkeys And Scopes — Provide App (Global) Hotkeys

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Provide App (Global) Hotkeys

Pass your declared [App (Global) Hotkeys](./hotkeys-docs-framework-angular-guides-app-hotkeys-md-81139047.md#source-hotkeys-docs-framework-angular-guides-app-hotkeys-md) along with any saved [Custom (User) Hotkeys](./hotkeys-docs-framework-angular-guides-custom-hotkeys-md-2e824a39.md#source-hotkeys-docs-framework-angular-guides-custom-hotkeys-md) overrides and change handler to the root `provideHotkeys` in your application config:

```ts
import { ApplicationConfig } from '@angular/core'
import { provideHotkeys } from '@tanstack/angular-hotkeys'
import { appHotkeys } from './app-hotkeys'

export const appConfig: ApplicationConfig = {
  providers: [
    provideHotkeys({
      appHotkeys,
      customHotkeys: savedHotkeys,
      onCustomHotkeysChange: saveHotkeys,
    }),
  ],
}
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

Declarations without a `scope` inherit the provider's scope when created. Because [app-wide conflict checks](./hotkeys-docs-framework-angular-guides-custom-hotkeys-md-2e824a39.md#source-hotkeys-docs-framework-angular-guides-custom-hotkeys-md) (`findConflicts` and `setCustomHotkey`) allow different named scopes to share keys while treating `'global'` and unscoped declarations as conflicting with everything, declare `scope` on any app hotkeys meant to reuse the same key.
