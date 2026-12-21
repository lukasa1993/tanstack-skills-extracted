# Devtools — Standalone panel

[Guide and prerequisites](./hotkeys-docs-devtools-md-3036b65e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Standalone panel

<!-- ::start:framework -->

# React

`HotkeysDevtoolsPanel` renders the panel directly without the TanStack Devtools dock:

```tsx
import { HotkeysDevtoolsPanel } from '@tanstack/react-hotkeys-devtools'

function DebugPanel() {
  return <HotkeysDevtoolsPanel />
}
```

Both `theme` and `devtoolsOpen` are optional. `theme` defaults to `'dark'`, and `devtoolsOpen` defaults to `true`. Pass `theme="light"` for light mode. When mounted via `hotkeysDevtoolsPlugin()`, the dock's settings take precedence.

# Preact

`HotkeysDevtoolsPanel` renders the panel directly without the TanStack Devtools dock:

```tsx
import { HotkeysDevtoolsPanel } from '@tanstack/preact-hotkeys-devtools'

export function DebugPanel() {
  return <HotkeysDevtoolsPanel />
}
```

Both props are optional: `theme` defaults to `'dark'` and `devtoolsOpen` defaults to `true`. Pass `theme="light"` to select the light theme. When using `hotkeysDevtoolsPlugin()`, the dock supplies these props and its values take precedence over the standalone defaults.

# Solid

`HotkeysDevtoolsPanel` renders the panel directly without the TanStack Devtools dock:

```tsx
import { HotkeysDevtoolsPanel } from '@tanstack/solid-hotkeys-devtools'

export function DebugPanel() {
  return <HotkeysDevtoolsPanel />
}
```

Both props are optional: `theme` defaults to `'dark'` and `devtoolsOpen` defaults to `true`. Pass `theme="light"` to select the light theme. When using `hotkeysDevtoolsPlugin()`, the dock supplies these props and its values take precedence over the standalone defaults.

# Angular

`HotkeysDevtoolsPanel` is a render factory for the official dock. To mount it in your own host element, call the factory and keep its returned cleanup function:

```ts
import { HotkeysDevtoolsPanel } from '@tanstack/angular-hotkeys-devtools'

export function mountHotkeysPanel(host: HTMLElement) {
  const render = HotkeysDevtoolsPanel()
  return render?.(() => ({ theme: 'light' }), host)
}
```

Call the returned cleanup function when the host is destroyed. The factory returns `null` outside development mode. `theme` defaults to `'dark'` and `devtoolsOpen` defaults to `true`. Values supplied by the dock take precedence over these defaults.

# Vue

The `HotkeysDevtoolsPanel` component in the setup above is the standalone panel.

# Svelte

`HotkeysDevtoolsPanel` renders the panel directly without the TanStack Devtools dock:

```svelte
<script lang="ts">
  import { HotkeysDevtoolsPanel } from '@tanstack/svelte-hotkeys-devtools'
</script>

<HotkeysDevtoolsPanel theme="light" />
```

Both props are optional: `theme` defaults to `'dark'` and `devtoolsOpen` defaults to `true`. Values supplied by the dock take precedence over these defaults.

# Lit

Lit does not currently ship a dedicated Hotkeys devtools adapter.

# Alpine

Alpine does not currently ship a dedicated Hotkeys devtools adapter.

# Ember

Ember does not currently ship a dedicated Hotkeys devtools adapter.

# Octane

Octane does not currently ship a dedicated Hotkeys devtools adapter.

# Vanilla

`HotkeysDevtoolsCore` renders the panel directly without the TanStack Devtools dock. Create an instance and mount it into an element:

```ts
import { HotkeysDevtoolsCore } from '@tanstack/hotkeys-devtools'

const panel = new HotkeysDevtoolsCore()
await panel.mount(document.querySelector<HTMLElement>('#hotkeys-devtools')!, {
  theme: 'light',
  devtoolsOpen: true,
})

// When the host element goes away
panel.unmount()
```

`mount` requires both props. `HOTKEYS_DEVTOOLS_DEFAULT_PROPS` holds the defaults the framework panels use: `theme: 'dark'` and `devtoolsOpen: true`. An instance holds one panel at a time, so call `unmount()` before you mount it again.

<!-- ::end:framework -->
