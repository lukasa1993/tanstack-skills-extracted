# Devtools — Installation

[Guide and prerequisites](./hotkeys-docs-devtools-md-3036b65e.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Installation

Install both the TanStack Devtools host package and the Hotkeys devtools adapter for your framework.

> [!NOTE]
> Keep your TanStack Devtools host package up to date, such as `@tanstack/react-devtools` 0.10.14 or newer. Older hosts pass a theme string instead of props, which causes theme issues and TypeScript errors. Upgrade the host and the Hotkeys adapter together.

<!-- ::start:framework -->

# React

```sh
npm install @tanstack/react-devtools @tanstack/react-hotkeys-devtools
```

# Preact

```sh
npm install @tanstack/preact-devtools @tanstack/preact-hotkeys-devtools
```

# Solid

Requires Solid 2 and `@tanstack/solid-devtools` 0.9 or newer. For Solid 1 (1.9.15 or newer), install `@tanstack/solid-hotkeys-devtools@0.13`, the last release for Solid 1.

```sh
npm install @tanstack/solid-devtools @tanstack/solid-hotkeys-devtools
```

# Angular

Requires Angular 21 or newer.

```sh
npm install @tanstack/angular-devtools @tanstack/angular-hotkeys-devtools
```

# Vue

```sh
npm install @tanstack/vue-hotkeys-devtools
```

# Svelte

Requires Svelte 5.40 or newer within version 5.

```sh
npm install @tanstack/svelte-devtools @tanstack/svelte-hotkeys-devtools
```

# Lit

Lit does not currently ship a dedicated Hotkeys devtools adapter.

# Alpine

Alpine does not currently ship a dedicated Hotkeys devtools adapter.

# Ember

Ember does not currently ship a dedicated Hotkeys devtools adapter.

# Octane

Octane does not currently ship a dedicated Hotkeys devtools adapter.

# Vanilla

Install the framework-free TanStack Devtools host and the core Hotkeys devtools package:

```sh
npm install @tanstack/devtools @tanstack/hotkeys-devtools
```

<!-- ::end:framework -->
