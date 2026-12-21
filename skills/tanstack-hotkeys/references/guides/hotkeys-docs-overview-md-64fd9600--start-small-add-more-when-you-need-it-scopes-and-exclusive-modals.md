# Overview — Start small, add more when you need it: Scopes and exclusive modals

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Scopes and exclusive modals


As an app grows, different views reuse the same keys. Group shortcuts for dialogs, panels, or tabs into scopes so they turn on and off together. Marking a scope `exclusive` suspends background shortcuts while a modal is open:

<!-- ::start:framework -->

# React

```tsx
import { HotkeysProvider, useHotkeys } from '@tanstack/react-hotkeys'

function ConfirmDialog({ onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    // Suspends 'global' and outer scopes until this dialog unmounts
    <HotkeysProvider scope="confirm-dialog" exclusive>
      <ConfirmDialogBody onConfirm={onConfirm} onCancel={onCancel} />
    </HotkeysProvider>
  )
}

function ConfirmDialogBody({ onConfirm, onCancel }: ConfirmDialogProps) {
  useHotkeys([
    { hotkey: 'Enter', callback: onConfirm },
    { hotkey: 'Escape', callback: onCancel },
  ])
  return <div role="dialog">...</div>
}
```

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-react-guides-hotkeys-provider-and-scopes-md-bdb950e6.md#source-hotkeys-docs-framework-react-guides-hotkeys-provider-and-scopes-md).

# Preact

```tsx
import { HotkeysProvider, useHotkeys } from '@tanstack/preact-hotkeys'

function ConfirmDialog({ onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    // Suspends 'global' and outer scopes until this dialog unmounts
    <HotkeysProvider scope="confirm-dialog" exclusive>
      <ConfirmDialogBody onConfirm={onConfirm} onCancel={onCancel} />
    </HotkeysProvider>
  )
}

function ConfirmDialogBody({ onConfirm, onCancel }: ConfirmDialogProps) {
  useHotkeys([
    { hotkey: 'Enter', callback: onConfirm },
    { hotkey: 'Escape', callback: onCancel },
  ])
  return <div role="dialog">...</div>
}
```

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md-830bfdea.md#source-hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md).

# Solid

```tsx
import { HotkeysProvider, createHotkeys } from '@tanstack/solid-hotkeys'

function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    // Suspends 'global' and outer scopes until this dialog disposes
    <HotkeysProvider scope="confirm-dialog" exclusive>
      <ConfirmDialogBody {...props} />
    </HotkeysProvider>
  )
}

function ConfirmDialogBody(props: ConfirmDialogProps) {
  createHotkeys([
    { hotkey: 'Enter', callback: () => props.onConfirm() },
    { hotkey: 'Escape', callback: () => props.onCancel() },
  ])
  return <div role="dialog">...</div>
}
```

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md-aa492c2f.md#source-hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md).

# Angular

```ts
import { Component, output } from '@angular/core'
import { injectHotkeys, provideHotkeys } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-confirm-dialog',
  // Suspends 'global' and outer scopes while this dialog exists
  providers: [provideHotkeys({ scope: 'confirm-dialog', exclusive: true })],
  template: `<div role="dialog">...</div>`,
})
export class ConfirmDialogComponent {
  readonly confirmed = output()
  readonly cancelled = output()

  constructor() {
    injectHotkeys([
      { hotkey: 'Enter', callback: () => this.confirmed.emit() },
      { hotkey: 'Escape', callback: () => this.cancelled.emit() },
    ])
  }
}
```

See [provideHotkeys & Scopes](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md#source-hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md).

# Vue

```vue
<!-- ConfirmDialog.vue -->
<script setup lang="ts">
import { HotkeysProvider } from '@tanstack/vue-hotkeys'
import ConfirmDialogBody from './ConfirmDialogBody.vue'
</script>

<template>
  <!-- Suspends 'global' and outer scopes while mounted -->
  <HotkeysProvider scope="confirm-dialog" exclusive>
    <ConfirmDialogBody />
  </HotkeysProvider>
</template>
```

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md-4da595cd.md#source-hotkeys-docs-framework-vue-guides-hotkeys-provider-and-scopes-md).

# Svelte

```svelte
<!-- ConfirmDialog.svelte -->
<script lang="ts">
  import { HotkeysProvider } from '@tanstack/svelte-hotkeys'
  import ConfirmDialogBody from './ConfirmDialogBody.svelte'
</script>

<!-- Suspends 'global' and outer scopes while mounted -->
<HotkeysProvider scope="confirm-dialog" exclusive>
  <ConfirmDialogBody />
</HotkeysProvider>
```

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md).

# Lit

```ts
import { getHotkeyManager } from '@tanstack/lit-hotkeys'

const manager = getHotkeyManager()
// Suspends 'global' and outer scopes until released
const release = manager.activateScope('confirm-dialog', { exclusive: true })
const close = manager.register('Escape', () => closeDialog(), { scope: 'confirm-dialog' })

// Clean up when the dialog closes
close.unregister()
release()
```

See [Activate a scope](./hotkeys-docs-framework-lit-guides-hotkey-manager-md-506c8dcc.md#source-hotkeys-docs-framework-lit-guides-hotkey-manager-md).

# Alpine

```ts
import { getHotkeyManager } from '@tanstack/alpine-hotkeys'

const manager = getHotkeyManager()
// Suspends 'global' and outer scopes until released
const release = manager.activateScope('confirm-dialog', { exclusive: true })
const close = manager.register('Escape', () => closeDialog(), { scope: 'confirm-dialog' })

// Clean up when the dialog closes
close.unregister()
release()
```

See [Activate a scope](./hotkeys-docs-framework-alpine-guides-hotkey-manager-md-37a873d6.md#source-hotkeys-docs-framework-alpine-guides-hotkey-manager-md).

# Ember

```ts
import { getHotkeyManager } from '@tanstack/ember-hotkeys'

const manager = getHotkeyManager()
// Suspends 'global' and outer scopes until released
const release = manager.activateScope('confirm-dialog', { exclusive: true })
const close = manager.register('Escape', () => closeDialog(), { scope: 'confirm-dialog' })

// Clean up when the dialog closes
close.unregister()
release()
```

See [Activate a scope](./hotkeys-docs-framework-ember-guides-hotkey-manager-md-124cc37b.md#source-hotkeys-docs-framework-ember-guides-hotkey-manager-md).

# Octane

```tsx
import { HotkeysProvider, useHotkeys } from '@tanstack/octane-hotkeys'

function ConfirmDialog({ onConfirm, onCancel }: ConfirmDialogProps) @{
  // Suspends 'global' and outer scopes until this dialog unmounts
  <HotkeysProvider scope="confirm-dialog" exclusive>
    <ConfirmDialogBody onConfirm={onConfirm} onCancel={onCancel} />
  </HotkeysProvider>
}

function ConfirmDialogBody({ onConfirm, onCancel }: ConfirmDialogProps) @{
  useHotkeys([
    { hotkey: 'Enter', callback: onConfirm },
    { hotkey: 'Escape', callback: onCancel },
  ])
  <div role="dialog">...</div>
}
```

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-octane-guides-hotkeys-provider-and-scopes-md-886d843a.md#source-hotkeys-docs-framework-octane-guides-hotkeys-provider-and-scopes-md).

# Vanilla

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()
// Suspends 'global' and outer scopes until released
const release = manager.activateScope('confirm-dialog', { exclusive: true })
const close = manager.register('Escape', () => closeDialog(), { scope: 'confirm-dialog' })

// Clean up when the dialog closes
close.unregister()
release()
```

See [Activate a scope](./hotkeys-docs-framework-vanilla-guides-hotkey-manager-md-1c78512d.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-manager-md).

<!-- ::end:framework -->
