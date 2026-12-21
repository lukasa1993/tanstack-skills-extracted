# Overview — Overview

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

TanStack Hotkeys is a type-safe, framework-agnostic keyboard shortcut library for modern web apps. It handles cross-platform modifiers, multi-key sequences, scopes, centralized app hotkeys, shortcut recording, display formatting, and live key state through one shared core, with first-class adapters for React, Preact, Solid, Angular, Vue, Svelte, Lit, Alpine, Ember, Octane, and vanilla JavaScript.

Keyboard shortcuts sound like a small problem until you try to ship them properly. We have spent nearly a year working to get keyboard shortcuts right across operating systems, international keyboard layouts, browsers, and assistive technology. The problem goes much deeper than a `keydown` handler, and even AI coding tools routinely miss the subtle browser quirks and accessibility rules that break shortcuts for real users.

TanStack Hotkeys exists so you do not have to rediscover those edge cases yourself. You can start with a single shortcut and zero configuration, and get sensible behavior out of the box:

<!-- ::start:framework -->

# React

```tsx
import { useHotkey } from '@tanstack/react-hotkeys'

function Editor() {
  // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
  // Save Page dialog, still fires inside the textarea, and cleans up on unmount
  useHotkey('Mod+S', () => saveDocument())

  return <textarea />
}
```

# Preact

```tsx
import { useHotkey } from '@tanstack/preact-hotkeys'

function Editor() {
  // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
  // Save Page dialog, still fires inside the textarea, and cleans up on unmount
  useHotkey('Mod+S', () => saveDocument())

  return <textarea />
}
```

# Solid

```tsx
import { createHotkey } from '@tanstack/solid-hotkeys'

function Editor() {
  // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
  // Save Page dialog, still fires inside the textarea, and cleans up on dispose
  createHotkey('Mod+S', () => saveDocument())

  return <textarea />
}
```

# Angular

```ts
import { Component } from '@angular/core'
import { injectHotkey } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-editor',
  template: `<textarea></textarea>`,
})
export class EditorComponent {
  constructor() {
    // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
    // Save Page dialog, still fires inside the textarea, and cleans up on destroy
    injectHotkey('Mod+S', () => saveDocument())
  }
}
```

# Vue

```vue
<script setup lang="ts">
import { useHotkey } from '@tanstack/vue-hotkeys'

// Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
// Save Page dialog, still fires inside the textarea, and cleans up on unmount
useHotkey('Mod+S', () => saveDocument())
</script>

<template>
  <textarea />
</template>
```

# Svelte

```svelte
<script lang="ts">
  import { createHotkey } from '@tanstack/svelte-hotkeys'

  // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
  // Save Page dialog, still fires inside the textarea, and cleans up on destroy
  createHotkey('Mod+S', () => saveDocument())
</script>

<textarea></textarea>
```

# Lit

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { hotkey } from '@tanstack/lit-hotkeys'

@customElement('my-editor')
class MyEditor extends LitElement {
  // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
  // Save Page dialog, still fires inside the textarea, and cleans up on disconnect
  @hotkey('Mod+S')
  save() {
    saveDocument()
  }

  render() {
    return html`<textarea></textarea>`
  }
}
```

# Alpine

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope, hotkeysPlugin } from '@tanstack/alpine-hotkeys'

Alpine.plugin(hotkeysPlugin)

Alpine.data('editor', () => ({
  hotkeys: createHotkeysScope(),
  init() {
    // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
    // Save Page dialog, and still fires inside the textarea
    this.hotkeys.createHotkey('Mod+S', () => saveDocument())
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

# Ember

```gts
import Component from '@glimmer/component'
import { useHotkey } from '@tanstack/ember-hotkeys'

export default class Editor extends Component {
  save = () => saveDocument()

  <template>
    {{! Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks Save Page, and cleans up on teardown }}
    {{useHotkey 'Mod+S' this.save}}
    <textarea></textarea>
  </template>
}
```

# Octane

```tsx
import { useHotkey } from '@tanstack/octane-hotkeys'

function Editor() @{
  // Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
  // Save Page dialog, still fires inside the textarea, and cleans up on unmount
  useHotkey('Mod+S', () => saveDocument())

  <textarea />
}
```

# Vanilla

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

// Maps to Cmd+S on macOS and Ctrl+S on Windows/Linux, blocks the browser's
// Save Page dialog, and still fires inside a textarea
const saveHotkey = getHotkeyManager().register('Mod+S', () => saveDocument())

// Later, when the editor goes away
saveHotkey.unregister()
```

<!-- ::end:framework -->
