# Hotkeys Provider And Scopes — Inspecting and managing scopes outside Vue

[Guide and prerequisites](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Inspecting and managing scopes outside Vue

- Use the [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) to inspect active, suspended, allowed, and exclusive scopes live.
- Read live scope state inside Vue with `useHotkeyScopesState` or activate scopes for non-Vue overlays with `manager.activateScope`. See [Activate a scope](./hotkeys-docs-framework-vue-guides-hotkey-manager-md-0dad2837.md#source-hotkeys-docs-framework-vue-guides-hotkey-manager-md).
- `HotkeysProvider` and `provideHotkeysContext` require a component instance; hotkeys registered in a bare `effectScope` outside a component pass `scope` directly in their options.
- See the [Scopes example](https://github.com/TanStack/hotkeys/tree/406dba96f729d0d8b4f022aa90de7b707228425c/examples/vue/scopes) for nested, `enabled`, and `exclusive` scopes working together.
