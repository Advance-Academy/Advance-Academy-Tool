# Tech decisions (ADR-lite)

Short records of decisions that shape the rebuild. Newest first.

---

## TD-002 — Dependency versions: match the old repo

**Date:** 2026-06-29
**Status:** Accepted

**Decision:** Pin the same major versions as the existing (old) codebase:

- Next.js **16** (App Router)
- React **19**
- Tailwind CSS **v4**
- shadcn/ui + Radix UI
- TypeScript **5.7**
- Fastify **5** (backend, later stage)

**Why:** This is a *rebuild* that will port the same five features from the old
codebase. Matching versions means ported code behaves the same and we avoid
migration noise (Tailwind v3→v4 config differences, React 18→19 API changes,
Next 15→16 App Router differences). As of 2026-06 all of these have been stable
for 8–18 months.

**Trade-off / risk:** Next 16 + Tailwind v4 are relatively recent majors, so we
may hit the occasional edge case versus a longer-baked LTS line. Accepted because
parity with the source codebase outweighs it.

**How to change later:** Bumping/lowering a framework major *is* a real migration
(codemods + config rewrites), not a trivial flip. If we ever want to move off these
versions, do it as its own dedicated `infra/` PR, not bundled into feature work.

---

## TD-001 — Integration branch is `dev`, not `develop`

**Date:** 2026-06-29
**Status:** Accepted

**Decision:** Keep the existing `dev` branch as the integration/staging branch.
The original plan said `develop`; we use `dev` to avoid renaming the already-pushed
branch and its remote default.

**Why:** `dev` already existed and was tracked on the remote. Renaming would touch
the GitHub default branch and everyone's local clones for no real benefit.

**Impact:** Wherever docs/plans say `develop`, read `dev`. See
[branching-strategy.md](./branching-strategy.md).
