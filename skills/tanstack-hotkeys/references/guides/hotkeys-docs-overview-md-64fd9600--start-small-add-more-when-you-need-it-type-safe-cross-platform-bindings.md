# Overview — Start small, add more when you need it: Type-safe, cross-platform bindings

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: Type-safe, cross-platform bindings


TypeScript autocompletes valid chord strings and catches invalid modifier order, typos, and ambiguous `Shift+symbol` strings while you type. Use logical characters (`Mod+S`) to follow the user's keyboard layout, physical bracketed codes (`[KeyW]`) to follow key positions in games or canvas tools, or platform objects when operating systems expect completely different keys:

<!-- ::start:framework -->

# React

```tsx
// Logical binding follows the character printed on the user's keyboard
useHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
useHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
useHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
useHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// useHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// useHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-react-guides-choosing-valid-hotkeys-md-5ea10eec.md#source-hotkeys-docs-framework-react-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Preact

```tsx
// Logical binding follows the character printed on the user's keyboard
useHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
useHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
useHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
useHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// useHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// useHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-preact-guides-choosing-valid-hotkeys-md-90bc7a2a.md#source-hotkeys-docs-framework-preact-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Solid

```tsx
// Logical binding follows the character printed on the user's keyboard
createHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
createHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
createHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
createHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// createHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// createHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-solid-guides-choosing-valid-hotkeys-md-62ec9e79.md#source-hotkeys-docs-framework-solid-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Angular

```ts
// Logical binding follows the character printed on the user's keyboard
injectHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
injectHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
injectHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
injectHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// injectHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// injectHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-angular-guides-choosing-valid-hotkeys-md-f7920e31.md#source-hotkeys-docs-framework-angular-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Vue

```ts
// Logical binding follows the character printed on the user's keyboard
useHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
useHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
useHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
useHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// useHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// useHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-vue-guides-choosing-valid-hotkeys-md-4eb134f7.md#source-hotkeys-docs-framework-vue-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Svelte

```ts
// Logical binding follows the character printed on the user's keyboard
createHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
createHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
createHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
createHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// createHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// createHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-svelte-guides-choosing-valid-hotkeys-md-d0c9fb96.md#source-hotkeys-docs-framework-svelte-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Lit

```ts
// Logical binding follows the character printed on the user's keyboard
@hotkey('Mod+S') save() {}

// Physical binding follows the US W key position (Z on French AZERTY)
@hotkey('[KeyW]') moveUp() {}

// Different defaults per OS, plus alternates that fire the same callback
@hotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }) redo() {}
@hotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }) togglePlay() {}

// Compile-time errors catch mistakes before runtime:
// @hotkey('Shift+Mod+S') -> Mod must come before Shift
// @hotkey('Shift+/') -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-lit-guides-choosing-valid-hotkeys-md-2d4b393a.md#source-hotkeys-docs-framework-lit-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Alpine

```ts
// Logical binding follows the character printed on the user's keyboard
hotkeys.createHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
hotkeys.createHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
hotkeys.createHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
hotkeys.createHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// hotkeys.createHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// hotkeys.createHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-alpine-guides-choosing-valid-hotkeys-md-3ef47b58.md#source-hotkeys-docs-framework-alpine-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Ember

```gts
import type { RegisterableHotkey } from '@tanstack/ember-hotkeys'

const saveKey: RegisterableHotkey = 'Mod+S' // Logical character on any layout
const moveUpKey: RegisterableHotkey = '[KeyW]' // Physical W slot (Z on French AZERTY)
const redoKey: RegisterableHotkey = { default: 'Mod+Y', mac: 'Mod+Shift+Z' }
const playKey: RegisterableHotkey = { default: 'Space', alternates: ['K', 'MediaPlayPause'] }

// Compile-time errors catch mistakes before runtime:
// const bad1: RegisterableHotkey = 'Shift+Mod+S' -> Mod must come before Shift
// const bad2: RegisterableHotkey = 'Shift+/' -> write '?' or 'Shift+[Slash]'
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-ember-guides-choosing-valid-hotkeys-md-d808573c.md#source-hotkeys-docs-framework-ember-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Octane

```tsx
// Logical binding follows the character printed on the user's keyboard
useHotkey('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
useHotkey('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
useHotkey({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
useHotkey({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// useHotkey('Shift+Mod+S', save) -> Mod must come before Shift
// useHotkey('Shift+/', openHelp) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-octane-guides-choosing-valid-hotkeys-md-f5e4a0b0.md#source-hotkeys-docs-framework-octane-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

# Vanilla

```ts
import { getHotkeyManager } from '@tanstack/hotkeys'

const manager = getHotkeyManager()

// Logical binding follows the character printed on the user's keyboard
manager.register('Mod+S', () => save())

// Physical binding follows the US W key position (Z on French AZERTY)
manager.register('[KeyW]', () => moveUp())

// Different defaults per OS, plus alternates that fire the same callback
manager.register({ default: 'Mod+Y', mac: 'Mod+Shift+Z' }, () => redo())
manager.register({ default: 'Space', alternates: ['K', 'MediaPlayPause'] }, () => togglePlay())

// Compile-time errors catch mistakes before runtime:
// manager.register('Shift+Mod+S', ...) -> Mod must come before Shift
// manager.register('Shift+/', ...) -> write '?' for the character or 'Shift+[Slash]' for position
```

See [Choosing Valid Hotkeys](./hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md-082fa30c.md#source-hotkeys-docs-framework-vanilla-guides-choosing-valid-hotkeys-md) and [Key Matching & Layouts](./hotkeys-docs-guides-key-matching-and-layouts-md-d49c59c5.md#source-hotkeys-docs-guides-key-matching-and-layouts-md).

<!-- ::end:framework -->
