# Git Conventions

This project uses [Conventional Commits](https://www.conventionalcommits.org/). These rules
matter more than usual here. [semantic-release](https://semantic-release.gitbook.io/) reads every
commit message that lands on `main` to decide the next version number and to write `CHANGELOG.md`.
A badly formatted message means a missed release, a wrong version, or a confusing changelog.

## Commit message format

```
<type>(<optional scope>): <subject>

<optional body>

<optional footer(s)>
```

Examples from this repository:

```
feat: add `DonutChart` component
fix: remove redundant default value for `title` prop
fix: wire `GH_PAT` into checkout for semantic-release git push
docs: add full `README.md` with component documentation
chore: simplify release workflow for manual npm publishing
```

### Subject line

- Use the **imperative mood**: "add", "fix", "remove", not "added" or "fixes".
- Start with a **lowercase** letter and do **not** end with a period.
- Keep the whole header (type + scope + subject) to **72 characters or fewer**.
- Wrap code identifiers (components, props, files, env vars) in backticks:
  `` fix: handle empty `data` in `BarChart` ``.
- Describe **what changes for the user**, not how you got there ("fix pie chart with a single
  value", not "change arc math").

### Types

The release column is what semantic-release does with the current config (Angular preset,
default release rules).

| Type       | Use for                                                      | Release           |
| ---------- | ------------------------------------------------------------ | ----------------- |
| `feat`     | A new component, prop, or user-visible capability            | **minor** (1.x.0) |
| `fix`      | A bug fix in a component or in the published package         | **patch** (1.0.x) |
| `perf`     | A performance improvement with no API change                 | **patch**         |
| `refactor` | Code restructuring with no behaviour change                  | none              |
| `docs`     | README, CLAUDE.md, this file, code comments                  | none              |
| `test`     | Adding or changing tests                                     | none              |
| `build`    | Build tooling, `tsup`/`tsconfig` changes, dependencies       | none              |
| `ci`       | GitHub Actions workflows                                     | none              |
| `style`    | Formatting only (whitespace, quotes); no code change         | none              |
| `chore`    | Anything else that doesn't touch the shipped code            | none              |
| `revert`   | Reverting an earlier commit (`revert: feat: add X`)          | **patch**         |

Pick the type by **impact on the people who install the package**:

- A fix to the release workflow that doesn't change the published package is `ci` or `chore`, not
  `fix`. Using `fix` produces an empty patch release.
- A change to `package.json` fields that affects consumers (for example `exports` or `module`) is a
  `fix` or `feat`, because it changes the published package.

### Scope (optional)

Use the component name as the scope when a commit touches a single component. Omit it for changes
that span several components or the whole project.

```
fix(PieChart): draw a full circle when there is a single value
feat(DonutChart): add `centerLabel` prop
docs(README): document `RadialProgress` label
```

### Body (optional)

Separate the body from the header with a blank line and wrap it at about 72 characters. Explain
**why** the change is needed and anything a reviewer or a future maintainer wouldn't get from the
diff, such as the bug's cause, the trade-off taken, or follow-up work.

### Breaking changes

A breaking change (removing or renaming a prop or component, changing a default in a way that
alters existing charts, raising the React peer version) **must** have a `BREAKING CHANGE:` footer.
This is what triggers a **major** release:

```
feat(BarChart): accept data as `{ label, value }` objects

BREAKING CHANGE: `data` no longer accepts a plain `number[]`; pass
`labels` and values together as objects instead.
```

> The Angular preset used by `release.config.ts` does **not** recognize the `feat!:` shorthand on
> its own. Always include the `BREAKING CHANGE:` footer.

### Reserved messages

- `chore(release): x.y.z [skip ci]` is written by semantic-release. Don't write it yourself.
- Don't add `[skip ci]` to your own commits on `main`. It stops the release workflow from running.
- Don't make empty or placeholder commits (`fix: trigger release`) to force a release. If a release
  didn't happen, fix the cause (usually a mistyped commit type or a CI secret).

## One logical change per commit

Each commit should do one thing and leave the build passing (`npm run build`). Changelog entries
come from commits, so a commit that mixes a feature and an unrelated fix produces a misleading
changelog. Split the work instead:

```
fix(RadialProgress): render the `label` prop
fix(PieChart): draw a full circle when there is a single value
docs(README): note how charts handle empty data
```

Update the README props table in the **same commit** as the prop change it documents.

## Branches

Never commit directly to `main`. Create a branch named after the main type of the work, with a short
kebab-case description:

```
feat/add-radial-progress-component
fix/chart-rendering-bugs
docs/readme
chore/manual-npm-publish-setup
```

## Pull requests

- Open a PR from your branch into `main`. The PR title should itself follow the commit format
  (`feat: add LineChart component`).
- PRs are merged with a **merge commit** (the current practice). semantic-release then analyzes
  every commit from the branch, so **each commit** on the branch must follow these conventions.
  Clean up messages with a rebase before merging if needed.
- If a PR is **squash-merged** instead, only the squash commit's message is analyzed. Make sure it
  follows the format (GitHub uses the PR title by default).
- Make sure `npm run build` and `npx tsc --noEmit -p .` pass before requesting review.

## After merge

Merging to `main` triggers the Release workflow. It bumps the version, updates `CHANGELOG.md`, tags
the release and creates a GitHub release. Publishing to npm is a separate, manual step done by the
maintainer.
