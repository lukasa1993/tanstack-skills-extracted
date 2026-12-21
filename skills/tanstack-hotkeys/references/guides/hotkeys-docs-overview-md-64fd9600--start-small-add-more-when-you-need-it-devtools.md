# Overview — Start small, add more when you need it: Devtools

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Devtools


Inspect active registrations, scopes, declared app hotkeys, held keys, lock keys, and live sequence progress in real time, and trigger callbacks directly from the panel while developing:

<!-- ::start:framework -->

# React

```tsx
import { TanStackDevtools } from '@tanstack/react-devtools'
import { hotkeysDevtoolsPlugin } from '@tanstack/react-hotkeys-devtools'

function App() {
  // Automatically strips to a no-op outside development mode
  return <TanStackDevtools plugins={[hotkeysDevtoolsPlugin()]} />
}
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

# Preact

```tsx
import { TanStackDevtools } from '@tanstack/preact-devtools'
import { hotkeysDevtoolsPlugin } from '@tanstack/preact-hotkeys-devtools'

function App() {
  // Automatically strips to a no-op outside development mode
  return <TanStackDevtools plugins={[hotkeysDevtoolsPlugin()]} />
}
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

# Solid

```tsx
import { TanStackDevtools } from '@tanstack/solid-devtools'
import { hotkeysDevtoolsPlugin } from '@tanstack/solid-hotkeys-devtools'

function App() {
  // Automatically strips to a no-op outside development mode
  return <TanStackDevtools plugins={[hotkeysDevtoolsPlugin()]} />
}
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

# Angular

```ts
import { isDevMode } from '@angular/core'
import { provideTanStackDevtools } from '@tanstack/angular-devtools/provider'
import { hotkeysDevtoolsPlugin } from '@tanstack/angular-hotkeys-devtools'

export const appConfig = {
  providers: [
    ...(isDevMode()
      ? [provideTanStackDevtools(() => ({ plugins: [hotkeysDevtoolsPlugin()] }))]
      : []),
  ],
}
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

# Vue

```vue
<script setup lang="ts">
import { HotkeysDevtoolsPanel } from '@tanstack/vue-hotkeys-devtools'
</script>

<template>
  <AppContent />
  <!-- Automatically renders as a no-op outside development mode -->
  <HotkeysDevtoolsPanel />
</template>
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

# Svelte

```svelte
<script lang="ts">
  import { TanStackDevtools } from '@tanstack/svelte-devtools'
  import { hotkeysDevtoolsPlugin } from '@tanstack/svelte-hotkeys-devtools'
</script>

{#if import.meta.env.DEV}
  <TanStackDevtools plugins={[hotkeysDevtoolsPlugin()]} />
{/if}
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

# Lit

Lit does not currently ship a dedicated Hotkeys devtools adapter. See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for supported frameworks.

# Alpine

Alpine does not currently ship a dedicated Hotkeys devtools adapter. See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for supported frameworks.

# Ember

Ember does not currently ship a dedicated Hotkeys devtools adapter. See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for supported frameworks.

# Octane

Octane does not currently ship a dedicated Hotkeys devtools adapter. See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for supported frameworks.

# Vanilla

```ts
// devtools.ts: load it only in development, such as behind import.meta.env.DEV
import { TanStackDevtoolsCore } from '@tanstack/devtools'
import { HOTKEYS_DEVTOOLS_PLUGIN_NAME, HotkeysDevtoolsCore } from '@tanstack/hotkeys-devtools'

let panel: InstanceType<typeof HotkeysDevtoolsCore> | undefined

new TanStackDevtoolsCore({
  plugins: [
    {
      name: HOTKEYS_DEVTOOLS_PLUGIN_NAME,
      // The dock calls render again when its theme or open state changes
      render: (el, props) => {
        panel?.unmount()
        panel = new HotkeysDevtoolsCore()
        void panel.mount(el, props)
      },
      destroy: () => {
        panel?.unmount()
        panel = undefined
      },
    },
  ],
}).mount(document.body.appendChild(document.createElement('div')))
```

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md).

<!-- ::end:framework -->
