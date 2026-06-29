# Contributing to Decor Storefront

Thank you for investing your time in contributing to this project! Please read this guide before opening an issue or pull request.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Help](#getting-help)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Development Setup](#development-setup)
- [Branch Strategy](#branch-strategy)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)
- [Code Style](#code-style)
- [Testing](#testing)

---

## Code of Conduct

This project follows our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold it. Report unacceptable behaviour to the project maintainer.

---

## Getting Help

- **Bug or unexpected behaviour** → [Open a bug report](https://github.com/your-org/ecom-fr/issues/new?template=bug_report.md)
- **Feature idea** → [Open a feature request](https://github.com/your-org/ecom-fr/issues/new?template=feature_request.md)
- **General question** → [Start a discussion](https://github.com/your-org/ecom-fr/discussions)

---

## Reporting Bugs

Before submitting a bug:

1. Search [existing issues](https://github.com/your-org/ecom-fr/issues) — it may already be reported.
2. Reproduce it on the latest `main` branch.
3. Use the [bug report template](https://github.com/your-org/ecom-fr/issues/new?template=bug_report.md) and fill in every section.

**Include:**
- Steps to reproduce (minimal and exact)
- Expected vs. actual behaviour
- Screenshots or screen recordings where relevant
- Browser, OS, and Node.js version

---

## Suggesting Features

1. Check the [roadmap / open feature requests](https://github.com/your-org/ecom-fr/issues?q=label%3Aenhancement) first.
2. Use the [feature request template](https://github.com/your-org/ecom-fr/issues/new?template=feature_request.md).
3. Describe the **problem you are solving**, not just the solution.

---

## Development Setup

### 1. Fork and clone

```bash
git clone https://github.com/your-org/ecom-fr.git
cd ecom-fr
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
# Fill in all required values — see README.md > Environment Variables
```

### 4. Start the backend

Follow the setup in [`ecom-br`](https://github.com/your-org/ecom-br) and ensure the API is running on port 3001.

### 5. Start the dev server

```bash
npm run dev
# → http://localhost:3000
```

### 6. Verify your setup

- Homepage loads at `http://localhost:3000`
- Admin panel is accessible at `http://localhost:3000/admin` (requires a Staff or Admin account)
- TypeScript check passes: `npm run typecheck`
- Lint passes: `npm run lint`

---

## Branch Strategy

We use **trunk-based development** with short-lived feature branches off `main`.

| Branch pattern     | Purpose                                       |
|--------------------|-----------------------------------------------|
| `main`             | Production — always deployable                |
| `dev`              | Staging — integration branch before merging to `main` |
| `feat/<ticket>-short-description` | New feature                    |
| `fix/<ticket>-short-description`  | Bug fix                        |
| `chore/<description>`             | Non-functional change (deps, config, tooling) |
| `docs/<description>`              | Documentation only                |

**Rules:**
- Never commit directly to `main` or `dev`.
- Keep branches short-lived (ideally < 3 days).
- Rebase onto `dev` before opening a PR — do not merge `dev` into your branch.

```bash
git fetch origin
git rebase origin/dev
```

---

## Commit Messages

We follow the **[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)** specification.

### Format

```
<type>(<scope>): <short summary>

[optional body]

[optional footer(s)]
```

### Types

| Type       | When to use                                              |
|------------|----------------------------------------------------------|
| `feat`     | A new feature visible to users or admins                 |
| `fix`      | A bug fix                                                |
| `perf`     | A performance improvement                                |
| `refactor` | Code change that neither adds a feature nor fixes a bug  |
| `style`    | Formatting, whitespace — no logic change                 |
| `test`     | Adding or updating tests                                 |
| `docs`     | Documentation only                                       |
| `chore`    | Build process, dependency updates, config                |
| `ci`       | CI configuration changes                                 |

### Scopes (for this repo)

`storefront`, `admin`, `cart`, `checkout`, `auth`, `ui`, `deps`, `config`

### Examples

```
feat(storefront): add pinch-to-zoom on product gallery mobile
fix(cart): prevent quantity exceeding available stock
perf(storefront): lazy-load images below the fold on product listing
chore(deps): upgrade Next.js to 14.3.0
docs: update environment variable table in README
```

### Rules

- **Summary line ≤ 72 characters**, written in the imperative mood ("add", "fix", "update" — not "added", "fixed", "updating").
- **Breaking changes**: append `!` after the type/scope and add a `BREAKING CHANGE:` footer.
- Reference issues in the footer: `Closes #42`, `Fixes #17`.

---

## Pull Request Process

1. **Open an issue first** for non-trivial changes so the approach can be discussed before you invest time.
2. **One concern per PR** — avoid bundling unrelated changes.
3. **Fill in the PR template** completely — skipping sections delays review.
4. **Ensure CI passes** — the PR cannot be merged if any check is failing.
5. **Self-review your diff** before requesting a review — check for debug logs, commented-out code, and unrelated changes.
6. **Request review** from a maintainer. At least one approval is required to merge.
7. **Squash and merge** — the maintainer will squash commits to keep `main` history clean.

### PR Checklist (quick reference)

- [ ] Linked to an issue (`Closes #N`)
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run test` passes
- [ ] New UI changes tested in Chrome and Firefox
- [ ] Mobile viewport tested (320 px minimum)
- [ ] No hardcoded secrets or environment values
- [ ] CHANGELOG.md updated under `[Unreleased]`

---

## Code Style

We enforce style automatically — just write code and let the tools handle it.

| Tool       | Config file           | Run                   |
|------------|-----------------------|-----------------------|
| ESLint     | `.eslintrc.json`      | `npm run lint`        |
| Prettier   | `.prettierrc`         | `npm run format`      |
| TypeScript | `tsconfig.json`       | `npm run typecheck`   |

**Key conventions:**
- `const` by default; `let` only when reassignment is needed.
- Named exports over default exports (except for Next.js page files).
- Co-locate component styles with the component — no global CSS except in `globals.css`.
- No `any` — use `unknown` and narrow, or define a proper type.
- Props interfaces named `<ComponentName>Props`.

---

## Testing

```bash
npm run test           # Run all tests
npm run test -- --watch  # Watch mode during development
```

- Place test files adjacent to the module being tested: `ProductCard.test.tsx` next to `ProductCard.tsx`.
- Use **React Testing Library** for component tests — test behaviour, not implementation.
- Mock external API calls at the network layer (MSW), not by mocking modules.
- Write at least one test for every bug fix to prevent regression.
