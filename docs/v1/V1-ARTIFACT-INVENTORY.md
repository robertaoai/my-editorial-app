# V1 Artifact Inventory — What Must Exist

**Date:** 2026-08-18 · **last corrected 2026-08-21** (`D-71`)
**Status:** Planning, plus **Stages A–C built** — the build guardrail was lifted for the verification apparatus only (`D-70`) and reinstated. Feature code remains unauthorized.
**Purpose:** Every file the v1 plan assumes will exist, its phase, and whether it exists today. Verified by direct filesystem check, not by reading the plan.
**Companions:** `V1-DECISION-REGISTER.md` (approvals), `V1-BUILD-SPEC.md` (sequence).

---

## 1. Verified current state

> **Propagation scope (`D-54`).** This document answers *"what must exist."* A decision reaches it **only when it creates or retires a file.** Register-governance findings — `G55` and `G56` (index and solve-sequence drift), `D-54` itself — change no artifact and are **recorded here as not affected**, not omitted by oversight. `G33b` reaches this document through `D-52`, which is cited on every `SPECS` row below.

| Artifact | Referenced by | Exists |
|---|---|---|
| `docs/governance/factory-route-operation-crosswalk.md` | `D-173`, `D-176`, `D-178`, `docs/handoff/B-068-*.md` `F4` | ✅ **Created 2026-08-31, route-operation join decided 2026-09-01 (`D-176`), row corrected 2026-09-02 (`D-178`).** Route master (Sheet 1, all 7 rows `VERIFIED`) and operation master (Sheet 2, 8 rows — 2 `VERIFIED`, 6 `UNVERIFIED`) from both attached CSVs. §3's join is **no longer empty** — `D-176` decided all 43 route-operation applicability rows plus per-operation sequencing (§3.2). §4's conservative operation-shape placeholders (multiple `R`, `OP-DRAFT`'s unknown `A`, undecomposed milestones) are **confirmed as a standing disposition**, not pending — they remain build-readiness holds (`D-177`, `B068-R40`), not open Chief Editor decisions. Reconciles, does not import, the CSVs |
| `scripts/checks/retention-policy-coupling.mjs` | `D-134`, `D-135`, `B-040` §6 | ✅ **Created 2026-08-25.** `C-14` check — `RET-EDITORIAL` coupled across the four tiers that cite it (Alpha Portfolio, Business Case, Blueprint, `Modular_PRD`): version agreement, no `CHIEF-EDITOR-DECISION-REQUIRED` placeholder beside a closed claim, "archive" never directly equated with delete/dispose, no numeric period copied without a citation, queue cleanup never called archival, `0002`/Build Spec never gates on `C-32`, `AC-12a` cites its creating decision, and the reuse-eligibility/archival-absence surfaces stay independently sourced. Reads structure, not legal correctness — the same `C-22` limit named everywhere else. Two false positives caught and fixed on its own first runs: a proximity-only "archive"/"dispose" match, and a numeric-period scan that flagged unrelated scoring-formula day-counts |
| `scripts/checks/text-integrity.mjs` | `D-297`, `B-140` | ✅ **Created 2026-09-27.** `C-14` check — every tracked or untracked markdown file carries no control character (a carriage return is legal only as part of CRLF) and no drive path in a code span that lost its separator. `docs/handoff/` is exempt from the path rule only, because an entry may quote the corrupted rendering as evidence. Exists because `B-140`'s defect **recurred after a manual repair** — `D-290`, `D-292` and `D-295` each wrote a corrupted kit path into `SV-002` with every check green. Runs in CI |
| `scripts/checks/rule-budget.mjs` | `D-324`, `D-337` | ✅ **Created 2026-09-29.** `C-14` check replacing `shared-core-hash.mjs`: `AGENTS.md` within the 5,400-character working ceiling and under 24,000 bytes, `CLAUDE.md` under 300 lines, `GEMINI.md` under 24,000 bytes; `CLAUDE.md` carries a resolving `@AGENTS.md` import (a missing one fails silently, `D-327`); one copy of the core; no HTML comment; no live lane-state row. Runs in CI |
| `scripts/checks/shared-core-hash.mjs` | `G67`; retired `D-337` | 🗑️ **Retired 2026-09-29.** Parity of three copies proved the files agreed, not that any tool received them (`D-318`); there is now one copy |
| `GEMINI.md` | `D-324`, `D-337` | ✅ **Created 2026-09-29.** Lane C's rule file, injected by both Antigravity surfaces for every model measured (`D-325`, `D-328`, `D-331`); holds only Lane C's rules |
| `.agents/rules/graphify.md` | `D-75`; retired `D-337` | 🗑️ **Retired 2026-09-29.** Its Lane C tail moved verbatim to `GEMINI.md`; its shared lines are duplicates of the original `AGENTS.md`, kept in the reference; four frontmatter lines retired (`D-336` ledger) |
| `docs/governance/agent-rules-reference.md` | `D-324`, `D-337` | ✅ **Created 2026-09-29.** The original `AGENTS.md` (at `c06ddc3`) word for word, on demand; no tool loads it automatically |
| `docs/graph-fragments/frag141.json` | `D-337` — curated node for the reference file | ✅ **Created 2026-09-29** |
| `scripts/fixtures/` | `D-106`, `G80`, `D-113` `G83`/`G84`, `D-117` **`G91`**, `D-119` **`G93`**, `D-134` retention-policy-coupling suite, `D-139` bounded transient-lock retry, `D-297` text-integrity suite, `D-337` rule-budget suite | ✅ **Created 2026-08-24.** The negative fixtures, `bun run fixtures`. **The suite and fixture counts are NOT restated here** — this row carried *"six suites, thirty fixtures"* and was stale within a day, which is `G75`/`C-21`'s drift mechanism in the file that lists artifacts. **The runner prints both.** **Fourteen claims of "negative-tested N ways" existed with no fixture in the repository**, and §6.4d told the reader to run one from a session scratchpad. Positive control per suite; asserts the intended **finding**, not merely a failure; `expectDetail` asserts a check's summary line (`G83`); runs in a disposable git worktree pinned to `HEAD`, never writes the caller's checkout, recovers a dead run's leftovers and names any path a restore missed (`D-397`; it used to refuse a dirty tree). **Lane-agnostic since `G91`** — every lane-state mutation used to name a lane letter, so the suite would have broken silently at the first Sprint boundary. **Count-agnostic since `G93`** — the detail-line fixtures asserted absolute literals and went stale as the channel grew; they now derive the baseline and assert `base` and `base + 1`. **Both are one rule: a fixture asserts a relationship, never a live value** |
| `scripts/lane-gate.mjs` | `D-88`, `D-105`, `G79` | ✅ **Created 2026-08-21, corrected 2026-08-24.** The commit-msg gate. It accepted `Lane-Crossing:` anywhere in the body while **git parses only the last paragraph as trailers** — so every declaration since installation was invisible to `git log --format='%(trailers)'`, three of three including the commit that installed it. Now asks `git interpret-trailers --parse`. Negative-tested three ways |
| `scripts/checks/channel-docs.mjs` | `D-104`, `G78` | ✅ **Created 2026-08-24.** `C-14` check 16 — `docs/handoff/README.md` and `TEMPLATE.md` coupled to the check sources in **both directions**: resolution vocabulary, declared-versus-read fields, and no prose tallies. **These two files were the only part of the channel nothing read**, and the README had drifted three decisions behind the entries it governs. **Widened by `D-105`:** the document set is **derived by glob**, not listed — it had hard-coded two names while two work orders sat unread, one of them containing `F29` |
| `scripts/checks/lane-state.mjs` | `D-103` | ✅ **Created 2026-08-24, enforcement inverted 2026-08-29 (`D-156`).** `C-14` check 15 — **the lane lock as a state machine**, originally `D-108` (raised as `B-033`): one `Active` with the rest `Blocked`, or none `Active` with the rest `Eligible`. **`D-156` corrected this**: zero `Active` now fails, `Eligible` beside `Active` no longer fails, more than one `Eligible` newly fails. **The four-state model had never been exercised**: Lane A was `Active` from the moment the table was written, so the invariant held by inertia. The first Sprint-boundary handover is two edits, and a half-applied one — two `Active` rows, or none — was invisible to every other check. Negative-tested six ways, fixtures inverted under `D-156` |
| `docs/LANE-B-WORK-ORDER.md` | `D-103` | ✅ **Created 2026-08-24.** Lane B's work order. `C-26` lived in the register, which `D-86` says Lane B does not read — **`B-011`'s parent defect one pass later.** Same arrangement `.github/WORKFLOWS-SPEC.md` uses for Lane C |
| `scripts/checks/handoff-fields.mjs` | `D-102`, `B-017` | ✅ **Created 2026-08-24.** The channel's **one** metadata parser and phase-register reader. Both checks wrote the field pattern with `s*`, which matches a **newline**, so a blank field captured the NEXT metadata line — three entries shipped with blank `Kind` and check 10 reported PASS. Line-bounded, single copy, reproduced before and after |
| `scripts/checks/sync-docs-uniqueness.mjs` | `D-102`, `B-014`, `B-018` | ✅ **Created 2026-08-24.** `C-14` check 14 — exactly one `sync-docs` runbook, tracked **or untracked**, and its triple must name `CLAUDE.md`. **Its first version was a false green three ways and its rewrite a fourth**, caught by its own fixture: `git ls-files --cached` reports the index, so it passed with the canonical file deleted |
| `scripts/checks/closure-readiness.mjs` | `D-101`, `B-011` | ✅ **Created 2026-08-24.** `C-14` check 13 — **response is not closure.** Derives the closure matrix from the handoff entries; **silent until a phase claims closure**, then fails on any entry that is merely `Open` or `Answered`. Negative-tested. **No second backlog file** (`B-011` repair 6) |
| `docs/modules/M-POC-REQUIREMENTS.md` | `D-99`, `Modular_PRD` §0.6.2 | ✅ **Created 2026-08-22.** The `M-POC` feature group an `Fn_Spec` must anchor to. **Own ID namespace** so no `M-MVP` identifier is reused. **`NG-03` untouched** — payment is an operating activity outside the application |
| `docs/modules/M-MVP-REQUIREMENTS.md` | `D-203`, `Modular_PRD` §0.6.1 | ✅ **Created 2026-09-08.** Module tracking for `M-MVP` — identity, status, freeze state and links, mirroring `M-POC`. **No prose was moved:** four checks read `docs/Modular_PRD.md` and `decision-status` reads §10 and §5.1 **positionally**, so relocation is a separate act with its own before/after measurement — carried as **`C-36`**. **Row added 2026-09-08 (`D-208`): `D-203` claimed this inventory entry with a ✅ and never wrote it, and `tier-sweep` passed because it verifies a claim ARRIVED, not that it is true (`G65`).** |
| `docs/fn-specs/FN-POC-ENGAGEMENT-01-13.md` | `D-99`, `PR-01`–`PR-13` | ✅ **Created 2026-08-22.** `M-POC` engagement behaviour. **`SPECS` candidate list deliberately empty** — the next tier is blocked by a decision, not an omission |
| `docs/v1/V1-PHASE-CLOSURE.md` | `D-93`, `D-94` | ✅ **Created 2026-08-21, extended 2026-08-22.** Phase closure conditions, the Phase 1 artifact manifest (§5A), the phase-start rule (§5B), the critic pass and the Judge record. **The Judge deferred the first submission because §5A did not exist** |
| `scripts/checks/config-coupling.mjs` | `C-17`, `D-95`, `B-007` | ✅ **Created 2026-08-22.** `C-14` check 12 — the `CONFIG_LOG.md` ↔ `lib/config/` coupling, failing in **both** directions. **`C-17` said install it in the pass that landed `build-config.ts`; that pass happened and it was not installed.** Found 13 unimplemented authoritative rows and 2 `CONFIG_LOG.md` defects on its first run |
| `scripts/checks/phase-manifest.mjs` | `D-94`, `D-95` | ✅ **Created 2026-08-22.** `C-14` check 11 — every manifest path exists and is tracked. **Negative-tested four ways**; a scope exclusion deliberately does not fire on presence |
| `.agents/skills/sync-docs/SKILL.md` | `B-005` | ❌ **Removed 2026-08-22.** A divergent Codex-adapted duplicate of the tracked skill. Two copies of one procedure is the drift mechanism, and `D-54` propagation is Lane A work Lane B never performs (`D-86`) |
| `.github/WORKFLOWS-SPEC.md` | `D-92`, `D-84` | ✅ **Created 2026-08-21.** Lane C's work order — the surface it owns, what Lane A guarantees CI can call, the SKIP contract, and two queued items. **`.github/` minus workflows is Lane A's**, so the spec sits one directory above what it governs |
| `docs/v1/drafts/README.md` | `D-91`, `G27`, `D-17` | ✅ **Created 2026-08-21.** The hold location for migrations that must not be applied. **The path was asserted in `D-68`'s rationale and never decided**; `D-91` records it. ~~`0002_three_lines.sql.draft` is **not yet written** — `G64`/`Q11` gate it.~~ **Corrected 2026-09-25 (`D-265`):** superseded — no draft will be written; the delivered candidate is `supabase/migrations/0002_s1_editorial_schema.sql` |
| `docs/handoff/README.md` | `D-90`, `D-75` | ✅ **Created 2026-08-21.** The handoff location `D-75` required and never named. **Unmapped by design** — Lane B raises, Lane A answers. |
| `docs/handoff/TEMPLATE.md` | `D-90` | ✅ **Created 2026-08-21.** Entry template. One file per item, not a shared log — a log would mix append-only content with current-value status (`G63`). |
| `docs/handoff/artifacts/B-119/` | `D-251`, `B-119` | ✅ **Created 2026-09-21 by Lane B; listed here by Lane A.** Evidence attachments for one handoff entry, **not entries**: a read-only preflight, a read-only aggregate assessment and a manual-run receipt. One directory per entry; unmapped like the channel. Not read by `handoff-response` and excluded from `graph-coverage` as `docs/handoff/`. **Current versions are named in `B-119`'s ledger, not here**, because a version bump would otherwise leave this row stale. The first submitted versions are history only and are not accepted for execution |
| `docs/v1/V1-B071-CORRECTIVE-PLAN.md` | `B-071` | ✅ **Created 2026-09-02.** Draft implementation plan for `B-071`'s T5/T6 ontology correction, under independent review. **Artifact creation itself is applied** (this row); the *proposal content* (the `D-182` decision, ontology relabel, propagation) remains unapplied until Gate A (`B071-R23`). Supports one correction, not a standing tracker — retire or mark historical, never delete, once `D-182` is recorded and propagated (`B071-R8`). |
| `scripts/checks/handoff-response.mjs` | `D-90`, `G74` | ✅ **Created 2026-08-21.** `C-14` check 10 — fails on an open entry with no Lane A disposition. Does **not** fail on acknowledged-but-open; a queue is healthy. |
| `.githooks/commit-msg` | `D-88`, `D-82` | ✅ **Created 2026-08-21.** Lane-crossing gate. **Tracked, not in `.git/hooks/`** — an uncommitted hook protects nobody. Activate with `bun run hooks:install`. |
| `scripts/lane-gate.mjs` | `D-88` | ✅ **Created 2026-08-21.** The gate behind the hook. Imports `classify` from `lane-boundary.mjs` so gate and check cannot disagree. Requires a `Lane-Crossing:` trailer; does not forbid. |
| `scripts/checks/source-sweep.mjs` | `D-87`, `G70` | ✅ **Created 2026-08-21.** `C-14` check 9 — the inverse of the tier sweep: did a governing document reach its derived tiers. Skips on a shallow clone. |
| `scripts/checks/lane-boundary.mjs` | `D-83`, `G69` | ✅ **Created 2026-08-21.** `C-14` check 8 — makes `D-75` lane crossings visible. Detects the shape of a crossing, never the permission. |
| `scripts/checks/governed-intent.mjs` | `D-231` | ✅ **Created 2026-09-15.** The shared governed-intent exclusion matcher `graph-coverage.mjs` and `docs-drift.mjs` both import, plus a pure `classifyChangedPaths()` fixtures assert directly. Replaces two independent, previously disagreeing exclusion lists with one — `docs/handoff/**` and `docs/.graphify/**` excluded from both curated-graph coverage and staleness detection. `docs-drift.mjs`'s own `getChangedPaths()` — corrected by `B-109` to call Git via an argument array, never a shell string — lives beside it rather than in this new file, since the shared concern is *what* is excluded, not *how* Git is invoked. **Extended 2026-09-20 (`D-246`):** adds the exact coverage-only manifest (coverage only; `docs-drift` keeps the base matcher), the pure exact-source-path coverage and reverse-reference functions, and their fixtures in `scripts/fixtures/suites.mjs`. `graph-coverage.mjs` is rewritten to use them; `docs/graph-fragments/missing.js` is retained unedited as a reference tool and is no longer the evidence. No file created or retired. |
| `scripts/graphify/guarded-rebuild.mjs` | `D-418`, `B-050` | ✅ **Created 2026-10-05 (stage F1 only).** Pure validators for the guarded Graphify procedure: canonical path validation, containment against the live target, raw-null lifecycle refusal and transaction-journal detection. Running it directly refuses; generation, publication and recovery (F2/F3) are not authorized. Not prevention, and not B-050 closure. |
| `scripts/fixtures/graphify-guard.test.mjs` | `D-418`, `B-050` | ✅ **Created 2026-10-05.** The F1 intended-case proof (`bun test`): Lane B's path counterexamples and controls, containment, raw-null refusal, the journal-before-skip order in `docs-drift`, and the entry-point refusal. It runs in a temp directory and never writes to the live state. |
| `docs/graph-fragments/prune-stale-symbols.js` | `D-421`, `B-050` | ✅ **Created 2026-10-05.** A sync step that retires generated code nodes absent from a from-empty extraction of the same commit and not declared by any fragment, with their links. It lists each retired id, refuses fragment-declared code nodes, and refuses a fresh extraction of a different commit. Runs after `hook-rebuild`, before the docs-layer restore. |
| `docs/graph-fragments/prune-stale-symbols.test.mjs` | `D-421` | ✅ **Created 2026-10-05.** Proof that the prune retires only qualifying nodes and links, refuses a fragment-declared code node, and is a no-op when nothing qualifies. |
| `.claude/skills/sync-docs/SKILL.md` | `D-80`, `D-94`, `B-005` | ✅ **Created 2026-08-21, corrected 2026-08-22.** Encodes the `D-54` propagation procedure. **Lane A only** — Claude Code loads `.claude/skills/`; Codex and Antigravity do not. **It carried `D-75`'s pre-`D-84` lane map and obsolete check tallies for days** — *the procedure that teaches propagation was never propagated to.* Now **cites** the shared core's lane map instead of restating it |
| `lib/config/build-config.ts` | S0 | ✅ **Exists since `43c51ce`, complete.** *This row read ❌ for the whole of `D-94` (`B-006` item 2) — the inventory asserted a file absent that had been committed, and no check compares a row's mark against the filesystem.* **Corrected 2026-08-30 (`D-161`, closing `B-061`)** — the row previously read "incomplete: route constants and canonical flag set not yet implemented," which was itself stale: `EDITORIAL_ROUTE`, `POC_ROUTE` and every `CONFIG_LOG.md` §6–§7 row are implemented, and `config-coupling` is green (50 authoritative rows, 54 declarations) |
| `lib/config/flags.ts` | S0 | ✅ **Exists since `43c51ce` alongside `build-config.ts`, corrected 2026-08-30 (`D-161`, closing `B-061`).** This row previously read "genuinely absent," true when written (`B-002` — a placeholder would have falsely implied undecided flags), but the file was created with S0 and the claim was never updated |
| `docs/DECISION_LOG.md` | S0, and every provisional value's traceability | ✅ **Created 2026-08-21** (`D-91`). The ratification ledger — **not a second register**; it cites `V1-DECISION-REGISTER.md`, never restates it. §3 is empty, and **the emptiness is the finding**: `OD1`–`OD3` have never been ratified |
| `docs/CONFIG_LOG.md` | S0, `§10` config-vs-fixed rule | ✅ **Created 2026-08-21** (`D-91`). Every configurable value with its source citation and OD dependency. **Lane A owns the content**; Lane B implements the rows in `lib/config/build-config.ts` |
| `supabase/migrations/0002_s1_editorial_schema.sql` | **S1 apply — not an S0 artifact** (`D-93`, raised as `B-001`) | ✅ **Written and applied, corrected 2026-08-30 (`D-161`, closing `B-061`).** `G64`/`Q11` no longer gate it — both resolved (`D-112`, `D-111`), `C-30` closed with `0002`'s authorization unconditional (`D-114`), and Lane B wrote and applied it during `LB-S1-02`. `C-33`'s PostgreSQL trigger test passes; local-PostgreSQL unit-tested, live Supabase anon-key behaviour unverified under `DEP-05` |
| `docs/specs/SPECS-VERIFICATION-APPARATUS.md` | `D-56` — `R3` specification, Project Scope ⚙ | ✅ |
| Test runner + `__tests__/` | `R3`, `NFR-04` | ✅ **installed 2026-08-21** (`D-70`) — `__tests__/smoke.test.ts`, `bun test`, `.github/workflows/ci.yml`. All six `R3` DoD conditions met |
| `.github/workflows/` CI | `R3`, `TC6` | ✅ **installed 2026-08-21** (`D-70`) — `ci.yml` runs install, typecheck, lint, test and `bun run check` as separate steps; **green on a real run**. *Row corrected by `D-71` — it read "not installed" for a day while `D-70` sat in three other rows of this table (`G65`).* |
| `bun.lockb` | `G59` → `D-64` — CI reproducibility | ✅ **`--frozen-lockfile` resolves completely and is verified in CI.** *No package count is recorded here (`G75`, `C-21`, `D-94`): this cell said "413" until `D-71` corrected it to "415", and `D-94` removed `stripe`. **A tally that has already drifted twice is the drift mechanism, not a fact.** `bun install` prints the number.* |
| Local dev stack | **`D-120`**, `C-33`, `DEP-05` | ✅ **provisioned 2026-08-25.** `supabase` CLI as a devDependency (verified `2.115.0`), plus `db:start` / `db:stop` / `db:reset` wrappers so Lane B calls a stable name rather than a binary path, and `.gitignore` entries for `supabase/.temp/` and `supabase/.branches/`. **`supabase/migrations/` and `supabase/config.toml` stay TRACKED** — the migrations are the artifact, the config is the contract, and only the CLI's scratch state is ignored. **The dev database is DISPOSABLE and separate from `main`/production**; `DEP-05` withholds hosted credentials only, which a local stack does not use. **`supabase init` is Lane B's act** — `supabase/` is its surface, so Lane A supplies the tool and does not run it (`D-86`) |
| `docs/specs/ux/` route specification | `G10` → `D-59`, `D-34` — `/editorial` and `/request-brief` | ❌ **Route spec not written.** *Directory status superseded 2026-09-27: `docs/specs/ux/` exists (row `UX-MULTI-LANE-AI-GOVERNANCE.md`, `D-271`); this `/editorial`, `/request-brief` route UX is still absent (`D-438`).* *Earlier, 2026-08-30 (`D-161`, closing `B-061`): the directory did not exist at that time; the prior "exists, empty" claim was wrong.* Whether a stack-specific UX spec is required before S2's blind-review/reveal implementation is undecided; not resolved by this correction |
| `eslint.config.mjs` | `G62`b → `D-66` — flat config, `next/core-web-vitals` | ✅ **created 2026-08-21** (`D-70`) — 27 files, 0 errors, 0 warnings; no dependency added |
| Concurrent-edit detection check | `C-14`/`G11` — `D-58`, ships with `R3` | ✅ **installed 2026-08-21** (`D-70`), extended repeatedly since — by `D-72`, `D-73`, `D-83`, `D-87`, `D-90`, `D-92` and `D-94` — `scripts/check-consistency.mjs`. **No count is recorded here (`G75`, `C-21`, `D-94`)**; this cell said "six checks, five in CI" long after both were wrong, and `bun run check` prints the total. **What determines CI coverage is what a check reads**: `graph-coverage` and `docs-drift` need gitignored `.graphify/`; `source-sweep` and `terminal-return` need full history — those SKIP in a default CI checkout and the rest run. Caught a real `G58`-class defect on its first strict run. This row covers every check that `check-consistency.mjs` runs; some checks also have their own row, and the aggregate row is the rule (`G75`, `C-21`). |
| BCP observability surface | `C-13` on `D-57`; `FR-14`/`US-14`/`AC-21`, S3 | ❌ **unbuilt** — `G60` closed 2026-08-20 (`D-62`), so the **requirement now exists**; the surface does not |
| P0-EVR project charter | `G7a`, T3 | ❌ |
| P0-EVR PRD | `G7`, T3 | ❌ |
| 14 manual PoC templates | Board proposal Phase EB-1 | ❌ |
| `supabase/migrations/0001_init.sql` | applied baseline | ✅ **never edit** |
| `lib/stripe/`, `lib/supabase/` | — | ✅ *(Stripe removed in S0 per `X8`)* |
| `docs/fn-specs/FN-GATES-01-05.md` | `G33a`, `FR-01`–`FR-05` | ✅ |
| `docs/fn-specs/FN-PUBLICATION-09-10-13.md` | `G33a`, `FR-09`/`FR-10`/`FR-13` | ✅ |
| `docs/fn-specs/FN-AUDIT-VISIBILITY-07-08.md` | `G33a`, `FR-07`/`FR-08` | ✅ |
| `docs/fn-specs/FN-EXCEPTIONS-06-11-12.md` | `G33a`, `FR-06`/`FR-11`/`FR-12` | ✅ |
| `docs/specs/SPECS-TRANSITION-ENFORCEMENT.md` | `D-52`/`D-53` — **S1 precondition** | ✅ |
| `docs/fn-specs/FN-MULTI-LANE-AI-GOVERNANCE.md` | `D-271` — global Project scope `AIG-01`–`AIG-06`; platform-independent behaviour | ✅ **Created 2026-09-27** |
| `docs/specs/SPECS-MULTI-LANE-AI-GOVERNANCE.md` | `D-271` — selected platforms, loader surfaces, measurement channels | ✅ **Created 2026-09-27** |
| `docs/specs/ux/UX-MULTI-LANE-AI-GOVERNANCE.md` | `D-271` — platform interaction; **first file in `docs/specs/ux/`**, which it creates. The separate `/editorial` route UX row above stays ❌ | ✅ **Created 2026-09-27** |
| `docs/specs/SPECS-BOARD-QUERY.md` | `D-52`, S3 | ❌ |
| `docs/specs/SPECS-PUBLICATION.md` | `D-52`, S4 *(five components)* | ✅ **Created 2026-08-28 (`D-143`).** Two of the five: publish path (Edge Function) and retry scheduler (`pg_cron`). **Three remain unwritten**: credential isolation (`NFR-07`/`SEC-02`), the `TC1` privileged-write-path amendment, and `TR-DM-03`'s schema shape — the last already substantially answered by `0002_s1_editorial_schema.sql`, not restated here |
| `docs/specs/SPECS-EXCEPTIONS.md` | `D-52`, S5 | ❌ |
| `docs/graph-fragments/` | `G51` — curated graph layer, rebuild source | ✅ |
| `X3` eight-row state backfill mapping | `G57` → `D-55`, S1 input | ✅ *(as data in `V1-DECISION-REGISTER.md` §5.14p — no separate file; a second copy would be a restatement, `D-54`)* |
| `docs/v1/work-packets/SETUP-SPIKE-000/S2.md` | `D-240` — sprint MMF checklist | ✅ **Created 2026-09-17** |
| `docs/v1/work-packets/SETUP-SPIKE-000/S3.md` | `D-240` — sprint MMF checklist | ✅ **Created 2026-09-17** |
| `docs/v1/work-packets/SETUP-SPIKE-000/S4.md` | `D-240` — sprint MMF checklist | ✅ **Created 2026-09-17** |
| `docs/v1/work-packets/V1/V1-SM07.md` | `D-240` — MMF checklist, `MMF-V1-CORE`; moved from `V1-SM05.md` by `D-479` item 6 | ✅ **Created 2026-09-17**; moved 2026-11-29 |
| `docs/v1/work-packets/V1/V1-SM05.md` | `D-479` item 12: MMF checklist, `MMF-V1-PIPELINE` | ✅ **Created 2026-11-29** |
| `docs/v1/work-packets/V1/V1-SM06.md` | `D-240` — MMF checklist; re-scoped to `MMF-V1-PUBLISH` by `D-479` item 6 (`MMF-V1-USABLE` retired) | ✅ **Created 2026-09-17**; re-scoped 2026-11-29 |
| `docs/v1/work-packets/V1/V1-SM08.md` | `D-479` item 6 — planned enabler work packet for `ENB-V1-RELEASE`; receives `SM06-P3-01`–`06` (item 8) | ⏳ **Planned — not created** |
| `docs/v1/work-packets/V1/V1-SM09.md` | `D-479` item 6 — planned IP iteration work packet (no MMF, no feature DoD) | ⏳ **Planned — not created** |
| `supabase/migrations/` — new migration replacing the current-order executor rows of `0002`'s `allowed_transitions` | `D-479` item 5 — Lane B work, named by the `V1-SM05` work order; `0001` and `0002` are not edited | ⏳ **Planned — not created** |
| `docs/v1/V1-INTENT-INDEX.md` | `D-479` item 9 — V1 read-first navigation map; grants no build authority | ✅ **Created 2026-11-30** |
| `docs/graph-fragments/restore-docs-layer.js` | `D-246` — replays docs-layer nodes by id from a dated graph backup after a rebuild dropped them; overwrites nothing | ✅ **Created 2026-09-20** |
| `docs/graph-fragments/frag137.json` | `D-246` — curated nodes for documents and decisions created after the last backup (work packets, SPECS index files, `D-242`–`D-246`) | ✅ **Created 2026-09-20** |
| `docs/graph-fragments/frag138.json` | `D-247`–`D-251` — curated nodes for the five decisions, and corrected descriptions for `FR-09`, `FR-10` and `D-244` | ✅ **Created 2026-09-21** |
| `.github/PULL_REQUEST_TEMPLATE/v1-mmf.md` | `D-245` — reusable one-MMF pull-request template; selects nothing, grants no authority | ✅ **Created 2026-09-20** |
| `.github/ISSUE_TEMPLATE/v1-mmf.md` | `D-259` — post-DoR Issue template for one V1 MMF; records a complete DoR, never creates one (`D-254`); grants no authority | ✅ **Created 2026-09-24** |
| `scripts/jev/lib.mjs`, `scripts/jev/jev.mjs`, `scripts/jev/selftest.mjs` | `D-259` — Jev System One, two-checkpoint evidence evaluator (`SPECS-VERIFICATION-APPARATUS.md` §18.2); outside `bun run check`; `bun run jev` / `bun run jev:selftest` | ✅ **Created 2026-09-24.** Self-test runs in throwaway temp repositories; every negative fixture fires its named rule |
| `scripts/jev/manifests/V1-SM07.json` | `D-259` — `V1-SM07` (formerly `V1-SM05`) scope manifest: DoR rows and row-hash-pinned behaviours; moved by `D-479` item 6 on 2026-11-29 | ✅ **Created 2026-09-24**; re-pinned by `D-260` to the Option A scope (held `T5`/`T6` rows out, `FN-GATES` §4.4 scenarios in) |
| `docs/v1/work-packets/V1/receipts/` | `D-259` — Jev readiness receipts for V1 packets; evidence only | ✅ **Created 2026-09-24** with `V1-SM05-jev-readiness.json` — first receipt `fail` (the `AC-05a`/`AC-06a` scope finding, kept in git history at `e805fb9`); **replaced 2026-09-24 by a passing receipt after `D-260`**, same path |
| `docs/handoff/artifacts/B-131/System_Encyclopedia_V15.txt` | `D-259`, `B-131` — Chief Editor-supplied export of hosted Encyclopedia v15; SHA-256 `bc97bebac0f3ac2d3f3d8fed32c3a9cb93684b60f829fee3604b08faf34ace9f`, matching `B-131` | ✅ **Added 2026-09-24.** Evidence attachment, not an entry — same treatment as `artifacts/B-119/` |
| `docs/graph-fragments/frag139.json` | `D-264` — curated nodes for `D-264`, the v1 template, `SV-001`, `SV-002` and the `SV2-U03` evaluation | ✅ **Created 2026-09-25** |
| `docs/templates/dor-dod-validation/v1.md` | `D-264` — reusable DoR/DoD validation template `dor-dod-validation/v1`; result-free, immutable once used (a change creates `v2`), outside `docs/v1/` per `D-36` | ✅ **Created 2026-09-25**; SHA-256 `ca605cd6d477ad9d3e9919569fe655d1ba98df3ee8c86dfe57945aec0587be90` |
| `docs/v1/work-packets/SETUP-SPIKE-000/SV-001.md` | `D-264` — retrospective wrapper over the completed `V1-SM05` pre-selection handoff validation; success-drift baseline | ✅ **Created 2026-09-25**, historical — never re-run |
| `docs/v1/work-packets/SETUP-SPIKE-000/SV-002.md` | `D-264` — setup-validation attempt, first run of `dor-dod-validation/v1`; units `SV2-U01`–`SV2-U04` | ✅ **Created 2026-09-25**, ~~`DoR open`~~ `DoR complete` 2026-09-27; run selected (`D-275`); accepted (`D-434`) |
| `docs/v1/work-packets/SETUP-SPIKE-000/GOV-RES-001.md` | `D-374` (`D-364` item 8) — the one bounded Lane A governance residual packet; custody of non-SM05 governance/documentation residuals, never clearance | ✅ **Created 2026-10-01** at its first receipt (`B-104.O2`–`O4`) |
| `docs/v1/work-packets/SETUP-SPIKE-000/GR-012-013-SPEC.md` | `D-393` origin; `D-396`–`D-401` delivery/repair and bounded observation; `D-402` independent verification receipt | ✅ Created 2026-10-02 as a draft; GR-013/P4a and GR-012/P4b delivered and independently Verified under `D-402`. The 31-minute no-writer-observed acceptance and stated isolation/race/evidence limits remain; no construction clearance follows. |
| `docs/graph-fragments/frag142.json` | `D-374` — curated node for `GOV-RES-001` | ✅ **Created 2026-10-01** |
| `docs/v1/work-packets/SETUP-SPIKE-000/SV2-U03-code-navigation-evaluation.md` | `D-264` — read-only `SV2-U03` evaluation (`ripwire` as candidate) | ✅ **Drafted 2026-09-25**; ~~awaits Lane B evidence and the Judge's outcome~~ — outcome recorded (`D-433`, existing path); kept as history |
| `scripts/acceptance/` | `D-259` — cross-MMF customer-acceptance harness (§18.3) | ⏳ **Contract only — not created.** Built and run in a later Lane A `Active` turn after Lane B's handover |
| `docs/v1/evidence/d468-rejected-draft-2026-10-26.md` | `D-471` item 8, `D-470`, `D-468` | ✅ **Created 2026-10-26 (`D-471`).** **Rejected historical draft evidence:** the exact pre-commit text of `D-468` (11,239 bytes, SHA-256 `c963c591b369ea8e9d6feee1d8ed47501750ccf07ed4662e7707afaea5d7d4a1`), transferred from the untracked `tmp/d468-entry.md`. It carries no authority; `D-470` supersedes its defective claims. Never cite it as authority. |

**No broken internal document links** — the docs are self-consistent. The gaps are artifacts that were planned but never created, not references that dangle.

---

## 2. Gaps found

### `G25` — `docs/v1/` is orphaned

`docs/README.md` contains **no reference** to `docs/v1/`, and indexes no documents by link at all. Two operative documents now sit in a directory nothing points to.

This compounds a known problem: `CLAUDE.md` and `AGENTS.md` both open by directing any agent to the **plan pack** as *"a complete, correct plan"* — which `D5` records as diverging from the governing set. `A7`/`G5` already schedules repointing them. **If that edit lands without naming `docs/v1/`, the newly operative documents stay invisible to the next agent**, and the first thing a fresh session reads will still be the stale pointer.

**Fix:** fold `docs/v1/` into the same `A7`/`G5` edit — `CLAUDE.md`, `AGENTS.md`, and `docs/README.md` all name `docs/v1/V1-DECISION-REGISTER.md` and `V1-BUILD-SPEC.md` as operative. **Phase: T1.**

> **Phase corrected 2026-08-18.** This was first recorded as **T0** *"joining the existing runbook Step for `G5`"*. Both halves were wrong, verified by direct check: the T0 runbook contains **no `G5`/`A7` step at all** — its seven steps cover `G4`, `G8`, `G14`, and audit Steps 1–3 only — and `G5`/`A7` is a **T1** item in the register, because it needs the `QE` decision *(extend `A7`, or open a separate register row)*. An item that joins a T1 edit cannot be a T0 item.

### `G26` — the EMS audit is cited as justification but not retained

`Modular_PRD.md` v1.1 and the sprint plan's `A20` both cite `EMS-Modular-PRD-Gap-Analysis.md` as the source of substantive changes — a corrected miscount, three new decision requests (`Q10`, `Q11`, `Q12`), and several routed findings. **That file is not in the repository.**

Under the audit model this is a live inconsistency: `Step 2` states an issued record is never superseded silently, and the whole CPA framing rests on an independent party being able to re-perform the work from retained evidence. A changelog entry justified by a document that does not exist is unverifiable — the reviewer must take the citation on trust, which is the thing an audit trail exists to remove.

**Fix:** either retain the audit report under `docs/governance/` as received evidence, or annotate both citations to record that it was an external artifact not retained and state what *is* retained in its place (the routed findings `A20`–`A28`, which are in the sprint plan). **Do not delete the citations.** **Phase: T1** *(documentation)*.

### `G27` — draft migration `0002` has no safe location

S0 says *"Draft `supabase/migrations/0002_three_lines.sql`. **Write it, do not apply it.**"*

`supabase/migrations/` is the directory Supabase tooling treats as the apply set. A file placed there is a file that can be applied by a routine command, a CI step, or another agent reading the folder's convention. The instruction "do not apply" is a note in a journal, not a property of the location.

Given `NFR-02` makes `workflow_transitions` append-only and the S1 window carries **eight irreversible decisions**, an accidentally applied draft is materially expensive — and this is precisely the class of risk the S1 one-pass rule exists to prevent.

**Fix:** hold the draft outside the apply path until every S1 window decision is settled (`V1-DECISION-REGISTER.md` §5.15 Stage 4 — count not restated, `D-54`) — e.g. `docs/v1/drafts/0002_three_lines.draft.sql` — and move it into `supabase/migrations/` only as the act of authorizing S1. **Phase: S0** *(location decision, no build)*.

### `G28` — the 14 manual templates are the real gate on the POC lane

`G7a` is recorded as *"charter the manual P0-EVR lane — no build dependency."* True, but incomplete: chartering authorizes the lane; it does not make it operable. The board proposal's Phase EB-1 names **14 templates** the lane cannot run without — Input Card, Claims Ledger, Evidence Map, Uncertainty Register, Counterargument Brief, Statement Classification, Explainable Draft, Client Decision Report, disposition record, publication-candidate record, two-folder manifest and exclusion checklist, originality-search record, exclusivity-window record, post-window decision record.

None exists. So the operational blocker on first revenue is not the charter — it is fourteen documents nobody has been assigned.

**Fix:** add template creation as an explicit T3 work item with an owner, sequenced *after* the charter and *before* the first engagement. It is documentation work, not a build. **Phase: T3**.

### `G29` — no file-creation ownership per sprint

`V1-BUILD-SPEC.md` states what each sprint *does* but never names the files each sprint *creates*. "S0 done" is therefore ambiguous — it can be argued from the prose without the artifacts existing.

**Fix:** attach §1's inventory rows to their sprint's Definition of Done, so a sprint is complete when its named artifacts exist and its tests pass, not when its description has been satisfied in prose. **Phase: T1** *(documentation)*.

### `G30` — no output contract in `CLAUDE.md` or `AGENTS.md`

Both files carry binding build rules, deploy rules, and commit-identity rules. **Neither states an output contract.** So the decision-summary format — the thing that makes an analysis actionable rather than merely complete — depends entirely on the agent remembering it each turn. Nothing in the repository requires it.

An unenforced rule degrades predictably: it holds while attention is on it and lapses when attention moves to the next piece of analysis.

**This gap was identified, proposed as a fix, and then omitted from the first version of this very document** — one turn after being described. That is not an argument against the fix; it is the strongest available evidence for it. A rule that depends on memory failed in the document written to catalogue the failures.

**Proposed text**, to land in the same `A7`/`G5` edit as `G25`:

> **Output contract.** Every analysis response ends with an Approve / Approve-with-conditions / Defer / Reject table in the house vocabulary. Each condition names its follow-up phase. Rationale stays in the linked document, not the table.

**Why it belongs in the repo rather than a journal:** `CLAUDE.md` and `AGENTS.md` are the first files any agent reads, and **two** agents are editing this repository — Claude and Codex. A convention held in one session's memory does not reach the other. **Phase: T1** *(joins `G25` in the `A7`/`G5` edit)*.

### `G31` — T1 has no execution runbook

T0 has six items and a full runbook with exact text, version discipline, and a verification pass. **T1 now carries twenty items and has no procedure at all** — including four that touch governed documents (`G23`, `G24`, `G26`, `G29`) and two that touch the files every agent reads first (`G25`, `G30`).

The phase with the most items, the most files, and the widest blast radius is the one with the least procedure.

**Fix:** produce a T1 execution runbook on the same pattern as T0's — target file, current text, proposed text, version discipline, verification. **Phase: T1** *(and it is the first thing T1 should produce)*.

---

## 3. Draft fixes — consolidated

| # | Fix | Phase | Type |
|---|---|---|---|
| `G25` | Name `docs/v1/` in `CLAUDE.md`, `AGENTS.md`, `docs/README.md` — folds into the `A7`/`G5` edit | **T1** *(corrected from T0)* | Documentation |
| `G26` | Retain the EMS audit under `docs/governance/`, **or** annotate both citations to record it as unretained and name what stands in its place | **T1** | Documentation |
| `G27` | **Closed `D-91`** — the location is `docs/v1/drafts/`, and `docs/v1/drafts/README.md` now exists. The register already asserted this path in `D-68`'s rationale and never decided it | **S0** | Location decision — **made** |
| `G28` | Add the 14 PoC templates as a T3 work item with an owner, after the charter, before the first engagement | **T3** | Documentation |
| `G29` | Attach the artifact inventory to each sprint's DoD | **T1** | Documentation |
| `G30` | Add the output contract to `CLAUDE.md` and `AGENTS.md`, in the same edit as `G25` | **T1** | Documentation |
| `G31` | Produce a T1 execution runbook on the T0 pattern — **T1's first deliverable** | **T1** | Documentation |

**All seven are documentation or placement decisions. None requires code.**

## 4. Effect on existing phases

| Phase | Change |
|---|---|
| **T0** | unchanged — **6** *(`G25` moved out; it joins a T1 edit)* |
| **T1** | 16 → **20** (`G25`, `G26`, `G29`, `G30`, `G31`) |
| **T2** | unchanged — 8 |
| **T3** | 5 + Board packet → **6 + Board packet** (`G28`) |
| **S0** | `G27`'s location decision **made** — `docs/v1/drafts/` (`D-91`) |

**T1 is now the heaviest phase and the only one without a runbook** — which is what `G31` exists to fix, and why it should be T1's first output rather than its last.

### 4.1 One `A7`/`G5` edit, four payloads

`G5`, `G25`, `G30`, and the existing `A7` correction all touch `CLAUDE.md` and `AGENTS.md`. They are **one edit with four payloads**, not four edits:

1. Repoint from the stale plan pack to the governing set *(`A7`, existing)*
2. Cover `AGENTS.md`, not only `CLAUDE.md` *(`G5`)*
3. Name `docs/v1/` as operative *(`G25`)*
4. State the output contract *(`G30`)*

Opening those two files four times is four chances to leave them inconsistent — the same reasoning that made the S1 migration a single design pass.

## 5. Scope limits

Closes no Open Decision. Amends no governing document. Authorizes no code, schema, migration, or deployment. `G26`'s resolution must not delete or rewrite the existing citations — annotation only, per this project's amendment discipline.

## Tool-ownership disposition — `D-200`/`D-201`, raised as `B-086`

**This inventory is UNAFFECTED by the Lane A tool split itself.** `D-54` scopes this document to **files** — created, retired, present or absent. `D-200` and `D-201` **create and retire nothing**; they assign an owning *tool* to paths that already exist, and **ownership is not an inventory fact**. Stated explicitly rather than left silent, because an omitted tier disposition is what `B-086` correctly refused to accept as complete.

**Two of the four rows first named here are RETIRED, and two survive — corrected 2026-09-08 (`D-208`).**
`D-202` scheduled four rows on *"`B-086` orders 2 and 3"*. **`D-203` withdrew the channel half of those
orders and this section was never revisited**, so it went on instructing work the register forbids.

| Row | Disposition |
|---|---|
| ~~`scripts/checks/handoff-fields.mjs` — `ENTRY_FILE` widens beyond `[BC]`~~ | **RETIRED (`D-203`, reaffirmed `D-207`).** **`ENTRY_FILE` stays `[BC]`** — the `A-NNN` channel is withdrawn and no reader changes |
| ~~`scripts/checks/channel-docs.mjs` — its inverse `[BC]` pattern is replaced~~ | **RETIRED (`D-203`).** Nothing about the `[BC]` channel changes |
| `scripts/lane-gate.mjs` | **Stands, re-anchored to `C-35`** — evaluates lane and tool crossings independently; no longer returns early on a one-lane change |
| `.githooks/commit-msg` | **Stands, re-anchored to `C-35`** — carries the tool-crossing trailer alongside `Lane-Crossing:` |

**Re-anchored to the control, not to an order number that no longer exists.** A separate row change is
owed by **`C-39`** when the independence guard moves to leading-actor matching — `closure-readiness.mjs`.

**No row changes in this act.** `handoff-response.mjs` and `closure-readiness.mjs` import the classifier and need no row edit of their own.

**Three rows owed, added 2026-09-09 (`D-213`) — stated here rather than left silent, which is the
omission `B-086` refused to accept and `D-202` had to correct.** No file is created or retired by this
act; these are **future edits to existing scripts**, and each is anchored to the control that owes it.

| Row | Disposition |
|---|---|
| ~~`scripts/checks/closure-readiness.mjs` — verification anchors reported in two buckets either side of the `D-213` cut~~ | **RETIRED (`D-214`).** The Judge ruled observed-at; there is one referent, no cut and nothing to bucket. **Owed for one act and never built** |
| `scripts/checks/` — `C-42` part (b) fixtures: definition coverage **and** occurrence uniqueness | **SPECIFIED, NOT APPLIED (`C-42`).** Owner Lane A · Claude Code. Five cases named in `C-42`; red before green, run against the act's final text |
| `scripts/checks/` — `C-39` audit-anchor guard: **every** `Verified-At-Commit` is a real commit at **every** lifecycle position | **SPECIFIED, NOT APPLIED (`C-39`, re-scoped by `D-214`).** Owner Lane A · Claude Code. **Simpler than what `D-213` specified**: one rule, no sentinel, no state-dependent exception |

**`docs/graph-fragments/frag131.json` is EDITED, not created or retired** — `community` and
`community_name` removed as derived (`D-213`). **No inventory row changes**: the file already has one,
and a field removal inside an existing artifact is not an inventory fact under `D-54`.

**The Cowork/Code surface split itself is RETIRED, 2026-09-15 (`D-227`).** `D-200`/`D-201`/`D-202`
are superseded: Claude Code now owns every Lane A surface directly, and Claude Cowork's role narrows
to drafting Lane A's answers inside `docs/handoff/`. This inventory is again **UNAFFECTED by the fact
of ownership** — `D-227` creates and retires no file, the same `D-54` reasoning `B-086` established
above for `D-200`/`D-201`. What changes here is the **tool-crossing row family**: `scripts/lane-gate.mjs`
and `.githooks/commit-msg`'s tool-crossing dimension (re-anchored to `C-35` above) is **retired before
implementation** — zero tool-crossing cases were ever added to the harness, so no code exists to
remove. The **lane-crossing dimension** of both files (`D-88`, Lane A/B/C) is unaffected and stands.
The two `C-42`/`C-39` future-fixture rows above are unaffected — neither was scoped to the tool split.

**Correction, 2026-09-15 (`D-228`, raised by Lane B independent review of `46d3598`).** The paragraph
above originally claimed the tool-crossing family was "retired before implementation" with "no code
… to remove." **False**: `scripts/checks/lane-boundary.mjs` carried a live `A_SUB`/`subOf`
classifier and a `bySub` crossing report, imported by `.githooks/commit-msg` via `classify()`.
**Zero test coverage** (confirmed: no `A-cowork`/`A-code`/`subOf` reference anywhere under
`scripts/fixtures/`) is not the same fact as **zero implementation**, and this row conflated them.
Corrected disposition: the classifier is **removed** in the same pass as this correction — `A_SUB`,
`subOf` and the `bySub` branches of `classify()`/`run()` are deleted from `lane-boundary.mjs`, and a
new fixture suite (`laneBoundaryToolCrossing`, `scripts/fixtures/suites.mjs`) proves a `docs/`+
`scripts/` change — the exact shape the removed classifier used to flag — now classifies as Lane A
only with no sub-classification signal, while ordinary A/B/C lane-crossing detection (positive and
negative cases) is unaffected. `.githooks/commit-msg` needed no change: it only ever destructured
`byLane`/`label`, never `bySub`.

## `T1`–`T5` phase-gate/task-execution model — UNAFFECTED, stated explicitly (`D-234`/`D-235`)

**This inventory is UNAFFECTED.** `D-54` scopes this document to files — created, retired, present or
absent. The phase-gate/task-execution model's propagation (`requirements-traceability-map.md` §6.3,
`factory-route-operation-crosswalk.md` §4.2, `FN-GATES-01-05.md` §3.0a, storyboard Panel A9,
`SPECS-TRANSITION-ENFORCEMENT.md` §3.2) **added sections to files that already exist in this
inventory; it created no new file.** Stated explicitly rather than left silent, per the same `D-54`
discipline `B-086` established above for `D-200`/`D-201`.

**`D-236`–`D-239`'s source-RACI corrections, role-identity split, and V1 ranking/UI-assistance
reframe are likewise UNAFFECTED, stated explicitly (2026-09-17).** All landed as sections inside
already-inventoried files (`raci-involvement-matrix.md`, `factory-route-operation-crosswalk.md`,
`requirements-traceability-map.md`, `FN-GATES-01-05.md`, `V1-BUILD-SPEC.md`, `docs/handoff/B-118`).
No file was created or retired. The one exception is `D-240`'s `docs/v1/work-packets/` structure,
recorded in its own tier table below, not here.

**`D-243`'s publication boundary and `D-244`'s setup transfer are UNAFFECTED here, stated explicitly
(2026-09-20).** No file was created or retired. `supabase/migrations/0002_s1_editorial_schema.sql`
already defines the `ManualReady` publication event type and the `publications` table, so the existing
publication artifacts cover the V1 outcome; the edits landed as sections inside already-inventoried files
(`Modular_PRD.md`, `FN-PUBLICATION-09-10-13.md`, `requirements-traceability-map.md`, the storyboard,
`V1-BUILD-SPEC.md`, the five `D-240` packets and `ENCYCLOPEDIA-SYNC.md`). No packet is retired, so every
`S2`–`S4` file remains in place.

**`D-247`–`D-251` (2026-09-21) — disposition, stated explicitly.** No packet or document is retired, and
none of the five decisions creates a file other than the curated fragment recorded in the table above
(`frag138.json`). Everything else landed as sections inside already-inventoried files: the Register,
`V1-BUILD-SPEC.md`, `Modular_PRD.md`, `FN-PUBLICATION-09-10-13.md`, `FN-GATES-01-05.md`,
`requirements-traceability-map.md`, `raci-involvement-matrix.md`, `factory-route-operation-crosswalk.md`,
the storyboard (Panel A10), `ENCYCLOPEDIA-SYNC.md`, the five `D-240` work packets and this file. The
identity-migration ledger lives in `D-251`; the `ACCESS-ROLE-CHIEF-EDITOR` rename touches no code, schema or
migration artifact.

**`D-252` (2026-09-22) — no new file, but a sequencing disposition, stated explicitly.** `D-54`
requires a decision that **sequences** an artifact to reach this inventory even when it creates or
retires none. `D-252` sequences the already-listed `supabase/migrations/0002_s1_editorial_
schema.sql` (row above, `D-161`) and the A01/A02 evidence artifacts under
`docs/handoff/artifacts/B-119/` (recorded via `D-251`): **candidate `0002` → local `V1-SM05`
construction (disposable local-replay verification only) → accepted `V1-SM05` DoD → accepted
baseline-promotion PR → hosted `0002` migration → Supabase A02 receipt.** No row is added,
duplicated or retired by this sequencing; the existing `0002` row's historical "written and
applied" language describes the local-replay proof already recorded there and is not rewritten —
`D-252` governs how that language is read going forward, not the row itself.

**`D-253` (2026-09-22) — the `V1-SM05` GitHub Issue is external tracking, no repository file, stated
explicitly.** The Issue created from completed `V1-SM05` DoR evidence, and the feature branch
`features/feature-V1-SM05` it precedes, are GitHub-side objects with no corresponding file in this
repository — same treatment already given to `docs/handoff/artifacts/`'s external-channel status.
**No row is added, duplicated or retired.** Once the Issue exists, its number/URL is recorded in the
`V1-SM05` work packet's own traceability field (`D-253`), not restated here — this inventory tracks
repository files, and an Issue is not one.

**`D-254` (2026-09-22) — DoR-precedes-Issue/branch is a sequencing rule, no new file, stated
explicitly.** Generalizes `D-253`'s Issue-first sequencing (already specific to `V1-SM05`) into a
standing rule for every `V1` packet. **No row is added, duplicated or retired.** It governs when an
already-tracked Issue/branch may be treated as carrying readiness authority, not what artifacts
exist.

**`D-255` (2026-09-23) — A01 evidence rescoped, no new file, stated explicitly.** The A01 receipts
under `docs/handoff/artifacts/B-119/` (row above) are `SETUP-SPIKE-000/S2` baseline provenance only
and gate no V1 packet. **No row is added, duplicated or retired**, and no receipt byte changes. The
`D-252` sequencing paragraph above still holds for candidate `0002` and the later A02 receipt; only
its implied use of A01 as `V1-SM05` readiness evidence is withdrawn.

**`D-256` / `D-257` (2026-09-24) — no file added or retired, stated explicitly.** `D-256`'s `DOR-R5`
artifact is **Panel A11**, a new section inside the already-inventoried storyboard
(`docs/journal/2026-08-18-storyboard-business-and-digital-twin.md`). Its `DOR-R6` update lands in the
hosted Encyclopedia (external, v15) and in `ENCYCLOPEDIA-SYNC.md`'s existing rows. **No row is added,
duplicated or retired.** `D-257` records the loader-characterization spike as warranted but
uncommissioned; its packet file is created only when the Judge selects it, so nothing is inventoried
now.

**`D-258` (2026-09-24) — setup root closed, no file added or retired, stated explicitly.**
`docs/v1/work-packets/SETUP-SPIKE-000/S2.md`, `S3.md` and `S4.md` record `Deferred — closed without DoD
credit` and **stay in the repository as history** (`D-244`'s no-retirement rule). **No row is added,
duplicated or retired.**

**`D-259` (2026-09-24) — files added, stated explicitly.** The Issue template, the `scripts/jev/`
apparatus and its `V1-SM05` manifest, the receipts directory and the `B-131` v15 export are added as
rows above. `scripts/acceptance/` is recorded as a contract, **not** a file. **The deployed-instance
receipt is deferred to V2** — no V1 file is created or claimed for it. No file is retired.

**`D-260` (2026-09-24) — no file added or retired, stated explicitly.** The manifest is re-pinned and the
receipt at the same path is replaced by a passing one (the failing receipt stays in git history). The §4.4
scenarios are a new section inside the already-tracked `FN-GATES-01-05.md`.

**`D-261` (2026-09-24) — no file added or retired, stated explicitly.** `Modular_PRD.md` gains rows, not a file;
the Jev engine, self-test and `V1-SM05` manifest change in place; the receipt at the same path is regenerated, with
every earlier receipt kept in git history.

**`D-262` (2026-09-25) — no file added or retired, stated explicitly.** GitHub Issue #1 and
`features/feature-V1-SM05` are GitHub and Git objects. Per `D-253`, the Issue is recorded in the `V1-SM05`
packet's traceability field and not restated here. The State-1 pull-request text is GitHub-side and
has no repository file.

**`D-264` (2026-09-25) — five files added, none retired, stated explicitly.** The reusable template, curated fragment `frag139.json` and three
`SETUP-SPIKE-000` attempt files (rows above). `S2`–`S4` stay as history. `V1-SM05-FV-001` is **not** created yet: it is
made only after selection. No row is retired.

**`D-265` (2026-09-25) — no file added or retired, stated explicitly.** The `B-137` packet corrects clauses in place; the
drafts row above gains a successor note (`0002_three_lines.sql.draft` will not be written).

**`D-266` (2026-09-26) — no repository file added or retired, stated explicitly.** `SV-002.md` changes in place. The
Graphify skill at `~/.gemini/config/skills/graphify/SKILL.md` and any trial `ripwire` binary live **outside** the
repository and are not inventoried here; their evidence (sizes, SHA-256, removal) is recorded in `SV-002`.

**`D-267` (2026-09-26) — no repository file added or retired, stated explicitly.** `SV-002.md` gains §2.2 in place;
`Modular_PRD.md`, `FN-GATES-01-05.md` and `requirements-traceability-map.md` receive dated corrections in place. The
external `dor-dod-lineage-model-consolidated.md` and *Ecosystem Context-Optimization Review* stay **outside** the
repository; `D-267` is the governed statement of the tracking model, and no template `v2` is created.

**`D-268` (2026-09-26) — no repository file added or retired, stated explicitly.** `SV-002.md` gains §3.3 in place and
re-derives §2.1; `Modular_PRD.md` §0 gains a dated status note; `B-120`/`B-125` change disposition in place.

**`D-269` (2026-09-26) — no repository file added or retired, stated explicitly.** `V1-SM05.md`, `SV-002.md`, `B-136`,
`B-120` and `B-125` change in place.

**`D-270` (2026-09-27) — no repository file added or retired, stated explicitly.** `SV-002.md` gains a unit-bounds
table and §3.4 in place; the natural-sentinel method adds no file and edits no rule file.

**`D-271` (2026-09-27) — three files added, none retired.** `FN-MULTI-LANE-AI-GOVERNANCE.md`, `SPECS-MULTI-LANE-AI-GOVERNANCE.md`
and `ux/UX-MULTI-LANE-AI-GOVERNANCE.md` (rows above), creating `docs/specs/ux/`. `Modular_PRD.md`, `docs/specs/README.md`
and `SV-002.md` change in place. Each new file has its own curated graph node.

**`D-272` (2026-09-27) — no file added or retired, stated explicitly.** The handoff `README.md`, `TEMPLATE.md`,
`handoff-response.mjs`, `suites.mjs`, `LANE-B-WORK-ORDER.md`, `.github/WORKFLOWS-SPEC.md`, the three governance
control files, `SV-002.md` and `C-001` change in place.

**`D-337` (2026-09-29) — four files added, two retired.** Added: `GEMINI.md`, `docs/governance/agent-rules-reference.md`,
`scripts/checks/rule-budget.mjs` and `docs/graph-fragments/frag141.json`. Retired: `.agents/rules/graphify.md` and
`scripts/checks/shared-core-hash.mjs` (rows above). `AGENTS.md`, `CLAUDE.md`, `check-consistency.mjs`,
`lane-boundary.mjs`, `tier-sweep.mjs`, `suites.mjs`, the `sync-docs` skill, `V1-PHASE-CLOSURE.md`, two SPECS and
`SV-002.md` change in place.

**`D-374` (2026-10-01) — two files added, none retired, stated explicitly.** `GOV-RES-001.md` and its curated
fragment `frag142.json`. `SV-002.md` (§2.3.2 ledger), `Modular_PRD.md` (a `B-106` intake receipt) and `B-150` change in
place.

**`D-381` (2026-10-02) — no file added or retired, but a sequencing disposition, stated explicitly.** It keeps `D-252`'s
sequence above unchanged and names its receiver: the hosted `0002` migration and the A02 receipt move from "follow
after `V1-SM05`" to `V1-SM06` (`SM06-P3-01`), and the queued Phase 3 CI items (`C-001`/`B-016`, `C-24`, `C-25`, `C-Q1`)
are received there as `SM06-P3-02`–`05`. `V1-SM06.md`, `V1-SM05.md`, `SV-002.md`, `V1-BUILD-SPEC.md`,
`.github/WORKFLOWS-SPEC.md`, `CONFIG_LOG.md`, `GOV-RES-001.md` and `scripts/checks/text-integrity.mjs` change in place.

**`D-382` (2026-10-02) — no file added or retired, stated explicitly.** The sixteen-source review adds rows inside
existing files: `SV-002.md` (§2.3.2 ledger, §2.3.1 anchors), `GOV-RES-001.md` (`GR-004`–`GR-008`), `V1-SM06.md`
(`SM06-P3-06`), with pointers in `V1-BUILD-SPEC.md` and `.github/WORKFLOWS-SPEC.md`.

**`D-383` (2026-10-02) — no file added or retired, stated explicitly.** `D-252`'s sequence above gains one named
gate, unchanged in order: the accepted baseline-promotion PR is also `V1-SM06`'s entry prerequisite. Changed in
place: `frag136.json` (two curated edges), `V1-SM05.md`, `V1-SM06.md`, `V1-BUILD-SPEC.md`, `.github/WORKFLOWS-SPEC.md`,
`GOV-RES-001.md`, `SV-002.md`, and `B-102`, `B-103`, `B-114`, `B-150`.

**`D-384` (2026-10-02) — no file added or retired, stated explicitly.** The `B-077`/`B-117` child census adds rows
inside `SV-002.md` (§2.3.2) and `GOV-RES-001.md` (`GR-009`–`GR-011`).

**`D-385` (2026-10-02) — no file added or retired, stated explicitly.** Changed in place: `docs/handoff/README.md`,
`SV-002.md`, `docs/graph-fragments/frag5.json`, and `B-153`/`B-150` in their own one-path commits.

**`D-386` (2026-10-02) — no file added or retired, stated explicitly.** Changed in place: the storyboard journal
(three provenance markers) and `GOV-RES-001.md`; `B-115`/`B-150` in their own one-path commits.

**`D-387` (2026-10-02) — one evidence file added, none retired.** Added:
`docs/handoff/artifacts/B-115/lane-c-b154-review-with-b115-consumer-read-07d931e.txt`, a byte-identical copy of the
Judge-supplied Lane C attachment, SHA-256 `6aebe93c197aa14f7db237fd13a926e43eddce642311e381866038fb2980a763`. It is
evidence for `B-115`, like the `B-131` artifact. `SV-002.md` changes in place (§2.3.3 heading).

**`D-388` (2026-10-02) — no file added or retired, stated explicitly.** Changed in place: the storyboard journal (A6
sentence) and `SV-002.md`; `B-154`/`B-150` in their own one-path commits.

**`D-389` (2026-10-02) — no file added or retired, stated explicitly.** Five ledger rows and tracker notes in
`SV-002.md`; `B-061`/`B-150` in their own one-path commits.

**`D-390` (2026-10-02) — no file added or retired, stated explicitly.** Twenty-six ledger rows and tracker notes in
`SV-002.md`; `GR-012`/`GR-013` in `GOV-RES-001.md`; `B-150` in its own one-path commit.

**`D-391` (2026-10-02) — no file added or retired, stated explicitly.** Seventy-five ledger rows in `SV-002.md`;
`GR-014` in `GOV-RES-001.md`; `B-150` in its own one-path commit.

**`D-392` (2026-10-02) — no file added or retired, stated explicitly.** `CR-14` row corrected in `Modular_PRD.md`
§7.1 (`GR-004`); `GOV-RES-001.md` `GR-004` row updated; `B-154` answered in its own one-path commit.

**`D-393` (2026-10-02) — one file added, none retired, stated explicitly.** `GR-012-013-SPEC.md` (draft) and its
curated node `frag143.json`; `GOV-RES-001.md` rows `GR-002`, `GR-004`, `GR-012`, `GR-013` updated; `B-154` answered in
its own one-path commit.

**`D-394` (2026-10-02) — no file added or retired, stated explicitly.** `GR-015` in `GOV-RES-001.md`;
`B-115` and `B-114` assessed, each in its own one-path commit.

**`D-395` (2026-10-02) — no file added or retired, stated explicitly.** `.github/PULL_REQUEST_TEMPLATE/v1-mmf.md`
changes in place (`GR-015`); `GOV-RES-001.md` `GR-015` row updated; `B-115` and `B-114` each in its own one-path commit.

**`D-396` (2026-10-02) — no file added or retired, stated explicitly.** `GR-012-013-SPEC.md` gains §4 (the P4a work
order); `GOV-RES-001.md` `GR-013` row updated. The unit's own changes are recorded when it lands.

**`D-397` (2026-10-02) — no file added or retired, stated explicitly.** `scripts/fixtures/run.mjs`, `harness.mjs` and
`suites.mjs` change in place; the `scripts/fixtures/` row is corrected; `B-021` annotated in its own commit.

**`D-398` (2026-10-03) — no file added or retired, stated explicitly.** `harness.mjs`, `suites.mjs` and the `v1-mmf`
pull-request template change in place; `GR-012-013-SPEC.md` status corrected; `B-155` and `B-154` answered, each in its
own one-path commit.

**`D-399` (2026-10-03) — no file added or retired, stated explicitly.** `harness.mjs` and `suites.mjs` change in place;
`GOV-RES-001.md` and `SV-002.md` §2.3.2 updated; `B-155` and `B-154` answered, each in its own one-path commit.

**`D-400` (2026-10-03) — no file added or retired, stated explicitly.** `.claude/skills/sync-docs/SKILL.md`,
`GR-012-013-SPEC.md` and `GOV-RES-001.md` change in place. The observation log lands under `docs/handoff/artifacts/B-014/`.

**`D-401` (2026-10-03) — two evidence files added, none retired, stated explicitly.**
`docs/handoff/artifacts/B-014/observation-2026-10-03.log` and `observation-2026-10-03-session.md`; `GOV-RES-001.md` and
`GR-012-013-SPEC.md` change in place; `B-014` annotated in its own commit.

**`D-402` (2026-10-03) — no file added or retired, stated explicitly.** `GOV-RES-001.md`, `GR-012-013-SPEC.md`,
`SV-002.md`, `docs/graph-fragments/frag143.json` and the `scripts/fixtures/harness.mjs` comments change in place;
`B-154` answered in its own commit.

**`D-403` (2026-10-03) — no file added or retired, stated explicitly.** `SV-002.md` changes in place; `B-154`
answered in its own commit.

**`D-404` (2026-10-03) — no file added or retired, stated explicitly.** `Modular_PRD.md`, `docs/source/business-case.md`,
`CONFIG_LOG.md` and `DECISION_LOG.md` change in place.

**`D-405` (2026-10-03) — no file added or retired, stated explicitly.** `v1-build-readiness-addendum.md`,
`business-case.md`, `DECISION_LOG.md`, `blueprint.md` and `FN-AUDIT-VISIBILITY-07-08.md` change in place.

**`D-406` (2026-10-03) — no file added or retired, stated explicitly.** `FN-AUDIT-VISIBILITY-07-08.md` and
`v1-build-readiness-addendum.md` change in place; the Route 1 experiment's evidence lives outside the repository.

**`D-407` (2026-10-03) — no file added, retired or changed beyond the Register, Build Spec and this paragraph,
stated explicitly.** The (b) migration packet lives outside the repository until accepted.

**`D-408` (2026-10-03) — no file added or retired, stated explicitly.** 126 `docs/graph-fragments/frag*.json` files,
`merge7.js`, the fragments `README.md`, `scripts/checks/graph-coverage.mjs` and `scripts/fixtures/suites.mjs` change
in place.

**`D-409` (2026-10-03) — no file added or retired, stated explicitly.** Only the untracked live graph state changes;
its backup, label manifest and evidence live outside the repository.

**`D-410`/`D-411` (2026-10-03) — no file added or retired, stated explicitly.** `docs/graph-fragments/README.md`,
`.claude/skills/sync-docs/SKILL.md` and `SV-002.md` change in place.

**`D-412` (2026-10-04) — no file added or retired, stated explicitly.** `GOV-RES-001.md` and `SV-002.md` change in
place; the receiver records are in existing handoff entries.

**`D-413` (2026-10-04) — no file added or retired, stated explicitly.** The storyboard journal (§4), `GOV-RES-001.md`
and `SV-002.md` change in place.

**`D-414` (2026-10-04) — no file added or retired, stated explicitly.** The crosswalk, traceability map,
`FN-GATES-01-05.md`, `CONFIG_LOG.md`, `DECISION_LOG.md`, the Addendum, Business Case, Blueprint, `GOV-RES-001.md`
and `SV-002.md` change in place.

**`D-415` (2026-10-05) — no file added or retired, stated explicitly.** `GOV-RES-001.md` and `SV-002.md` change in
place; the `B-071` Re-close is recorded in its existing handoff entry.

**`D-416` (2026-10-05) — no file added or retired, stated explicitly.** `GOV-RES-001.md` and `SV-002.md` change in
place; the `B-050` diagnostic evidence lives outside the repository.

**`D-417` (2026-10-05) — no file added or retired, stated explicitly.** `GOV-RES-001.md` and `SV-002.md` change in
place.

**`D-418` (2026-10-05) — two files added by the F1 commit:** `scripts/graphify/guarded-rebuild.mjs` and
`scripts/fixtures/graphify-guard.test.mjs`, listed in the scripts table. `docs-drift.mjs` and `SV-002.md`
change in place.

**`D-419` (2026-10-05) — no file added or retired, stated explicitly.** The two F1 files change in place.

**`D-420` (2026-10-05) — no file added or retired, stated explicitly.** The two F1 files change in place.

**`D-421` (2026-10-05) — two files added by the implementing commit:** `docs/graph-fragments/prune-stale-symbols.js`
and its test. The README §4 and sync-docs §7 change in place.

**`D-422` (2026-10-05) — no file added or retired, stated explicitly.** The README §4 and sync-docs §7 are reordered.

**`D-423` (2026-10-06) — no file added or retired, stated explicitly.** The two prune files, the two F1/F2 guard files,
`SV-002.md` and `SV2-U03-code-navigation-evaluation.md` change in place.

**`D-424` (2026-10-06) — no file added or retired, stated explicitly.** The two F2 guard files change in place.

**`D-425` (2026-10-06) — no file added or retired, stated explicitly.** The guard, its tests, `docs-drift.mjs`, SKILL §7/§9 and README §4/§5 change in place.

**`D-426` (2026-10-06) — no file added or retired, stated explicitly.** The guard, its tests, `CLAUDE.md`, `GEMINI.md`, the `agent-rules-reference.md` framing header, `.agents/workflows/graphify.md`, SKILL §7/§9 and README §5 change in place.

**`D-427` (2026-10-07) — no file added or retired, stated explicitly.** The guard and its tests change in place.

**`D-428` (2026-10-08) — no file added or retired, stated explicitly.** `CLAUDE.md` changes in place.

**`D-429` (2026-10-08) — no file added or retired, stated explicitly.** The guard and its tests will change in place.

**`D-430` (2026-10-09) — no file added or retired, stated explicitly.** Three curated fragment files change in place
(four description values).

**`D-431` (2026-10-10) — no file added or retired, stated explicitly.** `SV-002.md`, `GOV-RES-001.md` and
`frag121.json` change in place.

**`D-432` (2026-10-10) — no file added or retired, stated explicitly.** Only the Register, this file and
`V1-BUILD-SPEC.md` change; candidate `4dd5029b…` was never published.

**`D-433` (2026-10-10) — no file added or retired, stated explicitly.** `Modular_PRD.md`,
`FN-MULTI-LANE-AI-GOVERNANCE.md`, `SPECS-MULTI-LANE-AI-GOVERNANCE.md`, `UX-MULTI-LANE-AI-GOVERNANCE.md`, `SV-002.md`
and `SV2-U03-code-navigation-evaluation.md` change in place, and so does one description leaf in `frag139.json`. The
SPECS §6 and UX §4 sections are new sections, not new files. **Item 4a (2026-10-11):** no file added or retired.
`SV-002.md`, the U03 evaluation, the FN and SPECS files, one leaf each in `frag139.json` and `frag140.json`, and this
file's own rows for `SV-002.md` and the evaluation change in place.

**`D-434` (2026-10-12) — no file added or retired, stated explicitly.** `SV-002.md`, `GOV-RES-001.md`, `V1-SM05.md`,
`FN-MULTI-LANE-AI-GOVERNANCE.md`, `V1-BUILD-SPEC.md` (its §1 `V1-SM05` cell), one description leaf each in
`frag139.json` and `frag140.json`, and this file's own row for `SV-002.md` change in place.

**`D-435` (2026-10-12) — no file added or retired, stated explicitly.** The act corrects text in governed files:
the Register, the Build Spec, this file's "Concurrent-edit detection check" row (R17), `Modular_PRD.md`, the FN and two
SPECS files, `WORKFLOWS-SPEC.md`, `GEMINI.md`, `.gitattributes`, `frag7`/`frag13`/`frag15` and the graph-fragments
README. Every file keeps its inventory row and status.

**`D-436` (2026-10-13) — no file added or retired, stated explicitly.** One sentence in
`FN-MULTI-LANE-AI-GOVERNANCE.md` changes in place; the file keeps its inventory row and status.

**`D-479` (decided 2026-11-07) — files moved, added, re-scoped and planned.** Commit 2a, 2026-11-29:
`docs/v1/work-packets/V1/V1-SM05.md` moves to `V1-SM07.md`, and `scripts/jev/manifests/V1-SM05.json` moves to
`V1-SM07.json`, with the `FR-15` scope and the `BLOCKED` status. Their rows keep their `D-240`/`D-259` provenance and
creation dates. A new `V1-SM05.md` is created for `MMF-V1-PIPELINE` (item 12). `V1-SM06.md` is re-scoped to
`MMF-V1-PUBLISH`. `V1-SM08.md`, `V1-SM09.md` and the Lane B executor migration are planned, not created. The receipt
`V1-SM05-jev-readiness.json` keeps its name as dated evidence. Commit 2b, 2026-11-30: `docs/v1/V1-INTENT-INDEX.md` is
created (item 9).

## Temporary / Draft Artifacts

| Artifact | Purpose | Status |
|---|---|---|
| `docs/journal/Q10-explanation.md` | `Q10` (`D-73`) step-by-step guide | 🗑️ **Deleted 2026-08-21**. Locked in at the Alpha Portfolio milestone (`D-74`). |
