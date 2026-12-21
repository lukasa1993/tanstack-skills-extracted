# Installation

<a id="source-hotkeys-docs-installation-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../foundations.md) · [Source provenance](../SOURCES.md)

Install the package for your framework with your preferred package manager:

<!-- ::start:tabs variant="package-manager" -->

alpine: @tanstack/alpine-hotkeys
angular: @tanstack/angular-hotkeys
ember: @tanstack/ember-hotkeys
octane: @tanstack/octane-hotkeys
lit: @tanstack/lit-hotkeys
preact: @tanstack/preact-hotkeys
react: @tanstack/react-hotkeys
solid: @tanstack/solid-hotkeys
svelte: @tanstack/svelte-hotkeys
vue: @tanstack/vue-hotkeys
vanilla: @tanstack/hotkeys

<!-- ::end:tabs -->

Every framework adapter re-exports `@tanstack/hotkeys`, so you do not need to install the core package separately. Without a framework, install `@tanstack/hotkeys` itself.

## TypeScript requirements

TanStack Hotkeys requires TypeScript 5.4 or later. If a `defineAppHotkeys` declaration includes anything besides `hotkey`, such as `options`, `meta`, or `scope`, TypeScript 6.0 or later is required.

## Framework setup and versions

<!-- ::start:framework -->

# React

Requires React 18 or newer. `useHotkey` is a client hook and `HotkeysProvider` is a client component, so Server Components like Next.js `app/layout.tsx` can render `HotkeysProvider` directly. To pass `appHotkeys` from a Server Component, use `AppHotkeysProvider` instead (see [SSR & Hydration](./hotkeys-docs-framework-react-guides-ssr-md-35086cce.md#source-hotkeys-docs-framework-react-guides-ssr-md)).

Continue to the [React Quick Start](./hotkeys-docs-framework-react-quick-start-md-56a91190.md#source-hotkeys-docs-framework-react-quick-start-md).

# Preact

Requires Preact 10.5.2 or newer (10.7.2 or newer when using TypeScript `"moduleResolution": "bundler"`).

Continue to the [Preact Quick Start](./hotkeys-docs-framework-preact-quick-start-md-9cac7afa.md#source-hotkeys-docs-framework-preact-quick-start-md) and [Preact guides](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md).

# Solid

Requires Solid 2 (Node 22.12 or newer) for `@tanstack/solid-hotkeys` 0.26 and newer, and `@tanstack/solid-hotkeys-devtools` 0.14 and newer. For Solid 1 (1.7 or newer), install `@tanstack/solid-hotkeys@0.25` and `@tanstack/solid-hotkeys-devtools@0.13` (for Solid 1.9.15 or newer).

Continue to the [Solid Quick Start](./hotkeys-docs-framework-solid-quick-start-md-cfbf152e.md#source-hotkeys-docs-framework-solid-quick-start-md) and [Solid guides](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md#source-hotkeys-docs-framework-solid-guides-hotkeys-md).

# Angular

Requires Angular 19 or newer (21 or newer for the integrated devtools panel).

Continue to the [Angular Quick Start](./hotkeys-docs-framework-angular-quick-start-md-4845adfe.md#source-hotkeys-docs-framework-angular-quick-start-md) and [Angular guides](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md#source-hotkeys-docs-framework-angular-guides-hotkeys-md).

# Vue

Requires Vue 3.3 or newer.

Continue to the [Vue Quick Start](./hotkeys-docs-framework-vue-quick-start-md-468563f0.md#source-hotkeys-docs-framework-vue-quick-start-md) and [Vue guides](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md#source-hotkeys-docs-framework-vue-guides-hotkeys-md).

# Svelte

Requires Svelte 5.40 or newer within version 5.

Continue to the [Svelte Quick Start](./hotkeys-docs-framework-svelte-quick-start-md-6ea8096f.md#source-hotkeys-docs-framework-svelte-quick-start-md) and [Svelte guides](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-md).

# Lit

Requires Lit 3 or newer. Lit ships the hotkeys adapter only and has no dedicated devtools package.

Continue to the [Lit Quick Start](./hotkeys-docs-framework-lit-quick-start-md-e9425977.md#source-hotkeys-docs-framework-lit-quick-start-md) and [Lit guides](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md#source-hotkeys-docs-framework-lit-guides-hotkeys-md).

# Alpine

Requires Alpine 3.13 or newer within version 3. Register `hotkeysPlugin` with `Alpine.plugin(hotkeysPlugin)` before calling `Alpine.start()`. Alpine ships the hotkeys adapter only and has no dedicated devtools package.

Continue to the [Alpine Quick Start](./hotkeys-docs-framework-alpine-quick-start-md-3845b066.md#source-hotkeys-docs-framework-alpine-quick-start-md) and [Alpine guides](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md).

# Ember

Requires Ember 4.12 or newer, and works with Vite (Embroider) or classic `ember-cli` with `ember-auto-import` 2. Register hotkeys in strict-mode `.gts` components and pass the component as owner to state readers and recorders. Ember ships the hotkeys adapter only and has no dedicated devtools package.

Continue to the [Ember Quick Start](./hotkeys-docs-framework-ember-quick-start-md-d5e4889e.md#source-hotkeys-docs-framework-ember-quick-start-md) and [Ember guides](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md#source-hotkeys-docs-framework-ember-guides-hotkeys-md).

# Octane

Requires Octane 0.12 or newer with compiler-enabled `.tsrx` components, and Node.js 22.22.2 or newer when running in Node.js. Octane ships the hotkeys adapter only and has no dedicated devtools package.

Continue to the [Octane Quick Start](./hotkeys-docs-framework-octane-quick-start-md-ecf7a027.md#source-hotkeys-docs-framework-octane-quick-start-md) and [Octane guides](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md#source-hotkeys-docs-framework-octane-guides-hotkeys-md).

# Vanilla

`@tanstack/hotkeys` has no runtime dependencies and ships as ES modules, so you can use it with a bundler or load it straight from a CDN.

### With a bundler such as Vite

Install `@tanstack/hotkeys` with the command above and import from it:

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

getHotkeyManager().register('Mod+S', () => saveDocument())
```

To start a new project, Vite's `vanilla-ts` template (or `vanilla` for JavaScript) works without changes:

```sh
npm create vite@latest my-app -- --template vanilla-ts
cd my-app
npm install @tanstack/hotkeys
```

### From a CDN, with no build step

Import the package in a `<script type="module">`. jsDelivr's `+esm` URL serves it as one file:

```html
<script type="module">
  import { getHotkeyManager } from 'https://cdn.jsdelivr.net/npm/@tanstack/hotkeys@1/+esm'

  getHotkeyManager().register('Mod+S', () => {
    console.log('Saved')
  })
</script>
```

`https://unpkg.com/@tanstack/hotkeys@1/dist/index.js` and `https://esm.sh/@tanstack/hotkeys@1` also work, but the browser downloads each module in the package as a separate request. `@1` loads the newest 1.x release, so pin an exact version, such as `@1.0.1`, when the page must not change on its own.

To write `import ... from '@tanstack/hotkeys'` as the guides do, map the package name to the CDN URL with an import map, placed before your module scripts:

```html
<script type="importmap">
  {
    "imports": {
      "@tanstack/hotkeys": "https://cdn.jsdelivr.net/npm/@tanstack/hotkeys@1/+esm"
    }
  }
</script>
<script type="module">
  import { formatForDisplay, getHotkeyManager } from '@tanstack/hotkeys'
</script>
```

Keep these points in mind:

- **JavaScript only:** browsers can't run TypeScript, and many examples in the guides use it. Remove the types, such as `import type` lines, `<HTMLElement>`, and the `!` after `querySelector(...)`, before you paste one into a page.
- **Module scripts only:** the package has no build that sets a global variable, so a classic `<script src="...">` tag does not work. Use `type="module"`.
- **No development warnings:** the warnings for invalid or duplicate hotkeys turn on when a bundler sets `process.env.NODE_ENV`. A page with no bundler has no `process`, so they stay off. Call `validateHotkey` to check a hotkey there (see [Core hotkey utilities](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md)).
- **One copy per page:** every script on the page must import the same URL. Two different URLs, such as two versions, load two copies with separate hotkey managers.

Continue to the [Vanilla Quick Start](./hotkeys-docs-framework-vanilla-quick-start-md-dea3e7d7.md#source-hotkeys-docs-framework-vanilla-quick-start-md) and [Vanilla guides](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md).

<!-- ::end:framework -->

## Optional devtools

To inspect registered hotkeys, scopes, and held keys while developing, install the devtools packages for your framework:

<!-- ::start:tabs variant="package-manager" -->

react: @tanstack/react-devtools
react: @tanstack/react-hotkeys-devtools
preact: @tanstack/preact-devtools
preact: @tanstack/preact-hotkeys-devtools
solid: @tanstack/solid-devtools
solid: @tanstack/solid-hotkeys-devtools
angular: @tanstack/angular-devtools
angular: @tanstack/angular-hotkeys-devtools
vue: @tanstack/vue-hotkeys-devtools
svelte: @tanstack/svelte-devtools
svelte: @tanstack/svelte-hotkeys-devtools
vanilla: @tanstack/devtools
vanilla: @tanstack/hotkeys-devtools

<!-- ::end:tabs -->

<!-- ::start:framework -->

# React

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

# Preact

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

# Solid

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

# Angular

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

# Vue

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

# Svelte

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

# Vanilla

See [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md) for setup instructions.

<!-- ::end:framework -->
