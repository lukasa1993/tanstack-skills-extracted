# Hotkeys Core

<a id="source-tanstack-hotkeys-core"></a>

Published skill · `@tanstack/hotkeys@1.1.0`.

[Topic index](../foundations.md) · [Source provenance](../SOURCES.md)

# TanStack Hotkeys

## API discovery

Find the public export in the installed `@tanstack/hotkeys/dist/index.d.ts`. If pnpm links only the adapter at the project root, follow its symlink and look for `../hotkeys/dist/index.d.ts` from the adapter directory. Read the declaration and its JSDoc before choosing options.

- Bindings and layouts: `hotkey.types.d.ts` (`HotkeyChord`) and `key.types.d.ts` (`ShiftableKey`).
- Focus, defaults and scopes: `hotkey-manager.d.ts` (`HotkeyOptions`).
- Existing keyboard handlers: `match.d.ts`. User-defined strings: `validate.d.ts`.
- Labels and keycaps: `format.d.ts`.

For help lists, palettes, recording or rebinding load `@tanstack/hotkeys#app-hotkeys`.

## Shortcut registration

Register shortcuts where the action lives. Import core helpers from the installed framework adapter. Outside components use `getHotkeyManager().register(...)` and clean up the registration. Inside an existing widget handler, `matchesKeyboardEvent` can check a chord without another listener.

Chords repeat by default. Use `requireReset: true` for a toggle that should fire once per press.

To reuse one hotkey in a registration, a label, and a test, define it once with `hotkey(...)` from `hotkey.d.ts`. It checks the hotkey as `useHotkey` does and keeps its literal type, so don't write `as const satisfies PlatformHotkeys`. Lit's `hotkey` export is its method decorator instead.

## Hotkey syntax and keyboard layouts

- `Mod` means Command on macOS and Control elsewhere. Modifiers match exactly. Register a sequence as an array of steps. Overlapping prefixes can fire both actions.
- **Bind the intended character.** For help described as Shift+/, use `'?'`. For Mod+Shift+/, use `'Mod+?'`. Layouts differ in how users type `?`. Both `'Shift+/'` and `'Shift+?'` are invalid.
- Physical codes are a last resort for shortcuts that must stay in the same key position across layouts. Never use them just to bypass a type error.
- Keep binding literals narrow and check untrusted strings with `validateHotkey`.
- `Shift+A` matches the letter A (`event.key`), while `Shift+[KeyA]` matches the physical US A position (`event.code`). For keyboard layouts, reserved shortcuts, AltGr, platform-specific defaults, alternates or custom key names, read [Choosing valid hotkeys](../assets/tanstack-hotkeys-core/references/choosing-hotkeys.md).

## Enable/Disable Hotkeys with Component lifetime, focus targets, or scopes

- Component lifetime handles mutually exclusive pages. Use `enabled` for temporary unavailability while mounted, so lists and hints show the disabled state. Returning early from a callback leaves the shortcut active.
- Use `target` for focus within an element. Use a scope to switch a group together. Give each stacked exclusive dialog a unique scope.
- Global `Escape` yields to native modals and focused ARIA dialogs. Bindings in **any named scope** still handle `Escape` in an ARIA dialog, even from an unrelated page section. Target the dialog or use its own scope to close it. For nested menus, focus loss and exceptions read [Scopes and overlays](../assets/tanstack-hotkeys-core/references/scopes-and-overlays.md).

## Input handling and browser defaults

Omit `ignoreInputs` to keep `'auto'`. Typing keys stay in text fields, and focused controls keep their own keys. `Mod+K` already works while typing. Use `ignoreInputs: true` on app undo to preserve native text undo. Target a specific field for Enter.

For sequences, focused controls, `ignoreInputs: false`, `preventDefault` and propagation, read [Input handling and browser defaults](../assets/tanstack-hotkeys-core/references/inputs-and-browser-defaults.md).

## Shortcut labels and accessibility

For physical keys, pass the current `layoutMap` to the formatter when the app supplies one. Recompute labels when it changes.

For global character shortcuts, check for an off switch or remapping with a non-printable modifier. If missing, flag the WCAG 2.1.4 requirement and suggest `suspendCharacterKeys` or remapping. Keep new settings UI within the requested scope.

For labels, hints on controls, ARIA, SSR and RTL read [Display and accessibility](../assets/tanstack-hotkeys-core/references/display-and-accessibility.md).

## Testing keyboard events

For focus, platform, key release and timer checks read [Testing hotkeys](../assets/tanstack-hotkeys-core/references/testing.md).
