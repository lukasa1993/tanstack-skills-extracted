# Formatting Display — Format a hotkey with alternates

[Guide and prerequisites](./hotkeys-docs-framework-preact-guides-formatting-display-md-817c4c0d.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Format a hotkey with alternates

A [hotkey object with alternates](./hotkeys-docs-framework-preact-guides-hotkeys-md-c4606a30.md#source-hotkeys-docs-framework-preact-guides-hotkeys-md) formats as its primary binding for the current platform (or the first alternate if the platform has no primary). Pass `alternatesSeparator` to display every binding:

```ts
import { hotkey } from '@tanstack/preact-hotkeys'

const search = hotkey({ default: 'Mod+K', alternates: ['/', ['G', 'S']] })

formatForDisplay(search, { platform: 'windows' }) // 'Ctrl+K'
formatForDisplay(search, { platform: 'windows', alternatesSeparator: ' or ' })
// 'Ctrl+K or / or G S'
```

With `parts: true`, the formatter returns keycaps for the primary binding only. To render separate keycap badges for each alternate, format the array returned by `resolveHotkeyAlternates(hotkey, platform)`.
