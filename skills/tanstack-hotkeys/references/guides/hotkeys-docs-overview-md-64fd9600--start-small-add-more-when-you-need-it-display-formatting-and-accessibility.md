# Overview — Start small, add more when you need it: Display formatting and accessibility

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Display formatting and accessibility


Store and register raw hotkey strings like `'Mod+S'`, then format them at render time for both visible labels and `aria-keyshortcuts`. Labels adapt to the user's OS and keyboard layout while staying in sync with your real bindings:

<!-- ::start:framework -->

# React

```tsx
import { useFormatForAria, useFormatForDisplay, useHotkey } from '@tanstack/react-hotkeys'

function SaveButton() {
  useHotkey('Mod+S', () => save())
  const formatForDisplay = useFormatForDisplay()
  const formatForAria = useFormatForAria()

  return (
    // Announces "Meta+S" on macOS or "Control+S" elsewhere to screen readers
    <button onClick={save} aria-keyshortcuts={formatForAria('Mod+S')}>
      {/* Renders "⌘ S" on macOS and "Ctrl+S" on Windows/Linux */}
      Save <kbd>{formatForDisplay('Mod+S')}</kbd>
    </button>
  )
}
```

See [Formatting & Display](./hotkeys-docs-framework-react-guides-formatting-display-md-9091ea8e.md#source-hotkeys-docs-framework-react-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-react-guides-accessibility-md-61963ba5.md#source-hotkeys-docs-framework-react-guides-accessibility-md).

# Preact

```tsx
import { useFormatForAria, useFormatForDisplay, useHotkey } from '@tanstack/preact-hotkeys'

function SaveButton() {
  useHotkey('Mod+S', () => save())
  const formatForDisplay = useFormatForDisplay()
  const formatForAria = useFormatForAria()

  return (
    // Announces "Meta+S" on macOS or "Control+S" elsewhere to screen readers
    <button onClick={save} aria-keyshortcuts={formatForAria('Mod+S')}>
      {/* Renders "⌘ S" on macOS and "Ctrl+S" on Windows/Linux */}
      Save <kbd>{formatForDisplay('Mod+S')}</kbd>
    </button>
  )
}
```

See [Formatting & Display](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md#source-hotkeys-docs-framework-preact-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-preact-guides-accessibility-md-48d09c9d.md#source-hotkeys-docs-framework-preact-guides-accessibility-md).

# Solid

```tsx
import { createFormatForAria, createFormatForDisplay, createHotkey } from '@tanstack/solid-hotkeys'

function SaveButton() {
  createHotkey('Mod+S', () => save())
  const formatForDisplay = createFormatForDisplay()
  const formatForAria = createFormatForAria()

  return (
    // Announces "Meta+S" on macOS or "Control+S" elsewhere to screen readers
    <button onClick={save} aria-keyshortcuts={formatForAria('Mod+S')}>
      {/* Renders "⌘ S" on macOS and "Ctrl+S" on Windows/Linux */}
      Save <kbd>{formatForDisplay('Mod+S')}</kbd>
    </button>
  )
}
```

See [Formatting & Display](./hotkeys-docs-framework-solid-guides-formatting-display-md-fadfd537.md#source-hotkeys-docs-framework-solid-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-solid-guides-accessibility-md-c8945730.md#source-hotkeys-docs-framework-solid-guides-accessibility-md).

# Angular

```ts
import { Component } from '@angular/core'
import { injectFormatForAria, injectFormatForDisplay, injectHotkey } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-save-button',
  // Announces "Meta+S" / "Control+S" and renders "⌘ S" / "Ctrl+S"
  template: `
    <button (click)="save()" [attr.aria-keyshortcuts]="formatForAria('Mod+S')">
      Save <kbd>{{ formatForDisplay('Mod+S') }}</kbd>
    </button>
  `,
})
export class SaveButtonComponent {
  readonly formatForDisplay = injectFormatForDisplay()
  readonly formatForAria = injectFormatForAria()

  constructor() {
    injectHotkey('Mod+S', () => this.save())
  }

  save() {}
}
```

See [Formatting & Display](./hotkeys-docs-framework-angular-guides-formatting-display-md-31421e77.md#source-hotkeys-docs-framework-angular-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-angular-guides-accessibility-md-acf0aad2.md#source-hotkeys-docs-framework-angular-guides-accessibility-md).

# Vue

```vue
<script setup lang="ts">
import { useFormatForAria, useFormatForDisplay, useHotkey } from '@tanstack/vue-hotkeys'

useHotkey('Mod+S', () => save())
const formatForDisplay = useFormatForDisplay()
const formatForAria = useFormatForAria()
</script>

<template>
  <!-- Announces "Meta+S" / "Control+S" and renders "⌘ S" / "Ctrl+S" -->
  <button @click="save" :aria-keyshortcuts="formatForAria('Mod+S')">
    Save <kbd>{{ formatForDisplay('Mod+S') }}</kbd>
  </button>
</template>
```

See [Formatting & Display](./hotkeys-docs-framework-vue-guides-formatting-display-md-60ef242e.md#source-hotkeys-docs-framework-vue-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-vue-guides-accessibility-md-1f6185d7.md#source-hotkeys-docs-framework-vue-guides-accessibility-md).

# Svelte

```svelte
<script lang="ts">
  import { createHotkey, getFormatForAria, getFormatForDisplay } from '@tanstack/svelte-hotkeys'

  createHotkey('Mod+S', () => save())
  const formatForDisplay = getFormatForDisplay()
  const formatForAria = getFormatForAria()
</script>

<!-- Announces "Meta+S" / "Control+S" and renders "⌘ S" / "Ctrl+S" -->
<button onclick={save} aria-keyshortcuts={formatForAria('Mod+S')}>
  Save <kbd>{formatForDisplay('Mod+S')}</kbd>
</button>
```

See [Formatting & Display](./hotkeys-docs-framework-svelte-guides-formatting-display-md-505d4885.md#source-hotkeys-docs-framework-svelte-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-svelte-guides-accessibility-md-5d8cdb45.md#source-hotkeys-docs-framework-svelte-guides-accessibility-md).

# Lit

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { ifDefined } from 'lit/directives/if-defined.js'
import { FormatForAriaController, FormatForDisplayController, hotkey } from '@tanstack/lit-hotkeys'

@customElement('save-button')
class SaveButton extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)
  private formatForAria = new FormatForAriaController(this)

  @hotkey('Mod+S')
  save() {}

  render() {
    // Announces "Meta+S" / "Control+S" and renders "⌘ S" / "Ctrl+S"
    return html`
      <button @click=${this.save} aria-keyshortcuts=${ifDefined(this.formatForAria.format('Mod+S'))}>
        Save <kbd>${this.formatForDisplay.format('Mod+S')}</kbd>
      </button>
    `
  }
}
```

See [Formatting & Display](./hotkeys-docs-framework-lit-guides-formatting-display-md-6f8642f5.md#source-hotkeys-docs-framework-lit-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-lit-guides-accessibility-md-fbdd0cf1.md#source-hotkeys-docs-framework-lit-guides-accessibility-md).

# Alpine

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope } from '@tanstack/alpine-hotkeys'

Alpine.data('saveButton', () => {
  const hotkeys = createHotkeysScope()
  const formatForDisplay = hotkeys.createFormatForDisplay()
  const formatForAria = hotkeys.createFormatForAria()
  hotkeys.createHotkey('Mod+S', () => save())

  return {
    // Renders "⌘ S" on macOS and "Ctrl+S" on Windows/Linux
    get label() { return formatForDisplay('Mod+S') },
    // Announces "Meta+S" on macOS and "Control+S" elsewhere
    get aria() { return formatForAria('Mod+S') },
    save,
    destroy() { hotkeys.destroy() },
  }
})
```

See [Formatting & Display](./hotkeys-docs-framework-alpine-guides-formatting-display-md-c1379339.md#source-hotkeys-docs-framework-alpine-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-alpine-guides-accessibility-md-5823d5ab.md#source-hotkeys-docs-framework-alpine-guides-accessibility-md).

# Ember

```gts
import Component from '@glimmer/component'
import { on } from '@ember/modifier'
import { useFormatForAria, useFormatForDisplay, useHotkey } from '@tanstack/ember-hotkeys'

export default class SaveButton extends Component {
  formatForDisplay = useFormatForDisplay()
  formatForAria = useFormatForAria()
  save = () => saveDocument()

  <template>
    {{useHotkey 'Mod+S' this.save}}
    {{! Announces "Meta+S" / "Control+S" and renders "⌘ S" / "Ctrl+S" }}
    <button type="button" {{on 'click' this.save}} aria-keyshortcuts={{this.formatForAria 'Mod+S'}}>
      Save <kbd>{{this.formatForDisplay 'Mod+S'}}</kbd>
    </button>
  </template>
}
```

See [Formatting & Display](./hotkeys-docs-framework-ember-guides-formatting-display-md-6723570e.md#source-hotkeys-docs-framework-ember-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-ember-guides-accessibility-md-63e1477f.md#source-hotkeys-docs-framework-ember-guides-accessibility-md).

# Octane

```tsx
import { useFormatForAria, useFormatForDisplay, useHotkey } from '@tanstack/octane-hotkeys'

function SaveButton() @{
  useHotkey('Mod+S', () => save())
  const formatForDisplay = useFormatForDisplay()
  const formatForAria = useFormatForAria()

  // Announces "Meta+S" on macOS or "Control+S" elsewhere to screen readers
  <button onClick={save} aria-keyshortcuts={formatForAria('Mod+S')}>
    {/* Renders "⌘ S" on macOS and "Ctrl+S" on Windows/Linux */}
    Save <kbd>{formatForDisplay('Mod+S')}</kbd>
  </button>
}
```

See [Formatting & Display](./hotkeys-docs-framework-octane-guides-formatting-display-md-13293bb7.md#source-hotkeys-docs-framework-octane-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-octane-guides-accessibility-md-283ada15.md#source-hotkeys-docs-framework-octane-guides-accessibility-md).

# Vanilla

```ts
import { formatForAria, formatForDisplay, getHotkeyManager } from '@tanstack/hotkeys'

const button = document.querySelector<HTMLButtonElement>('#save')!

getHotkeyManager().register('Mod+S', () => save())
button.addEventListener('click', () => save())

// Renders "⌘ S" / "Ctrl+S" and announces "Meta+S" / "Control+S"
button.querySelector('kbd')!.textContent = formatForDisplay('Mod+S')
const ariaShortcut = formatForAria('Mod+S')
if (ariaShortcut) button.setAttribute('aria-keyshortcuts', ariaShortcut)
```

See [Formatting & Display](./hotkeys-docs-framework-vanilla-guides-formatting-display-md-8f083d95.md#source-hotkeys-docs-framework-vanilla-guides-formatting-display-md) and [Accessibility](./hotkeys-docs-framework-vanilla-guides-accessibility-md-302278af.md#source-hotkeys-docs-framework-vanilla-guides-accessibility-md).

<!-- ::end:framework -->
