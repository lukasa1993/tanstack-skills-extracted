# Provide Hotkeys And Scopes — Scopes and targets

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Scopes and targets

Scopes and [`target`](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md#source-hotkeys-docs-framework-angular-guides-hotkeys-md) both restrict when a hotkey fires, but they watch different signals:

| | Scope | Target |
| --- | --- | --- |
| Controls | Whether the hotkey is active | Which DOM events reach the hotkey |
| Driven by | Live and enabled providers | Keyboard focus location |
| Follows | Angular injector tree (including overlays) | DOM hierarchy |
| Configured via | `provideHotkeys({ scope })` or `scope` option | `target` option |
| Best for | Dialogs, panels, tabs, views | Focusable widgets (lists, code editors) |

You can combine both on the same shortcut:

```ts
@Component({
  selector: 'app-editor',
  providers: [provideHotkeys({ scope: 'editor' })],
  template: `<nav #outline tabindex="0">...</nav>`,
})
export class EditorComponent {
  private readonly outline = viewChild<ElementRef<HTMLElement>>('outline')

  constructor() {
    // Active anywhere while the 'editor' scope is active
    injectHotkey('Mod+B', () => this.toggleBold())

    // Active in 'editor' AND only while focus is inside the outline
    injectHotkey('Delete', () => this.deleteHeading(), { target: this.outline })
  }
}
```
