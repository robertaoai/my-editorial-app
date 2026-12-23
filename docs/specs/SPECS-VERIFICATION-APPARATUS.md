# SPECS — Verification Apparatus (`R3`)

**Date:** 2026-08-20
**Tier:** `SPECS`-form document, **Project Scope ⚙** — build tooling, not a product feature.
**Status:** Draft. **Specification only, with one exception:** `G59` was executed on 2026-08-21 (`D-64`) — bun 1.1.30 installed and `bun.lockb` committed. ~~**The runner, `__tests__/`, and CI remain uninstalled.**~~ *Corrected 2026-10-22 (B-159 SR3-06): the runner, `__tests__/` and CI were installed on 2026-08-21 under `D-70` (Stages A–C; §6 records D-1 to D-6 satisfied). This specification's own authority is unchanged; the installation was `D-70`'s act. That is dated delivery evidence; current operation is not re-verified here.*
**Authorized by:** `D-56`. **Not one of `D-52`'s four** — see §1.1.
**Closes:** `R3` as a *specification*. ~~Installation remains gated on the standing build guardrail.~~ *Corrected 2026-10-22 (B-159 SR3-06): the guardrail was lifted for `R3`'s Stages A–C and reinstated (`D-70`); that installation is recorded, not pending. The reinstated guardrail still governs any later installation.*
**Sprint:** `planning:T1` (Alpha-Portfolio sprint-readiness item) → precondition for S0. **Qualified
2026-09-17 (`D-233`)** — this `T1` is unrelated to editorial `transition:T1`/Intake; see
`requirements-traceability-map.md` §6.2's namespace map. No identifier renamed.

**Terminology cleanup — deferred, not this pass (`D-234`'s accepted intent, applied by `D-235`, `B117-R49`).** The `docs/specs/`
relabel-matrix review (`SPECS-TRANSITION-ENFORCEMENT.md` §3.2) rated this label low-impact-but-real:
the `planning:` qualifier already avoids editorial equivalence, but the overloaded bare name `T1`
should eventually become a named planning-phase label rather than a second `T`+digit family. That
rename is bundled with the broader canonical-terminology pass, not done piecemeal here — no change
in this document this pass.

---

## 0. Section origin — `D-36`

Living document; no build-version prefix, does not freeze. **All sections `[V1]`.**

**No Technical Stack section** (`D-30`) — the runner is already fixed by an existing declaration, which is a different thing from choosing a stack.

---

## 1. Executive summary `[V1]`

**Intent.** Give every sprint a verdict that is produced by machine rather than asserted by whoever closed it.

**Why it exists.** `V1-BUILD-SPEC` calls `R3` *"the precondition for every sprint having a verdict."* When this specification was written (2026-08-20) there was **no test runner, no `__tests__/`, and no CI**, and `next.config.ts` disabled type and lint gates at build (`TC6`; current state in §4.1). Every sprint DoD written by then — S0's *"CI green on an empty suite"*, S1's *"trigger written and unit-tested"* — named an apparatus that did not yet exist. **Those DoDs were then unfalsifiable.** *Corrected 2026-10-22 (B-159 SR3-06): this paragraph earlier spoke in the present tense ("Today there is" and "Those DoDs are currently unfalsifiable"); `D-70` installed the runner, `__tests__/` and CI on 2026-08-21 (§6). That is dated delivery evidence; current operation is not re-verified here.*

**Success criteria.**

| # | Criterion |
|---|---|
| SC-1 | `bun test` executes and exits 0 on a suite containing one passing test |
| SC-2 | CI runs on push and reports status |
| SC-3 | CI runs **typecheck and lint explicitly** — not via `next build` |
| SC-4 | A deliberately broken type fails CI |
| SC-5 | A sprint DoD can be evaluated without a human assertion |

**Limitations.** *As written on 2026-08-21, before `D-70`:* **bun 1.1.30 is now installed** (`D-64`, 2026-08-21), so `bun install` is verified locally. **`bun test` is still unverified** — not for want of a runtime, but because **no test exists yet.** SC-1 remains unproven until D-1 lands, and SC-2 through SC-4 need CI, so `R3` is still reported *"written, locally unverified"* — never *"done."* Same discipline as S1's `DEP-05` caveat. *Corrected 2026-10-22 (B-159 SR3-06): `D-70` recorded SC-1 to SC-4 and D-1 to D-6 satisfied on 2026-08-21 (§6). That is dated delivery evidence. Fresh runner success, current CI status and hosted behaviour are UNVERIFIED by this correction.*

### 1.1 Why this is not a fifth `D-52` document `[V1]`

`D-52` closed `G33b` by filtering **18 `SPECS` candidates named in the four `Fn_Specs`**, yielding four documents. **`R3` was never in that filter** — it is a T1 item, not a product feature, and no `Fn_Specs` names it.

Different provenance, so **no contradiction with `D-52`.** `D-52`'s four remain the complete answer to *"which product features need `SPECS`."* This document answers a different question: *"what apparatus lets a sprint be judged."* Classified **Project Scope ⚙** per `D-39`/`D-40`, alongside the graphify tooling record — it generates no `FR`, no `AC`, and no `SPECS` candidate.

> **Recorded explicitly because a later reader counting five documents in `docs/specs/` would otherwise read `D-52` as violated.** The count is not the rule; the provenance is.

## 2. Runner `[V1]`

**`bun test`.** Not a choice made here — `package.json` already declares `packageManager: bun@1.1.30`, and the T1 runbook names `bun test` on that basis. **This document ratifies an existing declaration rather than selecting a stack.**

**No new dependency for the runner.** Bun's test runner is built into the runtime. **Corrected 2026-08-21 (`D-70`):** its **type declarations** are a different matter — `@types/bun` **is** required, because both `import ... from "bun:test"` and bun's injected globals leave `tsc` unable to resolve the symbols, so typecheck fails and CI goes red. This section was written before anything typechecked `__tests__/`. Types-only, no runtime. Nothing else is added to `devDependencies`, which is why `R3` costs one config-free script entry rather than a toolchain.

```
"scripts": { "test": "bun test" }
```

> **Do not substitute a different runner for local convenience.** bun's absence on one machine is an environment fact, not a reason to contradict a declared `packageManager`. Doing so would open a new divergence beside `X3`/`X4`/`X5` and buy nothing CI does not already provide.

## 3. Test layout `[V1]`

| Path | Contents |
|---|---|
| `__tests__/` | Repo root. Flat until a sprint needs otherwise |
| `__tests__/smoke.test.ts` | **One test.** Asserts the runner executes |

**The first test proves the apparatus, not the product.** S0 builds the config spine; until it exists there is nothing meaningful to assert. A smoke test that fails when the runner is misconfigured is the entire value at this stage.

**Anti-requirement:** do **not** seed `__tests__/` with tests for unbuilt features. A suite of skipped or failing placeholders makes CI red by default, and a red-by-default CI is indistinguishable from a broken one within two sprints.

## 4. CI `[V1]`

`.github/workflows/ci.yml`, triggered on push and pull request.

| Step | Command | Why |
|---|---|---|
| Checkout | — | — |
| Setup bun | pinned to **`1.1.30`** | Match `packageManager` exactly |
| Install | `bun install --frozen-lockfile` | See `G59` below. **Refined 2026-08-21 (`D-70`)** — `D-64` committed `bun.lockb` to pin the dependency set, and a plain install may resolve past the lockfile and quietly defeat that pin |
| **Typecheck** | `bun run typecheck` | `tsc --noEmit`. **Passes — exit 0 since `D-67`** |
| **Lint** | `bun run lint` → `eslint .` | **Decided `D-66`** — ESLint CLI, flat config extending `next/core-web-vitals`. **0 findings** measured. Config file is Stage A |
| Test | `bun test` | SC-1 |
| **Consistency checks** | `bun run check` | **Added 2026-08-21 (`D-70`)**, extended repeatedly since — by `D-72`, `D-73`, `D-83`, `D-87`, `D-90` and `D-92` — `C-14`'s detection checks, whose follow-up phase was always *"with `R3`'s installation."* **The count is deliberately absent** (`G75`, `D-92`): this cell said *"extended to six"* and *"three run here"* long after both were wrong. **What determines CI coverage is what a check reads**, not its number — `graph-coverage` and `docs-drift` need gitignored `.graphify/`, `source-sweep` and `terminal-return` need full history; those SKIP in a default CI checkout (the maintained list is `.github/WORKFLOWS-SPEC.md` §3), and the rest run. *Corrected 2026-10-22 (D-453 F3 target; same defect class as B-158 F03): this sentence earlier read "those three SKIP".* Runs last: it governs the documents, not the code |

> **Corrected 2026-08-21 (`D-65`) — `[V1]`.** This section listed both commands as if they worked. **Neither does.** The script names were taken from `package.json` and never executed — specified against a summary rather than the thing. `G62` carried the remediation. **Typecheck now passes (`D-67`)**; **DoD D-4 is unachievable until `eslint.config.mjs` exists (`D-66`, Stage A)** — one file, with no remediation behind it. *Superseded the same day by `D-70` (recorded 2026-10-22, B-159 SR3-06): Stage A installed `eslint.config.mjs`, and D-4 was observed green on a real CI run (§6).*

### 4.1 `TC6` — why typecheck and lint must be explicit CI steps `[V1]`

`next.config.ts` keeps `typescript: { ignoreBuildErrors: true }`. *(Corrected `[V1]`, `D-435`: the `eslint: { ignoreDuringBuilds: true }` line was removed for Next 16 (`B-058`, `D-154`; Verified at `cf51724`); lint runs as `eslint .` through `bun run lint` (`D-66`), never through `next build`. Until that removal, the file read both lines.)*

**A CI job that only runs `next build` would pass with broken types and lint errors**, because the build ignores type errors and never runs lint. Green CI would then mean *"the bundler completed,"* not *"the code is sound."*

**Disposition — `TC6` is not resolved by this document.** The TypeScript flag stays as it is (`Q6` is Open); changing deployment behaviour is out of scope here. **CI compensates by running the gates itself**, so verification is restored without touching deploy.

> **`TC6` is not a hypothetical risk — it is an active concealment, and it now has a number.** `ignoreBuildErrors: true` had been hiding **ten real type errors** since scaffolding, in `lib/supabase/middleware.ts` and `lib/supabase/server.ts`. Nothing ever reported them (`G62`). **Fixed by `D-67`** — and the diagnosis changed the finding: they were **two overload-resolution causes**, not ten defects. The concealment was real; its contents were smaller and shallower than the count implied. `ignoreBuildErrors` now **conceals nothing**, which makes `Q6` cheap on the TypeScript side and untouched on the lint side.

> **Guaranteed to fail:** adding CI that runs only `next build`, then reporting `R3` complete. The apparatus exists, reports green, and checks nothing — **worse than no CI**, because sprint DoDs would then cite a verdict that is structurally incapable of failing.
>
> **How to avoid it:** SC-4 is the test of the tester. **Break a type on purpose and confirm CI goes red before trusting any sprint verdict.**

## 5. `G59` — closed 2026-08-21 `[V1]`

**The defect, as found.** No `bun.lockb`, `package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml` existed in the repository, so `bun install` in CI would have **resolved dependencies fresh on every run.** Two consequences, and they are why this mattered:

1. **CI is not reproducible.** The same commit can pass today and fail tomorrow because a transitive dependency published a release. A verdict that varies with wall-clock time is not a verdict.
2. **`R3`'s own guarantee is undermined at the root.** The apparatus meant to make sprints falsifiable would itself be non-deterministic.

**Fix as drafted:** commit `bun.lockb`, generated by `bun@1.1.30` to match the declared `packageManager`. *(At drafting this was blocked — bun was not installed.)*

**Resolved 2026-08-21 (`D-64`).** bun 1.1.30 was installed, `bun install` produced `bun.lockb` (171,092 bytes, 344 installs across 413 packages), and `bun install --frozen-lockfile` exits 0 — **proving the lockfile resolves completely**, which is the property this gap existed to establish. **DoD D-6 is satisfied.**

> **Environment note.** npm places `bun` on PATH as a POSIX `sh` shim, which **hangs under Git Bash**. Invoke `$env:APPDATA\npm\node_modules\bun\bin\bun.exe` directly instead.

## 6. Definition of done `[V1]`

| # | Condition |
|---|---|
| D-1 | `__tests__/smoke.test.ts` exists and passes |
| D-2 | `"test": "bun test"` present in `package.json` |
| D-3 | `.github/workflows/ci.yml` present, running typecheck, lint, and test as **separate** steps |
| D-4 | CI green on the current commit |
| D-5 | **SC-4 demonstrated** — a deliberately broken type turned CI red, and was reverted |
| D-6 | `G59` resolved or explicitly carried forward |

**All six satisfied 2026-08-21 (`D-70`).** D-4 observed green on a real run; D-5 demonstrated by a deliberate type error that turned CI red and was reverted. *(Superseded instruction, retained: report as "written, locally unverified" until D-4 observes a real CI run.)* bun's absence locally makes any stronger claim unfounded — the same discipline S1 already carries for `DEP-05`.

## 7. Dependencies `[V1]`

| Dependency | Nature | Status |
|---|---|---|
| Standing build guardrail | **Blocking installation** | ~~In force for the runner, `__tests__/`, and CI.~~ Lifted for `G59` only (`D-64`), then for `R3`'s Stages A–C only (`D-70`), and reinstated each time; it still governs later installation. *Corrected 2026-10-22 (B-159 SR3-06): this cell earlier read "In force for the runner, `__tests__/`, and CI. **Lifted once, for `G59` only** (`D-64`)".* |
| bun on a developer machine | Blocked local verification and `G59` | ✅ **1.1.30 installed** 2026-08-21. Invoke the `.exe` directly — the npm `sh` shim hangs under Git Bash |
| GitHub Actions enabled | Blocks D-4 | Assumed available |
| `packageManager: bun@1.1.30` | Fixes the runner | ✅ Already declared |

## 8. Risks `[V1]`

| Risk | Consequence | Mitigation |
|---|---|---|
| CI runs only `next build` | Green CI that cannot fail; every downstream DoD inherits a false verdict | Explicit typecheck and lint steps (§4.1) |
| Runner swapped for local convenience | New divergence beside `X3`/`X4`/`X5`; `packageManager` contradicted | §2 — ratify, do not re-choose |
| `__tests__/` seeded with placeholders | Red-by-default CI, then ignored CI | §3 anti-requirement |
| ~~No lockfile~~ | ~~Non-reproducible verdicts~~ | ✅ **Retired** — `G59` closed `D-64`; 413 packages pinned |
| `R3` reported done before a CI run | The precondition for every sprint verdict is itself unverified | D-4 + the *"locally unverified"* wording |

## 9. Scope limits `[V1]`

**Creates no file, installs no package, adds no script — except `bun.lockb`**, produced under `D-64` when the guardrail was lifted for `G59` alone. Authorizes no code, schema, or migration. Does not resolve `TC6` — it compensates for it in CI. `G59` is closed (`D-64`, §8). *Corrected 2026-10-22 (B-159 SR3-06): this paragraph earlier ended "`G59` is recorded, not resolved. Installation remains gated on the standing build guardrail being lifted for `R3`." `R3`'s installation happened under `D-70`, not under this specification, which still authorizes no code, schema or migration.*

---

## 10. `C-14` check 8 — lane boundary `[V1]`

**Installed 2026-08-21 (`D-83`), closing `G69`.** `scripts/checks/lane-boundary.mjs`.

**Owning lane: C.** Built by **Lane A under explicit Chief Editor authorization** — `D-82` recorded that every mechanism able to enforce `D-75` sat on Lane C's surface. **`D-84` narrowed that** — `scripts/checks/`, pre-commit hooks and `CODEOWNERS` are all Lane A; only branch protection, a repository setting rather than a file, sits outside every lane. `D-82` named the Chief Editor as one of only two actors who could supply the first control. **Written by the lane it governs**, which a reader should know.

### Behaviour

Reads the **working tree when dirty** — a crossing is then actionable before it enters history — and **`HEAD` when clean**, which is what CI sees on a fresh checkout. It therefore **never skips**, unlike `graph-coverage` and `docs-drift`. Verified compatible with `actions/checkout@v4`'s shallow clone: `git show --name-only HEAD` resolves at depth 1.

Lane map, from `D-75` §5.14ak — **ownership, not authorship**:

| Lane | Surface |
|:---:|---|
| **A** | **Orchestration** — `docs/`, `scripts/`, `.claude/`, `.agents/`, `.codex/`, `.github/` *except* `workflows/`, rule files, build config, `.gitattributes` |
| **B** | `app/`, `lib/`, `components/`, `supabase/`, `__tests__/` |
| **C** | **`.github/workflows/` only** |

**Corrected by `D-84`:** the original map put `scripts/` and `.gitattributes` in Lane C. They are orchestration, therefore Lane A. **Nothing is "shared" any more** — every path maps to one lane or is reported as unmapped. Two commits this section cited as crossings, `24b39fb` and `0e3705c`, touched only Lane A surfaces and were never crossings.

### Why it reports rather than accuses

The rule was probed over **40 commits of real history before the check was written** — the discipline that rejected `G65`'s same-commit design. Four commits spanned lanes, all genuine, **zero false positives**; **three of the four were authorized at the time**. So the check detects the **shape** of a crossing and never the **permission** for one, and its message says *"split it, or record the authorization"* rather than reporting a violation. **A control that reads as an accusation gets suppressed rather than answered.**

### Limits `[V1]`

- Cannot say **which** agent crossed — attribution is unavailable (`D-77`: `agent-stats` returns 0 facts).
- Paths outside the lane map are **not lane-attributed**.
- **Detects; does not prevent.** *(As written. `D-88` added a commit-time gate and `D-89` a merge gate on `main`; **pushes to the working branch remain ungated**.)* `G69` is closed on **visibility**, narrower than its title, and said so rather than left to be discovered.

### Definition of done `[V1]`

1. A working-tree change spanning two lanes raises a finding naming both lanes and the files. **Met** — negative-tested, A+C.
2. A single-lane change passes. **Met.**
3. Runs in CI without skipping. **Met.**
4. Its own installing pass was split into two commits rather than exempted. **Met** — `2b8334e` (Lane C) precedes the register entry (Lane A).

---

## 11. Checks 1, 7, 8 repaired and check 9 added `[V1]`

**Installed 2026-08-21 (`D-87`)**, closing `G67`, `G68`, `G70` and `D-78`. **Owning lane: A** (`D-84` — `scripts/` is orchestration).

### Check 1 — `shared-core-hash`, preamble coverage `[V1]` (`G67`)

*Retired `[V1]`, `D-337`:* replaced by `rule-budget` when the three rule-file copies became one imported
core (`D-324`). The text below is history.

`CLAUDE.md` lines **1–138** were byte-identical to `AGENTS.md` but sat outside the `<!-- SHARED CORE` marker, so nothing compared them. That region holds *"build straight through the sprints until the app works end-to-end"* — the instruction behind every crossing `D-75` records.

Core and preamble now report as **separate hashes**. `.agents/rules/graphify.md` is **excluded by design**: a 6-line preamble that never carried the build rules, and including it would fail permanently.

### Check 2 — `tier-sweep`, Tier 1 mapped `[V1]` (`G68`)

`alpha-portfolio-business-continuity-implementation-plan.md` — **Tier 1 under `D-74`, above `Modular_PRD`** — was unmapped, so a column naming it was **rejected as unknown rather than verified**. Mapped; `D-79`'s dropped column restored.

### Check 7 — `docs-drift`, made able to fail `[V1]` (`D-78`)

It tested for `.graphify/needs_update`, which **nothing writes** — `.git/hooks/` is empty. It reported `PASS synced` against a modified document. Now compares `branch.json.lastAnalyzedHead` against `git rev-parse HEAD`, plus the `stale` flag.

**Red between a commit and the next `hook-rebuild`, by design** — the graph genuinely is stale in that window.

### Check 9 — `source-sweep` `[V1]` (`G70`)

The **inverse** of the tier sweep. `tier-sweep` verifies a *decision* reached a tier; nothing verified a governing *document* reached its derived tiers, and `docs/governance/` is living.

Two signals: **frozen documents pinned by SHA**, and **governing documents that changed after the register last moved**. The second is a heuristic whose remedy is to record a decision — *"no tier is affected"* being a valid one. Zero false positives at HEAD across 13 governing documents.

### Limits `[V1]`

- `source-sweep` compares **commit order, never content** — `G65`'s arrival-not-correctness limit again.
- `source-sweep` **skips on a shallow clone**. CI checks out at depth 1; making it run needs `fetch-depth: 0` in `.github/workflows/ci.yml`, which is **Lane C's** (`D-84`) — **specified, not applied.**
- **Three of nine skip in CI.** A local `9/9` and a CI `6/6` are both correct.

### Definition of done `[V1]`

1. Every repaired or added check **negative-tested**; each raised `FAIL` and was restored. **Met.**
2. The frozen-document signal tested **without editing a frozen file** — the pin was perturbed instead. **Met.**
3. `docs-drift` proven able to fail, then proven to catch a real staleness on its first live run. **Met.**

---

## 12. Check 6 extended, and the commit gate `[V1]`

**Installed 2026-08-21 (`D-88`)**, closing `G71` and giving `D-82` its prevention half. **Owning lane: A** (`D-84`).

### Check 6 — `decision-status`, direction D `[V1]` (`G71`)

Directions A–C covered the `Q`-series. **Gaps had no cross-check**, and the register contradicted itself for two days: `D-60` §5.14u closed `G54` while §5.1 still read *"Open — deferred by decision … Needs a Python toolchain."*

`D-60`'s tier table marked **Register ✅**, but `tier-sweep` maps `register` to `files: []` — *"true by construction"* — so the ✅ proved nothing about §5.1. **Index and section, one file, two answers, every check green.**

Direction D compares each `G`-row's §5.1 status against sections claiming to close it: a `## 5.14x` heading naming the gap with *"closed"*, or a scope-limits sentence opening *"Closes `GNN`"*. **Narrow on purpose** — prose that merely mentions a gap must not read as a closure claim.

**Built before the fix.** First run: `G54` and nothing else — one finding across **65 gap rows and 14 closure claims**.

### The lane-crossing gate `[V1]` (`D-82`, `D-88`)

`.githooks/commit-msg` → `scripts/lane-gate.mjs`. **Not a `C-14` check** — it runs at commit time, not under `bun run check`. The count stays nine.

It **requires a declaration rather than forbidding a crossing**:

```
Lane-Crossing: <reason>
```

| Choice | Reason |
|---|---|
| Tracked in `.githooks/`, not `.git/hooks/` | An uncommitted hook silently protects nobody — the `needs_update` (`D-78`) and `${TMPDIR}` (`D-81`) failure mode |
| Classifier imported from `lane-boundary.mjs` | A hook with its own copy of the lane map would drift from the check silently |
| `--no-verify` left open | A gate with no escape gets uninstalled; `lane-boundary` reports the crossing afterwards regardless |

**Activate:** `bun run hooks:install` (also wired to `prepare`). **Verify:** `git config core.hooksPath` → `.githooks`.

### Limits `[V1]`

- **The gate is local**, and `main` is gated by PR + a required status check (`D-89`) — **but the working branch is not**, and the merge gate runs only six of nine checks. `D-82`'s finding is now-answered, not closed.
- Direction D detects **contradiction, not correctness** — it cannot tell whether a closure claim is justified, only that two places disagree.

### Definition of done `[V1]`

1. Direction D built **before** `G54` was corrected, and found it unprompted. **Met.**
2. Gate tested four ways: single lane allowed; A+B crossing blocked with both lanes named; same crossing allowed once declared; and end-to-end through the real hook, where the commit was **refused and `HEAD` did not move**. **Met.**

---

## 13. Check 10 — the handoff channel `[V1]`

**Installed 2026-08-21 (`D-90`).** `scripts/checks/handoff-response.mjs`. **Owning lane: A.**

`D-75` required a handoff at every lane boundary and **named no location**. Lane B's surface holds nothing in `docs/`, so reporting a spec defect or a blocked dependency meant editing `docs/` — an A+B crossing that `.githooks/commit-msg` blocks. **Lane B could not speak without crossing.**

### Fails on

| Condition | Why |
|---|---|
| Malformed entry — no `Kind`, `Status`, or `Lane A` | Cannot be routed or tracked |
| `Answered` with an empty `Lane A` line | A claim with nothing behind it |
| **`Open` with no disposition** | The "feedback sits unread" case |

### Deliberately passes on

**An open entry that has been acknowledged.** A queue is healthy, and a check that is red in the normal case is one people stop reading — the reasoning `D-83` used to make `lane-boundary` report rather than forbid. **Acknowledging is not answering.**

### Limits `[V1]`

- **Form, not substance** — it cannot judge whether an answer is correct or a `Withdrawn` justified (`G65`'s limit again).
- **It cannot make Lane B write an entry.** A blocker never recorded stays invisible.
- Tracked files only, so it runs in CI — **seven of ten checks now reach CI.**

### Definition of done `[V1]`

1. Negative-tested three ways: open-with-no-disposition `FAIL`; **acknowledged-but-open PASS**; `Answered` with empty response `FAIL`. **Met.**
2. `docs/handoff/` unmapped in the lane map, so neither side crosses to use it. **Met.**

## 14. Check 11 — the phase artifact manifest `[V1]`

**Added by `D-94`, 2026-08-22, to answer a Judge deferral.** `V1-PHASE-CLOSURE.md` §1 condition 1
required an artifact list *"checkable by `ls`"* and **no list existed**, so the condition could
not fail — `a_check_that_cannot_fail` inside the document written one pass earlier to prevent
that shape. The Judge caught it; neither the raising lane nor the critic pass did.

**What it reads.** The `§5A` manifest sections of `V1-PHASE-CLOSURE.md`. Each table row whose
first cell is a backticked path is a manifest entry.

**What it fails on:**

- a manifest path that does not exist
- a manifest path that exists but is **untracked** — it cannot belong to a reproducible closure
  snapshot (`B-005`)
- a manifest section present with **no rows** — an empty list satisfies *"every path exists"*
  trivially
- an exclusion recorded **Removed** whose file is present and tracked

**What it deliberately does not do.**

- **It cannot check completeness**, and nothing can — completeness is a judgment about what a
  phase was chartered to produce. That is `C-22`, and **the control for it is the Judge.**
- It does not compare the manifest against `V1-ARTIFACT-INVENTORY.md`. The inventory is the
  **living** record and the manifest a **snapshot**; comparing them would report drift that is
  correct by design.

**Negative-tested four ways, all probes removed.** The instructive one is the third: **a scope
exclusion must not fire on presence.** The first implementation flagged `.github/workflows/ci.yml`
— correctly excluded as **Lane C's** artifact — because it conflated *"this was removed"* with
*"this belongs to another phase."* **A check that reports a disagreement true by design teaches
people to ignore it**, which is the `D-83` reasoning that made `lane-boundary` report rather than
forbid.

**Runs in CI** — tracked files only, no graph input, no history requirement.
## 15. Check 12 — the config-to-code coupling `[V1]`

**`C-17`, installed 2026-08-22 by `D-95` (raised as `B-007`).** `D-91` split ownership — Lane A
owns every row of `docs/CONFIG_LOG.md`, Lane B owns `lib/config/*.ts` — and `C-17` opened in the
same pass saying *install the check in the pass that lands `build-config.ts`*. **That pass was
`43c51ce` and the check was not installed**, so the split that created the risk ran a full cycle
with nothing watching it.

**Why the application test was not enough.** `__tests__/build-config.test.ts` asserts that
declarations **already in the code** cite `CONFIG_LOG.md`. **It cannot fail when an authoritative
row is missing from the code** — and that is the direction that matters, because it is the one
where Lane A publishes a value and Lane B never implements it. A one-way check licenses the other
direction; the same lesson `G65` and `G71` recorded for `decision-status`.

**What it fails on — both directions:**

- an authoritative `CONFIG_LOG.md` variable with no declaration in `lib/config/`
- a governed declaration in `lib/config/` with no `CONFIG_LOG.md` row

**What it deliberately does not do:**

- **It does not compare values.** A row says `5`; the code may legitimately read `5` from an env
  var or a derived expression. Comparing text would report drift that is correct by design.
- **It does not require `lib/config/` to exist.** Before Lane B's phase opens there is nothing to
  couple, and a check red on a legitimately absent directory is a check people stop reading.
- **`§7.2` derived views are excluded.** `FLAG_FOUR_EYES_LINE_SEPARATION` and
  `FLAG_LINE2_HUMAN_PRIMARY` are computed from `FOUR_EYES_MODE` and `LINE2_EXECUTOR_TYPE`;
  demanding their own declarations would require exactly the duplication `D-94` refused.
- **Two structural identifiers are excluded and named in the source** — the registry export and
  its `UNSET` sentinel. **An exclusion list is a place drift hides**, so it is kept to two entries
  and adding to it requires stating why in the file.

**Negative-tested in both directions.** On its first run it reported **thirteen** authoritative
rows with no code — the routes and the canonical sprint flags — and found two `CONFIG_LOG.md`
defects Lane A had shipped: a value stated only in prose, and a compound cell naming two variables
with the second abbreviated.

**`bun run check` is red because of those thirteen, and the red is correct: S0 is not done.**

**Runs in CI** — tracked files only, no graph input, no history requirement.
### 13.1 `C-19` — `Reopens-Phase:` enforcement `[V1]`

**Added to check 10 on 2026-08-22 by `D-95` (raised as `B-010`).** `D-93` created the field and
deferred the check because no phase had closed, which would have made it vacuous. **`C-19` was
then carried as a residual past closure while also saying it must land in the closing pass —
`B-010` was right that those are incompatible.**

**The deferral reasoning was already stale.** The error the check catches — a `Reopens-Phase:`
naming a phase that never closed — **does not require a closed phase to exist.** `B-004` and
`B-005` carried exactly that, so the check was non-vacuous the moment it was written.

**It fails on:** a `Reopens-Phase:` naming no number; naming a phase absent from the register;
or naming a phase that has never closed. **Reopening presupposes a closure**; a finding against an
open phase is an ordinary entry and needs no field.

**Negative-tested three ways**, including the positive case: with the register temporarily showing
Phase 1 closed, the same entry passes and the detail line reports it as a reopening.

## 16. B/C evidence contract `[V1]` — `D-229`

**Judge-accepted 2026-09-15**, source `docs/handoff/B-103`'s `### P2 — accept the two-way B/C
evidence contract`, applied by Lane A Code into `docs/LANE-B-WORK-ORDER.md` §6 and `.github/
WORKFLOWS-SPEC.md` §7 in the same pass. This section makes the contract's own required
"positive and negative proof" (P2's Lane C→Lane B item 5) falsifiable rather than asserted —
`D-102`'s `Applied`/`Verified` distinction applies to a documentation contract exactly as it applies
to a code control.

**What P2 requires that this section makes testable:**

| Example | Accept | Reject |
|---|---|---|
| Normal build evidence | Named command, exit status and machine-readable test/type/lint result | Unstructured broad application log offered as proof |
| Migration/deployment evidence | Artifact identity, migration version and sanitized health outcome | Environment file, service-role key, token or credential printed into output |
| Operational signal | Stable type, time, environment, correlation ID and outcome code with no raw article/client content | Production article body or unrestricted database log required for monitoring |
| Missing signal | Lane C raises one C-series deficiency with acceptance case, missing shape, sensitivity and positive/negative proof | Lane C invents an endpoint, schema or Product requirement in workflow YAML |
| Test of the tester | Deliberately absent or malformed required signal makes the verification fail for the named reason | Green workflow whose failure path was never exercised |

**Two-stage success model (`D-230`, correcting this section and `D-229`'s completion boundary).**
The paragraph this replaces made `B-103`'s own document closure depend on a real workflow run that
`D-229` never authorized — a Phase 1 documentation handoff cannot be gated on construction evidence
its own act refuses to authorize. The two stages have different evidence and different owners:

| Stage | Evidence | Lifecycle owner |
|---|---|---|
| **Contract verification — now** | Lane B and Lane C independently read the committed `docs/LANE-B-WORK-ORDER.md` §6 and `.github/WORKFLOWS-SPEC.md` §7; confirm ownership, usable fields, exclusions, failure vocabulary and that the table above maps onto real cases; cite the read commit | `B-103` P2 may become `Verified` when both reads pass — no workflow run required |
| **Implementation verification — later** | Lane B emits an authorized signal; Lane C consumes it in an authorized workflow; a deliberately missing or malformed signal turns that workflow red for the named reason | A later, separately authorized Lane B/Lane C construction unit and its own acceptance evidence — not `B-103`'s documentation lifecycle |

**`Applied` means the two work-order sections and this section exist and cross-reference each
other. `Verified` (Stage 1 only) means Lane B and Lane C have each independently read those
sections against this table and confirmed the mapping — not that either has run a workflow.**
Neither lane's own agreement with this table substitutes for that independent read, for the same
reason `D-101` created `Applied` short of `Verified`: the answering/implementing side does not
self-certify. Stage 2 is real and required before any Lane B/Lane C construction unit built on this
contract may itself close — it is simply not what closes `B-103`.

**Scope limit, unaffected here:** this section documents the evidence contract's proof obligation.
It does not itself authorize implementing the workflow YAML, the application signal, or any
telemetry — those remain separate, later-authorized Lane B/Lane C construction units, evaluated
against Stage 2 above when they are opened.
---

## 17. Which layer owes which proof `[V1]` — `D-242`

`D-242` separates Intent governance, Build governance and DevOps/DevSecOps assistance. This section
records only the proof each layer owes; the positive/negative rule itself lives in §16 and is not
restated.

| Layer | Owes | Cannot substitute for |
|---|---|---|
| **Intent governance** | An explicit outcome, acceptance boundary and change condition the Judge accepted | Any build or workflow result |
| **Build governance** (Lane B) | A method rationale per child, a failing-then-passing case (or an honest characterization), and MMF integration evidence | Judge acceptance of the business outcome |
| **DevOps/DevSecOps assistance** (Lane C) | A workflow that passes on an accepted Lane B artifact **and** fails for the intended reason when broken | Product acceptance, deployment or release readiness |

A green result at one layer is evidence for that layer only. **`[V1]` — new in this build; no earlier
section changed.**

### 17.1 Pre-push proof for xDD units `[V1]` — `D-443`

**`[V1]` — added by `D-443` (2026-10-19); the table above is unchanged.** The behaviour lives in
`FN-MULTI-LANE-AI-GOVERNANCE.md` §11; this subsection records only what each push must prove.

| Gate | Proof |
|---|---|
| Unit authority | The unit's Register act, Lane B work order and `V1-PHASE-CLOSURE.md` §5 `Active` state exist |
| Checks | `bun run check` passes, except a failure a Judge act names; hooks run |
| Red evidence (triggers (i), (ii)) | The new test fails for its stated reason; no earlier passing test now fails |
| Green evidence (trigger (iii)) | The target tests pass; no other test regresses; the component's integration evidence is accepted |
| Range | Fresh fetch; the upstream equals the expected base; the range holds only the unit's eligible commits; no held commit. Procedure: `docs/handoff/README.md` pre-push proof |
| After the push | Fetch again; the upstream equals the pushed tip |

**Coverage (G3).** Each behavioural DoR → DoD obligation maps to one `TB-1` test and its stated failure reason.
Non-behavioural DoD evidence classes are proved by their own evidence, not by a test. A missing external tool is not
missing product behaviour. Characterization of existing behaviour records an honest observation, not a manufactured Red result (`D-242`). Attempt
results and success-drift comparisons go in separate attempt records; `docs/templates/dor-dod-validation/v1.md` stays
unchanged (`D-264`).

---

## 18. Truth layers, Jev System One and the customer-acceptance harness `[V1]` — `D-259`

**`[V1]` — new in this build; no earlier section changed.** Raised as `docs/handoff/B-132` Parents 2,
3A and 7; the Judge's rulings are recorded in `D-259`.

### 18.1 Four truth layers — which record answers which question `[V1]`

| Layer | Canonical record | Answers | Never proves |
|---|---|---|---|
| **Normative intent** | The `D-29` hierarchy, arbitrated by the Register (`D-58`) | What the system is required and authorized to do | That anything was built |
| **Implemented revision** | An immutable Git commit: source, migrations, configuration, executable evidence | What one repository revision implements | That it was deployed, or what live data holds |
| **Deployed instance** | A deployment and applied-migration receipt per environment | What actually reached a named environment, and when | — **receipt contract deferred to V2** (`D-259`; owner Lane A; returns when the first V2 deployment unit opens) |
| **Searchable projection** | Graphify (`lastAnalyzedHead`) and the Encyclopedia (`ENCYCLOPEDIA-SYNC.md`) | Where a fact lives and how it relates to others | Anything the three layers above do not already record (`D-186`) |

A higher row is never overridden by a lower one. `Applied` is not `Verified`; a GitHub object is not
readiness (`D-254`); code is not deployment proof; a projection is not canonical.

### 18.2 Jev System One — two-checkpoint evidence evaluator `[V1]`

**Path and commands.** `scripts/jev/` — `bun run jev readiness|completion|pins --manifest <path>`;
`bun run jev:selftest` proves it can fail. It sits outside `bun run check`: the consistency suite
checks governance, Jev checks one MMF's evidence.

**Inputs.** A per-packet scope manifest (`scripts/jev/manifests/<packet>.json`) naming the packet, its
DoR rows, and each in-scope behaviour as *source path + canonical ID + SHA-256 of that one row* — it
cites, it never copies. Completion mode also reads a Lane B evidence manifest, whose path the work order
names.

| Mode | When | Deterministic rules | Passing outcome |
|---|---|---|---|
| **`readiness`** | Before the GitHub Issue (`DOR-R7`) | Each DoR row exists and maps exactly once, in the packet's DoR→DoD table, to existing DoD obligations with a named evidence class; each behaviour row exists once, has non-empty Given/When/Then, still matches its pinned hash, and is not `[historical]`/`[decided_target_held]` without a recorded Judge disposition; the pinned acceptance IDs equal the packet DoD's own list | `pass` |
| **`completion`** | Lane B runs it while `Active`, before handover; Lane A re-runs it after the lock returns | A passing readiness receipt for the same manifest hash; evidence for every non-exempt DoD obligation; each item's artifact exists, passed, is unchanged since its recorded revision, and cites only pinned IDs; negative evidence where required; failing-first evidence or an honest characterization for acceptance cases | `ready-for-independent-review` |

**Scope parity, widened 2026-09-24 (`D-260`, raised by `B-133`).** Parity compares the packet DoD's whole
acceptance item — wrapped lines included — with the behaviours pinned to that obligation, for **every** ID
shape (`AC-01`, `SM05-N1`), not only `AC-*`; decision, DoR, gap and handoff references on the line are not
behaviours. The self-test gained a case for each. Row matching also strips build-origin tags such as `[V1]`.

**Product-intent parity, added 2026-09-24 (`D-261`, raised by `B-134`).** Scope parity proves the packet, its
scenarios and the manifest agree with each other; intent parity proves each behaviour descends from a live
`Modular_PRD` row (`D-29`). A manifest that declares `productSource` gives every behaviour a `productAnchor`
— `"self"` for a Product row, otherwise `{ requirement, acceptance[], disposition, rowHashes }` — and readiness
fails when: the anchor is missing; the requirement or an acceptance row is absent, `[historical]` or
`[decided_target_held]`; the acceptance row is owned by a different requirement; the disposition is not
`active`; a pinned Product row has changed; the scenario row does not name its acceptance ID; or the same ID
has rows in more than one chain document with no recorded `crossTierMappings` entry. These are hash- and
ID-based comparisons, not semantic ones: whether a scenario *means* its Product row stays a human review.
**Completion** additionally fails an evidence item whose test file does not contain each scenario ID it
claims (`test-names-scenario`). The self-test covers every rule.

**Receipt.** JSON: tool/version, mode, packet, evaluated commit and clean-tree flag, generation time,
manifest and source hashes, every rule result, `advisories` (empty — no model output reaches the
gate), outcome, and the fixed statement that it grants no authority. Readiness receipts for `V1` packets
are kept at `docs/v1/work-packets/V1/receipts/`.

**Authority boundary.** A receipt is evidence. It does not check a DoR box, create an Issue, close a
lane, accept a DoD or authorize a merge. A readiness receipt is never reused as a completion receipt.

**Definition of done (this apparatus).** Both modes run; the self-test's positive fixtures pass and
every negative fixture fires its named rule; the `V1-SM05` manifest is pinned. **Met 2026-09-24.**

*Slot note `[V1]`, `D-479` item 6: the manifest pinned here moves with the `FR-15` packet to `scripts/jev/manifests/V1-SM07.json`. The 2026-09-24 result keeps its dated scope.*

### 18.3 Customer-acceptance harness — contract only `[V1]`

**Path:** `scripts/acceptance/` — **not built.** Lane A writes and runs it only in a later `Active`
turn, after Lane B's handover carries a passing Jev completion receipt. It sits outside `bun run check`.

| Element | Contract |
|---|---|
| Command | One command, one result schema, reused across MMFs |
| Scenarios | One adapter per MMF, keyed to canonical Given/When/Then acceptance IDs — no second scenario corpus |
| Runner | `bun:test` (already provisioned). Cucumber is deferred |
| Fixtures | Deterministic; local-only data (`D-252`) |
| Negative control | One deliberately broken journey that must fail |
| Output | Completed customer journeys, not a count of green checks |
| Role | With Lane A's Jev re-run, this is the DoD's non-builder independent verification (`D-259`). The Judge still accepts the business outcome; merge follows and is not DoD (`D-245`) |
| Defects found | Returned through a handoff and a newly authorized Lane B unit — Lane A does not repair application code |
