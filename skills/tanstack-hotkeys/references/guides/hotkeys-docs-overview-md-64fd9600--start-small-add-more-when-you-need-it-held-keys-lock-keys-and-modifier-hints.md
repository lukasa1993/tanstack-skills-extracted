# Overview — Start small, add more when you need it: Held keys, lock keys, and modifier hints

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Held keys, lock keys, and modifier hints


React to live key state for modifier-reveal shortcut badges, Shift-modified actions, or Caps Lock warnings on password fields. Hints also show the next keys of a sequence the user has started, and one app-wide setting can show them all the time:

<!-- ::start:framework -->

# React

```tsx
import { useFormatForDisplay, useHotkey, useHotkeyHint, useKeyHold, useKeyLockState } from '@tanstack/react-hotkeys'

function Toolbar() {
  useHotkey('Mod+S', save)
  const formatForDisplay = useFormatForDisplay()

  const showSaveHint = useHotkeyHint('Mod+S') // True once Mod is held for a moment
  const isShiftHeld = useKeyHold('Shift') // True while Shift is physically down
  const capsLock = useKeyLockState('CapsLock') // true, false, or null until input

  return (
    <div>
      <button onClick={save}>
        Save {showSaveHint && <kbd>{formatForDisplay('Mod+S')}</kbd>}
      </button>
      <button>{isShiftHeld ? 'Delete permanently' : 'Move to trash'}</button>
      {capsLock && <span role="status">Caps Lock is on</span>}
    </div>
  )
}
```

See [Hotkey Hints](./hotkeys-docs-framework-react-guides-hotkey-hints-md-abc64c12.md#source-hotkeys-docs-framework-react-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-react-guides-held-key-state-helpers-md-0d45a2d9.md#source-hotkeys-docs-framework-react-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-react-guides-key-lock-state-md-7315230e.md#source-hotkeys-docs-framework-react-guides-key-lock-state-md).

# Preact

```tsx
import { useFormatForDisplay, useHotkey, useHotkeyHint, useKeyHold, useKeyLockState } from '@tanstack/preact-hotkeys'

function Toolbar() {
  useHotkey('Mod+S', save)
  const formatForDisplay = useFormatForDisplay()

  const showSaveHint = useHotkeyHint('Mod+S') // True once Mod is held for a moment
  const isShiftHeld = useKeyHold('Shift') // True while Shift is physically down
  const capsLock = useKeyLockState('CapsLock') // true, false, or null until input

  return (
    <div>
      <button onClick={save}>
        Save {showSaveHint && <kbd>{formatForDisplay('Mod+S')}</kbd>}
      </button>
      <button>{isShiftHeld ? 'Delete permanently' : 'Move to trash'}</button>
      {capsLock && <span role="status">Caps Lock is on</span>}
    </div>
  )
}
```

See [Hotkey Hints](./hotkeys-docs-framework-preact-guides-hotkey-hints-md-8045d200.md#source-hotkeys-docs-framework-preact-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-preact-guides-held-key-state-helpers-md-4ba7e38b.md#source-hotkeys-docs-framework-preact-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-preact-guides-key-lock-state-md-7b74664c.md#source-hotkeys-docs-framework-preact-guides-key-lock-state-md).

# Solid

```tsx
import { Show } from 'solid-js'
import { createFormatForDisplay, createHotkey, createHotkeyHint, createKeyHold, createKeyLockState } from '@tanstack/solid-hotkeys'

function Toolbar() {
  createHotkey('Mod+S', save)
  const formatForDisplay = createFormatForDisplay()

  const showSaveHint = createHotkeyHint('Mod+S') // True once Mod is held for a moment
  const isShiftHeld = createKeyHold('Shift') // True while Shift is physically down
  const capsLock = createKeyLockState('CapsLock') // true, false, or null until input

  return (
    <div>
      <button onClick={save}>
        Save <Show when={showSaveHint()}><kbd>{formatForDisplay('Mod+S')}</kbd></Show>
      </button>
      <button>{isShiftHeld() ? 'Delete permanently' : 'Move to trash'}</button>
      <Show when={capsLock()}><span role="status">Caps Lock is on</span></Show>
    </div>
  )
}
```

See [Hotkey Hints](./hotkeys-docs-framework-solid-guides-hotkey-hints-md-49dc3efa.md#source-hotkeys-docs-framework-solid-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-solid-guides-held-key-state-helpers-md-67746d38.md#source-hotkeys-docs-framework-solid-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-solid-guides-key-lock-state-md-6f4ae185.md#source-hotkeys-docs-framework-solid-guides-key-lock-state-md).

# Angular

```ts
import { Component } from '@angular/core'
import { injectFormatForDisplay, injectHotkey, injectHotkeyHint, injectKeyHold, injectKeyLockState } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-toolbar',
  template: `
    <button (click)="save()">
      Save @if (showSaveHint()) { <kbd>{{ formatForDisplay('Mod+S') }}</kbd> }
    </button>
    <button>{{ isShiftHeld() ? 'Delete permanently' : 'Move to trash' }}</button>
    @if (capsLock()) { <span role="status">Caps Lock is on</span> }
  `,
})
export class ToolbarComponent {
  readonly formatForDisplay = injectFormatForDisplay()
  readonly showSaveHint = injectHotkeyHint('Mod+S') // True once Mod is held for a moment
  readonly isShiftHeld = injectKeyHold('Shift') // True while Shift is physically down
  readonly capsLock = injectKeyLockState('CapsLock') // true, false, or null until input

  constructor() {
    injectHotkey('Mod+S', () => this.save())
  }

  save() {}
}
```

See [Hotkey Hints](./hotkeys-docs-framework-angular-guides-hotkey-hints-md-7e437993.md#source-hotkeys-docs-framework-angular-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-angular-guides-held-key-state-helpers-md-6b5f521d.md#source-hotkeys-docs-framework-angular-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-angular-guides-key-lock-state-md-8154f4e2.md#source-hotkeys-docs-framework-angular-guides-key-lock-state-md).

# Vue

```vue
<script setup lang="ts">
import { useFormatForDisplay, useHotkey, useHotkeyHint, useKeyHold, useKeyLockState } from '@tanstack/vue-hotkeys'

useHotkey('Mod+S', save)
const formatForDisplay = useFormatForDisplay()

const showSaveHint = useHotkeyHint('Mod+S') // True once Mod is held for a moment
const isShiftHeld = useKeyHold('Shift') // True while Shift is physically down
const capsLock = useKeyLockState('CapsLock') // true, false, or null until input
</script>

<template>
  <button @click="save">
    Save <kbd v-if="showSaveHint">{{ formatForDisplay('Mod+S') }}</kbd>
  </button>
  <button>{{ isShiftHeld ? 'Delete permanently' : 'Move to trash' }}</button>
  <span v-if="capsLock" role="status">Caps Lock is on</span>
</template>
```

See [Hotkey Hints](./hotkeys-docs-framework-vue-guides-hotkey-hints-md-bd147de8.md#source-hotkeys-docs-framework-vue-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-vue-guides-held-key-state-helpers-md-c74aa1be.md#source-hotkeys-docs-framework-vue-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-vue-guides-key-lock-state-md-85cd38f6.md#source-hotkeys-docs-framework-vue-guides-key-lock-state-md).

# Svelte

```svelte
<script lang="ts">
  import { createHotkey, getFormatForDisplay, getHotkeyHint, getIsKeyHeld, getKeyLockState } from '@tanstack/svelte-hotkeys'

  createHotkey('Mod+S', save)
  const formatForDisplay = getFormatForDisplay()

  const hint = getHotkeyHint('Mod+S') // hint.visible is true after Mod is held for a moment
  const shift = getIsKeyHeld('Shift') // shift.held is true while Shift is down
  const capsLock = getKeyLockState('CapsLock') // capsLock.value: true, false, or null
</script>

<button onclick={save}>
  Save {#if hint.visible}<kbd>{formatForDisplay('Mod+S')}</kbd>{/if}
</button>
<button>{shift.held ? 'Delete permanently' : 'Move to trash'}</button>
{#if capsLock.value}<span role="status">Caps Lock is on</span>{/if}
```

See [Hotkey Hints](./hotkeys-docs-framework-svelte-guides-hotkey-hints-md-3d366fbe.md#source-hotkeys-docs-framework-svelte-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md-878bc5cb.md#source-hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-svelte-guides-key-lock-state-md-5dde03c4.md#source-hotkeys-docs-framework-svelte-guides-key-lock-state-md).

# Lit

```ts
import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { FormatForDisplayController, HotkeyHintController, KeyHoldController, KeyLockStateController, hotkey } from '@tanstack/lit-hotkeys'

@customElement('my-toolbar')
class MyToolbar extends LitElement {
  private formatForDisplay = new FormatForDisplayController(this)
  private saveHint = new HotkeyHintController(this, 'Mod+S') // True once Mod is held for a moment
  private shift = new KeyHoldController(this, 'Shift') // True while Shift is down
  private capsLock = new KeyLockStateController(this, 'CapsLock') // true, false, or null

  @hotkey('Mod+S')
  save() {}

  render() {
    return html`
      <button @click=${this.save}>
        Save ${this.saveHint.value ? html`<kbd>${this.formatForDisplay.format('Mod+S')}</kbd>` : ''}
      </button>
      <button>${this.shift.value ? 'Delete permanently' : 'Move to trash'}</button>
      ${this.capsLock.value ? html`<span role="status">Caps Lock is on</span>` : ''}
    `
  }
}
```

See [Hotkey Hints](./hotkeys-docs-framework-lit-guides-hotkey-hints-md-581ca99a.md#source-hotkeys-docs-framework-lit-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-lit-guides-held-key-state-helpers-md-613e44c6.md#source-hotkeys-docs-framework-lit-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-lit-guides-key-lock-state-md-d52456d3.md#source-hotkeys-docs-framework-lit-guides-key-lock-state-md).

# Alpine

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope } from '@tanstack/alpine-hotkeys'

Alpine.data('toolbar', () => {
  const hotkeys = createHotkeysScope()
  hotkeys.createHotkey('Mod+S', save)
  const hint = hotkeys.createHotkeyHint('Mod+S') // True once Mod is held for a moment
  const shift = hotkeys.createKeyHold('Shift') // True while Shift is down
  const capsLock = hotkeys.createKeyLockState('CapsLock') // true, false, or null

  return {
    get showHint() { return hint.value },
    get isShiftHeld() { return shift.value },
    get capsLockOn() { return capsLock.value === true },
    destroy() { hotkeys.destroy() },
  }
})
```

See [Hotkey Hints](./hotkeys-docs-framework-alpine-guides-hotkey-hints-md-91910f46.md#source-hotkeys-docs-framework-alpine-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-alpine-guides-held-key-state-helpers-md-45f4cbc6.md#source-hotkeys-docs-framework-alpine-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-alpine-guides-key-lock-state-md-a59f061c.md#source-hotkeys-docs-framework-alpine-guides-key-lock-state-md).

# Ember

```gts
import Component from '@glimmer/component'
import { useFormatForDisplay, useHotkey, useHotkeyHint, useKeyHold, useKeyLockState } from '@tanstack/ember-hotkeys'

export default class Toolbar extends Component {
  formatForDisplay = useFormatForDisplay()
  hint = useHotkeyHint(this, 'Mod+S') // True once Mod is held for a moment
  shift = useKeyHold(this, 'Shift') // True while Shift is down
  capsLock = useKeyLockState(this, 'CapsLock') // true, false, or null
  save = () => saveDocument()

  <template>
    {{useHotkey 'Mod+S' this.save}}
    <button type="button">
      Save {{#if this.hint.value}}<kbd>{{this.formatForDisplay 'Mod+S'}}</kbd>{{/if}}
    </button>
    <button type="button">{{if this.shift.value 'Delete permanently' 'Move to trash'}}</button>
    {{#if this.capsLock.value}}<span role="status">Caps Lock is on</span>{{/if}}
  </template>
}
```

See [Hotkey Hints](./hotkeys-docs-framework-ember-guides-hotkey-hints-md-12a744d3.md#source-hotkeys-docs-framework-ember-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-ember-guides-held-key-state-helpers-md-100a9cec.md#source-hotkeys-docs-framework-ember-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-ember-guides-key-lock-state-md-096f3d16.md#source-hotkeys-docs-framework-ember-guides-key-lock-state-md).

# Octane

```tsx
import { useFormatForDisplay, useHotkey, useHotkeyHint, useKeyHold, useKeyLockState } from '@tanstack/octane-hotkeys'

function Toolbar() @{
  useHotkey('Mod+S', save)
  const formatForDisplay = useFormatForDisplay()

  const showSaveHint = useHotkeyHint('Mod+S') // True once Mod is held for a moment
  const isShiftHeld = useKeyHold('Shift') // True while Shift is physically down
  const capsLock = useKeyLockState('CapsLock') // true, false, or null until input

  <div>
    <button onClick={save}>
      Save @if (showSaveHint) { <kbd>{formatForDisplay('Mod+S')}</kbd> }
    </button>
    <button>{isShiftHeld ? 'Delete permanently' : 'Move to trash'}</button>
    @if (capsLock) { <span role="status">Caps Lock is on</span> }
  </div>
}
```

See [Hotkey Hints](./hotkeys-docs-framework-octane-guides-hotkey-hints-md-9965291c.md#source-hotkeys-docs-framework-octane-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-octane-guides-held-key-state-helpers-md-8f82c6a9.md#source-hotkeys-docs-framework-octane-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-octane-guides-key-lock-state-md-eb873088.md#source-hotkeys-docs-framework-octane-guides-key-lock-state-md).

# Vanilla

```ts
import {
  formatForDisplay,
  getHotkeyHintStore,
  getHotkeyManager,
  getKeyStateTracker,
  matchesHeldModifiers,
} from '@tanstack/hotkeys'

const manager = getHotkeyManager()
const tracker = getKeyStateTracker()
const hints = getHotkeyHintStore() // Lists held modifiers once held for 250 ms

const saveKey = document.querySelector<HTMLElement>('#save kbd')!
const deleteButton = document.querySelector<HTMLButtonElement>('#delete')!
const capsLockWarning = document.querySelector<HTMLElement>('#caps-lock')!

manager.register('Mod+S', () => save())
saveKey.textContent = formatForDisplay('Mod+S')

function render() {
  // Shows the badge while Mod is held and the hotkey can fire
  saveKey.hidden = !(
    matchesHeldModifiers('Mod+S', hints.state.heldKeys) && manager.hasActiveRegistration('Mod+S')
  )
  deleteButton.textContent = tracker.isKeyHeld('Shift') ? 'Delete permanently' : 'Move to trash'
  // true, false, or null until the browser reports it
  capsLockWarning.hidden = tracker.store.state.locks.CapsLock !== true
}

render()
hints.subscribe(render)
manager.registrations.subscribe(render)
tracker.store.subscribe(render)
```

See [Hotkey Hints](./hotkeys-docs-framework-vanilla-guides-hotkey-hints-md-99cb9100.md#source-hotkeys-docs-framework-vanilla-guides-hotkey-hints-md), [Held Keys](./hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md-70730f37.md#source-hotkeys-docs-framework-vanilla-guides-held-key-state-helpers-md), and [Lock Keys](./hotkeys-docs-framework-vanilla-guides-key-lock-state-md-c98360f2.md#source-hotkeys-docs-framework-vanilla-guides-key-lock-state-md).

<!-- ::end:framework -->
