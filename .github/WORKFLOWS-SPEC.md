# `WORKFLOWS-SPEC.md` — Lane C's work order

**Written by Lane A, 2026-08-21 (`D-92`). This is the specification Lane C builds against.**

`D-84` is binding: **Lane A writes every dependency before Lane C builds a workflow against
it.** This file is where Lane A records what it has written, so that Lane C never has to read
the decision register to find out what CI is allowed to call.

**Why it sits here.** `.github/workflows/` is Lane C's surface; **`.github/` minus workflows is
Lane A's.** A spec one directory above the thing it specifies is a single-lane file for its
author and an obvious one for its reader.

---

## 1. What Lane C owns

**`.github/workflows/` and nothing else.** Not `scripts/`, not `package.json`, not
`.gitattributes` — `D-75`'s original map placed some of those here and **`D-84` corrected it**;
two commits it cited as Lane C crossings were never crossings at all.

**Deployment belongs to GitHub, not to you.** Vercel deploys from `main` on push. **No agent
deploys**, and `main` lagging the working branch is expected until Phase 3 — not a defect to
report.

## 2. What Lane A guarantees you can call

| Command | Runs |
|---|---|
| `bun run typecheck` | `tsc --noEmit` |
| `bun run lint` | `eslint .` |
| `bun test` | bun's built-in runner |
| `bun run check` | the `C-14` consistency apparatus |

**`bun run build` is not a verification gate.** `TC6` sets `ignoreBuildErrors`, and
`next build` never runs lint (the `ignoreDuringBuilds` line was removed for Next 16, `B-058`), so a build
stays green on broken types and unlinted code. **A CI job that runs only
`next build` would pass with broken types and unlinted code** — it did exactly that while ten
real type errors sat in `lib/supabase/`. Typecheck and lint stay **separate steps**.

**If a workflow needs something not in that table** — a script, a config file, a tool, a
lockfile flag — **raise a `docs/handoff/C-NNN-<slug>.md` entry of kind `dependency` and stop.**
Do not inline it in the workflow. An inlined step produces a job that passes while calling
something nobody else can run: green CI that checks something no local run reproduces.

## 3. The SKIP contract — read this before touching `bun run check`

**`graph-coverage`, `docs-drift`, `source-sweep` and `terminal-return` cannot run in a default CI checkout, and the reason is what
they read, not their number.**

| Check | Why it skips in CI |
|---|---|
| `graph-coverage` | reads `.graphify/`, which is **gitignored** — a fresh checkout has no input |
| `docs-drift` | same |
| `source-sweep` | needs **per-file history**; `actions/checkout@v4` clones at depth 1 |
| `terminal-return` | walks **per-file history** of handoff entries; at depth 1 it reports SKIP (`scripts/checks/terminal-return.mjs`, the shallow-clone branch) |

**A CI total below the local total is correct, not a regression.** They differ by the checks that this
table names, and only for the reason each row gives. **Do not "fix" a SKIP by making the check pass vacuously** — a check that cannot fail is
worse than no check, and this repository has a named failure mode for it
(`probe_that_cannot_fail`).

**No count of checks appears in this file, and none should be added.** `D-92` removed the
tallies from four documents after they drifted; `bun run check` prints the total.

## 4. Queued items

**Receiving packet (`D-381`, 2026-10-02).** These items, with `C-001`/`B-016`'s `C-24` and `C-25`, are received by
`V1-SM08` as `SM06-P3-02`–`05` — the first increment to carry Phase 3 CI work (custody moved from `V1-SM06` by
`D-479` item 8; the receipt IDs are kept). Receipt is custody, not a work
order: nothing below runs before a separately authorized Phase 3 work order and lane act. The existing `ci.yml`
job is unchanged. The `D-230` Stage 2 workflow (§8's evidence contract, exercised for real) is `SM06-P3-06`
(`D-382`). **Timing (`D-383`, applied by `D-479` item 8):** the existing CI keeps running on every push, but its result
is not a DoD prerequisite for `V1-SM05`, `V1-SM06` or `V1-SM07`; their DoD is met by local validation. None of these
items starts before `V1-SM08` entry, which requires a separately accepted baseline-promotion PR (`D-486`).

### `C-Q1` — `fetch-depth: 0`, so `source-sweep` runs in CI

**Change:** add `with: fetch-depth: 0` to the `Checkout` step in `ci.yml`.

**Why:** `source-sweep` (`G70`) compares each governing document's last-commit date against its
derived tiers. At depth 1 that history does not exist, so the check reports SKIP and the
source-side of `D-54` propagation is unverified on every merge. The same depth also makes
`terminal-return` SKIP; `fetch-depth: 0` lets both run.

**Cost, stated:** a full clone is slower. Accepted — the alternative is a governance check that
never runs on the only gate that blocks a merge.

**Prerequisite, and it is real:** this **changes how many checks run in CI**, and four documents
asserted that number as a literal. `D-92` removed those tallies first. **Had this landed before
that, the fix would have made four documents wrong** — including the two rule files every agent
reads.

### `C-Q2` — rename the CI job to ASCII

**Change:** rename the job's `name:` from `Typecheck · Lint · Test` to `verify`.

**Why:** those separators are **U+00B7 MIDDLE DOT**. GitHub matches a required status check by
that exact string. **If the protection rule was typed by hand with any other character,
protection is configured and never gates** — a guard that fails open, the `D-81` pattern.

> **⚠ This item cannot be completed by Lane C alone, and doing half of it breaks the merge
> gate.** Renaming the job while branch protection still requires `Typecheck · Lint · Test`
> means the required check never reports and **every pull request blocks indefinitely.**
>
> It fails **closed**, which is the safe direction — but it is still a stoppage.
>
> **The protection rule is a repository-settings act, not a file edit.** It is nobody's lane:
> no agent has it, and `D-89` set the current rule by hand. **Raise a `docs/handoff/` entry of
> kind `blocked-on-decision`, naming the exact old and new strings, and wait for the settings
> change to be confirmed before pushing the rename.**

## 5. Definition of done

A Lane C item is done when:

1. The workflow file change is committed **to `.github/workflows/` only** — a commit spanning
   two lanes needs a `Lane-Crossing: <reason>` trailer or `.githooks/commit-msg` rejects it
   (`D-88`).
2. **A real run is observed**, not merely a valid-looking YAML file. `R3`'s own DoD required
   `D-4` *"CI green on the current commit"* and `D-5` *"a deliberately broken type turned CI
   red, and was reverted."* **The second is the test of the tester.**
3. Nothing new is asserted about how many checks run.

## 6. How to raise anything

`docs/handoff/` — copy `TEMPLATE.md` to `C-NNN-<slug>.md`, kind `dependency` | `spec-defect` |
`blocked-on-decision` | `finding`, then stop. **The directory belongs to no lane**, so writing
there is not a crossing. Lane A must acknowledge every open entry; `bun run check` fails on one
left unread. **Acknowledging is not answering** — a queue is expected.

> **Amended by `D-272`, 2026-09-27 (Judge).** Your `C-` entries are yours: commit them yourself, **whatever your lane
> state**, by the one-entry procedure in `docs/handoff/README.md`. Name the answering lane in **`Receiver:`** —
> **`Lane B`** by default (DevOps depends on the codebase, and §7 routes signal gaps there), **`Lane A`** when the
> dependency sits on a Lane A surface (`scripts/`, `bun run check`, build config) or you are answering a Lane A request.
> The receiver, not always Lane A, acknowledges and answers.

**Never edit:** `docs/PRD.md`, `docs/source/project-charter-v1.md`,
`supabase/migrations/0001_init.sql`. **Never put secrets in a workflow file** — use repository
secrets, and never echo one into a log.

## 7. Evidence contract with Lane B

**`D-229`, Judge-accepted 2026-09-15.** Verbatim from `docs/handoff/B-103`'s `### P2 — accept the
two-way B/C evidence contract` → `#### Lane C → Lane B: bounded deficiency feedback`, the canonical
source for this text per that entry's own "P2 is the canonical source for anti-duplication
references" ruling. This section is now the executable owner; `B-103` retains the handoff evidence
and lifecycle. Lane C consumes only the allowlist recorded in `docs/LANE-B-WORK-ORDER.md` §6.

When Lane C cannot verify or monitor an accepted outcome because the application emits no stable
signal, Lane C raises one C-series entry naming:

1. the acceptance case or control that cannot be observed;
2. the exact missing signal, such as a health/readiness result, structured event, metric, trace or
   stable failure code;
3. why existing output is insufficient;
4. the minimum shape and sensitivity class needed;
5. a positive and negative proof that would make the workflow capable of failing correctly.

Lane C does not invent an application endpoint, event schema or Product requirement in YAML. Lane
A decides and documents the requirement; Lane B later implements the application signal under an
authorized work order; Lane C consumes it under its own authorized workflow unit.

## 8. DevOps/DevSecOps assistance follows Lane B evidence — `D-242`

**`D-242`, Judge-approved 2026-09-20, from `docs/handoff/B-115`.** Your role is *assistance* to Lane B
delivery: CI/CD, workflow, security, monitoring and failure-recovery validation. Meaning ownership does
not widen your surface — it stays `.github/workflows/` and nothing else (§1).

1. **Start from an accepted Lane B artifact.** A workflow unit needs the exact identity of a Lane B
   artifact and its §6 allowlisted evidence. Local state that is still changing is not an input.
2. **Prove both directions.** The positive path passes, and a deliberate failure turns the workflow red
   for the intended reason (§5 item 2; `docs/specs/SPECS-VERIFICATION-APPARATUS.md` §16).
3. **A missing signal is a deficiency, not a workaround** — raise one C-series entry under §7.
4. **You do not define Product or editorial behaviour**, choose Lane B's application design, or treat a
   green run as MMF acceptance, deployment or release readiness. Those are separate gates.
