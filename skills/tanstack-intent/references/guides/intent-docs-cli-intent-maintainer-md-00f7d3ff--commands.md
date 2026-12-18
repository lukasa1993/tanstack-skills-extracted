# Intent Maintainer — Commands

[Guide and prerequisites](./intent-docs-cli-intent-maintainer-md-00f7d3ff.md) · Release-matched documentation · `@tanstack/intent@0.5.7`.

## Commands

| Command | What it does |
| --- | --- |
| `maintainer setup` | Register existing package skills, create missing planning records, and install repository guidance and CI. |
| `maintainer add <name>` | Create a skill skeleton or register an existing skill in the cumulative record. |
| [`maintainer meta [name]`](https://github.com/TanStack/intent/blob/ecfcc5a541873c5b0dd95413967cf4ead8f4167c/docs/cli/intent-meta) | List the bundled authoring procedures, or print one. |
| [`maintainer validate [dir]`](https://github.com/TanStack/intent/blob/ecfcc5a541873c5b0dd95413967cf4ead8f4167c/docs/cli/intent-validate) | Check skill structure, links, and code examples; `--fix` and `--patch` apply or propose mechanical repairs. |
| `maintainer remove <name>` | Retire a registered skill in the planning records without deleting its guidance. |
| `maintainer status` | Show authoring gaps, stale generated files, and pending source reviews. |
| `maintainer sync` | Align tree metadata, package publishing entries, plugin manifests, and consumer install commands. |
| `maintainer review` | Inspect Git changes and record review outcomes interactively or from an annotated JSON report. |
| `maintainer check` | Check skill structure, registration, generated metadata, and recorded reviews locally or in CI. |
| [`maintainer stale [dir]`](https://github.com/TanStack/intent/blob/ecfcc5a541873c5b0dd95413967cf4ead8f4167c/docs/cli/intent-stale) | Report version drift and other conservative staleness signals. |

The former `scaffold` command is removed. Use `maintainer setup` and `maintainer add` for file creation, and `maintainer meta generate-skill` for the authoring procedure.
