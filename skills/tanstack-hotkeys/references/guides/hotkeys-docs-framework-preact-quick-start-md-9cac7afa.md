# Quick Start

<a id="source-hotkeys-docs-framework-preact-quick-start-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

[Topic index](../framework-preact.md) · [Source provenance](../SOURCES.md)

This guide walks through adding keyboard shortcuts to a Preact app. If you have not installed `@tanstack/preact-hotkeys` yet, start with [Installation](./hotkeys-docs-installation-md-bb05b3dc.md#source-hotkeys-docs-installation-md).

## Register your first hotkey

You do not need a provider or global setup to start. Call `useHotkey` inside the component that owns the action:

```tsx
import { useHotkey } from '@tanstack/preact-hotkeys'

function Editor() {
  useHotkey('Mod+S', () => saveDocument())

  return <textarea />
}
```

With no extra options, this single call handles the common edge cases for you. `Mod` resolves to Command on macOS and Control on Windows and Linux. Pressing `Mod+S` runs `saveDocument()`, blocks the browser's Save Page dialog, and still works while the user is typing inside the `<textarea>`. When `Editor` unmounts, the listener cleans itself up.

See [Sensible Defaults](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md) for every built-in rule and how to change it.

## Register several hotkeys at once

When a component needs more than one shortcut, register them together with `useHotkeys`:

```tsx
import { useHotkeys } from '@tanstack/preact-hotkeys'

function Editor() {
  useHotkeys([
    { hotkey: 'Mod+S', callback: () => save() },
    { hotkey: 'Mod+Enter', callback: () => publish() },
    { hotkey: 'Mod+D', callback: () => duplicate() },
  ])

  return <textarea />
}
```

Because `useHotkeys` takes an array, you can also generate shortcuts from dynamic data whose length changes between renders, which you cannot do by calling `useHotkey` in a loop.

## Register a sequence

Pass an array of chords anywhere a hotkey is accepted to create a multi-step sequence, pressed one key after another:

```tsx
useHotkey(['G', 'G'], () => scrollToTop())
```

By default, the user has 1 second between steps. `useHotkeys` accepts chords and sequences in the same array:

```tsx
useHotkeys([
  { hotkey: 'Mod+K', callback: () => openSearch() },
  { hotkey: ['G', 'H'], callback: () => goHome() },
  { hotkey: ['G', 'S'], callback: () => goToSettings() },
])
```

## Show shortcuts in your UI

Keep your UI labels in sync with your registered shortcuts by passing the same binding to `useFormatForDisplay`:

```tsx
import { useFormatForDisplay, useHotkey } from '@tanstack/preact-hotkeys'
import type { HotkeyChord } from '@tanstack/preact-hotkeys'

const saveHotkey: HotkeyChord = 'Mod+S'

function SaveButton() {
  useHotkey(saveHotkey, () => save())
  const formatForDisplay = useFormatForDisplay()

  return (
    <button onClick={save}>
      Save <kbd>{formatForDisplay(saveHotkey)}</kbd>
    </button>
  )
}
```

This renders `⌘ S` on macOS and `Ctrl+S` on Windows and Linux. Typing the constant as `HotkeyChord` catches typos and invalid modifier order at compile time. Use `Hotkey` if the binding can also be a sequence.

In server-rendered apps such as Fresh, Astro, or Vite SSR, pass the request's platform to `HotkeysProvider` so server HTML matches the browser on the first paint. See [SSR & Hydration](./hotkeys-docs-framework-preact-guides-ssr-md-41b38694.md#source-hotkeys-docs-framework-preact-guides-ssr-md).

## Control when hotkeys run

Hotkeys follow component lifecycles. Put a shortcut inside the component it belongs to so it only exists while that UI is on screen:

```tsx
import { useState } from 'preact/hooks'
import { useHotkey } from '@tanstack/preact-hotkeys'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Settings</button>
      {isOpen && <SettingsDialog onClose={() => setIsOpen(false)} />}
    </>
  )
}

function SettingsDialog({ onClose }: { onClose: () => void }) {
  // Active only while the dialog is open
  useHotkey('Escape', onClose)

  return <div role="dialog">...</div>
}
```

When a component stays mounted but its shortcut should pause under certain conditions, pass `enabled`:

```tsx
useHotkey('Mod+S', () => save(), { enabled: hasUnsavedChanges })
```

### Limit a hotkey to one element

Hotkeys listen on `document` by default so they work regardless of focus. To limit a shortcut to a single region of the page, pass a ref as `target`:

```tsx
import { useRef } from 'preact/hooks'
import { useHotkey } from '@tanstack/preact-hotkeys'

function Panel() {
  const panelRef = useRef<HTMLDivElement>(null)

  // Fires only while the panel or something inside it has focus
  useHotkey('Escape', () => closePanel(), { target: panelRef })

  return (
    <div ref={panelRef} tabIndex={0}>
      ...
    </div>
  )
}
```

An element only receives keyboard events while it or a descendant has focus, so add `tabIndex={0}` if the container is not natively focusable. If the target mounts conditionally inside a child component, see [Elements that mount later](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md).

## Add providers and scopes (optional)

Everything above works without a provider. Add `HotkeysProvider` when you want to change defaults across your app or group shortcuts into scopes.

To change default options globally, wrap your app at the root:

```tsx
import { HotkeysProvider } from '@tanstack/preact-hotkeys'

function Root() {
  return (
    <HotkeysProvider defaultOptions={{ hotkey: { timeout: 1500 } }}>
      <App />
    </HotkeysProvider>
  )
}
```

To turn a group of shortcuts on and off together, nest a `HotkeysProvider` with a `scope`. Adding `exclusive` suspends every other scope while that subtree is mounted, which keeps modals and confirmation dialogs from triggering background shortcuts:

```tsx
import { HotkeysProvider, useHotkeys } from '@tanstack/preact-hotkeys'

function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    <HotkeysProvider scope="confirm-dialog" exclusive>
      <ConfirmDialogBody {...props} />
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

While `ConfirmDialog` is open, `Enter` and `Escape` belong exclusively to it, and background shortcuts resume automatically when it closes.

> [!NOTE]
> Hooks read the nearest provider *above* the component calling them, so register the dialog's hotkeys inside a child of its `HotkeysProvider`.

See [HotkeysProvider & Scopes](./hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md-830bfdea.md#source-hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md) for nested scope precedence and toggling scopes with `enabled`.

## Where to go next

Core guides:

- [Hotkeys](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md): chords, options, dynamic lists, targets, platform overrides, and alternates
- [Sequences](./hotkeys-docs-framework-preact-guides-sequences-md-71b8fd79.md#source-hotkeys-docs-framework-preact-guides-sequences-md): multi-key shortcuts, timeouts, and overlapping prefixes
- [HotkeysProvider & Scopes](./hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md-830bfdea.md#source-hotkeys-docs-framework-preact-guides-hotkeys-provider-and-scopes-md): shared defaults and scoped shortcut groups
- [Choosing Valid Hotkeys](./hotkeys-docs-framework-preact-guides-choosing-valid-hotkeys-md-90bc7a2a.md#source-hotkeys-docs-framework-preact-guides-choosing-valid-hotkeys-md): why some strings are type errors and which keys browsers reserve

Sensible defaults:

- [Defaults Overview](./hotkeys-docs-guides-sensible-defaults-md-d1106b45.md#source-hotkeys-docs-guides-sensible-defaults-md): what works out of the box and how to override it
- [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md): text fields, native controls, and `preventDefault`
- [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md): `Mod`, exact modifiers, physical keys, and layout fallbacks

App Hotkeys & UI:

- [App (Global) Hotkeys](./hotkeys-docs-framework-preact-guides-app-hotkeys-md-426d55b2.md#source-hotkeys-docs-framework-preact-guides-app-hotkeys-md): declare shortcuts in one place across routes
- [Custom (User) Hotkeys](./hotkeys-docs-framework-preact-guides-custom-hotkeys-md-c342987d.md#source-hotkeys-docs-framework-preact-guides-custom-hotkeys-md): let users rebind, reset, and persist custom shortcuts
- [Hotkey Recording](./hotkeys-docs-framework-preact-guides-custom-hotkey-recording-md-816282c2.md#source-hotkeys-docs-framework-preact-guides-custom-hotkey-recording-md): let users record custom shortcuts by pressing keys
- [Formatting & Display](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md#source-hotkeys-docs-framework-preact-guides-formatting-display-md): platform labels, keycaps, RTL pages, and `aria-keyshortcuts`
- [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md): list shortcuts and trigger actions from a palette
- [Hotkey Hints](./hotkeys-docs-framework-preact-guides-hotkey-hints-md-8045d200.md#source-hotkeys-docs-framework-preact-guides-hotkey-hints-md): reveal shortcut badges while holding a modifier or partway through a sequence
- [Held Keys](./hotkeys-docs-framework-preact-guides-held-key-state-helpers-md-4ba7e38b.md#source-hotkeys-docs-framework-preact-guides-held-key-state-helpers-md) & [Lock Keys](./hotkeys-docs-framework-preact-guides-key-lock-state-md-7b74664c.md#source-hotkeys-docs-framework-preact-guides-key-lock-state-md): track live key and lock state
- [Accessibility](./hotkeys-docs-framework-preact-guides-accessibility-md-48d09c9d.md#source-hotkeys-docs-framework-preact-guides-accessibility-md): screen readers and WCAG 2.1.4 compliance

Advanced & Integration:

- [SSR & Hydration](./hotkeys-docs-framework-preact-guides-ssr-md-41b38694.md#source-hotkeys-docs-framework-preact-guides-ssr-md): server-render platform labels in Fresh, Astro, and Vite SSR
- [Keyboard Layouts](./hotkeys-docs-framework-preact-guides-keyboard-layouts-md-023c2fea.md#source-hotkeys-docs-framework-preact-guides-keyboard-layouts-md): type-check keys from international layouts
- [Testing](./hotkeys-docs-framework-preact-guides-testing-md-81c90c35.md#source-hotkeys-docs-framework-preact-guides-testing-md): reset singletons, pin platforms, and test lock keys
- [Hotkey Manager](./hotkeys-docs-framework-preact-guides-hotkey-manager-md-60f997b1.md#source-hotkeys-docs-framework-preact-guides-hotkey-manager-md): register hotkeys and use core utilities outside Preact
- [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md): coordinate with Radix, shadcn/ui, MUI, and editors
- [Devtools](./hotkeys-docs-devtools-md-3036b65e.md#source-hotkeys-docs-devtools-md): inspect registered hotkeys, scopes, and held keys live
