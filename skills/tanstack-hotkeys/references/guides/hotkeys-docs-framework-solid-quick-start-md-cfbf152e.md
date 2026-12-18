# Quick Start

<a id="source-hotkeys-docs-framework-solid-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

[Topic index](../framework-solid.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts to a Solid app. If you have not installed `@tanstack/solid-hotkeys` yet, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

You do not need a provider or global setup to start. Call `createHotkey` inside the component that owns the action:

```tsx
import { createHotkey } from '@tanstack/solid-hotkeys'

function Editor() {
  createHotkey('Mod+S', () => saveDocument())

  return <textarea />
}
```

With no extra options, this single call handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing inside the `<textarea>`. When `Editor` is disposed, the listener cleans itself up.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

## Register several hotkeys at once

When a component needs more than one shortcut, register them together with `createHotkeys`:

```tsx
import { createHotkeys } from '@tanstack/solid-hotkeys'

function Editor() {
  createHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
  ])

  return <textarea />
}
```

Because `createHotkeys` also accepts an accessor returning the array, you can generate shortcuts from reactive signals or stores whose length changes over time.

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another:

```tsx
createHotkey(['G', 'G'], () => scrollToTop())
```

By default, the user has 1 second between steps. `createHotkeys` accepts chords and sequences in the same array:

```tsx
createHotkeys([
  { hotkey: 'Mod+K', callback: () => openSearch() },
  { hotkey: ['G', 'H'], callback: () => goHome() },
  { hotkey: ['G', 'S'], callback: () => goToSettings() },
])
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `createFormatForDisplay`:

```tsx
import { createFormatForDisplay, createHotkey } from '@tanstack/solid-hotkeys'
import type { HotkeyChord } from '@tanstack/solid-hotkeys'

const saveHotkey: HotkeyChord = 'Mod+S'

function SaveButton() {
  createHotkey(saveHotkey, () => save())
  const formatForDisplay = createFormatForDisplay()

  return (
    <button onClick={save}>
      Save <kbd>{formatForDisplay(saveHotkey)}</kbd>
    </button>
  )
}
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. Typing the constant as `HotkeyChord` catches typos and invalid modifier order at compile time. Use `Hotkey` if the binding can also be a sequence.

In server-rendered apps such as SolidStart, TanStack Start, or Astro, pass the request's platform to `HotkeysProvider` so server HTML matches the browser on the first paint. See [SSR & Hydration](./hotkeys-docs-framework-solid-guides-ssr-md-d6a11382.md#source-hotkeys-docs-framework-solid-guides-ssr-md).

## Control when hotkeys run

Hotkeys follow component lifecycles. Put a shortcut inside the component it belongs to so it only exists while that UI is on screen:

```tsx
import { Show, createSignal } from 'solid-js'

function App() {
  const [isOpen, setIsOpen] = createSignal(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Settings</button>
      <Show when={isOpen()}>
        <SettingsDialog onClose={() => setIsOpen(false)} />
      </Show>
    </>
  )
}

function SettingsDialog(props: { onClose: () => void }) {
  // Active only while the dialog is rendered
  createHotkey('Escape', () => props.onClose())

  return <div role="dialog">...</div>
}
```

When a component stays mounted but its shortcut should pause under certain conditions, pass `enabled` inside an accessor so it tracks reactive signals:

```tsx
createHotkey('Mod+S', () => save(), () => ({ enabled: hasUnsavedChanges() }))
```

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work regardless of focus. To limit a shortcut to a single region of the page, store the element in a signal and pass it as `target` inside an accessor:

```tsx
import { createSignal } from 'solid-js'
import { createHotkey } from '@tanstack/solid-hotkeys'

function Panel() {
  const [panel, setPanel] = createSignal<HTMLDivElement | null>(null)

  // Fires only while the panel or something inside it has focus
  createHotkey('Escape', () => closePanel(), () => ({ target: panel() }))

  return (
    <div ref={setPanel} tabindex={0}>
      ...
    </div>
  )
}
```

An element only receives keyboard events while it or a descendant has focus, so add `tabindex={0}` if the container is not natively focusable. If the target is rendered conditionally inside `<Show>` or `<For>`, see [Elements that are removed](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md#source-hotkeys-docs-framework-solid-guides-hotkeys-md).

## Add providers and scopes (optional)

Everything above works without a provider. Add `HotkeysProvider` when you want to change defaults across your app or group shortcuts into scopes.

To change default options globally, wrap your app at the root:

```tsx
import { HotkeysProvider } from '@tanstack/solid-hotkeys'

function Root() {
  return (
    <HotkeysProvider defaultOptions={{ hotkey: { timeout: 1500 } }}>
      <App />
    </HotkeysProvider>
  )
}
```

To turn a group of shortcuts on and off together, nest a `HotkeysProvider` with a `scope`. Adding `exclusive` suspends every other scope while that subtree is rendered, which keeps modals and confirmation dialogs from triggering background shortcuts:

```tsx
import { HotkeysProvider, createHotkeys } from '@tanstack/solid-hotkeys'

function ConfirmDialog(props: ConfirmDialogProps) {
  return (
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

While `ConfirmDialog` is open, `Enter` and `Escape` belong exclusively to it, and background shortcuts resume automatically when it closes.

> [!NOTE]
> Primitives read the nearest provider *above* the component calling them, so register the dialog's hotkeys inside a child of its `HotkeysProvider`.

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md-aa492c2f.md#source-hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md) for nested scope precedence and toggling scopes with `enabled`.

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-solid-guides-hotkeys-md-56136a55.md#source-hotkeys-docs-framework-solid-guides-hotkeys-md): chords, options, dynamic lists, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-solid-guides-sequences-md-ea3dff4a.md#source-hotkeys-docs-framework-solid-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [HotkeysProvider & Scopes](./hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md-aa492c2f.md#source-hotkeys-docs-framework-solid-guides-hotkeys-provider-and-scopes-md): shared defaults and scoped shortcut groups
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-solid-guides-choosing-valid-hotkeys-md-62ec9e79.md#source-hotkeys-docs-framework-solid-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-solid-guides-app-hotkeys-md-acd9069d.md#source-hotkeys-docs-framework-solid-guides-app-hotkeys-md): declare shortcuts in one place across routes
- [Custom (User) Hotkeys](./hotkeys-docs-framework-solid-guides-custom-hotkeys-md-a733bc4f.md#source-hotkeys-docs-framework-solid-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-solid-guides-custom-hotkey-recording-md-bc85dc89.md#source-hotkeys-docs-framework-solid-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-solid-guides-formatting-display-md-fadfd537.md#source-hotkeys-docs-framework-solid-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md-db8cc71d.md#source-hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-solid-guides-hotkey-hints-md-49dc3efa.md#source-hotkeys-docs-framework-solid-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-solid-guides-held-key-state-helpers-md-67746d38.md#source-hotkeys-docs-framework-solid-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-solid-guides-key-lock-state-md-6f4ae185.md#source-hotkeys-docs-framework-solid-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-solid-guides-accessibility-md-c8945730.md#source-hotkeys-docs-framework-solid-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [SSR & Hydration](./hotkeys-docs-framework-solid-guides-ssr-md-d6a11382.md#source-hotkeys-docs-framework-solid-guides-ssr-md): server-render platform labels in SolidStart, TanStack Start, and Astro
- [Keyboard Layouts](./hotkeys-docs-framework-solid-guides-keyboard-layouts-md-9cc5d7a6.md#source-hotkeys-docs-framework-solid-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-solid-guides-testing-md-81642277.md#source-hotkeys-docs-framework-solid-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-solid-guides-hotkey-manager-md-d1ae34aa.md#source-hotkeys-docs-framework-solid-guides-hotkey-manager-md): register hotkeys and use core utilities outside Solid
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with Kobalte, Corvu, Ark UI, and editors
- [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md): inspect registered hotkeys, scopes, and held keys live
