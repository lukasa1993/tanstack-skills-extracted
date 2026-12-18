# Quick Start

<a id="source-hotkeys-docs-framework-alpine-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

[Topic index](../framework-alpine.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts to Alpine components. If you have not installed `@tanstack/alpine-hotkeys` yet, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

Install `hotkeysPlugin` before `Alpine.start()`. Then create an owner for each component's hotkeys with `createHotkeysScope`, register hotkeys in `init()`, and destroy the owner in `destroy()`:

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope, hotkeysPlugin } from '@tanstack/alpine-hotkeys'

Alpine.plugin(hotkeysPlugin)

Alpine.data('editor', () => ({
  hotkeys: createHotkeysScope(),
  init() {
    this.hotkeys.createHotkey('Mod+S', () => saveDocument())
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))

Alpine.start()
```

```html
<div x-data="editor">
  <textarea></textarea>
</div>
```

The plugin passes your Alpine instance to the adapter so it never loads a second copy. If Alpine comes from a script tag, install the plugin in an `alpine:init` listener (without the plugin, the adapter falls back to `window.Alpine`). The adapter runs only in the browser, so in server-rendered apps load it on the client.

With no extra options, this single call handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing inside the `<textarea>`. Destroying the owner in `destroy()` unregisters every hotkey it created.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

### Use the `x-hotkey` directive

To register a fixed shortcut directly in markup, install the separate `hotkeyDirective` plugin and name the hotkey with modifiers. The expression runs with `$event` set to the `KeyboardEvent`:

```ts
import Alpine from 'alpinejs'
import { hotkeyDirective } from '@tanstack/alpine-hotkeys'

Alpine.plugin(hotkeyDirective)
Alpine.start()
```

```html
<div x-data="{ count: 0 }" x-hotkey.mod.s="count++">
  Saved <span x-text="count"></span> times
</div>
```

HTML lowercases attribute names, so write each part in lowercase and use dashes for multi-word keys: `x-hotkey.mod.shift.k`, `x-hotkey.escape`, `x-hotkey.arrow-up`, `x-hotkey.f2`. Write modifiers before their key. Each key ends a step, so `x-hotkey.g.h` registers the sequence `['G', 'H']`, and `x-hotkey.s.mod` (no key after `mod`) registers nothing.

`x-hotkey` uses the built-in defaults and lives as long as the attribute, including when Livewire or `Alpine.morph` changes or removes it. For options, reactive bindings, or keys that cannot appear in an attribute name (such as `?` or `[KeyW]`), use `$hotkeys` or `createHotkeysScope`. Because `hotkeyDirective` is a separate plugin, pages that only use `x-hotkey` do not ship the owners and readers from `hotkeysPlugin`.

### Use the `$hotkeys` magic

`hotkeysPlugin` also installs a `$hotkeys` magic on elements. It has the same methods as an owner from `createHotkeysScope` and is destroyed with its element:

```html
<div x-data="{ count: 0 }" x-init="$hotkeys.createHotkey('Mod+S', () => count++)">
  Saved <span x-text="count"></span> times
</div>
```

`$hotkeys` uses built-in defaults. Register each shortcut with either `$hotkeys` or your own `createHotkeysScope` owner, not both. Call `$hotkeys.create*` in `x-init` or `init()`, and read `.value` anywhere (calling `create*` inside a reactive expression like `x-text` adds a new subscription on every evaluation).

> [!NOTE]
> On pages updated by Livewire or `Alpine.morph`, Alpine re-runs `x-init` when the attribute changes, but `$hotkeys` keeps its earlier registrations until the element is removed, so the old hotkey stays registered next to the new one. Use `x-hotkey`, or an `Alpine.data` component that destroys its owner in `destroy()`, on morphed pages.

### Alpine's CSP build

`@alpinejs/csp` cannot parse arrow functions in HTML expressions, so `x-init="$hotkeys.createHotkey('Mod+S', () => save())"` registers nothing. Move the callback into an `Alpine.data` component and reference the method name in `x-hotkey`:

```ts
Alpine.data('editor', () => ({
  save() {
    // ...
  },
}))
```

```html
<div x-data="editor" x-hotkey.mod.s="save"></div>
```

Call syntax such as `x-hotkey.mod.s="save()"` requires `@alpinejs/csp` 3.15 or newer (older CSP builds only run a method by name). Registering inside `init()` with `createHotkeysScope` also works because callbacks live in JavaScript rather than markup.

## Register several hotkeys at once

When a component needs more than one shortcut, register them together with `createHotkeys`:

```ts
init() {
  this.hotkeys.createHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
  ])
},
```

Pass a getter (`() => [...]`) when the list comes from Alpine state and can change length over time.

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another:

```ts
this.hotkeys.createHotkey(['G', 'G'], () => scrollToTop())
```

By default, the user has 1 second between steps. `createHotkeys` accepts chords and sequences in the same array:

```ts
this.hotkeys.createHotkeys([
  { hotkey: 'Mod+K', callback: () => openSearch() },
  { hotkey: ['G', 'H'], callback: () => goHome() },
  { hotkey: ['G', 'S'], callback: () => goToSettings() },
])
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `createFormatForDisplay`:

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope } from '@tanstack/alpine-hotkeys'
import type { HotkeyChord } from '@tanstack/alpine-hotkeys'

const saveHotkey: HotkeyChord = 'Mod+S'

Alpine.data('saveButton', () => {
  const hotkeys = createHotkeysScope()
  const formatForDisplay = hotkeys.createFormatForDisplay()

  return {
    get label() {
      return formatForDisplay(saveHotkey)
    },
    init() {
      hotkeys.createHotkey(saveHotkey, () => saveDocument())
    },
    destroy() {
      hotkeys.destroy()
    },
  }
})
```

```html
<button x-data="saveButton" type="button">
  Save <kbd x-text="label"></kbd>
</button>
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. Typing the constant as `HotkeyChord` catches typos and invalid modifier order at compile time. Use `Hotkey` if the binding can also be a sequence.

## Control when hotkeys run

Hotkeys follow component lifecycles. Put a shortcut inside the component it belongs to so it only exists while that UI is on screen:

```ts
Alpine.data('settingsDialog', () => ({
  hotkeys: createHotkeysScope(),
  init() {
    // Active only while the dialog exists
    this.hotkeys.createHotkey('Escape', () => this.$dispatch('close'))
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

```html
<div x-data="{ isOpen: false }">
  <button type="button" @click="isOpen = true">Settings</button>
  <template x-if="isOpen">
    <div x-data="settingsDialog" role="dialog" @close="isOpen = false">...</div>
  </template>
</div>
```

When a component stays mounted but its shortcut should pause under certain conditions, pass `enabled` from an options getter so it tracks Alpine state:

```ts
this.hotkeys.createHotkey('Mod+S', () => save(), () => ({
  enabled: this.hasUnsavedChanges,
}))
```

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work regardless of focus. To limit a shortcut to a single region of the page, pass that element as `target` from a getter:

```ts
Alpine.data('panel', () => ({
  hotkeys: createHotkeysScope(),
  init() {
    // Fires only while the panel or something inside it has focus
    this.hotkeys.createHotkey('Escape', () => closePanel(), () => ({
      target: this.$refs.panel,
    }))
  },
  destroy() {
    this.hotkeys.destroy()
  },
}))
```

```html
<div x-data="panel">
  <div x-ref="panel" tabindex="0">...</div>
</div>
```

An element only receives keyboard events while it or a descendant has focus, so add `tabindex="0"` if the container is not natively focusable. If the target mounts conditionally inside `x-if`, see [Elements that mount later](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md).

## Add defaults and scopes (optional)

Everything above uses the built-in defaults and the `'global'` scope.

Because Alpine has no provider component, pass shared default options directly to `createHotkeysScope`:

```ts
const hotkeyDefaults = { hotkey: { timeout: 1500 } }

Alpine.data('editor', () => ({
  hotkeys: createHotkeysScope(hotkeyDefaults),
  // ...
}))
```

To turn a group of shortcuts on and off together, assign them a `scope` and activate it through `getHotkeyManager().activateScope()` in `init()`, releasing it in `destroy()`. Passing `exclusive: true` suspends every other scope while active, which keeps modals and confirmation dialogs from triggering background shortcuts:

```ts
import Alpine from 'alpinejs'
import { createHotkeysScope, getHotkeyManager } from '@tanstack/alpine-hotkeys'

Alpine.data('confirmDialog', () => {
  const hotkeys = createHotkeysScope()
  let releaseScope = () => {}

  return {
    init() {
      releaseScope = getHotkeyManager().activateScope('confirm-dialog', {
        exclusive: true,
      })
      hotkeys.createHotkeys(
        [
          { hotkey: 'Enter', callback: () => this.$dispatch('confirm') },
          { hotkey: 'Escape', callback: () => this.$dispatch('cancel') },
        ],
        { scope: 'confirm-dialog' },
      )
    },
    destroy() {
      releaseScope()
      hotkeys.destroy()
    },
  }
})
```

While `confirmDialog` is open, `Enter` and `Escape` belong exclusively to it, and background shortcuts resume automatically when `destroy()` calls `releaseScope()`.

> [!NOTE]
> Despite its name, `createHotkeysScope` only creates an owner for registrations and reactive subscriptions. It does not create or activate a hotkey scope. Use `getHotkeyManager().activateScope()` to activate scopes (see [Activate a scope](./hotkeys-docs-framework-alpine-guides-hotkey-manager-md-37a873d6.md#source-hotkeys-docs-framework-alpine-guides-hotkey-manager-md)).

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-alpine-guides-hotkeys-md-baac02c3.md#source-hotkeys-docs-framework-alpine-guides-hotkeys-md): chords, options, dynamic lists, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-alpine-guides-sequences-md-037f4bfb.md#source-hotkeys-docs-framework-alpine-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-alpine-guides-choosing-valid-hotkeys-md-3ef47b58.md#source-hotkeys-docs-framework-alpine-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-alpine-guides-app-hotkeys-md-06d36fd9.md#source-hotkeys-docs-framework-alpine-guides-app-hotkeys-md): declare shortcuts in one place across routes
- [Custom (User) Hotkeys](./hotkeys-docs-framework-alpine-guides-custom-hotkeys-md-9eb32f97.md#source-hotkeys-docs-framework-alpine-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md-c4d635ad.md#source-hotkeys-docs-framework-alpine-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-alpine-guides-formatting-display-md-c1379339.md#source-hotkeys-docs-framework-alpine-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md-c2bc3613.md#source-hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-alpine-guides-hotkey-hints-md-91910f46.md#source-hotkeys-docs-framework-alpine-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-alpine-guides-held-key-state-helpers-md-45f4cbc6.md#source-hotkeys-docs-framework-alpine-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-alpine-guides-key-lock-state-md-a59f061c.md#source-hotkeys-docs-framework-alpine-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-alpine-guides-accessibility-md-5823d5ab.md#source-hotkeys-docs-framework-alpine-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [Keyboard Layouts](./hotkeys-docs-framework-alpine-guides-keyboard-layouts-md-7e67b106.md#source-hotkeys-docs-framework-alpine-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-alpine-guides-testing-md-5b795433.md#source-hotkeys-docs-framework-alpine-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-alpine-guides-hotkey-manager-md-37a873d6.md#source-hotkeys-docs-framework-alpine-guides-hotkey-manager-md): register hotkeys, activate scopes, and use core utilities outside components
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with overlays, dialogs, and editors
