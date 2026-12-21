# Hotkeys Provider And Scopes — Override the scope on one hotkey

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Override the scope on one hotkey

Pass `scope` to an individual composable when one shortcut should break out of its surrounding provider:

```ts
// Stays in 'global' even when this component renders inside a feature scope
useHotkey('Mod+K', () => openPalette(), { scope: 'global' })
```

A hotkey can name any scope, though it fires only while a `HotkeysProvider`, `provideHotkeysContext`, or `manager.activateScope` has that scope active.
