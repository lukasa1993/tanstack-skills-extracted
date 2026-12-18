# Provide Hotkeys And Scopes — Inspecting and managing scopes outside Angular

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Inspecting and managing scopes outside Angular

- Use the [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) to inspect active, suspended, allowed, and exclusive scopes live.
- Read live scope state inside Angular with `injectHotkeyScopesState` or activate scopes for non-Angular overlays with `manager.activateScope`. See [Activate a scope](./hotkeys-docs-framework-angular-guides-hotkey-manager-md-190fe5ab.md#source-hotkeys-docs-framework-angular-guides-hotkey-manager-md).
- See the [Scopes example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/angular/scopes) for nested, `enabled`, and `exclusive` scopes working together.
