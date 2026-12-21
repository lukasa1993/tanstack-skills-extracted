# Devtools — Production builds

[Guide and prerequisites](./hotkeys-docs-devtools-md-3036b65e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Production builds

In production builds, the framework devtools exports become no-op stubs so they won't affect bundle behavior.

<!-- ::start:framework -->

# React

To include the panel in a production build, import from the `/production` entry point:

```tsx
import { hotkeysDevtoolsPlugin } from '@tanstack/react-hotkeys-devtools/production'
```

This entry point also exports the active `HotkeysDevtoolsPanel` for standalone use.

# Preact

To include the devtools in a production build, import from the production entry point:

```tsx
import { hotkeysDevtoolsPlugin } from '@tanstack/preact-hotkeys-devtools/production'
```

This entry point also exports the active `HotkeysDevtoolsPanel` for standalone use.

# Solid

To include the devtools in a production build, import from the production entry point:

```tsx
import { hotkeysDevtoolsPlugin } from '@tanstack/solid-hotkeys-devtools/production'
```

This entry point also exports the active `HotkeysDevtoolsPanel` for standalone use.

# Angular

To include the devtools in a production build, import from the production entry point and remove the `isDevMode()` guard from the setup example:

```ts
import { hotkeysDevtoolsPlugin } from '@tanstack/angular-hotkeys-devtools/production'
```

This entry point also exports the active `HotkeysDevtoolsPanel` for standalone use.

# Vue

To include the devtools in a production build, import from the production entry point:

```ts
import { HotkeysDevtoolsPanel } from '@tanstack/vue-hotkeys-devtools/production'
```

# Svelte

To include the devtools in a production build, import from the production entry point and remove the `import.meta.env.DEV` guard from the setup example:

```ts
import { hotkeysDevtoolsPlugin } from '@tanstack/svelte-hotkeys-devtools/production'
```

This entry point also exports the active `HotkeysDevtoolsPanel` for standalone use.

# Lit

Lit does not currently ship a dedicated Hotkeys devtools adapter.

# Alpine

Alpine does not currently ship a dedicated Hotkeys devtools adapter.

# Ember

Ember does not currently ship a dedicated Hotkeys devtools adapter.

# Octane

Octane does not currently ship a dedicated Hotkeys devtools adapter.

# Vanilla

To include the panel in a production build, import from the production entry point and remove the `import.meta.env.DEV` guard from the setup example:

```ts
import { HotkeysDevtoolsCore } from '@tanstack/hotkeys-devtools/production'
```

<!-- ::end:framework -->
