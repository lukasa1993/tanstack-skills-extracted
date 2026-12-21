# Overview — Start small, add more when you need it: Hotkey recording

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Hotkey recording


Let users customize shortcuts in a settings screen by pressing keys directly. The recorder pauses active hotkeys while listening, outputs portable `Mod` strings, supports multi-step sequences, and checks for conflicts before saving:

<!-- ::start:framework -->

# React

```tsx
import { useFormatForDisplay, useHotkeyRecorder } from '@tanstack/react-hotkeys'
import type { Hotkey } from '@tanstack/react-hotkeys'

function ShortcutInput({ onSave }: { onSave: (hotkey: Hotkey) => void }) {
  const formatForDisplay = useFormatForDisplay()
  const recorder = useHotkeyRecorder({
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: onSave,
  })

  return (
    <button onClick={recorder.startRecording}>
      {recorder.isRecording
        ? 'Press keys...'
        : recorder.recordedHotkey
          ? formatForDisplay(recorder.recordedHotkey)
          : 'Click to record'}
    </button>
  )
}
```

See [Hotkey Recording](./hotkeys-docs-framework-react-guides-custom-hotkey-recording-md-376391c6.md#source-hotkeys-docs-framework-react-guides-custom-hotkey-recording-md).

# Preact

```tsx
import { useFormatForDisplay, useHotkeyRecorder } from '@tanstack/preact-hotkeys'
import type { Hotkey } from '@tanstack/preact-hotkeys'

function ShortcutInput({ onSave }: { onSave: (hotkey: Hotkey) => void }) {
  const formatForDisplay = useFormatForDisplay()
  const recorder = useHotkeyRecorder({
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: onSave,
  })

  return (
    <button onClick={recorder.startRecording}>
      {recorder.isRecording
        ? 'Press keys...'
        : recorder.recordedHotkey
          ? formatForDisplay(recorder.recordedHotkey)
          : 'Click to record'}
    </button>
  )
}
```

See [Hotkey Recording](./hotkeys-docs-framework-preact-guides-custom-hotkey-recording-md-816282c2.md#source-hotkeys-docs-framework-preact-guides-custom-hotkey-recording-md).

# Solid

```tsx
import { createFormatForDisplay, createHotkeyRecorder } from '@tanstack/solid-hotkeys'
import type { Hotkey } from '@tanstack/solid-hotkeys'

function ShortcutInput(props: { onSave: (hotkey: Hotkey) => void }) {
  const formatForDisplay = createFormatForDisplay()
  const recorder = createHotkeyRecorder({
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: (hotkey) => props.onSave(hotkey),
  })

  return (
    <button onClick={recorder.startRecording}>
      {recorder.isRecording()
        ? 'Press keys...'
        : recorder.recordedHotkey()
          ? formatForDisplay(recorder.recordedHotkey()!)
          : 'Click to record'}
    </button>
  )
}
```

See [Hotkey Recording](./hotkeys-docs-framework-solid-guides-custom-hotkey-recording-md-bc85dc89.md#source-hotkeys-docs-framework-solid-guides-custom-hotkey-recording-md).

# Angular

```ts
import { Component, output } from '@angular/core'
import { injectFormatForDisplay, injectHotkeyRecorder } from '@tanstack/angular-hotkeys'
import type { Hotkey } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-shortcut-input',
  template: `
    <button (click)="recorder.startRecording()">
      {{ recorder.isRecording() ? 'Press keys...' : recorder.recordedHotkey() ? formatForDisplay(recorder.recordedHotkey()!) : 'Click to record' }}
    </button>
  `,
})
export class ShortcutInputComponent {
  readonly saved = output<Hotkey>()
  readonly formatForDisplay = injectFormatForDisplay()
  readonly recorder = injectHotkeyRecorder({
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: (hotkey) => this.saved.emit(hotkey),
  })
}
```

See [Hotkey Recording](./hotkeys-docs-framework-angular-guides-custom-hotkey-recording-md-580c3d9c.md#source-hotkeys-docs-framework-angular-guides-custom-hotkey-recording-md).

# Vue

```vue
<script setup lang="ts">
import { useFormatForDisplay, useHotkeyRecorder } from '@tanstack/vue-hotkeys'
import type { Hotkey } from '@tanstack/vue-hotkeys'

const emit = defineEmits<{ save: [hotkey: Hotkey] }>()
const formatForDisplay = useFormatForDisplay()
const { isRecording, recordedHotkey, startRecording } = useHotkeyRecorder({
  maxSteps: Infinity, // Allow both single chords and sequences
  detectConflicts: true, // Reject keys already registered on the page
  onRecord: (hotkey) => emit('save', hotkey),
})
</script>

<template>
  <button @click="startRecording">
    {{ isRecording ? 'Press keys...' : recordedHotkey ? formatForDisplay(recordedHotkey) : 'Click to record' }}
  </button>
</template>
```

See [Hotkey Recording](./hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md-c0532132.md#source-hotkeys-docs-framework-vue-guides-custom-hotkey-recording-md).

# Svelte

```svelte
<script lang="ts">
  import { createHotkeyRecorder, getFormatForDisplay } from '@tanstack/svelte-hotkeys'
  import type { Hotkey } from '@tanstack/svelte-hotkeys'

  let { onSave }: { onSave: (hotkey: Hotkey) => void } = $props()
  const formatForDisplay = getFormatForDisplay()
  const recorder = createHotkeyRecorder({
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: onSave,
  })
</script>

<button onclick={recorder.startRecording}>
  {recorder.isRecording ? 'Press keys...' : recorder.recordedHotkey ? formatForDisplay(recorder.recordedHotkey) : 'Click to record'}
</button>
```

See [Hotkey Recording](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md#source-hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md).

# Lit

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { FormatForDisplayController, HotkeyRecorderController } from '@tanstack/lit-hotkeys'

@customElement('shortcut-input')
class ShortcutInput extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)
  private recorder = new HotkeyRecorderController(this, {
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: (hotkey) => console.log('Recorded:', hotkey),
  })

  render() {
    return html`
      <button @click=${() => this.recorder.startRecording()}>
        ${this.recorder.isRecording
          ? 'Press keys...'
          : this.recorder.recordedHotkey
            ? this.formatForDisplay.format(this.recorder.recordedHotkey)
            : 'Click to record'}
      </button>
    `
  }
}
```

See [Hotkey Recording](./hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md-7d47b3ce.md#source-hotkeys-docs-framework-lit-guides-custom-hotkey-recording-md).

# Alpine

```ts
import { createHotkeyRecorder, createHotkeysScope } from '@tanstack/alpine-hotkeys'

const hotkeys = createHotkeysScope()
const recorder = createHotkeyRecorder(hotkeys, {
  maxSteps: Infinity, // Allow both single chords and sequences
  detectConflicts: true, // Reject keys already registered on the page
  onRecord: (hotkey) => saveCustomHotkey(hotkey),
})
```

See [Hotkey Recording](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md#source-hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md).

# Ember

```gts
import Component from '@glimmer/component'
import { on } from '@ember/modifier'
import { useFormatForDisplay, useHotkeyRecorder } from '@tanstack/ember-hotkeys'

export default class ShortcutInput extends Component {
  formatForDisplay = useFormatForDisplay()
  recorder = useHotkeyRecorder(this, {
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: (hotkey) => console.log('Recorded:', hotkey),
  })

  <template>
    <button type="button" {{on 'click' this.recorder.startRecording}}>
      {{#if this.recorder.isRecording}}
        Press keys...
      {{else if this.recorder.recordedHotkey}}
        {{this.formatForDisplay this.recorder.recordedHotkey}}
      {{else}}
        Click to record
      {{/if}}
    </button>
  </template>
}
```

See [Hotkey Recording](./hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md-bd36b6cd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkey-recording-md).

# Octane

```tsx
import { useFormatForDisplay, useHotkeyRecorder } from '@tanstack/octane-hotkeys'
import type { Hotkey } from '@tanstack/octane-hotkeys'

function ShortcutInput({ onSave }: { onSave: (hotkey: Hotkey) => void }) @{
  const formatForDisplay = useFormatForDisplay()
  const recorder = useHotkeyRecorder({
    maxSteps: Infinity, // Allow both single chords and sequences
    detectConflicts: true, // Reject keys already registered on the page
    onRecord: onSave,
  })

  <button onClick={recorder.startRecording}>
    {recorder.isRecording
      ? 'Press keys...'
      : recorder.recordedHotkey
        ? formatForDisplay(recorder.recordedHotkey)
        : 'Click to record'}
  </button>
}
```

See [Hotkey Recording](./hotkeys-docs-framework-octane-guides-custom-hotkey-recording-md-b8f4a757.md#source-hotkeys-docs-framework-octane-guides-custom-hotkey-recording-md).

# Vanilla

```ts
import { HotkeyRecorder, formatForDisplay } from '@tanstack/hotkeys'

const button = document.querySelector<HTMLButtonElement>('#record')!

const recorder = new HotkeyRecorder({
  maxSteps: Infinity, // Allow both single chords and sequences
  detectConflicts: true, // Reject keys already registered on the page
  onRecord: (hotkey) => console.log('Recorded:', hotkey),
})

button.addEventListener('click', () => recorder.start())
recorder.store.subscribe(() => {
  const { isRecording, recordedHotkey } = recorder.store.state
  button.textContent = isRecording
    ? 'Press keys...'
    : recordedHotkey
      ? formatForDisplay(recordedHotkey)
      : 'Click to record'
})

// When the settings screen closes
recorder.destroy()
```

See [Hotkey Recording](./hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md-75135374.md#source-hotkeys-docs-framework-vanilla-guides-custom-hotkey-recording-md).

<!-- ::end:framework -->
