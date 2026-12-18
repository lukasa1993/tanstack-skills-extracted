# Choosing Valid Hotkeys — Why `Shift+/` is a type error

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-choosing-valid-hotkeys-md-f7920e31.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Why `Shift+/` is a type error

Suppose you want `?` to open a help dialog. On a US keyboard you press Shift and `/`, so it is tempting to write:

```ts
injectHotkey('Shift+/', () => this.openHelp()) // Type error
```

TypeScript rejects it. That can feel strict when the string looks obvious on a US keyboard, but the ambiguity shows up immediately on other layouts.

Hotkey strings name characters, and keyboards put `/` and `?` on different keys. On a German keyboard, `/` is `Shift+7` and `?` is `Shift+ß`. There, `'Shift+/'` has two competing meanings:

- You meant `?`, the character that US `Shift+/` produces (German `Shift+ß`).
- You literally meant "Shift and `/`", which is what German `Shift+7` produces when a user types a plain `/`.

If your app also binds `/` to search, a German user typing `/` triggers your help dialog instead of search because an exact `Shift` match ranks above `/`. Use `?` for Help so the two actions stay distinct.

When you mean the character, write the character:

```ts
import { Component } from '@angular/core'
import { injectHotkey } from '@tanstack/angular-hotkeys'

@Component({
  selector: 'app-help',
  template: `<button (click)="openHelp()">Help</button>`,
})
export class HelpComponent {
  constructor() {
    // Fires on whatever key types `?` on the user's keyboard
    injectHotkey('?', () => this.openHelp())
  }

  openHelp() {
    // ...
  }
}
```

`'?'` means the same thing everywhere: it fires on `Shift+/` on a US keyboard and `Shift+ß` on a German keyboard, and the matcher handles the `Shift` needed to type it.

### Why letters and digits keep `Shift`

`Shift` only changes a letter's case, never which letter it is, so `Shift+K` names the same key on every layout (`K` and `Shift+K` remain two distinct shortcuts).

Digits are safe because the matcher reads the digit row by position, so `Shift+1` always matches the `1` key even on French AZERTY (where that key types `&` unshifted).

Symbols have neither guarantee because every layout pairs different shifted symbols onto each punctuation key.

### What can follow `Shift`

After `Shift` (with or without other modifiers), TypeScript allows a letter, a digit, a named key (`Tab`, `Enter`), or a physical code (`[Slash]`). Any symbol after `Shift` is a type error:

```ts
injectHotkey('Shift+/', () => this.openHelp()) // Type error
injectHotkey('?', () => this.openHelp()) // OK
injectHotkey('Control+?', () => this.openHelp()) // OK (Control+Shift+/ on US)
injectHotkey('Mod+Shift+/', () => this.openHelp()) // Type error
injectHotkey('Mod+?', () => this.openHelp()) // OK
```

The same rule applies to letters from [registered keyboard layouts](./hotkeys-docs-framework-angular-guides-keyboard-layouts-md-864b9422.md#source-hotkeys-docs-framework-angular-guides-keyboard-layouts-md): `Shift+Ä` is valid, while `Shift+§` is a type error.

This check lives purely in the types. Strings loaded from saved user preferences (such as an existing `'Shift+/'`) still match at runtime so saved user shortcuts do not break.
