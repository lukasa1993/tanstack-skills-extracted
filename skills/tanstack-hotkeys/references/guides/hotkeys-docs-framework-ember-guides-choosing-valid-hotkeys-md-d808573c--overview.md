# Choosing Valid Hotkeys — Overview

[Guide and prerequisites](./hotkeys-docs-framework-ember-guides-choosing-valid-hotkeys-md-d808573c.md) · Release-matched documentation · `@tanstack/hotkeys@1.1.0`.

You write a hotkey on your keyboard, and your users press it on theirs. Their keyboard can have a different layout, operating system, and browser, and each of those can change what a keypress produces. A shortcut that feels natural on your machine can trigger the wrong action for a German user, or fail to fire at all on a Mac.

TanStack Hotkeys absorbs most layout and platform differences at runtime. A few it cannot, either because the string itself is ambiguous across layouts or because the browser or OS claims the key before your app sees it. This guide covers how to choose reliable shortcuts and why TypeScript and Glint reject certain spellings.
