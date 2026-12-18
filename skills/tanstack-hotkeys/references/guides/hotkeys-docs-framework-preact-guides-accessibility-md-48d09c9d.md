# Accessibility

<a id="source-hotkeys-docs-framework-preact-guides-accessibility-md"></a>

Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

[Topic index](../framework-preact.md) · [Source provenance](../SOURCES.md)

Keyboard shortcuts speed up navigation for keyboard users, but they can interfere with assistive technology when built carelessly. Screen readers cannot announce a shortcut unless its control sets `aria-keyshortcuts`, and speech-input software types spoken words as single keystrokes that accidentally trigger letter shortcuts.

This guide covers what TanStack Hotkeys protects automatically and what your app should add.

## Built-in protections

Three accessibility safeguards run out of the box:

- **Text inputs and ARIA widgets stay usable.** Under `ignoreInputs: 'auto'`, single keys and `Shift`/`Alt` chords stay quiet in text fields, `<select>`, and `contenteditable` elements, while buttons, links, menus, listboxes, tabs, and grids keep their own navigation keys. See [Inputs & Browser Behavior](./hotkeys-docs-guides-inputs-and-browser-defaults-md-3a8c8c9b.md#source-hotkeys-docs-guides-inputs-and-browser-defaults-md).
- **`AltGr` types characters, not shortcuts.** Typing `@` or `€` with `AltGr` never triggers `Control+Alt` bindings.
- **Open overlays keep `Escape`.** While a modal `<dialog>`, light-dismiss `popover`, or ARIA dialog or menu is open, outer `Escape` hotkeys skip the key so the overlay closes first. See [UI Libraries & Overlays](./hotkeys-docs-guides-ui-libraries-and-overlays-md-6fab8fb2.md#source-hotkeys-docs-guides-ui-libraries-and-overlays-md).

## Announce shortcuts to screen readers

Screen readers read a control's shortcut from its [`aria-keyshortcuts`](https://w3c.github.io/aria/#aria-keyshortcuts) attribute. A visible `<kbd>` label is not enough, because screen readers may read `<kbd>` as plain text or skip symbols like `⌘`.

Call `useFormatForAria()` to format a hotkey for `aria-keyshortcuts` using the same platform and keyboard layout as `useFormatForDisplay()`:

```tsx
import {
  useAppHotkeys,
  useFormatForAria,
  useFormatForDisplay,
  useHotkey,
} from '@tanstack/preact-hotkeys'

function SearchButton({ onSearch }: { onSearch: () => void }) {
  const appHotkeys = useAppHotkeys()
  useHotkey(appHotkeys['search.open'], onSearch)
  const formatForAria = useFormatForAria()
  const formatForDisplay = useFormatForDisplay()
  const { hotkey } = appHotkeys['search.open']

  return (
    <button onClick={onSearch} aria-keyshortcuts={formatForAria(hotkey)}>
      Search {hotkey && <kbd>{formatForDisplay(hotkey)}</kbd>}
    </button>
  )
}
```

Keep these guidelines in mind:

- **Attach it to the control the shortcut activates.** Put `aria-keyshortcuts` on the button or focusable input; the attribute only announces the binding, so register the hotkey as usual.
- **Only working shortcuts are announced.** `useFormatForAria()` returns `undefined` (omitting the attribute) while no active registration can fire that hotkey, such as when it is disabled, suspended, or still server-rendering. If two controls share the same binding and only one is disabled, omit the attribute on the disabled button yourself.
- **Pair with a visible `<kbd>` and App (Global) Hotkeys.** Render a visible label alongside the attribute from the same binding so screen reader users and sighted users see the same shortcut, even after rebinding.
- **Document sequences in a cheat sheet.** ARIA has no syntax for multi-step sequences (`['G', 'H']`), so `useFormatForAria()` returns `undefined` for them. List sequences in a [cheat sheet](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md) instead.

See [Format for `aria-keyshortcuts`](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md#source-hotkeys-docs-framework-preact-guides-formatting-display-md) for exact key-name formatting rules.

## Let users turn off character-key shortcuts

[WCAG 2.1.4 (Character Key Shortcuts, Level A)](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) applies to any shortcut made only of printable characters, including `K`, `?`, `Shift+K`, `Space`, and sequences like `['G', 'H']`. Speech-input users dictate words as individual key presses, and people with motor tremors press keys accidentally, so unmodified character shortcuts can fire unintentionally.

Every character-key shortcut in your app must satisfy at least one of three options:

1. A user setting to turn character-key shortcuts off.
2. A way to remap them to include `Control`, `Alt`, or `Meta`.
3. Scoping them to a focused element so they fire only while that widget has focus.

### Turn them off

Give users a setting, such as **Single-key shortcuts**, with `useSuspendCharacterKeys`. It returns the current value and a setter, like `useState`:

```tsx
import { useSuspendCharacterKeys } from '@tanstack/preact-hotkeys'

function SingleKeyShortcutsSetting() {
  const [suspended, setSuspended] = useSuspendCharacterKeys()

  return (
    <label>
      <input
        type="checkbox"
        checked={!suspended}
        onChange={(event) => setSuspended(!event.currentTarget.checked)}
      />
      Single-key shortcuts
    </label>
  )
}
```

While character keys are suspended, document-level character-key shortcuts pause across the app and report `'suspended'` in cheat sheets (the same status as an inactive scope). Outside Preact, call `getHotkeyManager().setSuspendCharacterKeys(true)`.

To keep the user's choice, pass the saved setting to your root `HotkeysProvider`:

```tsx
import { HotkeysProvider } from '@tanstack/preact-hotkeys'

function App() {
  const [settings, saveSettings] = useSavedSettings()

  return (
    <HotkeysProvider
      suspendCharacterKeys={!settings.characterKeyShortcuts}
      onSuspendCharacterKeysChange={(suspended) =>
        saveSettings({ characterKeyShortcuts: !suspended })
      }
    >
      <Editor />
    </HotkeysProvider>
  )
}
```

These rules decide which value applies:

- **The last write wins.** `suspendCharacterKeys` applies when the provider mounts and whenever its value changes. A change from the setter stays until `suspendCharacterKeys` changes again.
- **`onSuspendCharacterKeysChange` runs only for changes made with the setter**, so it is the place to save the user's choice.
- **Leaving `suspendCharacterKeys` out changes nothing.** When a provider that sets it unmounts, the value from before applies again.
- **Set the app's value on the root provider.** The setting is app-wide even when a nested provider sets it, so a provider that mounts later, such as a dialog's, overrides the root until it unmounts. `false` overrides too, so leave the value out of providers that don't set it.

Avoid setting `preventDefault: 'always'` on character-key shortcuts that users can turn off, or they will continue swallowing keys while suspended.

These shortcuts keep working while character keys are suspended:

| Hotkey | Why it keeps working |
| --- | --- |
| `Mod+K`, `Control+K`, `Alt+K` | Includes `Control`, `Alt`, or `Meta` |
| `Escape`, `Enter`, `Tab`, `ArrowUp`, `F1` | Does not type a character |
| `['Mod+K', 'C']` | At least one step uses a modifier or non-character key |
| Element-targeted hotkeys (`target` other than `body` or root) | Fires only while focus is inside that widget |

Suspension inspects the *current* effective binding, so if a user remaps `K` to `Mod+K`, it continues working even while character keys are suspended.

### Let users remap them

[Custom (User) Hotkeys](./hotkeys-docs-framework-preact-guides-custom-hotkeys-md-c342987d.md#source-hotkeys-docs-framework-preact-guides-custom-hotkeys-md) paired with [Hotkey Recording](./hotkeys-docs-framework-preact-guides-custom-hotkey-recording-md-816282c2.md#source-hotkeys-docs-framework-preact-guides-custom-hotkey-recording-md) meet WCAG 2.1.4 on their own as long as users can rebind every character-key shortcut to include `Control`, `Alt`, or `Meta` (adding `Shift` alone still counts as a character-key shortcut). Offering both a master toggle and per-action remapping gives users the most control.

### Scope them to an element

If a single-key shortcut only makes sense inside one widget (such as `J` and `K` moving through a focused list), pass that element as `target`. See [Hotkey targets](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md).

## Discoverability, RTL, and assistive-technology keys

- **Make shortcuts discoverable:** list shortcuts in a [cheat sheet](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md) and reveal [hints](./hotkeys-docs-framework-preact-guides-hotkey-hints-md-8045d200.md#source-hotkeys-docs-framework-preact-guides-hotkey-hints-md) while the user holds a modifier or is partway through a sequence. A setting that [always shows hints](./hotkeys-docs-framework-preact-guides-hotkey-hints-md-8045d200.md#source-hotkeys-docs-framework-preact-guides-hotkey-hints-md) helps people who cannot hold a key down or who forget shortcuts.
- **Right-to-left pages:** add `dir="ltr"` to visible `<kbd>` labels (or `isolate: true` for inline strings) so keys do not reverse on RTL pages (see [Formatting & Display](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md#source-hotkeys-docs-framework-preact-guides-formatting-display-md)). `aria-keyshortcuts` is never visually rendered, so pass its value unchanged.
- **Leave screen reader browse-mode keys alone:** screen readers use single letters in browse mode (for example, NVDA jumps by heading with `H` and by link with `K`) before the page sees them. Prefer `Mod` chords for app-wide actions, keep single-key shortcuts opt-in or widget-scoped, and avoid browser-reserved chords like `Mod+L` or `Mod+W`.

Explore these patterns together in the [Accessibility example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/preact/accessibility) and [App Hotkeys example](https://github.com/TanStack/hotkeys/tree/bb097e91c5d9b62346f41a96785246d232c148d9/examples/preact/app-hotkeys).
