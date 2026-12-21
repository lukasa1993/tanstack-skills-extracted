# Quick Start

<a id="source-hotkeys-docs-framework-svelte-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

[Topic index](../framework-svelte.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts to a Svelte app. If you have not installed `@tanstack/svelte-hotkeys` yet, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

You do not need a provider or global setup to start. Call `createHotkey` inside the component that owns the action:

```svelte
<script lang="ts">
  import { createHotkey } from '@tanstack/svelte-hotkeys'

  createHotkey('Mod+S', () => saveDocument())
</script>

<textarea></textarea>
```

With no extra options, this single call handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing inside the `<textarea>`. When the component unmounts, the listener cleans itself up.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

## Register several hotkeys at once

When a component needs more than one shortcut, register them together with `createHotkeys`:

```svelte
<script lang="ts">
  import { createHotkeys } from '@tanstack/svelte-hotkeys'

  createHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
  ])
</script>

<textarea></textarea>
```

`createHotkeys` also accepts a getter returning the array, so you can generate shortcuts from reactive `$state` or `$props` whose length changes over time.

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another:

```ts
createHotkey(['G', 'G'], () => scrollToTop())
```

By default, the user has 1 second between steps. `createHotkeys` accepts chords and sequences in the same array:

```ts
createHotkeys([
  { hotkey: 'Mod+K', callback: () => openSearch() },
  { hotkey: ['G', 'H'], callback: () => goHome() },
  { hotkey: ['G', 'S'], callback: () => goToSettings() },
])
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `getFormatForDisplay`:

```svelte
<script lang="ts">
  import { createHotkey, getFormatForDisplay } from '@tanstack/svelte-hotkeys'
  import type { HotkeyChord } from '@tanstack/svelte-hotkeys'

  const saveHotkey: HotkeyChord = 'Mod+S'

  createHotkey(saveHotkey, () => save())
  const formatForDisplay = getFormatForDisplay()
</script>

<button onclick={save}>
  Save <kbd>{formatForDisplay(saveHotkey)}</kbd>
</button>
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. Typing the constant as `HotkeyChord` catches typos and invalid modifier order at compile time. Use `Hotkey` if the binding can also be a sequence.

In server-rendered apps such as SvelteKit or Astro, pass the request's platform to `HotkeysProvider` so server HTML matches the browser on the first paint. See [SSR & Hydration](./hotkeys-docs-framework-svelte-guides-ssr-md-7ec58d3e.md#source-hotkeys-docs-framework-svelte-guides-ssr-md).

## Control when hotkeys run

Hotkeys follow component lifecycles. Put a shortcut inside the component it belongs to so it only exists while that UI is on screen:

```svelte
<!-- App.svelte -->
<script lang="ts">
  import SettingsDialog from './SettingsDialog.svelte'

  let isOpen = $state(false)
</script>

<button onclick={() => (isOpen = true)}>Settings</button>
{#if isOpen}
  <SettingsDialog onClose={() => (isOpen = false)} />
{/if}
```

```svelte
<!-- SettingsDialog.svelte -->
<script lang="ts">
  import { createHotkey } from '@tanstack/svelte-hotkeys'

  let { onClose }: { onClose: () => void } = $props()

  // Active only while the dialog is open
  createHotkey('Escape', () => onClose())
</script>

<div role="dialog">...</div>
```

When a component stays mounted but its shortcut should pause under certain conditions, pass `enabled` inside a reactive getter:

```ts
createHotkey('Mod+S', () => save(), () => ({ enabled: hasUnsavedChanges }))
```

For hotkeys shared across components, create them in an `$effect.root` in a `.svelte.ts` module. They unregister when the function that `$effect.root` returns runs:

```ts
// shortcuts.svelte.ts
import { createHotkey } from '@tanstack/svelte-hotkeys'

export function startShortcuts(openPalette: () => void) {
  return $effect.root(() => {
    createHotkey('Mod+K', () => openPalette())
  })
}
```

Hotkeys created outside a component cannot read a `HotkeysProvider`'s defaults, scope, or app hotkeys.

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work regardless of focus. To limit a shortcut to a single region of the page, create an attachment with `createHotkeyAttachment` and attach it with `{@attach}`:

```svelte
<script lang="ts">
  import { createHotkeyAttachment } from '@tanstack/svelte-hotkeys'

  // Fires only while the panel or something inside it has focus
  const closeOnEscape = createHotkeyAttachment('Escape', () => closePanel())
</script>

<div tabindex="0" {@attach closeOnEscape}>...</div>
```

An element only receives keyboard events while it or a descendant has focus, so add `tabindex="0"` if the container is not natively focusable. Use `createHotkeysAttachment` to attach multiple hotkeys to one element.

## Add providers and scopes (optional)

Everything above works without a provider. Add `HotkeysProvider` when you want to change defaults across your app or group shortcuts into scopes.

To change default options globally, wrap your app at the root:

```svelte
<!-- App.svelte -->
<script lang="ts">
  import { HotkeysProvider } from '@tanstack/svelte-hotkeys'
  import Editor from './Editor.svelte'
</script>

<HotkeysProvider defaultOptions={{ hotkey: { timeout: 1500 } }}>
  <Editor />
</HotkeysProvider>
```

To turn a group of shortcuts on and off together, set a `scope` with `setHotkeysContext` (or nest a `<HotkeysProvider scope="...">`). Adding `exclusive` suspends every other scope while that component is mounted, which keeps modals and confirmation dialogs from triggering background shortcuts:

```svelte
<!-- ConfirmDialog.svelte -->
<script lang="ts">
  import { createHotkeys, setHotkeysContext } from '@tanstack/svelte-hotkeys'

  let {
    onConfirm,
    onCancel,
  }: { onConfirm: () => void; onCancel: () => void } = $props()

  setHotkeysContext({ scope: 'confirm-dialog', exclusive: true })

  createHotkeys([
    { hotkey: 'Enter', callback: () => onConfirm() },
    { hotkey: 'Escape', callback: () => onCancel() },
  ])
</script>

<div role="dialog">...</div>
```

While `ConfirmDialog` is open, `Enter` and `Escape` belong exclusively to it, and background shortcuts resume automatically when it closes.

> [!NOTE]
> `setHotkeysContext` reads its options once during component initialization. When `enabled` or `exclusive` needs to react to state over time, wrap the child subtree in `<HotkeysProvider scope="..." {exclusive} {enabled}>` instead.

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md) for nested scope precedence and toggling scopes with `enabled`.

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-svelte-guides-hotkeys-md-cb786a5b.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-md): chords, options, dynamic lists, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-svelte-guides-sequences-md-05bb86f7.md#source-hotkeys-docs-framework-svelte-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [HotkeysProvider & Scopes](./hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md-e8237f03.md#source-hotkeys-docs-framework-svelte-guides-hotkeys-provider-and-scopes-md): shared defaults and scoped shortcut groups
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-svelte-guides-choosing-valid-hotkeys-md-d0c9fb96.md#source-hotkeys-docs-framework-svelte-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-svelte-guides-app-hotkeys-md-bdf9b10d.md#source-hotkeys-docs-framework-svelte-guides-app-hotkeys-md): declare shortcuts in one place across routes
- [Custom (User) Hotkeys](./hotkeys-docs-framework-svelte-guides-custom-hotkeys-md-4b709491.md#source-hotkeys-docs-framework-svelte-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md-3971f427.md#source-hotkeys-docs-framework-svelte-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-svelte-guides-formatting-display-md-505d4885.md#source-hotkeys-docs-framework-svelte-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-svelte-guides-cheat-sheet-ui-helpers-md-95cb1921.md#source-hotkeys-docs-framework-svelte-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-svelte-guides-hotkey-hints-md-3d366fbe.md#source-hotkeys-docs-framework-svelte-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md-878bc5cb.md#source-hotkeys-docs-framework-svelte-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-svelte-guides-key-lock-state-md-5dde03c4.md#source-hotkeys-docs-framework-svelte-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-svelte-guides-accessibility-md-5d8cdb45.md#source-hotkeys-docs-framework-svelte-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [SSR & Hydration](./hotkeys-docs-framework-svelte-guides-ssr-md-7ec58d3e.md#source-hotkeys-docs-framework-svelte-guides-ssr-md): server-render platform labels in SvelteKit and Astro
- [Keyboard Layouts](./hotkeys-docs-framework-svelte-guides-keyboard-layouts-md-a33262ea.md#source-hotkeys-docs-framework-svelte-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-svelte-guides-testing-md-6ac89090.md#source-hotkeys-docs-framework-svelte-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-svelte-guides-hotkey-manager-md-b315025c.md#source-hotkeys-docs-framework-svelte-guides-hotkey-manager-md): register hotkeys and use core utilities outside Svelte
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with component libraries, overlays, and editors
- [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md): inspect registered hotkeys, scopes, and held keys live
