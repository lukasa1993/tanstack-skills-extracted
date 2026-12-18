# Provide Hotkeys And Scopes — Override the scope on one hotkey

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Override the scope on one hotkey

Pass `scope` to an individual registration when one shortcut should break out of its surrounding provider:

```ts
// Stays in 'global' even when this component renders inside a feature scope
injectHotkey('Mod+K', () => this.openPalette(), { scope: 'global' })
```

A hotkey can name any scope, though it fires only while a `provideHotkeys` provider or `manager.activateScope` has that scope active.
