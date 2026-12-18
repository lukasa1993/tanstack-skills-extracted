# React Hotkeys

<a id="source-tanstack-react-hotkeys"></a>

Published skill · `@tanstack/react-hotkeys@1.0.1`.

[Topic index](../foundations.md) · [Source provenance](../SOURCES.md)

Prerequisite: [Hotkeys Core](./tanstack-hotkeys-core-62518e1a.md).

# TanStack Hotkeys in React

All keydown/keyup event handling can/should run through the TanStack React Hotkeys system in order to implement a solid system and avoid bugs. Using TanStack Hotkeys for the keyboard event setup, to display keybindings in UI, to enable custom user rebinding, and have app-wide hotkey catalog ensures that all of these features can work consistently.

## API discovery

Find the public export in `node_modules/@tanstack/react-hotkeys/dist/index.d.ts`. Read the declaration with its JSDoc. For registration see `useHotkey.d.ts`.

- **Registration:** `useHotkey`, `useHotkeys`, `defineHotkey` for standalone array items.
- **Context:** `HotkeysProvider`, `AppHotkeysProvider`, `useHotkeysContext`, `useDefaultHotkeysOptions`.
- **Labels:** `useFormatForDisplay`, `useFormatForAria`.
- **Catalog and recording:** `useAppHotkeys`, `useAppHotkeyList`, `useCustomHotkeys`, `useHotkeyRecorder`. Read IDs, metadata and bindings from `item.appHotkey` on each `useAppHotkeyList()` row. For settings, palettes and cheat sheets load `@tanstack/hotkeys#app-hotkeys` and read [App hotkeys in React](../assets/tanstack-react-hotkeys/references/app-hotkeys.md).
- **Live state:** `useHotkeyRegistrations`, `useHotkeyScopesState`, `useHotkeyHint`, `useHotkeyHints` (every hint showing now, for a list of next keys), `useKeyHold`, `useHeldKeys`, `useHeldKeyCodes`, `useKeyLockState` for lock keys.
- **App-wide preferences:** `useHotkeyHintMode` (`'off'`, `'matching'`, `'active'`, or `'all'`) and `useSuspendCharacterKeys`. Each returns `[value, setValue]`.

Follow `HotkeyOptions` to `@tanstack/hotkeys/dist/hotkey-manager.d.ts` for `ignoreInputs`. With pnpm, resolve core from the adapter. For binding and focus rules load `@tanstack/hotkeys#hotkeys-core`.

## Register and Display keyboard shortcuts

Import hooks and core helpers from `@tanstack/react-hotkeys`. Use `useHotkey` in the owning component. Basic registration needs no provider, effect or dependency array. Hooks read the latest callback and options.

- String `useHotkey('Mod+S', save)`
- Raw object (`RawHotkeyChord`) `useHotkey({ key: 'S', mod: true }, save)`
- Platform override `useHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, redo)`
- One action, two keys `useHotkey({ default: 'Space', alternates: ['K'] }, togglePlay)`
- Multiple actions `useHotkeys(definitions, commonOptions)`

Use the React formatters for platform-specific shortcut labels. Reuse the registered binding for the visible label and, when appropriate, `aria-keyshortcuts`.

```tsx
import {
  useFormatForAria,
  useFormatForDisplay,
  useHotkey,
  type HotkeyChord,
} from '@tanstack/react-hotkeys'

const binding: HotkeyChord = 'Mod+S'

export function SaveButton({ save }: { save: () => void }) {
  const formatForDisplay = useFormatForDisplay()
  const formatForAria = useFormatForAria()
  useHotkey(binding, save)

  return (
    <button
      type="button"
      onClick={save}
      aria-keyshortcuts={formatForAria(binding)}
    >
      Save <kbd>{formatForDisplay(binding)}</kbd>
    </button>
  )
}
```

For separate keycaps, map over the strings returned by `formatForDisplay(binding, { parts: true })`. If the app supplies a `layoutMap` for physical keys, pass it in the same options object.

## Keep defaults unless the shortcut needs an override

This section is an exact duplicate. Read [Keep defaults unless the shortcut needs an override in Octane Hotkeys](./tanstack-octane-hotkeys-a0fade91.md).

## Element refs, dialog scopes and event handling

- Pass a typed ref object as `target`. Its `.current` is null on first render. If a child mounts the element later without rerendering the owner, use callback-ref state and pass the element as `target`.
- A hook sees providers above its component. For stacked dialogs, wrap each body in `<HotkeysProvider scope={useId()} exclusive>` and register its shortcuts in the child. Call `useId` unconditionally. Register the toggle inside too if it should close the dialog.
- In React handlers pass `event.nativeEvent` to `matchesKeyboardEvent`. For UI libraries that call `preventDefault()` while bubbling, use `defaultOptions={{ hotkey: { ignoreDefaultPrevented: true } }}` on the provider. `afterDelegatedHandlers` is set by the React adapter.

## Server rendering, migration and devtools

- In Server Components use `AppHotkeysProvider` for a catalog. Hooks and callbacks require a client component. Set `defaultOptions.platform` consistently for SSR, hydration and tests.
- When migrating from `react-hotkeys-hook`, remove the old registration. The hooks have different signatures and TanStack prevents browser defaults on matches.
- For devtools use `hotkeysDevtoolsPlugin()` from `@tanstack/react-hotkeys-devtools`.
