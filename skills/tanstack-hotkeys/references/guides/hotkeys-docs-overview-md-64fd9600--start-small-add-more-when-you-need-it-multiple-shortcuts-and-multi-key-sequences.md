# Overview — Start small, add more when you need it: Multiple shortcuts and multi-key sequences

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Multiple shortcuts and multi-key sequences


When a component needs several shortcuts (including dynamic lists from state or props), register them together in one call. Pass an array of chords anywhere a hotkey is accepted to create Vim-style or multi-step sequences:

<!-- ::start:framework -->

# React

```tsx
import { useHotkeys } from '@tanstack/react-hotkeys'

function Workspace({ isReadOnly }: { isReadOnly: boolean }) {
  useHotkeys(
    [
      { hotkey: 'Mod+K', callback: () => openSearch() },
      // Sequences press one step after another within 1 second by default
      { hotkey: ['G', 'H'], callback: () => goHome() },
      { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
    ],
    // Shared options apply to every item in the list
    { enabled: !isReadOnly },
  )
}
```

See [Hotkeys](./hotkeys-docs-framework-react-guides-hotkeys-md-88956014.md#source-hotkeys-docs-framework-react-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-react-guides-sequences-md-00eadae7.md#source-hotkeys-docs-framework-react-guides-sequences-md).

# Preact

```tsx
import { useHotkeys } from '@tanstack/preact-hotkeys'

function Workspace({ isReadOnly }: { isReadOnly: boolean }) {
  useHotkeys(
    [
      { hotkey: 'Mod+K', callback: () => openSearch() },
      // Sequences press one step after another within 1 second by default
      { hotkey: ['G', 'H'], callback: () => goHome() },
      { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
    ],
    // Shared options apply to every item in the list
    { enabled: !isReadOnly },
  )
}
```

See [Hotkeys](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-preact-guides-sequences-md-71b8fd79.md#source-hotkeys-docs-framework-preact-guides-sequences-md).

# Solid

```tsx
import { createHotkeys } from '@tanstack/solid-hotkeys'

function Workspace(props: { isReadOnly: boolean }) {
  createHotkeys(
    [
      { hotkey: 'Mod+K', callback: () => openSearch() },
      // Sequences press one step after another within 1 second by default
      { hotkey: ['G', 'H'], callback: () => goHome() },
      { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
    ],
    // Pass shared options as an accessor to react to props or signals
    () => ({ enabled: !props.isReadOnly }),
  )
}
```

See [Hotkeys](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md#source-hotkeys-docs-framework-solid-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-solid-guides-sequences-md-ea3dff4a.md#source-hotkeys-docs-framework-solid-guides-sequences-md).

# Angular

```ts
import { Component, input } from '@angular/core'
import { injectHotkeys } from '@tanstack/angular-hotkeys'

@Component({ selector: 'app-workspace', template: `` })
export class WorkspaceComponent {
  readonly isReadOnly = input(false)

  constructor() {
    injectHotkeys(
      [
        { hotkey: 'Mod+K', callback: () => openSearch() },
        // Sequences press one step after another within 1 second by default
        { hotkey: ['G', 'H'], callback: () => goHome() },
        { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
      ],
      // Shared options read signals reactively
      () => ({ enabled: !this.isReadOnly() }),
    )
  }
}
```

See [Hotkeys](./hotkeys-docs-framework-angular-guides-hotkeys-md-defb12a7.md#source-hotkeys-docs-framework-angular-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-angular-guides-sequences-md-58c19666.md#source-hotkeys-docs-framework-angular-guides-sequences-md).

# Vue

```vue
<script setup lang="ts">
import { useHotkeys } from '@tanstack/vue-hotkeys'

const props = defineProps<{ isReadOnly: boolean }>()

useHotkeys(
  [
    { hotkey: 'Mod+K', callback: () => openSearch() },
    // Sequences press one step after another within 1 second by default
    { hotkey: ['G', 'H'], callback: () => goHome() },
    { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
  ],
  // Shared options react to refs and getters
  () => ({ enabled: !props.isReadOnly }),
)
</script>
```

See [Hotkeys](./hotkeys-docs-framework-vue-guides-hotkeys-md-8a8ae11c.md#source-hotkeys-docs-framework-vue-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-vue-guides-sequences-md-9eb4426e.md#source-hotkeys-docs-framework-vue-guides-sequences-md).

# Svelte

```svelte
<script lang="ts">
  import { createHotkeys } from '@tanstack/svelte-hotkeys'

  let { isReadOnly }: { isReadOnly: boolean } = $props()

  createHotkeys(
    [
      { hotkey: 'Mod+K', callback: () => openSearch() },
      // Sequences press one step after another within 1 second by default
      { hotkey: ['G', 'H'], callback: () => goHome() },
      { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
    ],
    // Shared options follow reactive state via a getter
    () => ({ enabled: !isReadOnly }),
  )
</script>
```

See [Hotkeys](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-svelte-guides-sequences-md-05bb86f7.md#source-hotkeys-docs-framework-svelte-guides-sequences-md).

# Lit

```ts
import { LitElement } from 'lit'
import { customElement } from 'lit/decorators.js'
import { hotkey } from '@tanstack/lit-hotkeys'

@customElement('my-workspace')
class MyWorkspace extends LitElement {
  @hotkey('Mod+K')
  search() {
    openSearch()
  }

  // Sequences press one step after another within 1 second by default
  @hotkey(['G', 'H'])
  home() {
    goHome()
  }

  @hotkey(['Mod+K', 'Mod+C'])
  comment() {
    commentSelection()
  }
}
```

See [Hotkeys](./hotkeys-docs-framework-lit-guides-hotkeys-md-44cc9637.md#source-hotkeys-docs-framework-lit-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-lit-guides-sequences-md-8de222df.md#source-hotkeys-docs-framework-lit-guides-sequences-md).

# Alpine

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope } from '@tanstack/alpine-hotkeys'

Alpine.data('workspace', () => ({
  isReadOnly: false,
  hotkeys: createHotkeysScope(),
  init() {
    this.hotkeys.createHotkeys(
      [
        { hotkey: 'Mod+K', callback: () => openSearch() },
        // Sequences press one step after another within 1 second by default
        { hotkey: ['G', 'H'], callback: () => goHome() },
        { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
      ],
      () => ({ enabled: !this.isReadOnly }),
    )
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

See [Hotkeys](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-alpine-guides-sequences-md-037f4bfb.md#source-hotkeys-docs-framework-alpine-guides-sequences-md).

# Ember

```gts
import Component from '@glimmer/component'
import { useHotkeys } from '@tanstack/ember-hotkeys'
import type { EmberHotkeyDefinition } from '@tanstack/ember-hotkeys'

export default class Workspace extends Component<{ Args: { isReadOnly: boolean } }> {
  shortcuts: Array<EmberHotkeyDefinition> = [
    { hotkey: 'Mod+K', callback: () => openSearch() },
    // Sequences press one step after another within 1 second by default
    { hotkey: ['G', 'H'], callback: () => goHome() },
    { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
  ]

  get enabled() {
    return !this.args.isReadOnly
  }

  <template>
    {{useHotkeys this.shortcuts enabled=this.enabled}}
  </template>
}
```

See [Hotkeys](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md#source-hotkeys-docs-framework-ember-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-ember-guides-sequences-md-0637d856.md#source-hotkeys-docs-framework-ember-guides-sequences-md).

# Octane

```tsx
import { useHotkeys } from '@tanstack/octane-hotkeys'

function Workspace({ isReadOnly }: { isReadOnly: boolean }) @{
  useHotkeys(
    [
      { hotkey: 'Mod+K', callback: () => openSearch() },
      // Sequences press one step after another within 1 second by default
      { hotkey: ['G', 'H'], callback: () => goHome() },
      { hotkey: ['Mod+K', 'Mod+C'], callback: () => commentSelection() },
    ],
    // Shared options apply to every item in the list
    { enabled: !isReadOnly },
  )
}
```

See [Hotkeys](./hotkeys-docs-framework-octane-guides-hotkeys-md-b84cce4e.md#source-hotkeys-docs-framework-octane-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-octane-guides-sequences-md-dc8f8bbf.md#source-hotkeys-docs-framework-octane-guides-sequences-md).

# Vanilla

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

const handles = [
  manager.register('Mod+K', () => openSearch()),
  // Sequences press one step after another within 1 second by default
  manager.register(['G', 'H'], () => goHome()),
  manager.register(['Mod+K', 'Mod+C'], () => commentSelection()),
]

// Later, when the workspace goes away
handles.forEach((handle) => handle.unregister())
```

See [Hotkeys](./hotkeys-docs-framework-vanilla-guides-hotkeys-md-5fdad949.md#source-hotkeys-docs-framework-vanilla-guides-hotkeys-md) and [Sequences](./hotkeys-docs-framework-vanilla-guides-sequences-md-bde749c8.md#source-hotkeys-docs-framework-vanilla-guides-sequences-md).

<!-- ::end:framework -->
