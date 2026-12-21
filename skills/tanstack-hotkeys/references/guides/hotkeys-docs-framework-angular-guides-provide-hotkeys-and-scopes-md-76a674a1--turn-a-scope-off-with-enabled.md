# Provide Hotkeys And Scopes — Turn a scope off with `enabled`

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Turn a scope off with `enabled`

Pass `enabled` to pause a scope without destroying its component tree. This fits tabs, split views, and background panels that need to preserve DOM state.

`scope`, `exclusive`, and `enabled` accept getters that run in the providing component's injection context, so they can `inject()` that component and read its signals:

```ts
@Component({
  selector: 'app-folder',
  providers: [
    provideHotkeys({
      scope: () => inject(FolderComponent).name(),
      enabled: () => inject(FolderComponent).current(),
    }),
  ],
  template: `...`,
})
export class FolderComponent {
  readonly name = input.required<string>()
  readonly current = input(false)

  constructor() {
    // Only the active folder pane handles Alt+N
    injectHotkey('Alt+N', () => this.addItem())
  }
}
```

```html
@for (name of folders; track name) {
  <app-folder [name]="name" [current]="current() === name" />
}
```

`FolderComponent` does not need to wire `enabled` onto every shortcut. Disabling a provider cascades downward to every nested scope inside it (even if that provider sets no `scope` of its own, though `'global'` itself can never be disabled). Hotkeys in paused scopes stay visible in devtools and report `'suspended'` in [`injectAppHotkeyList`](./hotkeys-docs-framework-angular-guides-cheat-sheet-ui-helpers-md-725426f1.md#source-hotkeys-docs-framework-angular-guides-cheat-sheet-ui-helpers-md).

### Pages kept alive by route reuse

A custom `RouteReuseStrategy` (or Ionic's page stack) detaches a page instead of destroying it, leaving its scope and hotkeys active. Give the page a scope and bind `enabled` to an `attached` signal updated via `<router-outlet>`'s `(attach)` and `(detach)` outputs (or Ionic's `ionViewWillEnter` and `ionViewWillLeave` hooks):

```ts
@Component({
  selector: 'app-inbox',
  providers: [
    provideHotkeys({
      scope: 'inbox',
      enabled: () => inject(InboxComponent).attached(),
    }),
  ],
  template: `...`,
})
export class InboxComponent {
  readonly attached = signal(true)

  constructor() {
    injectHotkey('C', () => this.compose())
  }
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <router-outlet
      (attach)="setAttached($event, true)"
      (detach)="setAttached($event, false)"
    />
  `,
})
export class AppComponent {
  setAttached(page: unknown, attached: boolean) {
    if (page instanceof InboxComponent) page.attached.set(attached)
  }
}
```
