# Intent Review — Overview

[Guide and prerequisites](./intent-docs-cli-intent-review-md-9cfadc0a.md) · Release-matched documentation · `@tanstack/intent@0.5.7`.

`intent maintainer review` shows which library skills and planning records need review after source changes. Completed reviews are remembered until their source or guidance changes again.

Earlier versions listed this command as `intent review`. That name still runs, so existing scripts and CI jobs keep working.

[`intent maintainer`](./intent-docs-cli-intent-maintainer-md-00f7d3ff.md#source-intent-docs-cli-intent-maintainer-md) documents the review options for recording outcomes: `--unchanged`, `--updated`, and `--interactive`. `intent maintainer check` combines review with registration, skill validation, distribution, and generated-file checks.

<!-- ::start:tabs variant="package-manager" mode="local-install" -->

```text
@tanstack/intent@latest maintainer review [dir] [--base <ref>] [--json] [--check] [--record <report.json>] [--github-review] [--package-label <label>]
```

<!-- ::end:tabs -->

For the normal coding-agent workflow, run [maintainer setup](./intent-docs-cli-intent-maintainer-md-00f7d3ff.md#source-intent-docs-cli-intent-maintainer-md) once. The installed guidance instructs the agent to review guidance and maintain the planning documents before handoff.
