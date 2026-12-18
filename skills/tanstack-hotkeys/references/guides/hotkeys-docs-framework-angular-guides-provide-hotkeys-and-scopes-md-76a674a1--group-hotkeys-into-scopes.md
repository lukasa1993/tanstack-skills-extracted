# Provide Hotkeys And Scopes — Group hotkeys into scopes

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Group hotkeys into scopes

Real apps reuse keys all the time. `Escape` should close the active dialog instead of the sidebar behind it, and `Mod+S` inside a comment drawer should post the comment instead of saving the document. Rather than threading `enabled` signals through dozens of registrations, add a scoped `provideHotkeys` to the component's `providers`.

Every `injectHotkey` and `injectHotkeys` call inherits the `scope` of its nearest scoped provider (including the component's own `providers`). Registrations outside any scoped provider belong to `'global'`, which is always active:

```ts
import { Component } from '@angular/core'
import { injectHotkey, provideHotkeys } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-editor',
  providers: [provideHotkeys({ scope: 'editor' })],
  template: `<div>...</div>`,
})
export class EditorComponent {
  constructor() {
    // Automatically belongs to the 'editor' scope
    injectHotkey('Mod+B', () => this.toggleBold())
  }
}
```

Keep these rules in mind:

- **Providers without `scope` inherit.** A nested provider that only sets `defaultOptions` stays in its parent's scope.
- **Scopes are identified by name.** Two live providers with `scope: 'editor'` share the `'editor'` scope, which remains active until both are destroyed. Give independent regions unique scope names so they toggle separately.
- **Angular creates providers lazily.** A scope activates when something under the provider first injects it (such as `injectHotkey` or `injectFormatForDisplay`). If a scoped component has no hotkeys or labels of its own, such as an exclusive loading overlay, call `injectHotkeysContext()` in its constructor to activate the scope immediately:

```ts
import { Component } from '@angular/core'
import { injectHotkeysContext, provideHotkeys } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-loading-overlay',
  providers: [provideHotkeys({ scope: 'loading', exclusive: true })],
  template: `<div>Loading...</div>`,
})
export class LoadingOverlayComponent {
  constructor() {
    // Activates the scope so background shortcuts pause while this overlay exists
    injectHotkeysContext()
  }
}
```

### Scopes for a route's page

Put a page's scope in its component's `providers`, not in `Route.providers`. By default, the router keeps a route's injector alive after navigation, so a scope placed in `Route.providers` stays active on the next page (and an exclusive one would keep every other hotkey suspended):

```ts
// Don't: the 'edit' scope outlives the page
const routes: Routes = [
  {
    path: 'edit',
    component: EditPageComponent,
    providers: [provideHotkeys({ scope: 'edit', exclusive: true })],
  },
]

// Do: the scope ends when the page component is destroyed
@Component({
  selector: 'app-edit-page',
  providers: [provideHotkeys({ scope: 'edit', exclusive: true })],
  template: `...`,
})
export class EditPageComponent {
  constructor() {
    injectHotkey('Escape', () => this.cancel())
  }
}
```

If a scope must live in `Route.providers` on Angular 22.2+, add [`withAutoCleanupInjectors()`](https://angular.dev/api/router/withAutoCleanupInjectors) to `provideRouter` so route injectors destroy on navigation (custom `RouteReuseStrategy` implementations must also implement `shouldDestroyInjector` and `retrieveStoredRouteHandles()`).
