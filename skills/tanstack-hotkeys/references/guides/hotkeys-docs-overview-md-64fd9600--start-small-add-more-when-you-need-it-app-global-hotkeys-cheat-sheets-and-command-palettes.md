# Overview — Start small, add more when you need it: App (Global) Hotkeys, cheat sheets, and command palettes

[Guide and prerequisites](./hotkeys-docs-overview-md-64fd9600.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

## Start small, add more when you need it: App (Global) Hotkeys, cheat sheets, and command palettes


Component-level registrations only exist while their components are mounted. Declare your app's shortcuts in one module with `defineAppHotkeys` so cheat sheets and settings screens see every shortcut (including on unmounted routes), conflict checks cover the entire app, and users can rebind shortcuts using your preferred storage:

<!-- ::start:framework -->

# React

```tsx
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Editor.tsx: attach callbacks where actions live (automatically uses user overrides)
function Editor() {
  const hotkeys = useAppHotkeys()
  useHotkey(hotkeys['doc.save'], () => saveDocument())
}
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-react-guides-app-hotkeys-md-211e92b7.md#source-hotkeys-docs-framework-react-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-react-guides-custom-hotkeys-md-0035b1a7.md#source-hotkeys-docs-framework-react-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-react-guides-cheat-sheet-ui-helpers-md-5cace2b3.md#source-hotkeys-docs-framework-react-guides-cheat-sheet-ui-helpers-md).

# Preact

```tsx
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Editor.tsx: attach callbacks where actions live (automatically uses user overrides)
function Editor() {
  const hotkeys = useAppHotkeys()
  useHotkey(hotkeys['doc.save'], () => saveDocument())
}
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-preact-guides-app-hotkeys-md-426d55b2.md#source-hotkeys-docs-framework-preact-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-preact-guides-custom-hotkeys-md-c342987d.md#source-hotkeys-docs-framework-preact-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md-0544b194.md#source-hotkeys-docs-framework-preact-guides-cheat-sheet-ui-helpers-md).

# Solid

```tsx
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Editor.tsx: attach callbacks where actions live (automatically uses user overrides)
function Editor() {
  const hotkeys = useAppHotkeys()
  createHotkey(() => hotkeys()['doc.save'], () => saveDocument())
}
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-solid-guides-app-hotkeys-md-acd9069d.md#source-hotkeys-docs-framework-solid-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-solid-guides-custom-hotkeys-md-a733bc4f.md#source-hotkeys-docs-framework-solid-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md-db8cc71d.md#source-hotkeys-docs-framework-solid-guides-cheat-sheet-ui-helpers-md).

# Angular

```ts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// editor.component.ts: attach callbacks where actions live (automatically uses user overrides)
const hotkeys = injectAppHotkeys()
injectHotkey(() => hotkeys()['doc.save'], () => saveDocument())
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-angular-guides-app-hotkeys-md-81139047.md#source-hotkeys-docs-framework-angular-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-angular-guides-custom-hotkeys-md-2e824a39.md#source-hotkeys-docs-framework-angular-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-angular-guides-cheat-sheet-ui-helpers-md-725426f1.md#source-hotkeys-docs-framework-angular-guides-cheat-sheet-ui-helpers-md).

# Vue

```ts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Editor.vue: attach callbacks where actions live (automatically uses user overrides)
const hotkeys = useAppHotkeys()
useHotkey(() => hotkeys.value['doc.save'], () => saveDocument())
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-vue-guides-app-hotkeys-md-a950ea41.md#source-hotkeys-docs-framework-vue-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-vue-guides-custom-hotkeys-md-b3e36b7c.md#source-hotkeys-docs-framework-vue-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-vue-guides-cheat-sheet-ui-helpers-md-fb272afb.md#source-hotkeys-docs-framework-vue-guides-cheat-sheet-ui-helpers-md).

# Svelte

```ts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Editor.svelte: attach callbacks where actions live (automatically uses user overrides)
const hotkeys = getAppHotkeys()
createHotkey(() => hotkeys.current['doc.save'], () => saveDocument())
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-svelte-guides-app-hotkeys-md-bdf9b10d.md#source-hotkeys-docs-framework-svelte-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-svelte-guides-custom-hotkeys-md-4b709491.md#source-hotkeys-docs-framework-svelte-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-svelte-guides-cheat-sheet-ui-helpers-md-95cb1921.md#source-hotkeys-docs-framework-svelte-guides-cheat-sheet-ui-helpers-md).

# Lit

```ts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// my-editor.ts: attach callbacks where actions live (automatically uses user overrides)
@hotkey(appHotkeys['doc.save'])
save() {
  saveDocument()
}
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-lit-guides-app-hotkeys-md-6d116aa2.md#source-hotkeys-docs-framework-lit-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-lit-guides-custom-hotkeys-md-572b350d.md#source-hotkeys-docs-framework-lit-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-lit-guides-cheat-sheet-ui-helpers-md-a557e5c4.md#source-hotkeys-docs-framework-lit-guides-cheat-sheet-ui-helpers-md).

# Alpine

```ts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Provide once at startup, then register in any Alpine component
provideAppHotkeys(appHotkeys)
hotkeys.createHotkey(appHotkeys['doc.save'], () => saveDocument())
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-alpine-guides-app-hotkeys-md-06d36fd9.md#source-hotkeys-docs-framework-alpine-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-alpine-guides-custom-hotkeys-md-9eb32f97.md#source-hotkeys-docs-framework-alpine-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md-c2bc3613.md#source-hotkeys-docs-framework-alpine-guides-cheat-sheet-ui-helpers-md).

# Ember

```gts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// editor.gts: attach callbacks in templates (automatically uses user overrides)
export default class Editor extends Component {
  appHotkeys = useAppHotkeys(this)
  save = () => saveDocument()

  get saveHotkey() {
    return this.appHotkeys.value['doc.save']
  }

  <template>
    {{useHotkey this.saveHotkey this.save}}
  </template>
}
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-ember-guides-app-hotkeys-md-c66d9482.md#source-hotkeys-docs-framework-ember-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-ember-guides-custom-hotkeys-md-f16b83fd.md#source-hotkeys-docs-framework-ember-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-ember-guides-cheat-sheet-ui-helpers-md-5bcba5e0.md#source-hotkeys-docs-framework-ember-guides-cheat-sheet-ui-helpers-md).

# Octane

```tsx
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Editor.tsrx: attach callbacks where actions live (automatically uses user overrides)
function Editor() @{
  const hotkeys = useAppHotkeys()
  useHotkey(hotkeys['doc.save'], () => saveDocument())
}
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-octane-guides-app-hotkeys-md-ade4f49f.md#source-hotkeys-docs-framework-octane-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-octane-guides-custom-hotkeys-md-ce5d5493.md#source-hotkeys-docs-framework-octane-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-octane-guides-cheat-sheet-ui-helpers-md-3e802195.md#source-hotkeys-docs-framework-octane-guides-cheat-sheet-ui-helpers-md).

# Vanilla

```ts
// app-hotkeys.ts: declare IDs, defaults, and metadata once
export const appHotkeys = defineAppHotkeys({
  'doc.save': { hotkey: 'Mod+S', meta: { name: 'Save', group: 'Document' } },
  'nav.home': { hotkey: ['G', 'H'], meta: { name: 'Go home', group: 'Navigation' } },
})

// Publish one store so cheat sheets, settings screens, and devtools see every shortcut
export const { store: appHotkeysStore } = provideAppHotkeys(appHotkeys)

// editor.ts: attach callbacks where actions live
let saveHandle: HotkeyRegistrationHandle | undefined

function registerSave() {
  saveHandle?.unregister()
  // The effective hotkey: the user's custom hotkey, or the default
  const appHotkey = appHotkeysStore.appHotkeys['doc.save']
  saveHandle = appHotkey.hotkey
    ? getHotkeyManager().register(appHotkey.hotkey, () => saveDocument(), getAppHotkeyRegistrationOptions(appHotkey))
    : undefined
}

registerSave()
// Register again when the user rebinds a shortcut
appHotkeysStore.store.subscribe(registerSave)
```

See [App (Global) Hotkeys](./hotkeys-docs-framework-vanilla-guides-app-hotkeys-md-9e09c403.md#source-hotkeys-docs-framework-vanilla-guides-app-hotkeys-md), [Custom (User) Hotkeys](./hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md-8cd9e913.md#source-hotkeys-docs-framework-vanilla-guides-custom-hotkeys-md), and [Cheat Sheets & Command Palettes](./hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md-a6e026b9.md#source-hotkeys-docs-framework-vanilla-guides-cheat-sheet-ui-helpers-md).

<!-- ::end:framework -->
