# Branching strategy

We use a simple PR-based flow. **Nobody commits directly to `main` or `dev`.**
Every change lands through a Pull Request.

## Branches

| Branch | Purpose | Who merges in |
|---|---|---|
| `main` | Production-stable. Always deployable. | PRs from `dev` only (release) |
| `dev` | Integration / staging. The default base for day-to-day work. | PRs from `feature/*`, `infra/*`, `docs/*` |
| `feature/*` | A new feature or feature slice. | branched from `dev` |
| `infra/*` | DevOps, CI, tooling, config. | branched from `dev` |
| `docs/*` | Documentation-only changes. | branched from `dev` |

> Note: the integration branch is named **`dev`** (not `develop`). It already
> existed in the repo and we kept it. Everywhere the plan says `develop`, read `dev`.

## Naming

```
feature/<short-kebab-description>     e.g. feature/cv-optimizer-ui
infra/<short-kebab-description>       e.g. infra/stage-0-devops
docs/<short-kebab-description>        e.g. docs/api-reference
```

## Flow for any change

1. Sync `dev`:
   ```bash
   git checkout dev
   git pull origin dev
   ```
2. Branch off:
   ```bash
   git checkout -b feature/<name>
   ```
3. Commit in small, clear steps (see commit style below).
4. Push and open a PR **into `dev`**:
   ```bash
   git push -u origin feature/<name>
   ```
5. PR gets reviewed → merged into `dev`. Delete the branch after merge.
6. Release: when `dev` is stable, open a PR `dev → main`.

## Commit message style

```
feat: add CV optimizer upload form
fix: handle 401 from anthropic in dream-company route
refactor: move prompts out of service into lib
docs: add branching strategy
chore: add gitignore and env template
```

Prefixes: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `infra:`.
Keep the subject under ~70 chars. Body explains **why**, not what.
