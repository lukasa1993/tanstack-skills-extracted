# Devtools — Setup

[Guide and prerequisites](./hotkeys-docs-devtools-md-3036b65e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Setup

<!-- ::start:framework -->

# React

```tsx
import { TanStackDevtools } from '@tanstack/react-devtools'
import { hotkeysDevtoolsPlugin } from '@tanstack/react-hotkeys-devtools'

const devtoolsPlugins = [hotkeysDevtoolsPlugin()]

function App() {
  return <TanStackDevtools plugins={devtoolsPlugins} />
}
```

The Hotkeys panel appears alongside any other TanStack devtools plugins you have installed.

# Preact

```tsx
import { TanStackDevtools } from '@tanstack/preact-devtools'
import { hotkeysDevtoolsPlugin } from '@tanstack/preact-hotkeys-devtools'

const devtoolsPlugins = [hotkeysDevtoolsPlugin()]

export function App() {
  return <TanStackDevtools plugins={devtoolsPlugins} />
}
```

The Hotkeys panel appears alongside any other TanStack devtools plugins you have installed.

# Solid

```tsx
import { TanStackDevtools } from '@tanstack/solid-devtools'
import { hotkeysDevtoolsPlugin } from '@tanstack/solid-hotkeys-devtools'

export function App() {
  return <TanStackDevtools plugins={[hotkeysDevtoolsPlugin()]} />
}
```

The Hotkeys panel appears alongside any other TanStack devtools plugins you have installed.

# Angular

Add the plugin through the official `provideTanStackDevtools` provider in `app.config.ts`. The provider creates the dock, so you do not need to add a component to your template.

```ts
import { isDevMode } from '@angular/core'
import { provideTanStackDevtools } from '@tanstack/angular-devtools/provider'
import { hotkeysDevtoolsPlugin } from '@tanstack/angular-hotkeys-devtools'
import type { ApplicationConfig } from '@angular/core'

export const appConfig: ApplicationConfig = {
  providers: [
    ...(isDevMode()
      ? [
          provideTanStackDevtools(() => ({
            plugins: [hotkeysDevtoolsPlugin()],
          })),
        ]
      : []),
  ],
}
```

Keep your existing application providers alongside this provider. The Hotkeys panel appears alongside any other TanStack devtools plugins you have installed.

# Vue

```vue
<script setup lang="ts">
import { HotkeysDevtoolsPanel } from '@tanstack/vue-hotkeys-devtools'
</script>

<template>
  <AppContent />
  <HotkeysDevtoolsPanel />
</template>
```

# Svelte

Add the dock once in your root component. This example uses Vite's `import.meta.env.DEV` flag to keep the dock out of production builds.

```svelte
<script lang="ts">
  import { TanStackDevtools } from '@tanstack/svelte-devtools'
  import { hotkeysDevtoolsPlugin } from '@tanstack/svelte-hotkeys-devtools'
</script>

{#if import.meta.env.DEV}
  <TanStackDevtools plugins={[hotkeysDevtoolsPlugin()]} />
{/if}
```

In SvelteKit, you can use `dev` from `$app/environment` as the condition instead. The Hotkeys panel appears alongside any other TanStack devtools plugins you have installed.

# Lit

Lit does not currently ship a dedicated Hotkeys devtools adapter.

# Alpine

Alpine does not currently ship a dedicated Hotkeys devtools adapter.

# Ember

Ember does not currently ship a dedicated Hotkeys devtools adapter.

# Octane

Octane does not currently ship a dedicated Hotkeys devtools adapter.

# Vanilla

`@tanstack/hotkeys-devtools` exports `HotkeysDevtoolsCore`, a class that mounts the panel into an element. Add it to the `TanStackDevtoolsCore` dock from `@tanstack/devtools` as a plugin, in a module of its own:

```ts
// devtools.ts
import { TanStackDevtoolsCore } from '@tanstack/devtools'
import {
  HOTKEYS_DEVTOOLS_PLUGIN_NAME,
  HotkeysDevtoolsCore,
} from '@tanstack/hotkeys-devtools'

let panel: InstanceType<typeof HotkeysDevtoolsCore> | undefined

const devtools = new TanStackDevtoolsCore({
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
})

const host = document.createElement('div')
document.body.append(host)
devtools.mount(host)
```

Each `render` call replaces the panel with one that uses the new props. The dock calls `destroy` when the user closes the Hotkeys tab.

`HotkeysDevtoolsCore` becomes a no-op outside development mode, but the dock does not. Load the module only in development. This example uses Vite's `import.meta.env.DEV` flag to keep both out of production builds:

```ts
// main.ts
if (import.meta.env.DEV) {
  void import('./devtools')
}
```

`@tanstack/hotkeys-devtools` reads `process.env.NODE_ENV` to choose between the panel and the no-op, so load it through a bundler that replaces that value, such as Vite. The Hotkeys panel appears alongside any other TanStack devtools plugins you add to the dock.

<!-- ::end:framework -->
