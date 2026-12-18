# Provide Hotkeys And Scopes — Nested scopes win

[Guide and prerequisites](./hotkeys-docs-framework-angular-guides-provide-hotkeys-and-scopes-md-76a674a1.md) · Release-matched documentation · `@tanstack/hotkeys@1.0.1`.

## Nested scopes win

When two active scopes bind the same chord on the same target (or a sequence that completes in both), only the highest-precedence scope runs:

1. A nested scope beats its parent scopes.
2. Sibling scopes resolve by activation order, so the most recently activated scope wins.

```ts
@Component({
  selector: 'app-comment-box',
  providers: [provideHotkeys({ scope: 'comments' })],
  template: `<textarea></textarea>`,
})
export class CommentBoxComponent {
  constructor() {
    // Wins while live because 'comments' is nested inside 'document'
    injectHotkey('Mod+S', () => this.postComment())
  }
}

@Component({
  selector: 'app-document',
  providers: [provideHotkeys({ scope: 'document' })],
  imports: [CommentBoxComponent],
  template: `<app-comment-box />`,
})
export class DocumentViewComponent {
  constructor() {
    injectHotkey('Mod+S', () => this.saveDocument())
  }
}
```

When `CommentBoxComponent` is destroyed, `Mod+S` immediately returns to saving the document. Because registrations in different scopes do not collide, `conflictBehavior` never warns about them. Element-targeted hotkeys still fire before `document` hotkeys when focus is inside that element, as long as their scope is active.
