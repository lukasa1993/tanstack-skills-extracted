# Hotkeys — Platform-specific hotkeys and alternates

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Platform-specific hotkeys and alternates

### Give each platform its own hotkey

`Mod` handles shortcuts that only differ between Command and Control. When operating systems expect completely different keys for the same action (like Redo or Find Next), pass an object with `default` and any platform overrides (`mac`, `windows`, `linux`):

```hbs
{{useHotkey (hash default='Mod+Y' mac='Mod+Shift+Z') this.redo}}
{{! macOS only }}
{{useHotkey (hash default=null mac='Mod+,') this.openPreferences}}
{{useHotkey (hash default='F3' mac='Mod+G') this.findNext}}
```

- `default` is required, and unknown platform keys (such as `macos`) are type errors in TypeScript. In a template, `(hash ...)` reports only the unknown key, not a missing `default`.
- Passing `null` leaves that platform without a hotkey unless `alternates` supplies one.
- Each entry can be a chord or a sequence.

The active entry is chosen using the same platform that resolves `Mod`, and `context.hotkey` reports the resolved entry. [Formatting & Display](./hotkeys-docs-framework-ember-guides-formatting-display-md-6723570e.md#source-hotkeys-docs-framework-ember-guides-formatting-display-md) accepts the same object and formats the current platform's binding. To resolve an entry manually, call `resolvePlatformHotkey(hotkey, platform)`.

### Add more hotkeys for one action

To trigger one callback from multiple shortcuts, pass an `alternates` list alongside `default`:

```hbs
{{useHotkey
  (hash default='Space' alternates=(array 'K' 'MediaPlayPause'))
  this.togglePlay
}}
{{useHotkey
  (hash default='Mod+K' alternates=(array '/' (array 'G' 'S')))
  this.openSearch
}}
{{useHotkey
  (hash
    default='Mod+Y'
    mac='Mod+Shift+Z'
    alternates=(array (hash default='Mod+Shift+Z' mac=null))
  )
  this.redo
}}
```

Every resolved alternate is active alongside the primary hotkey and shares its options (`enabled`, `target`, `scope`, `meta`). Keep these rules in mind:

- Each alternate can be a chord, a sequence, or a platform object (without nested `alternates`).
- An array inside `alternates` is a sequence: `alternates=(array 'G' 'P')` adds two single-key alternates, while `alternates=(array (array 'G' 'P'))` adds one `G` then `P` sequence.
- If the bindings mix chords and sequences, check `context.kind` inside the callback; both `requireReset` and `timeout` are accepted and apply to their respective kind.
- An alternate identical to the primary hotkey on the current platform registers only once.

In UI labels, `useFormatForDisplay` shows the primary hotkey by default, or all of them when you pass `alternatesSeparator` (such as `' or '`), while `useFormatForAria` lists every chord. Each registered hotkey appears as its own row in devtools, with alternates badged. To inspect the resolved list in code, call `resolveHotkeys(hotkey, platform)` or `resolveHotkeyAlternates(hotkey, platform)`.

### Define a hotkey once with `hotkey`

To use one hotkey in several places, such as a registration, a label, and a test, define it once with `hotkey`. It checks the hotkey the way `useHotkey` checks its hotkey, and returns it unchanged. The constant keeps its literal type, so you don't need `as const satisfies PlatformHotkeys`:

```gts
import Component from '@glimmer/component'
import { hotkey, useHotkey } from '@tanstack/ember-hotkeys'

export const SEARCH_HOTKEY = hotkey({
  default: 'Mod+K',
  alternates: ['/', { default: null, mac: 'Mod+Shift+F' }],
})

export default class SearchButton extends Component {
  openSearch = () => openSearch()

  <template>
    {{useHotkey SEARCH_HOTKEY this.openSearch}}
  </template>
}
```

```ts
// In a test
import { formatForDisplay } from '@tanstack/ember-hotkeys'

expect(formatForDisplay(SEARCH_HOTKEY, { platform: 'mac' })).toBe('⌘ K')
```

A misspelled platform or modifier, an unknown key, and Shift with a symbol in a chord string, such as `Shift+/` for `?`, are type errors where you define the hotkey. `hotkey` doesn't accept `null`, `undefined`, or an app hotkey. To check a whole `useHotkeys` entry with its callback and options, use [`defineHotkey`](./hotkeys-docs-framework-ember-guides-hotkeys-md-0dc069c5.md#strict-typing-and-reusable-definitions-with-definehotkey). To declare hotkeys that users can rebind, use [`defineAppHotkeys`](./hotkeys-docs-framework-ember-guides-app-hotkeys-md-c66d9482.md#source-hotkeys-docs-framework-ember-guides-app-hotkeys-md).
