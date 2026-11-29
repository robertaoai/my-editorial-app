# V1 Build Specification

**Date:** 2026-08-18
**Status:** **Operative.** Sequenced plan for v1. Planning only — **no build is authorized by this document.**
**Companion:** `V1-DECISION-REGISTER.md` holds the approvals and the twelve conditions.
**Supersedes:** the thirteen `docs/journal/2026-08-18-*.md` analysis files, per that register's §6. The governing set is unaffected.

---

## 1. What v1 is

`CR-19`, the customer's own success scenario, unchanged:

> Chief Editor pastes a URL → article enters pipeline → passes all five gates with logged transitions → Chief Journalist approves → article publishes to WordPress (or is marked LinkedIn-ready). Board shows 5+ articles/week, 2+ published, every transition visible, **zero bypasses**.

**`SETUP-SPIKE-000` and `V1` are separate planning namespaces (`D-185`, `D-232`).**
`SETUP-SPIKE-000/S0…S4` is the zero-to-one setup programme; its artifacts (`build-config.ts`/
`flags.ts`; `0002_s1_editorial_schema.sql`) are preserved as completed setup evidence and do not by
themselves count as `V1` sprint completions. **`V1` is a separate delivery sequence.** Its functional
milestone is reached at the end of its second functional sprint — `V1-SM05` then `V1-SM06`, below —
and V1 has no functional Sprint 3 or Sprint 4. The bare `S5` (Line 3, degraded mode) and `S6` (auth
lockdown) labels immediately below are **unrelated to this sequence and keep their existing
meaning unchanged** — they predate the namespace split and are not renumbered by it. S5 is gated on
`OD1`–`OD3`; S5's Line 3/`FR-11` portion is governed directly by `D-57`, not `OD3` or `OD4`
(`D-168`, `D-169`) — only its degraded-mode portion depends on `Q1`'s production half (`OD3`).

**Superseded in part (`D-479` item 6, decided 2026-11-07).** `V1` now has five slots, `V1-SM05` to `V1-SM09` (table
below). The sentences above that end `V1`'s functional milestone at `V1-SM06` and say `V1` has no functional Sprint 3
or Sprint 4 are history. The `S5`/`S6` labels keep their meaning.

### V1 slots — `V1-SM05` to `V1-SM09` (`D-479`; earlier `D-232`)

| Qualified ID | MMF | Status | Meaning |
|---|---|---|---|
| `V1-SM05` | `MMF-V1-PIPELINE` | Not started; not selected; DoR not written | Log; `EG1` to `EG5` on `ROUTE-PROD-1` with logged transitions; return with reason; board (state) (`D-479` item 6) |
| `V1-SM06` | `MMF-V1-PUBLISH` | Not started; not selected | Delivery: after the `EG5` final decision the LinkedIn target becomes eligible for `ManualReady` (sole requester `ROLE-SENIOR-JOURNALIST`), then the Chief Editor confirms the live LinkedIn URL (`D-479` item 7); topic and category filters; audit view |
| `V1-SM07` | `MMF-V1-CORE` (identity kept) | Not started; not selected. **`BLOCKED`** (packet status, `D-264`; updated `D-434`; moved with the `FR-15` content by `D-479` item 6): `SV-002` accepted; lifting the block requires a separate Judge decision | Newsdesk ranking and routing evidence (`FR-15`; `AC-23` to `AC-26`). DoR blocked until the `business:T*` normalisation act and the `D-434` lift |
| `V1-SM08` | `ENB-V1-RELEASE` (enabler, not an MMF) | Planned enabler work packet; no packet file yet | Hosted migration, Phase 3 CI and measured success criteria; receives `SM06-P3-01` to `SM06-P3-06` (`D-479` item 8) |
| `V1-SM09` | IP iteration (no MMF, no feature DoD) | Planned; no packet file yet | Buffer, V1 inspect and adapt, freeze decision (`D-203`), V2 backlog ranking |

**Reading rule (`D-479` item 6, decided 2026-11-07).** Text in this file dated before 2026-11-07 that says `V1-SM05`,
`V1-SM06`, or bare `SM05`/`SM06` for a slot means the binding then in force: `V1-SM05` = the `FR-15` evidence slice,
now `V1-SM07`; `V1-SM06` = board and `ManualReady`. Dated text is not rewritten.

**Current boundary and partial `CR-19` (`D-247`–`D-251`, 2026-09-21).** V1 is `V1-SM05` and `V1-SM06` and
**ends at the bounded LinkedIn target-level `ManualReady` outcome.** **It satisfies the customer's `CR-19` scenario
above only partially**: the five-gate execution and Chief Journalist approval that scenario names are neither
admitted into V1 nor sent to V2 by this boundary, and no destination is inferred for them. The quote above is the
customer's statement and stays unchanged. The `ManualReady` contract — eligibility, the sole authorized
requester `ROLE-SENIOR-JOURNALIST`, content binding, refusal and replay — is `D-250`; the physical mechanism is
Lane B's, later. Natural-person access is `ACCESS-ROLE-CHIEF-EDITOR` (`D-251`).

**Superseded (`D-479` item 3, amending `D-247`, decided 2026-11-07).** V1 now delivers the customer's `CR-19` path:
log, five editorial gates with logged transitions, final approval, LinkedIn `ManualReady`, manual publish with the
live LinkedIn URL, board and audit. The paragraph above is history. Automated WordPress publication, retry and
credentials stay a V2 target, and generated AI tagging stays `PBL-11`. Recorded drift, not changed: the frozen PRD says
"Chief Journalist approves", but on `ROUTE-PROD-1` the final decision (`EG5`) is the Chief Editor's.

**Stacked-PR boundary and migration semantics (`D-252`, 2026-09-22).** The `V1-SM05` branch and
pull request are **stacked**: based on and targeting `docs/journal-2026-08-16`, not `main`;
baseline promotion to `main` remains pending until `V1-SM05` development DoD is accepted, as its
own later act. **"Migration" means application to the persistent hosted Supabase environment
only** — the ordered-script run against a fresh, disposable local PostgreSQL instance is
mechanical verification (a replay), not a migration. `supabase/migrations/0002_s1_editorial_
schema.sql` is an existing setup-prepared candidate, now allocated to `V1-SM05`; setup work earns
it no `V1` feature-construction credit. `V1-SM05` construction is local-only; hosted `0002`
migration and Supabase A02 follow only after accepted `V1-SM05` DoD **and** an accepted, separate
baseline-promotion PR. The readiness pull request is two-state: State 1 presents readiness only,
and Judge selection, the work order and Lane B activation precede State 2 (implementation). **Local
and Supabase A01 receipts are `SETUP-SPIKE-000/S2` baseline evidence only (amended by `D-255`,
2026-09-23)**: they are not `V1-SM05` readiness evidence, gate no V1 packet, and do not satisfy final
`D-251` production classification. `V1-SM05` readiness is exactly `DOR-R1`–`DOR-R6`, with no
replacement identity gate — **amended 2026-09-24 (`D-259`): exactly `DOR-R1`–`DOR-R7`**, `DOR-R7` being
the Jev System One readiness receipt.

**Version boundary (`D-381`, 2026-10-02).** `V1-SM05` is Phase 2 code construction with local validation and
no hosted migration. `V1-SM06` is the first increment to receive Phase 3 CI work and the hosted migration:
`V1-SM06.md` "Phase 3 receipts" holds the hosted `0002` migration and A02 (`SM06-P3-01`, still in `D-252`'s order
above) and the `C-001`/`B-016` required-check work, `C-24`, `C-25` and `C-Q1` (`SM06-P3-02`–`05`). This is a
Project allocation under `NFR-04` → `AC-NF-03`, separate from `MMF-V1-USABLE`'s Product scope. **The local
`0002` replay and `V1-SM05-FV-001`'s failing-first evidence stay `V1-SM05` obligations**, Gate 2 stays a
pre-entry clearance check that cannot require `V1-SM06` execution, and existing repository CI is unchanged.
**Added 2026-10-02 (`D-382`):** `D-230` Stage 2, the B→C signal and its consuming workflow from `B-103`/`B-114`, is
`SM06-P3-06`; `B-114`'s build-method content stays in `LANE-B-WORK-ORDER.md` §7 for `V1-SM05`'s work order.
**Timing (`D-383`, Judge rulings 2026-10-02).** `V1-SM05`'s DoD is met by local validation alone; a push-triggered
CI result is not a DoD prerequisite. `AC-NF-03` still describes CI running on every push, and existing CI keeps
running. The chain is: accepted local `V1-SM05` DoD → separately accepted baseline-promotion PR (`V1-SM06`'s entry
prerequisite) → `V1-SM06` entry → separately authorized Phase 3 CI and hosted work.

**Amended (`D-479` item 8, decided 2026-11-07).** `V1-SM08`, not `V1-SM06`, is the first increment to receive Phase 3
CI work and the hosted migration. Receipts `SM06-P3-01` to `SM06-P3-06` move to `V1-SM08` and keep their IDs; until
`V1-SM08.md` exists they stay in `V1-SM06.md`'s receipt table under that custody. `D-383`'s local-validation rule
applies to `V1-SM05`, `V1-SM06` and `V1-SM07`. The separately accepted baseline-promotion PR is `V1-SM08`'s entry
prerequisite (`D-486`). `D-252`'s stacked-branch terms above stay with the content
now in `V1-SM07`; the new `V1-SM05` branch is named by its work order.

**State-1 lifecycle, branch name and sequencing (`D-253`, 2026-09-22).** The State-1 readiness PR is
**documentation-only**: no implementation change, and DoD gates acceptance and merge rather than
review approval alone. The approved feature branch is `features/feature-V1-SM05`, created by
**native Git branching** from the verified pushed remote tip of `docs/journal-2026-08-16` — a
ZIP-packaged branch initialization was proposed and **rejected**. A **GitHub Issue is created from
completed DoR evidence (`R2`–`R6`, an accepted `R6` deferral counting as complete) before the branch
and PR exist** — the Issue is external tracking, not a repository file. State 1's boundary is
content-based, not commit-count-based: every State-1 commit contains only readiness/tracking
changes, and correcting one may take more than a single commit.

**DoR precedes Issue/branch creation; remediation is exceptional (`D-254`, 2026-09-22).** For
`V1-SM05` and every later `V1` packet, an Issue or feature branch created before the packet's DoR is
fully complete (every `DOR-R*` row checked or explicitly deferred by the Judge) grants **no**
readiness, selection, work-order, lane-transfer or construction authority — its existence is a
GitHub fact, not a governance fact. A DoD checklist is defined early, as part of DoR completeness,
but is satisfied only by implementation, review and verification evidence produced during and after
construction; neither substitutes for the other. Updating an Issue created out of order is an
**exceptional remediation path**, not the normal one — costly relative to sequencing correctly the
first time — and never a reason to open a duplicate Issue.

**Publication boundary and setup transfer (`D-243`, `D-244`, 2026-09-20).** `V1-SM06` carries the narrow
LinkedIn `ManualReady` outcome — an event, not an article state; `FR-10`/`T11` live-URL confirmation and
automated WordPress are a V2-target backlog item that opens no version. **`SETUP-SPIKE-000`'s `S0`/`S1`
stay completed evidence, and each unfinished `S2`–`S4` behaviour has exactly one destination, recorded in
`D-244`** and mirrored in that sprint's work packet rather than restated here. **The setup programme is
"transfer mapped; closure pending" (`D-248`)** — it stays open while `S2`–`S4` or their residuals are
non-terminal. `V1-SM06` still depends on `V1-SM05` reaching DoD. Transfer creates no implementation, no DoD
credit, no terminal disposition and retires no packet. **Closed 2026-09-24 (`D-258`):** `S2`–`S4` are each
terminally `Deferred — closed without DoD credit`, every residual keeps its single `D-244` owner (the
`D-171` held scope or the V2-target backlog), and the setup root is closed under `D-248`'s condition.
No DoD is credited, no V2 opens and no construction is authorized. **Superseded in part 2026-09-25 (`D-264`) — the
sentence above is history:** the setup root is **not** closed. `SETUP-SPIKE-000` continues as the container for
validation attempt `SV-002` (`work-packets/SETUP-SPIKE-000/SV-002.md`); `S2`–`S4` stay terminally deferred with no
DoD credit. `V1-SM05` is **`BLOCKED`** as a packet status (not a lane state) until `SV2-U01`–`SV2-U04` meet their return
conditions and the Judge lifts the block. `SV-001` is the completed pre-selection handoff-validation history and
success-drift baseline, not a feature DoR/DoD run. Every validation attempt pins the reusable, result-free template
`docs/templates/dor-dod-validation/v1.md` by SHA-256, and future setup closure follows `D-264`'s transfer invariant.

**Amended (`D-479` items 3 and 7, decided 2026-11-07).** `FR-10` enters V1 for the LinkedIn target only. `V1-SM06`
carries Delivery: after the `EG5` final decision the LinkedIn target becomes eligible for `ManualReady`, then the Chief
Editor confirms the live LinkedIn URL (`FN-PUBLICATION-09-10-13.md` §12). The statements above that `V1-SM06` carries
only `ManualReady` and that live-URL confirmation is a V2 target are history. Automated WordPress publication, retry
and credentials stay a V2 target.

**`D-266` (2026-09-26) — `SV-002` sequence.** Loader runs `SV2-U02-A` (Claude Code, independent), `-B` (parent) and
`-C` (child) come **before** any rule-file or parity-check edit. The rule files are then refactored atomically to the
binding targets (`AGENTS.md` < 6,000 characters; `CLAUDE.md` < 300 lines; skills < 12,000 characters). `ripwire`: while
DoR is open, specification only; after DoR closes, one isolated Windows trial; then the Judge's provisioning decision.
Gate labels: 1A = `SV-001`, 1B = `SV-002`, 2 = `V1-SM05-FV-001`. `V1-SM05` stays `BLOCKED`.

**`D-267` (2026-09-26) — `SV-002` preparation, then execution; construction order.** `SV-002` is the Gate 1B attempt
record with preparation underway and no executed run result. Sequence: **(1)** Lane A prepares — coverage index,
per-handoff DoR→DoD items (`SV-002` §2.2) and DoR rows checked only on their own evidence; **(2)** the Judge selects
Lane A to execute `SV-002` (bounded-attempt authorization, not a lane transition) and comments on draft PR #2 that the
documentation is complete — an attestation of the prepared contract, not a result or an unblock; **(3)** Lane A
executes `SV2-U01`–`U04`, with the A/B/C loader runs covering how each consumer loads the cross-tool root `AGENTS.md`;
**(4)** `SV2-U03` outcome → `SV2-DOD-04` → `SV2-DOD-06` → the Judge accepts `SV-002`, lifts the block, selects
`V1-SM05` and issues the `D-242` work order → only then Lane B's state-change construction, under `V1-SM05-FV-001`
(Gate 2). Tracking follows lineage → attempt → unit → run; each attempt's own DoR/DoD sections are the instantiated
template, and template v1 stays hash-pinned. B-series children are transferred item by item with receipts before any
terminal resolution; `B-120`/`B-125` stay `Open`.

**`D-268` (2026-09-26) — transfer now, complete later; keyed children.** A handoff's remaining work is **transferred**
by a dated per-parent receipt and `Resolution: Deferred` with a `Follow-up-Tier`; it is **completed** later, when that
condition is met, through the `B-097` return protocol. `B-120` and `B-125` are handled this way; both return at Gate 2,
when the Judge selects `V1-SM05` and issues the `D-242` work order. `SV-002` §2.2 carries one keyed row per child, and
the new §3.3 seeds the `SV2-U04` child matrix (`B071-R*`, `B-095.*`, `B-096.*`, `B-104.O*`, `B-118.P*` — read **`B-118.RH*`** since 2026-09-27, the later review's Parents 1–4) with every
blocking cell `unclassified` until the mapping runs. `SV-002` §2.1 is re-derived. `V1-SM05` stays `BLOCKED`.

**`D-269` (2026-09-26) — Judge Option A, canonical absorption.** For `B-120` and `B-125`, the `D-268` return path above
is corrected: both are **`Superseded`** by *"`D-268` as corrected by `D-269`"*, terminal, with **no return trigger**.
Their remaining obligation — selection, work order, Lane B activation and construction — is received by `B-136`
Parent 3 and owned durably by the `V1-SM05` packet and its future `V1-SM05-FV-001`. Absorption completes none of
those acts; `V1-SM05` stays `BLOCKED` and gated by `SV-002`.

**`D-275` (2026-09-27) — Lane A's `SV-002` run selected.** DoR is complete; the Judge selects the bounded Gate 1B
attempt (not a lane transition). The Lane B/C read-only measurement authorizations and the isolated `ripwire` trial now
take effect. Order: `SV2-U02` A/B/C → `SV2-U03` trial → `SV2-U04` classification → DoD, each row on its own proof. The
PR #2 comment, `SV-002` acceptance and the `V1-SM05` unblock remain separate Judge acts.

**`D-401` (2026-10-03) — `GR-012` observation: no writer seen, accepted by Judge reason** (31-minute window accepted
explicitly). Lane B verifies. `V1-SM05` stays `BLOCKED`.

**`D-436` (2026-10-13) — FN lane-map sentence repair.** One stale pointer in `FN-MULTI-LANE-AI-GOVERNANCE.md` now names
the shared core in `AGENTS.md`, which `CLAUDE.md` imports (`D-337`). No V1 scope, sequence or DoD change. Its guarded
graph cycle publishes after Lane B's receipt; its unit-scoped receipt route is authorized (`D-436` item 6a, 2026-10-13).

**`D-435` (2026-10-12) — B-156 Option A repairs R1–R25 and R29.** Section-level corrections of stale current-state
text (TC6 wording, the retired three-file shared core, the CI SKIP set, rule-file merge scoping, two pointers and
the `merge6.js` note), in one guarded cycle. The publication checkpoint is the one recorded in `D-435` item 7 (A-cond).
No V1 scope, sequence or DoD change. R23 and R25 append dated later-state notes in this file. Option E, P1, P2 and the
FN lane-map sentence are not in scope.

**`D-434` (2026-10-12) — `SV-002` accepted (`SV2-DOD-06`); `B-136 (P15)` closed by its own reason.** The Judge
checks `SV2-DOD-01`, `-02`, `-04` and `-06`; `-03` and `-05` keep their earlier checkoffs. P15 clears from this act
onward. Batch 2 corrects the current-status claims that the acceptance makes stale (the §1 `V1-SM05` cell among
them), applies the reviewed scope text and one FN leaf, and reconciles the tracker; guarded cycle 2 runs under a
unit-scoped receipt route with conditional publication (P-cond). Evidence only: no V1 scope, sequence or DoD change.
`V1-SM05` stays `BLOCKED`; its unblock, Gate 2 and any work order are separate decisions.

**`D-433` (2026-10-10) — `SV2-U03` outcome: existing path with C-a.** Ripwire is not adopted. `git grep` is the
measured navigation route on Claude Code, Codex and the Antigravity IDE, within the scope check. The `AIG-04` surface
applicability is accepted. Batch 1 applies the reviewed `AIG-04` drafts, then guarded cycle 1 runs under a
unit-scoped receipt route. Evidence only: no V1 scope, sequence or DoD change. `SV2-DOD-04` is checked by the Judge
after cycle 1. The S2 order is unchanged. `V1-SM05` stays `BLOCKED`. **Item 4a (2026-10-11):** the stale
current-status claims are repaired and the deleted cross-surface rule is restored before a replacement candidate (the
first candidate is superseded unpublished). Sequence S-a: the use-case scope text goes to batch 2. No scope, sequence
or DoD change.

**`D-432` (2026-10-10) — D-431 receipt-2 route A2: candidate `4dd5029b…` superseded unpublished; this recording
first, then one replacement guarded cycle; one unit-scoped `terminal-return` recording exception.** Graph currency
only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-431` (2026-10-10) — final Gate 2 tracker re-derivation after the O0 dispositions; B-077 description update;
GR-007 all-row assessment (not complete: `B-136 (P15)` open); one guarded cycle.** Accounting only; no V1 scope,
sequence or DoD change; Gate 2 not claimed. `V1-SM05` stays `BLOCKED`.

**`D-430` (2026-10-09) — `B-077` curated-description correction: four accepted description values in three
fragment files, then one guarded candidate.** Graph description only; no V1 scope, sequence or DoD change. `V1-SM05`
stays `BLOCKED`.

**`D-429` (2026-10-08) — `B-050` amendment to `D-426`/`D-427` (final-writer observation, per-call selection,
final-state checks, exact ignored-count transient; fresh release cycle, Option B; guard and guard tests only).** Tooling
only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-428` (2026-10-08) — narrow pre-sync clean-check clarification (`B-154` F3): inside an authorized guarded
pre-sync sequence only, `docs-drift` may be the sole expected failure; no general red-check commit permission.**
Governance only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-427` (2026-10-07) — `B-050` repeat-provenance amendment A-PR5a-1 to `D-426` (three exact fields under per-run
bindings; guard and guard tests only).** Tooling only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-426` (2026-10-06) — `B-050` prevention work order: whole-unit guarded rebuild prevention (recording as a bounded
three-file unit; implementation on eight source paths; revision 2–5 plan; P7 fixture-only recovery proof, P8 flake stop;
five ordered receipts).** Tooling only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-425` (2026-10-06) — `B-050` stage F3 work order: guarded live publication and runbook adoption (five paths; handoff-only
fast-forward source rule; no fallback; five ordered receipts).** Tooling only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-424` (2026-10-06) — `B-050` F2 corrections (fixture boundary, hash-bound names, full edge parity, source re-check at
publication) and changed-symbol description review.** Tooling only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-423` (2026-10-06) — batch: prune-step maintenance; `B-050` stage F2 work order (disposable targets only);
`SV-002` §5 applied with the U03-evaluation correction.** No DoD box is checked; no V1 scope, sequence or DoD change.
`V1-SM05` stays `BLOCKED`.

**`D-422` (2026-10-05) — `D-421` amended: the stale-symbol prune runs after the docs-layer restore; the count is 14,
not 3.** Procedure order only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-421` (2026-10-05) — F1 bounded decoding policy accepted; a sync step retires stale generated code symbols.**
Tooling and procedure; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-420` (2026-10-05) — `B-050` F1-R3 correction act (one shared bounded decoding policy), within F1's three paths.**
Tooling only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-419` (2026-10-05) — `B-050` F1-R2 correction act (full-value and encoded path recognition), within F1's three
paths.** Tooling only; no V1 scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-418` (2026-10-05) — `B-050` stage F1 work order (validators and journal check only); `B-106` row closed by
individual custody reason; P15 DOD-01/02 index directed.** Tooling and accounting; no V1 scope, sequence or DoD change.
`V1-SM05` stays `BLOCKED`.

**`D-417` (2026-10-05) — RH4 and `B-117` rows closed on their `D-416` reasons after independent custody review;
`B-050` re-run and repository-procedure prevention scope recorded.** Accounting only. No scope, sequence or DoD change.
`V1-SM05` stays `BLOCKED`.

**`D-416` (2026-10-05) — held batch: `B-071` row closed by its Verified header; `GR-021` received; RH4 transfer and
`B-117` custody accepted; `B-077` criteria; `B-050` diagnostic-only work order.** Accounting and custody only; no repair.
No scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-415` (2026-10-05) — `B-071` Re-close authorized; GR-007 plan accepted; `B-118.RH4` and `B-117` reasons
deferred; Lane B named as `B-077`'s reviewer.** Accounting only; the `B-071` tracker row stays open until Lane B's
review. No scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-414` (2026-10-04) — P2 batch: Sheet 1 column F corrected; GR-010 namespaces, GR-011 source fidelity, GR-009
count meaning; A4 review threshold received.** Documentary only; application routing unchanged; the A4 formula stays
unratified. No scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-413` (2026-10-04) — P3c/P4: five rows closed by individual Judge acceptance; storyboard §4 current-use notice
applied.** `B-118` RH1–RH3 (`GR-006`), `B-119` and `B-095.D3` (`GR-005`). FB-05 stays open. No scope, sequence or DoD
change. `V1-SM05` stays `BLOCKED`.

**`D-412` (2026-10-04) — Batch 2: eleven custody receipts applied and closed by individual Judge acceptance.**
`GR-016`–`GR-020` hold `B-071`'s five children; `B-084` A4 holds `B-095` D2b/S5; `B-096` holds GA1/S16; `GR-001`/`GR-003`
are reaffirmed. Custody, not delivery. No scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-410`/`D-411` (2026-10-03) — label-ingest procedure clause applied; Batch 1 closes three non-SM05 rows.**
`B-046`, `B-095 (B-095.D1)` and `B-104 (B-104.O3)` are closed by individual Judge acceptance. One graph sync follows,
released after Lane B's review. No scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-409` (2026-10-03) — live graph sync under S2.** Verified backup, a run at the pinned revision, member-named
community labels; the graph stays an unreleased candidate until Lane B's review. No scope, sequence or DoD change.
`V1-SM05` stays `BLOCKED`.

**`D-408` (2026-10-03) — option (b) migration applied.** 126 fragments no longer store `community`/`community_name`;
`merge7.js` refuses them and no longer pins labels 28–30; `graph-coverage` enforces it. No live graph sync, scope,
sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-407` (2026-10-03) — community-field ownership: option (b) selected as direction; migration packet
commissioned.** No tracked edit, live sync, scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-406` (2026-10-03) — two-source wording correction; Route 1 isolated graph experiment authorized.** FN-AUDIT §5
leads with V1 supplied-fact behaviour; Addendum §2.1 `A6` points to §2.4. Encyclopedia Entry 02 needs no update. No
live graph sync, scope, sequence or DoD change. `V1-SM05` stays `BLOCKED`.

**`D-405` (2026-10-03) — `A6` retention completion.** Addendum §2.4 records `A6` ratified (`D-404`); the Business
Case, DECISION_LOG, Blueprint and FN-AUDIT `AC-12a` agree. `AC-12a`'s valid / missing-or-invalid / elapsed-only cases
are later `V1-SM05-FV-001` inputs. No scope, sequence or DoD moves; no code or job. `V1-SM05` stays `BLOCKED`.

**`D-404` (2026-10-03) — `A6` retention correction applied; `A6` ratified at 90 days.** `Modular_PRD` §6.3 and
`AC-12a`, the Business Case, `CONFIG_LOG` and `DECISION_LOG` carry `D-381`'s meaning. No scope, sequence or DoD moves;
no job, migration or runtime change. `V1-SM05` stays `BLOCKED`.

**`D-403` (2026-10-03) — 13 R1 receipts received; 23 `O5` reasons accepted; `B-050` proof commissioned.** `SV-002`
§2.3.1 re-derived at `17741a8`. No scope, sequence or DoD moves; Gate 2 is not claimed. `V1-SM05` stays `BLOCKED`.

**`D-402` (2026-10-03) — `GR-012`/`GR-013` Verified on Lane B's `6bc0e99` review; records and graph corrected.** `SV-002`
§2.3.1 re-derived at `1f9bb6a`. No scope, sequence or DoD moves; Gate 2 is not claimed. `V1-SM05` stays `BLOCKED`.

**`D-400` (2026-10-03) — P4b commissioned.** `sync-docs` prose corrected; one observation session for `GR-012`, with
"no writer seen" accepted as an outcome by Judge reason. `V1-SM05` stays `BLOCKED`.

**`D-399` (2026-10-03) — F1 second repair.** The fixture restore refuses hard links and checks regular-file identity;
`GR-013`'s criterion now describes the selected isolation design. Lane B verifies. `V1-SM05` stays `BLOCKED`.

**`D-398` (2026-10-03) — `B-155` F1 repaired; F2 ruling.** The fixture restore now enforces physical containment
and refuses before any write; `GR-015`'s template wording is narrowed under `D-58`. Lane B verifies. `V1-SM05` stays
`BLOCKED`.

**`D-397` (2026-10-02) — `GR-013` delivered.** `bun run fixtures` runs in a disposable worktree pinned to `HEAD` and
never writes the caller's checkout; concurrent runs are safe. Lane B verifies. `V1-SM05` stays `BLOCKED`.

**`D-396` (2026-10-02) — P4a issued: `GR-013` disposable fixture isolation.** One bounded Lane A tooling unit on
`scripts/fixtures/`, specified in `GR-012-013-SPEC.md` §§1 and 4 and verified by Lane B. It is Phase 1 tooling and does
not unblock `V1-SM05`.

**`D-393` (2026-10-02) — `GR-004`/`GR-002` Verified; `GR-012`/`GR-013` specified, not delivered.** Independent
reviews by Lane B and Lane C verify both receiving rows. `GR-012-013-SPEC.md` drafts disposable fixture isolation
(Judge-selected) and the sync-docs correction and writer investigation. Delivery needs its own work order; `V1-SM05`
stays `BLOCKED`.

**`D-374` (2026-10-01) — homes for `B-150`'s accounting and residuals.** `SV-002` §2.3.2 is the review-accounting
ledger (accounting, never clearance). `GOV-RES-001` is created at its first receipt (`B-104.O2`–`O4`) as the one
governance residual packet. `B-106` is receipted as Product beside its owning `Modular_PRD` rows, with its `A6`
collision awaiting arbitration. Gate 2 still needs every non-SM05 row closed under `D-364` item 4. The `D-267`
order is unchanged, and `V1-SM05` stays `BLOCKED`.

**`D-373` (2026-10-01) — `U3` applied: Jev enforces the four intake cases.** FN-GATES §4.6 gains `SM05-IN1`–`IN4`,
anchored to `FR-15`. The `V1-SM05` Jev manifest pins them, and "Intake source fixtures" joins `failingFirstRequired`
and `negativeRequired`. The `DOR-R7` receipt was re-issued as `pass` at `31bcf3a`. This supersedes `D-288` item 5's
"Jev kept". The `D-267` order is unchanged, and `V1-SM05` stays `BLOCKED`.

**`D-364` (2026-09-30) — handoff clearance before Gate 2.** Gate 2 gains an entry condition. Every non-SM05 handoff
must be closed, meaning an independent `Verified-By` or the Judge's recorded acceptance; this includes entries with no
SM05 intersection. Every SM05-scoped obligation must also be received into the `V1-SM05` DoR→DoD with a receipt.
`SV-002` §2.3, re-derived with an Order column (`O0`–`O5`), becomes the single Gate 2 tracker, and `closure-readiness`
gains a Gate 2 mode that can fail. The re-close form for returned entries (`D-363` option (a)) and Jev enforcement of
the four intake cases (superseding `D-288` item 5) are adopted. Lane A's order: `U1` re-close controls, then `U2`
tracker, then `U3` Jev, then source closures, each independently reviewed. The rest of the `D-267` order is unchanged,
and `V1-SM05` stays `BLOCKED`.

**`D-362` (2026-09-30) — `SV2-DOD-03` checked by the Judge.** The loader question is resolved on delivery plus the review chain (`D-356`–`D-361`). The remaining `SV-002` DoD rows are `01`, `02`, `04` and `06`. The `D-267` construction order is unchanged, and `V1-SM05` stays `BLOCKED`.

**`D-356` (2026-09-29) — `D-324` amended: `SV2-DOD-03` on delivery plus review.** The activation and adherence
probes leave the Gate 1B path and move to a rule-activation follow-up packet, scoped later with its design fixed
before any run. Remaining for `SV2-DOD-03`: the Codex CLI (measured or Judge-waived) and the Level 1 and Level 2
reviews. The `D-267` construction order is unchanged, and `V1-SM05` stays `BLOCKED`.

**`D-337` (2026-09-29) — the `SV2-U02` rule-file change applied (`SV-002` §3.6.6 step 3).** The shared core now lives
once, in `AGENTS.md`; `CLAUDE.md` imports it with `@AGENTS.md`; `GEMINI.md` is Lane C's file; the pre-refactor text is
kept verbatim in `docs/governance/agent-rules-reference.md`; the `rule-budget` check replaces `shared-core-hash`. Next
in sequence: re-measure every surface against the new files, the activation and adherence probes, Level 1 and Level 2
review, and only then `SV2-DOD-03`. The `D-267` construction order is unchanged, and `V1-SM05` stays `BLOCKED`.

**`D-289` (2026-09-27) — `SV2-DOD-05` checked by the Judge.** The `SV2-U04` contract dependency is resolved for Gate
1B, after Lane B's four label corrections (`B-142` second pass) were applied. The remaining `SV-002` DoD rows (`01`–`04`
and `06`) and the Gate 2 obligations are unchanged. `V1-SM05` stays `BLOCKED`.

**`D-288` (2026-09-27) — the "Intake source fixtures" DoD item gains a fourth case.** A Markdown representation with
no original URL is refused. Each case needs its own distinct artifact, because Jev's label-level check alone cannot
prove the refusals, and the Judge kept the Jev manifest unchanged. Every `SV2-U04` blocking row now meets its Gate 1B
condition, so `SV2-DOD-05` is reviewable but not checked. `V1-SM05` stays `BLOCKED`.

**`D-287` (2026-09-27) — `V1-SM05` DoD gains "Intake source fixtures".** It holds the three fixtures of
`FN-GATES-01-05.md` §4.6 rule 6 (accepted `D-286`). The DoR→DoD map now lists it under `DOR-R1`. Jev completion
mode requires evidence for it; the Jev manifest is unchanged, and readiness still passes. `V1-SM05` stays `BLOCKED`.

**`D-276` (2026-09-27) — `SV2-U04` mapping approved; order amended.** The `D-275` order above is superseded:
`SV2-U02` A/B/C runs **and** `SV2-U04` classification run in parallel → `SV2-U03` trial → DoD, each row on its own proof.
Classification starts only after the §3.3 schema correction has its own Judge act and is applied. Loader runs are
pinned to `0e33683` by SHA-256 of their in-scope files. The PR #2 comment is recorded as Judge-authorized and executed
by Lane A. `D-267`'s construction order is unchanged, and `V1-SM05` stays `BLOCKED`.

**`D-270` (2026-09-27) — `SV-002` readiness rows.** `SV2-DOR-06` (governance boundary) is **checked** on the recorded
exclusions of `D-264` and `D-266`–`D-270`. `SV2-DOR-03` (unit bounds: inputs, output, stop) and `SV2-DOR-05` (natural-
sentinel loader method, navigation pass criteria, blocking rule) are written in `SV-002` §3/§3.4 and stay unchecked
until Lane B's Level 1 review. `SV2-DOR-04`: the Judge authorizes one read-only measurement turn each for Lane B and
Lane C, effective when Lane A's `SV-002` run is selected — no lock transfer, no lane-state change; Lane C's receipt
enters as Judge-supplied evidence. `SV2-DOR-02` and every `SV2-DOD-*` row stay open. `V1-SM05` stays `BLOCKED`.

**`D-271` (2026-09-27) — global Project scope for AI governance.** The AI tools that build the codebase are **global
Project scope** (`AIG-01`–`AIG-06`, `Modular_PRD.md` §7.2a): no Product feature, module or sprint slot, but real work
sequenced here and in `SV-002`. Control files: `docs/fn-specs/FN-MULTI-LANE-AI-GOVERNANCE.md` →
`docs/specs/SPECS-MULTI-LANE-AI-GOVERNANCE.md` → `docs/specs/ux/UX-MULTI-LANE-AI-GOVERNANCE.md`. **Requester and
responder are distinct:** Lane A coordinates each request, the owning lane does the work, and the lock governs only
writes to owned files, so read-only measurements need no lock. **`SV2-DOR-04` checkoff amended:** pre-run access proof
for Routes A, B and C before run selection. §3.4 gains blind positive/negative controls and an `inconclusive` outcome.
**DoD for this pass:** the three files exist, are tied to `AIG-*` and reviewed by Lane B; no rule file is edited before
the `SV2-U02` report (`D-266` item 2).

**`D-272` (2026-09-27) — handoff series ownership.** `B-` entries: Lane B raises, owns and commits; **Lane A** answers
and commits. `C-` entries: Lane C raises, owns and commits, naming its receiver in `Receiver:` — **Lane B** by default,
**Lane A** for Lane A surfaces or Lane A requests; the receiver answers and commits. Each lane commits its own series
**whatever its lane state**; the one-entry procedure is unchanged. `handoff-response` enforces the receiver field. The
rule files still say Lane A answers every entry; that wording is **queued for the `AIG-06` refactor** after the
`SV2-U02` report, and the Register wins meanwhile (`D-58`).

Neither slot reuses or renames the `S5`/`S6` labels above. Their DoR and DoD are **defined in their work packets (`D-245`, 2026-09-20)** and are not complete:
each DoR box is checked only against current evidence, and Lane B's feasibility review and the Judge's
acceptance of the business outcome are pending. The reusable one-MMF pull-request template
(`.github/PULL_REQUEST_TEMPLATE/v1-mmf.md`) is created by the same decision and selects nothing. The
derived `S2`/`S3`/`S4` rows in `Modular_PRD.md` §8.1 are **not** presumed to map onto `V1-SM05`/
`V1-SM06` by number — that reconstruction is open work, not yet done (see `Modular_PRD.md` §8.0/§8.1
cross-reference note).

**Per-sprint/per-MMF ranked checklists live in `docs/v1/work-packets/` (`D-240`, 2026-09-17).** This
section remains the **sequence and scope narrative** — the one owner of that fact; the DoR/DoD
checklist, dependencies, artifact paths and evidence links for each of `V1-SM05`, `V1-SM06`, and
`SETUP-SPIKE-000`'s `S2`–`S4` live in their own packet file, cited here rather than duplicated.

**Readiness consumes the layer split (`D-242`, 2026-09-20).** DoR/DoD and the work order treat the MMF
as Intent governance's accepted input, the child unit and xDD choice as Lane B Build governance, and
Lane C's assistance as following accepted Lane B evidence. `D-242` states each layer's canonical
destination once; this file moves no scope, sequence or DoD by citing it.

**DoR dependency, not construction authorization (`D-232` follow-on; operation contracts recorded
under `D-233`, corrected 2026-09-17).** `V1-SM05`'s pre-`T1` business boundary is settled — Judge
clarification, `requirements-traceability-map.md` §6.1, `FN-GATES-01-05.md` §3.0. `docs/handoff/
B-071`'s `B071-R204` named three required Sheet 2 operations (`OP-PITCH`, `OP-DRAFT`,
`OP-FINAL-SIGNOFF`); **all three now have a decided or accepted contract** (`D-233`,
`factory-route-operation-crosswalk.md` §4.1) — `B-071` itself is unedited and still shows them as
open; the resolution lives in `D-233` and the sections cited below. This is the consolidated parent
checklist; it replaces, not duplicates, the earlier list:

| Parent | Child contract | Completion evidence |
|---|---|---|
| `DOR-R1` — pre-T1 record and event contract | Canonical intake/work-order/route record; Chief Editor supplier identity; acceptance event permitting `EW`; stored route R/A; no copying into each transition | One schema-neutral contract names fields/events, authority and audit projection |
| `DOR-R2` — `OP-PITCH` atomic contract | **Resolved 2026-09-17** — for `V1-SM05`'s fixed `ROUTE-PROD-1`, Reporter is the selected executor at business judgment stage 1, consuming Sheet 2's preserved multi-`R` row without collapsing it; see `factory-route-operation-crosswalk.md` §4.1. Failure/replay/idempotency shape still to be drafted from this rule | Positive case creates one completed pitch/classification; duplicate event creates no second completion |
| `DOR-R3` — `EW` refusal/retry contract | Missing/unaccepted intake, duplicate `EW`, failed pitch, later legitimate new workflow | BDD cases show no gate/state advance, stable workflow identity and append-only failure/retry evidence |
| `DOR-R4` — required Route-1 operation contracts | **`OP-DRAFT` resolved 2026-09-17** — Reporter is Route-1's executor (corrected: an earlier pass here wrongly named Journalist, who belongs to `ROUTE-PROD-2`); Chief Editorial Desk is the recorded application-default `A` (crosswalk §4.1). **`OP-FINAL-SIGNOFF` is ACCEPTED, attesting party corrected 2026-09-17 (`D-237`), party identity narrowed 2026-09-17 (`D-238`)** — the human Editor-in-Chief (`EDITORIAL-ROLE-EDITOR-IN-CHIEF`, not access-control `ACCESS-ROLE-CHIEF-EDITOR`, renamed `D-251`) performs the A-only attestation, Desk Editor is `C` not `A`, no synthetic `R`, idempotent replay per revision, fresh attestation on relevant revision, opens human review only (crosswalk §4.1/§4.2). `OP-COPY-EDIT`'s source `R` corrected to Chief Journalist (`D-236`), already `VERIFIED`, unchanged shape | Every required operation has one executable atomic/milestone shape before T5 readiness |
| `DOR-R5` — UI and target visual contract | UI separates supplier, route R/A, current gate executor and article state; storyboard gets one target normal/revision sequence and matching data flow | Chief Editor walkthrough and Lane B/C review trace each visible fact to one authoritative record/event |
| `DOR-R6` — Encyclopedia review | Entries 01/05/06 (Entry 05 added `D-244`) reviewed against the corrected text; sync disposition recorded | Hosted and local status agree, or an explicit opt-in deferral is recorded — not merely flagged |
| `DOR-R7` — Jev readiness receipt (`D-259`) | Every in-scope behaviour pinned by source, ID and row hash; the packet's DoR→DoD map complete; scope equal to the packet DoD's own acceptance list | A passing `jev readiness` receipt for the packet's manifest, evaluated at a clean commit |

**`B071-R204`'s three operation-contract questions are now resolved or accepted** (`D-233`,
2026-09-17): `OP-PITCH`/`OP-DRAFT` via the Route-1-scoped application-selection rule; `OP-FINAL-
SIGNOFF` via the accepted A-only contract. `DOR-R2`/`DOR-R4` can proceed to drafting the remaining
failure/replay detail; none of the six rows authorizes code, schema, or deployment.

**`DOR-R5`/`DOR-R6` status (`D-256`, 2026-09-24).** `DOR-R5`'s storyboard owner now exists as **Panel
A11** (normal and revision sequences, data flow, one-source visible-fact table). It is authored, not
accepted, and closes on the completion evidence in the table above. `DOR-R6`'s hosted comparison is
done: Entries 01/05/06 each needed an update, and v15 is republished. The box waits on Lane B's
confirmation under `V1-SM05.md`'s checkbox rule. `V1-SM05`'s DoD gains one accepted-contract
traceability criterion (`docs/handoff/B-127` Parent 3). No sequence changes: Issue, branch and State-1
PR still follow full DoR acceptance (`D-253`/`D-254`).

**`D-259` readiness pass (2026-09-24).** `DOR-R5` and `DOR-R6` are **checked**: the Judge accepted
`W1`–`W3` (recorded in Panel A11.5, with the `W2` downstream-evidence rule written into A11.2),
Lane B/C reviewed Panel A11, and Lane B read the v15 export directly under Option 2 (`docs/handoff/B-131`).
`DOR-R7` is **added and open**: Jev System One (`SPECS-VERIFICATION-APPARATUS.md` §18.2) is built,
and its first `V1-SM05` run fails `row-in-scope` on `AC-05a`/`AC-06a` — both `[decided_target_held]`
rows describing `transition:T5`/`T6` execution this slice does not claim (`D-249`). That is a Judge
disposition, not an edit. The packet's DoR→DoD map is recorded once in `V1-SM05.md`; the Issue template
is `.github/ISSUE_TEMPLATE/v1-mmf.md`. **Sequence after the DoR completes:** Issue → native branch →
State-1 PR (each separately authorized) → Judge selection and work order → Lane B `Active`, which runs Jev
completion before handover → Lane A re-runs Jev and runs the customer-acceptance harness
(`scripts/acceptance/`, contract only, §18.3) as the non-builder verification → Judge accepts the DoD →
merge. The deployed-instance receipt is deferred to V2 (§18.1).

**`D-260` — Option A, `DOR-R7` closed (2026-09-24).** The Judge ruled `V1-SM05` is the evidence slice of
`business:T1`–`T5` stage, task and evidence records. `FR-04a`/`FR-05a` and `AC-05a`/`AC-06a` (technical
`transition:T5` review bundle, `transition:T6` gate) leave the packet and stay held under `D-171`, unchanged in
`Modular_PRD.md` §9, with no later packet named; `AC-11`/`AC-12` (transition-row audit) leave with them. The
packet now cites `FN-GATES-01-05.md` §5's `[V1]` `AC-01`, `AC-02` and the new §4.4 journey scenarios
(`SM05-N1`–`N6`, `SM05-RV1`/`RV2`, `SM05-F1`, `SM05-X1`), restated from the accepted Panel A11 with no new
behaviour. Jev's scope parity now covers every ID shape. `DOR-R7` is checked on a passing readiness
receipt evaluated at a clean commit; **every `V1-SM05` DoR row is now checked.** Issue, push, branch and
State-1 PR remain separately authorized acts (`D-253`).

**Superseded in part (`D-479` items 5 and 6, decided 2026-11-07).** This paragraph's `V1-SM05` is the `FR-15`
evidence slice, now `V1-SM07`. `FR-04a`/`FR-05a`, `AC-05a`/`AC-06a`/`AC-07a` and `AC-11`/`AC-12` now belong to the new
`V1-SM05`, for `ROUTE-PROD-1` only, so "no later packet is named" no longer holds. Multi-reviewer routes, `AC-05b` and
`AC-07b` stay held under `D-171`.

**`D-261` — Product owner for the slice; `DOR-R7` reopened, then re-closed (2026-09-24).** `docs/handoff/B-134`
showed the `D-260` receipt proved only that the lower tiers agree with each other: the §4.4 scenarios had no
`Modular_PRD` owner, and `AC-01` carried two meanings. `Modular_PRD.md` now owns the slice as `US-15`/`FR-15`
with `AC-23`–`AC-26`; every `FN-GATES-01-05.md` §4.3/§4.4 row names its Product anchor; `V1-SM05` stops citing
`AC-01` and keeps `AC-02`; `FR-01`–`FR-04` stay technical-transition targets and `FR-04`/`FR-05` appear only
as display provenance. Jev readiness adds **Product-intent parity** and Jev completion requires each test file to
name the scenario ID it proves. **Method:** Commit A lands the specs, manifest and engine with `DOR-R7`
unchecked; a readiness receipt is generated at that clean commit; Commit B records the receipt and re-checks
`DOR-R7`. Push, Issue, branch and State-1 PR remain separately authorized acts (`D-253`).

**`D-262` — Issue and branch recorded; State-1 delta opened (2026-09-25).** GitHub Issue #1 now tracks `V1-SM05`. It
was created after every DoR row was checked, which is the normal `D-254` path; its URL is recorded once, in the
packet's traceability field. `features/feature-V1-SM05` was created by native Git branching at `9b2ddf3`, the
pushed journal tip. This pass is the branch's first documentation-only commit. After Judge authorization under
`D-253`, it was pushed and opened as draft State-1 PR #2 against `docs/journal-2026-08-16`. In State 1, the PR template's
selection, `Active`-lane and work-order items are recorded as *not yet*, not invented. Selection, the `D-242` work
order and Lane B activation still come before State 2.

## 2. Sequence

```
T0 ──▶ T1 ──▶ S0 ──▶ S1 ──▶ S2 ──▶ S3 ──▶ S4
 │                    ▲
 └──▶ T3 (POC lane)   └── T2 decisions must ALL be settled before this migration
      runs parallel, no build dependency
```

**Build-lane phase sequence (`D-75`, binding).** The sprint sequence above is *what* gets built.
This is *who* builds it, and in what order:

```
Phase 1 — Lane A (Claude Code)  ──▶  Phase 2 — Lane B (Codex)  ──▶  Phase 3 — Lane C (Antigravity)
ORCHESTRATION                        THE APPLICATION               .github/workflows/ ONLY
docs/, scripts/, .claude/, .agents/, app/, lib/, components/,
.github/ except workflows/,          supabase/, __tests__/
rule files, build config
     └── handoff, not a commit ────────────┴── handoff, not a commit ────────────┘
```

**Exactly one lane is `Active` at a time** — one desktop app, unchanged — and **while it runs the
other lanes are `Blocked`** unless one is nominated `Eligible` as its successor (`D-156`,
superseding `D-108` — `Eligible` is the selection step, at most one, and Lane A holds `Active`
by default). *This paragraph read "Phase 1 is current" and
presented a strict `A → B → C` gate — superseded by `D-100`'s continuous cycle, given precise
states by `D-101`, corrected to the exclusive lock by `D-108`, and corrected again by `D-156` —
`D-108` had made `Eligible` a post-release state for every lane at once, removing the nomination
step (`G110`). It also **named which lanes held
which state while claiming not to restate live state** — the naming is removed (`D-152`, raised in
`B-033`'s verification review).* **The live state is `V1-PHASE-CLOSURE.md` §5 and nowhere else**;
this document does not restate it.
Work outside the active lane is **specified, never applied** (`D-56`). **Lane A writes every dependency before Lane C builds a workflow against it (`D-84`)** — the original map put `scripts/` and `.gitattributes` in Lane C and was corrected. **The working branch has no PR merge gate (`D-82`).** Local lane declarations and checks support the
lane rule; they do not confer authority. The commit-message control records declared crossings and
can refuse an undeclared multi-lane commit; it does not prevent every unauthorized file edit. `D-88` records the commit-message crossing control and `D-89`
records the main-branch PR/status gate. Live Phase 3 settings and compatibility evidence remain
with `B-016`/`C-001`, received by `V1-SM06` as `SM06-P3-02`–`04` (`D-381`); a documentation statement here
is not verification of those settings.
Deployment is Lane C and GitHub — **`main` lagging this branch is expected until Phase 3 and is not
a defect.** The development lane model is **not** the product Three Lines (`OD1`–`OD3`) and **not**
`OD4`; `D-75` records why the vocabularies are kept apart.

**Lane A single ownership (`D-227`, superseding `D-200`/`D-201`/`D-202`).** One lane, one lock, one `Active` row, one owner — the phase register still carries **no tool dimension**: **Phase 1 is Lane A**, full stop. **Claude Code owns, updates, validates and commits every canonical governance and documentation source assigned to Lane A** — `docs/`, `scripts/`, `.claude/`, `.agents/`, `.codex/`, `.github/` except `workflows/`, the rule files, and build config. There is no second Lane A tool with its own content surface. **Claude Cowork's role is narrower and lives inside `docs/handoff/`** — it may receive and analyse Lane B/C handoff entries and draft Lane A's answer text there; it does not own, edit or commit any canonical source. `docs/handoff/` stays unmapped (`D-90`); `.github/workflows/` stays Lane C's (`D-75`). Claude Code returns work to Cowork **through the register** — its turn report **is** the boundary decision section, cited from `V1-PHASE-CLOSURE.md` §5.0a (`D-138`), unaffected by `D-227`. **The `A-NNN` series is withdrawn** (`D-203`, against `G102`); `ENTRY_FILE` stays `[BC]` and no reader changes (`D-209`). This section's own obsolete `A-` activation tail was found and removed by `D-213`, which replaced it with this record rather than leaving a channel-that-no-longer-exists instruction live. **`C-35`'s tool-crossing family (Cowork/Code sub-surface crossing) was a live classifier** (`A_SUB`/`subOf`/`bySub` in `scripts/checks/lane-boundary.mjs`) with zero test coverage — untested is not unimplemented (`D-228` corrects `D-227`'s earlier "retired before implementation" claim). The classifier is now **removed outright**: there is no second Lane A surface left to classify. The **lane-crossing family** (`D-88`, Lane A/B/C) is unaffected and remains a separate, live control.

**Sprint freeze state (`D-203`).** A sprint freezes when its successor opens. **`S0` and `S1` are FROZEN** — both completed with artifacts (`build-config.ts`/`flags.ts`; `0002_s1_editorial_schema.sql`) and both were succeeded. **`S2` is the current scope** and is held under `D-171`. **V1 is NOT frozen** — a version freezes only when its successor opens, and `V2` does not exist. A change to a frozen sprint is a backlog item naming its target sprint, never an edit.

## 3. Pre-build

### T0 — documentation, no decision required *(6 items)*

Executable now. Exact procedure, target text, and verification are in `docs/journal/2026-08-18-t0-execution-runbook.md`, which is **retained as the working procedure**.

`G4` `CR-15` scope note · `G8` exclusivity window is POC-only · `G14` `NG-02` v1 annotation · Step 1 register `PSK-10` · Step 2 report immutability rule · Step 3 assurance-gap disclosure.

**Output:** 4 files edited, `Modular_PRD` → v1.6, traceability map → v1.3, one commit.

### T1 — Chief Editor decisions before S0 *(23 items)*

> **T1's first deliverable is its own runbook (`D-21`/`G31`).** T0 has six items and a full procedure with exact text, version discipline, and verification. T1 carries twenty, touches governed documents, and touches the two files every agent reads first — with no procedure at all. Produce the runbook before executing the rest.

**Four items land in a single edit to `CLAUDE.md` and `AGENTS.md`** — repoint off the stale plan pack (`A7`), cover `AGENTS.md` (`G5`), name `docs/v1/` as operative (`D-15`), and state the output contract (`D-20`). One edit, four payloads.

Additional T1 items beyond the table below: `D-15` `docs/v1/` pointer · `D-16` EMS audit citation · `D-19` artifact inventory into each sprint DoD · `D-20` output contract · `D-21` T1 runbook.

| Group | Items | Gates |
|---|---|---|
| **No dependency, start now** | `R3` test runner + CI · `G5`/`QE` extend `A7` to `AGENTS.md` · `Q0` record `A2` ratification · `R2` close `D4` | Every later DoD |
| **Gate later sprints** | ~~`Q2` Line 3 executor~~ answered, `D-57`/`D-167`/`D-168` · `Q3` publish path · `Q4` OD2 trip-wire scope · `Q5` retry scheduler · `Q6` build gates · ~~`Q12` Three Lines re-citation~~ answered, `D-163` | S2, S4, S5 |
| **Governance placement** | `QD` revenue rule home · `QC` domain assignment · `Q8`/`R5` route `FB-01`–`08` · `R4` propagate `PSK-01`–`10` | Scope disclosure |
| **Wording fixes** | `G23` `FR-13` bypasses deliberation not publication · `G24` mirror boundary is own channels only | Retraction correctness |

> `R3` is the precondition for every sprint having a verdict. **Installed 2026-08-21 (`D-70`)** — runner, `__tests__/` and CI all exist and CI is green on a real run. `next.config.ts` still disables type and lint gates at build (`TC6`), which is why CI runs them as **separate** steps; re-enabling the build gates is `Q6`, still open.
>
> **`C-14` travels with this item (`D-58`).** `G11`'s detection half — the shared-core hash, the `D-54` tier sweep, the §5.1 duplicate scan, and `missing.js` — is verification apparatus and waits on the same guardrail. **Precedence without detection is inert:** git here has one identity and zero merges, so a conflicting edit is a silent overwrite that nothing announces. *(Later state: `D-337` replaced the shared-core hash with `rule-budget`; `D-246` made `graph-coverage` the node check and `missing.js` a reference report only.)*

**Specified 2026-08-20 — `D-56`, `docs/specs/SPECS-VERIFICATION-APPARATUS.md`.** Runner, layout, CI steps and DoD are settled. *(Superseded 2026-08-21 by `D-70` — **all of it is now installed**; this sentence read "nothing is installed" until `D-71` corrected it.)* Two rules carry forward: CI must run **typecheck and lint as explicit steps**, because `TC6`'s flags make a `next build`-only job green on broken types; and `R3`'s original *"written, locally unverified"* statement predates the installed toolchain —
`D-64` records bun and the lockfile verification directly; `D-70` records installation of the
verification apparatus. Historical results do not replace checks against the revision now being
reviewed. **`G62`b decided (`D-66`).** Lint migrates to the **ESLint CLI** with a flat config extending `next/core-web-vitals`; `package.json`'s `lint` script repoints from `next lint` to `eslint .`. **Measured at 0 errors and 0 warnings across 21 files**, so Stage A carries **no lint remediation** — only the config file. Dropping lint was never available: `AC-NF-03` requires it to execute and pass.

**`G62`a closed (`D-67`).** `tsc --noEmit` **exits 0**, from exit 2. The ten implicit-`any` errors were **two overload-resolution causes**, not ten defects: `createServerClient` declares two cookie-API overloads and TypeScript will not contextually type an inline object literal across them. Fixed with `satisfies CookieMethodsServer` — **four lines across two files, no dependency, no runtime change.** Verified by a negative test rather than only by a green run.

**Stages A, B and C are installed — 2026-08-21 (`D-70`), executing the sequence `D-65` set out.** `eslint.config.mjs` created and the `lint` script repointed to `eslint .` (21 files, 0 findings); `R3` installed — `__tests__/smoke.test.ts`, `bun test`, and `.github/workflows/ci.yml` running typecheck, lint and test as separate steps; `C-14`'s detection checks installed at `scripts/check-consistency.mjs` and wired into CI. **Extended since** — `G66` a settings-cascade JSON parse check, `G65` a bidirectional decision-status cross-reference between the register and `Modular_PRD` §10, `D-73` a docs-drift check via `graphify` (`D-72`/`D-73`); `G69` a lane-boundary check and `G70` a source-side sweep (`D-83`/`D-87`); `D-90` a handoff-response check, extended to Lane C by `D-92`. **The running total is not recorded here** (`G75`, `D-92`) — this sentence carried `"nine"` and `"a local 8/8"` **simultaneously**, which is `G55`/`G56`/`G58`'s drift mechanism inside a single sentence. `bun run check` prints the total. **Three checks skip in CI** — `graph-coverage` and `docs-drift` read gitignored `.graphify/`, `source-sweep` needs full history — so a CI total below the local one is correct, not a regression. **CI is green on a real run.** **Stage D is not unblocked** (`D-79`): `0002` remains blocked on `Q11`'s deferred shape via `G64`, which must resolve before the `0002` draft is written (`G27`), and on the open S1 window. `Q10` is closed and contributes a tenancy column — nothing more.

> **Corrected 2026-08-30 (`D-161`, closing `B-061`) — this paragraph is 2026-08-21 history, not
> current state.** `Q11`'s shape and name are both decided (`D-97`, `D-111` — `line_separation_status`);
> `G64` closed (`D-112`); the S1 window closed with `0002`'s authorization unconditional (`D-114`).
> `0002_s1_editorial_schema.sql` is written, applied, and `C-33`'s PostgreSQL trigger test passes.
> **Stage D is unblocked on the S1 shape question and remains blocked only on `Q12`/`Q1` for S2.**

*Superseded state, retained for the record:* `bun run lint` formerly **exited 1** — `next lint` is deprecated and **interactive**, and **an interactive prompt in CI hangs rather than fails**. *"CI green on the current commit"* is blocked solely on that file.

**`G59` closed 2026-08-21** (`D-64`) — `bun.lockb` is committed and `--frozen-lockfile` exits 0, so `R3` DoD **D-6** is satisfied and CI will judge the commit rather than the day. **The other five DoD conditions remain open.**

## 4. Build

### S0 — Reconciliation and config spine *(no feature code)*

**`X`-series sprint mapping (`D-63`, closes `G61`).** The eight divergences are indexed in `V1-DECISION-REGISTER.md` §5.1 and land as: **`X8` → S0** (Stripe scaffolding versus *"no monetization features"*) · **`X3`, `X4`, `X5` → S1**, all in `0002` · **`X7` → mitigated S2, closes S6.** `X1` and `X2` need no build work; `X6` is superseded by `D4`, which is not yet closable.

**Route constants land here (`D-59`, closes `G10`/`QC`).** `EDITORIAL_ROUTE` = `/editorial`, `POC_ROUTE` = `/request-brief`, `DOMAIN_APEX` = **`UNSET`** — no domain is recorded in the corpus and none is invented. **`C-15` (T3)** promotes both lanes to distinct origins before POC holds real client data; the route names are chosen so that promotion is mechanical.

Config registry with a `PROVISIONAL` marker on every OD-derived value · feature flags · `DECISION_LOG.md` and `CONFIG_LOG.md` · remove Stripe scaffolding (`X8`, `NG-03`) · **verification apparatus** · **the `0002` hold location, not the draft** (corrected `D-95`; see below).

**The `0002` draft is NOT part of S0 — corrected 2026-08-22 (`D-95`, raised as `B-009`).** The
sentence above still listed *"draft migration `0002` without applying it"* among S0's contents
while §5.1's artifact row said the opposite. **S0 creates only the hold location**
(`docs/v1/drafts/`); **no `0002` draft exists before `Q11` and the whole S1 decision window
settle**, and moving the approved draft into the apply set **is** the S1 authorization act.
**`AP-01`'s migration carries editorial audit fields only — never POC commerce fields.**

> **✅ UNCONDITIONAL 2026-08-25 (`D-114`). `C-30` is closed and the S1 window is genuinely closed.**
> `D-112` had recorded it closed while **items 4 and 5 had never been put to the Judge** (`D-113`).
> Both are now disposed: **item 4 ruled in full**, and **item 5's classification ruled with its
> floor deferred to a named owner.** One sub-item, **5a**, is carried as `C-31` and **does not
> block** — `articles` is mutable and carries its own state, so its retention class is derivable at
> any later date, and **no append-only table in `0002` has status-varying retention.**
>
> **How the earlier failure happened, because it will otherwise recur:** the register's §5.15 Stage
> 4 window table is keyed by **gap** and this table is keyed by **numbered item**, and **neither
> cited the other**. `GA2` is a gap that §5.1 labels *"S1 window item 4"* and it was never a row in
> the gap-keyed table; `C-11` and `C-12` are conditions and could not be rows there at all. Both
> lists were internally consistent and disagreed about membership. `D-113` binds them item-to-gap.

> **AUTHORIZED 2026-08-25 (`D-112`), unconditional since `D-114`.** `D-17`'s hold is
> released. `0002_*.sql` may be created in `supabase/migrations/`;
> **`0001_init.sql`
> remains frozen and is never edited.** The typed schema contract is `D-112` — `Q11` closed as
> `line_separation_status` (`D-111`), the risk-tier domain closed (`D-112`, `C-29`), the report
> record and its template-applicability anchor closed (`D-111`), the notice discriminator and
> storage boundary ratified (`D-110`), the backfill map `D-55` and `ON DELETE RESTRICT` `D-07`.
>
> **Lane A does not write it.** `supabase/` is Lane B's surface; Lane A's obligation under
> `B-029` was the contract, and that obligation is discharged. **Authorization removes the block —
> it does not schedule S2–S4 and does not make `0002` correct.** `B-031` §8's gate still governs
> when Lane B takes the second turn.

**Phase boundaries govern this sequence — `D-93`, `D-94`, `D-95`.** `docs/v1/V1-PHASE-CLOSURE.md`
holds the phase-closure contract (§1), the Phase 1 artifact manifest (§5A) and the phase-start
rule (§5B). **A sprint's Definition of Done does not close a phase, and a phase boundary does not
close a sprint** — the two are different scopes, and `D-94` wrongly called this document
unaffected on that basis (`B-006` item 3). **The link is the propagation**: sequence lives here,
so a rule about when a lane may begin belongs in the reader's line of sight.

**S0 is a single-lane sprint as of `D-91`.** Its deliverable list previously mixed Lane A files (`docs/DECISION_LOG.md`, `docs/CONFIG_LOG.md`) with Lane B files in one sprint, so Lane B would have crossed a lane boundary on its first day. **Lane A has written both logs ahead of the sprint** — the `D-86` provisioning principle applied to governance content, not just to dependencies. Lane B implements `CONFIG_LOG.md`'s rows; it does not author them.

> **`D-17` — where the draft lives.** `supabase/migrations/` is the directory tooling treats as the apply set, so a draft placed there can be applied by a routine command, a CI step, or another agent following the folder's convention. Hold it outside that path — e.g. `docs/v1/drafts/` — and move it in **as the act of authorizing S1**, once **every S1 window decision** is settled (`V1-DECISION-REGISTER.md` §5.15 Stage 4 — the count is not restated here, per `D-54`).

*(The `CLAUDE.md`/`AGENTS.md` amendment moved to T1 — it needs the `QE` decision and now carries four payloads. See T1.)*

**DoD:** every number is a named variable with a citation · no success-scenario literal in business logic · `0001_init.sql` unmodified · CI green on an empty suite · no migration applied.
**OD gating:** none.

### S1 — Data model and sequence guard

**Every S1 window decision must be settled before this migration is written.** They alter the same append-only table and cannot be sequenced.

> **The window is listed in `V1-DECISION-REGISTER.md` §5.15 Stage 4 — read it there.** This line previously said *"all eight"*; the count had already changed twice by 2026-08-20 (`G42` in Step 0, `G57` the same day). **A count restated in a second document is the drift mechanism** (`G55`, `G56`, `D-54`).

**Precondition — `SPECS-TRANSITION-ENFORCEMENT` (`D-53`).** `G33b` closed 2026-08-20 (`D-52`): of 18 `SPECS` candidates, 7 absorb into this window, 9 require `SPECS` across 4 documents, 1 is infrastructure ⚙, 1 is blocked by `Q2`. **Exactly one is required before S1** — `docs/specs/SPECS-TRANSITION-ENFORCEMENT.md`, which settles trigger timing, allowed-transitions table shape, and lock behaviour. The other three are sprint-aligned (S3, S4, S5).

**`X4` and `X5` land in the same migration (`D-61`).** One seeded row executes **T5 with an agent**, and T5 is Line 2, human-primary. **Flipping `actor_type` to `human` alone makes the record worse** — it would assert a human executed T5 with no way to say which human, and would discard the fact that an agent assisted. `actor_id`, `assisting_agent_id`, and `line_assignment` are `X5`/`TC4` columns. **`X4` is not independently closable.**

**Backfill input — `G57` closed (`D-55`).** The eight-row `X3` mapping is specified as data in `V1-DECISION-REGISTER.md` §5.14p and is **role-keyed**: `logged`→`Discovered`, `reported`→`Logged`, then `investigated`/`journaled`/`senior_reviewed`/`chief_approved`/`published`/`rejected` to `Investigated`/`Drafted`/`Reviewed`/`Approved`/`Published`/`Rejected`.

**Two rules the migration must honour.** `Validated` and `Needs Revision` **backfill empty** — that is `X3`'s collapsed T2/T3 showing through, not a defect, and must not be repaired by inventing rows. And the mapping is **total: no `else` or `default` branch.** An unrecognised value must fail the migration loudly; a default silently misfiles it, permanently, in an append-only table.

| # | Decision | Source |
|---|---|---|
| 1 | `Q11` field **name** — the SHAPE is decided (`D-97`: three-value status). **`line_boundary_crossed` is the REJECTED boolean fallback and is not the work item**; `identity_assurance` remains separate executor-provenance data and a reserved `judgment_independence` stays null | Propagates to six documented locations. **Row corrected `D-109`** — it had survived `D-97` and been reported three times (`B-009`, `B-012`, `B-032`) |
| 2 | `QA3` typed columns versus versioned JSON payload | Enforcement and filtering only work on typed columns |
| 3 | Report record shape — identity, as-at, tenant, template + rule-set version, frozen snapshot | Audit Step 4 |
| 4 | ✅ **RULED `D-114`.** Insert/read-only: `workflow_transitions` (already `NFR-02`), **`publications`/`publication_targets`** and the **report record**. `articles` **cannot** be — it mutates by design, which is *why* reports carry frozen snapshots. **Enforced by `REVOKE UPDATE, DELETE` AND a `BEFORE UPDATE OR DELETE` trigger** — `REVOKE` alone does not bind the owner or `service_role`, and `TR-API-03` introduces exactly that connection at S4 | Audit Step 5; `C-11` and `GA2` closed |
| 5 | ✅ **DISPOSED `D-114`.** §5.3's **table-by-table classification is adopted** into `Modular_PRD` §6.3. The **floor is deferred with a named owner** and **`DATA_RETENTION_ARCHIVE_DAYS = 90` stays unratified** *(history: ratified 2026-10-03, `D-404`, under `D-381`'s meaning)* — because nobody has put it to the Chief Editor (`A6`), **not** because it is below the statutory floor. *(`D-114` said it was "twenty times below" that floor; **retracted by `D-115`** — the floor governs **disposal**, 90 days governs **archival**, and comparing them compares a move to a deletion.)* **5a is carried as `C-31`, now narrowed to one question, and does not block** — archival and disposal are **external** to this system. `C-12` closed: `publication_targets` rows are created **eagerly at approval**, so a non-attempt is a row with no events rather than an absence | Audit Step 9; `C-12` closed |
| 6 | Cascade behaviour — **`on delete restrict`** (`D-07`) | Audit Step 11, `GA9` |
| 7 | **`G19`** notice-as-article — notice type, notice→original reference, inherited targets, derived superseded status | `D-06` |
| 8 | **`G20`** risk-tier dimension on articles | `D-11` |

> ⛔ **`articles_url_uidx` is SPECIFIED FOR REMOVAL (`D-121`) and Lane A has not applied it** —
> `supabase/` is Lane B's surface (`D-56`). `0002` line 131 creates a unique index on the source
> reference. **The `articles` row is the editorial brief and the trigger** (`D-111`), one per
> commission or manual submission, so **two commissions on one source are two rows** and a unique
> index on the source forbids the second. **The duplicate guard is instead same submitter + same
> brief hash + same day, at the surface** — trigger creation is never blocked, and until **S6**
> executor identity is self-asserted, so the database is not a place this guard can honestly live.
> **Lane B removes the line and tests the guard's absence, not its presence.**

**Also in S1:** ten-state enum via `article_state_v2` · tenancy boundary (`D-01`) · `actor_id` (`TC4`) · `sources.reliability_tier`, `articles.source_id`, `topics.evolves_from`, trend-signal fields (`TC3`, `TC5`) — **and NO unique index on the source reference; see the block above** (`D-121`; the contradictory restatement here was removed by **`D-122`**, raised as `B-048`) · `publication_targets` + `publications` (`TC2`, `D-08`) · revoke UPDATE and DELETE on `workflow_transitions` · correct the seed rows executing T5 with an agent (`X4`) · **sequence enforcement in Postgres, not application code** (`TC1`).

**DoD:** trigger written and **unit-tested against a local or branch Postgres instance**; `Logged → Drafted` rejected at the database. **Live anon-key behaviour stays unverified until `DEP-05` is answered** — claim S1 done as *"trigger written and unit-tested; live-DB behaviour unverified,"* never as fully done.

> **The qualifier was missing here for three months (`G94`, `D-120`).** `A26a` corrected this DoD on
> 2026-08-17 — its own note calls the prior wording *"a live contradiction, not a deferral"* — and
> the correction reached `sprint-plan` §353 and `Modular_PRD` `M1` **and not this document, which is
> the one a build lane reads.** Every check passed throughout.

> **The runner (`D-120`).** `DEP-05` withholds *"Supabase credentials pulled to `.env.local`"* — **the
> hosted project, and nothing else.** The dev environment is **separate from `main`/production** and
> its database is **disposable**: `vercel dev` for the app, `supabase init` / `bun run db:start` for
> the database. The CLI is provisioned; **`supabase init` is Lane B's act** because `supabase/` is
> its surface.

> ⛔ **`C-33` — this DoD phrase is NOT yet earned (`D-118`, raised by Lane B as `B-044`).** `0002` is
> drafted at `d826b53` and its test **asserts on migration TEXT**: it never starts PostgreSQL,
> applies `0001` then `0002`, invokes the trigger, or observes a rollback. **A text assertion stays
> green while the SQL is syntactically invalid.** **Two unverified things are held apart**: `DEP-05`
> permits **live anon-key** behaviour to remain unverified; a **local PostgreSQL** unit test needs no
> credentials and is still required. `C-33` carries the eight-case contract.
> *Later state: `B-059`'s narrow S1 claim was accepted and `C-33` is satisfied (`V1-PHASE-CLOSURE.md` L429–L430); `B-044` is Verified at `cf51724` (30 PostgreSQL assertions). Live hosted anon-key behaviour stays unverified under `DEP-05`.*
**OD gating:** none. Sequence enforcement is a Charter-level invariant.

### S2 — Line assignment and four-eyes

> **EXPLICIT S2 HOLD (`D-171`, 2026-08-31, correcting `D-170`'s narrower stance, answering `B068-R8`;
> target corrected `D-175`).** The Chief Editor decided a *target* gate order — `T6` holds the human
> Chief Editor's final decision; `T5` holds **two distinct, independently eligible reviewer roles**
> (Chief Editorial Desk, Chief Journalist — not aliases, `D-175`), required singly or in parallel
> depending on route (`raci-involvement-matrix.md` §8's cardinality table) — inverting this section's
> `T5`=human/`T6`=agent assignment below and splitting its single assumed `T5` role in two.
> **`D-164`/`D-165`'s S2 Unit 1/Unit 2 authorization is held for BOTH orders — the current order below
> is no longer safe to build once a different order was decided as target.** No `T5`/`T6`-sensitive
> route, RPC, UI, migration, or test starts against either order until `F6` lands and a fresh, separate
> build authorization selects one contract, per `docs/handoff/B-068-*.md` §0's "Defer" rule. Work that
> is genuinely order-independent must be named explicitly by whoever proposes it — silence is not
> authorization. Rewriting this DoD is `B068-F6`/`F7` work; `D-171`/`D-172`/`D-175` drafted the target
> Line/executor matrix, canary, blind-review sequence (now bundle-aware), return-metric redefinition,
> override rule, and route-dependent cardinality but did not yet rewrite this section with them.
>
> **Target DoD, recorded 2026-09-02 (`D-178`) — a target, still not an authorization; the hold above is
> unaffected.** Once a fresh authorization selects the target order, S2's DoD becomes: route-dependent
> `T5` reviewer cardinality (one reviewer on a production route, `ROLE-CHIEF-EDITORIAL-DESK` and
> `ROLE-CHIEF-JOURNALIST` in parallel on a fallout/GRC route — `raci-involvement-matrix.md` §8) · each
> required review separately attributable (own executor, evidence, recommendation, reason, seal time) ·
> a deterministic non-judgment `T5_review_bundle_sealed` join completing the single `T5` stage, never a
> second gate · **each individual `T5` review act (single or parallel) records its sealed judgment
> without changing article state — the article remains `Drafted` until the join fires; the
> `T5_review_bundle_sealed` join itself performs the one `Drafted → Reviewed` transition, immediately
> once every route-required act is sealed, and owns no editorial `R`/`A` or judgment of its own
> (`D-181`, `B068-R56`, corrected `D-180`; `raci-involvement-matrix.md` §3.1 carries the table)** ·
> human-only `T6`, refused for any agent attempt · blind order:
> `T5_review_sealed`(×1 or ×2) → `T5_review_bundle_sealed` → `EG5_preliminary_disposition_sealed` →
> `T5_review_bundle_revealed_to_EG5` → `EG5_final_decision_recorded` · scoped return/rerun (single-
> reviewer defect reruns only that reviewer; shared-evidence defect invalidates the bundle) ·
> `external_trigger_record` separated from `external_acceptance_or_mandate_record`; internal `O` never
> replaces `EA` · consuming gates refuse on missing required operation evidence, not on operation title ·
> a route may not be enabled while any of its required/triggered operations has an unresolved executor,
> accountability, or atomic-completion contract (`D-177`, `B068-R40`).
>
> **Released for one contract (`D-479` item 5, decided 2026-11-07).** This is the fresh, separate build authorization
> that `D-171` item 1 requires, for one contract only: the `EG` catalog target contract on `ROUTE-PROD-1`, selected for
> V1 in `V1-SM05` (the `D-171` item 2 matrix, `D-175`–`D-179`, and the `FN-GATES-01-05.md` §11.1 single-reviewer
> rows). On that route `EG4` is `ROLE-CHIEF-EDITORIAL-DESK` alone, and `EG5` is `ACCESS-ROLE-CHIEF-EDITOR`, human
> only, with §11.1's blind order. The hold above stands for multi-reviewer routes, `AC-05b`, `AC-07b` and the current
> order. A new Lane B migration, named by the `V1-SM05` work order, replaces the `allowed_transitions` executor rows
> that `0002` encodes for the current order; `0001` and `0002` are not edited.

Actor context on every action · four-eyes evaluator behind `FOUR_EYES_MODE` · **T5 is Line 2, human-executed** · **blind first pass at T5** — Line 2 records its disposition *before* the Line 1 recommendation is revealed, without which agreement cannot be distinguished from anchoring · T6 validates against T5's recorded fields, not a boolean · **T6→T5 return rate logged distinctly** · `EmergencyBypass` as `event_type` · hard block on one identity holding both Line 1 and Line 2 roles (`SEC-01`).

**OD gating:** `OD1`/`OD2` gate **production** done, not Phase 0 done. **A negative `OD2` voids this sprint's model entirely.**

> **Corrected 2026-08-30/31 (`D-163`, `D-164`, `D-165`, closing `B-061`'s open parent gap).**
> `Q12` is decided — `SEC-01` no longer cites the IIA, so the *"subject to `Q12(b)`"* qualifier
> above is stale and removed. **This full section describes S2's eventual complete scope; it is
> not what is authorized to build first.** `D-164`/`D-165` authorize **S2 Unit 1** — verify the T5
> human-only trigger already built in `0002`, then the minimal application surface to execute it
> through a security-invoker Postgres function called via `supabase.rpc()` — specified in
> `LANE-B-WORK-ORDER.md` §2.2d. **S2 Unit 2** (not yet authorized) owns T6 (`FR-05`, `AC-07`/
> `AC-08` — not `FR-06`, which is the separate S1 T8 return feature), blind first pass, the
> `T6→T5` return-rate log, and `EmergencyBypass`. Neither unit alone earns M2 or production done.

**Transfer (`D-244`, 2026-09-20).** The Line/RACI and route-context *display* the core journey needs moves to
`V1-SM05` as display/provenance only; the security-invoker RPC, `T6`, blind pass, `EmergencyBypass` and return
evidence stay `HELD` under `D-171`. This section is unchanged setup-era scope.

### S3 — Board, filters, audit log

Filterable board (`FR-08`, `CR-13`) · audit view exposing the T6→T5 return rate · intent codes queryable (`D-12`).

**Transfer (`D-244`, 2026-09-20).** Board/filter visibility moves to `V1-SM06`; the `T6`→`T5` return-rate
audit view stays held with the `T6`-dependent scope while `T6` is outside V1.

### S4 — Publication and fallback

`publication_targets`/`publications` in use · WordPress publish or LinkedIn `ManualReady` · T10 auto-fallback · T11 Chief Editor manual confirm · bounded retry (`NFR-05`) · credentials server-side only (`NFR-07`, `SEC-02`) · **first genuine use of `SUPABASE_SERVICE_ROLE_KEY`** — the architecture's first privileged path (`TC1`).

**`Q3`/`Q5` ruled (`D-143`): Supabase Edge Function is the publish path; `pg_cron` is the retry scheduler.** `docs/specs/SPECS-PUBLICATION.md` specifies both. **Still open before S4 builds:** credential isolation design (`NFR-07`/`SEC-02`) and the `TC1` privileged-write-path amendment — `D-143` ruled the runtime, not these two.

**Note:** `FR-09` automates WordPress, but the recommended first channel is LinkedIn (`ManualReady`, no automation) — see `G9` before specifying S4.

**Transferred, not built (`D-243`, `D-244`, 2026-09-20).** This sprint's LinkedIn `ManualReady` behaviour is
now owned by `V1-SM06`. Its automated WordPress publish, retry, privileged-credential and scheduler work,
and `T11`/`FR-10` live-URL confirmation, are a V2-target backlog item — a target only. The text above is the
setup-era scope and is preserved as history; the destination of each behaviour is in `D-244`.

## 5. Parallel track — T3, the POC lane

**No build dependency.** Charter the manual P0-EVR lane (`G7a`), settle `QB`, design auditor access (Step 7) and disposal authority (Step 10), and clear `B-P0-06`'s ten boundaries. Conditions `C-01`, `C-02`, `C-04`, `C-05`, `C-06`, `C-10` land here.

Deferring this behind S0/S1 would stall commercial evidence for no technical reason — the manual PoC exists precisely to gather that evidence before the build justifies itself.

## 5.1 Artifact Definition of Done — `D-19` / `G29`

**A sprint is done when its named artifacts exist, not when its description has been satisfied in prose.** Attach these to each sprint's DoD; they are checkable by `ls`, which is the point.

| Sprint | Artifacts that must exist |
|---|---|
**`Q11`'s SHAPE is decided: a three-value status (`D-97`).** `satisfied` | `not_applicable` |
`override_not_four_eyes`, as `FR-05` already states and `Modular_PRD` §10 now records.
**`G64` is answered, not merely specified.**

> **Corrected 2026-08-24 (`D-101`, raised as `B-012`).** This paragraph said `Q11` was *"deferred
> past S1"* and that the deferral *"selects the boolean shape by default"* — **the superseded state
> `B-009` was raised to remove, still sending a future `0002` author toward the boolean while the
> register sent them toward the status column.** Both cannot satisfy `G-02`.

**`D-68` deferred `Q11` past S1; `D-97` then decided the shape anyway**, because `G27` requires
`G64` resolved *before the `0002` draft*, which is earlier than S1. **The deferral was of the
naming half, and only that half survives it.**

**The NAME remains open, and the two questions were conflated here.** Whether the column is
renamed for mechanism-accuracy — plus `identity_assurance` and a reserved `judgment_independence`
— is a separate decision. **A deferral of the name is not a deferral of the shape**, and the
boolean fallback is no longer reachable by default.

**`0002` stays blocked** until the naming decision **and** the rest of the S1 decision window
settle. **S0 creates only the hold location** (`docs/v1/drafts/`).

**Why the boolean cannot work, retained because the reasoning is what makes the shape binding**
(`G64`, restated by `D-69`): `G-02`'s Data Source names **one** column, but its definition excludes logged overrides, which requires `not_applicable` and `override_not_four_eyes` to be distinguishable — and a boolean maps both to `false`. **`G-02` cannot be computed from its own declared Data Source.** *(As first opened, `G64` also claimed an `NFR-03` inference violation. **Withdrawn** — "inferred at read" is undefined across the corpus, and `NFR-03`'s measured target is "100% non-null", which a boolean meets. `C-16` carries the undefined term.)* **`G64` was *specified, not applied* until `D-97` chose between the two shapes; it is now applied.** *(This sentence read "specified, not applied … the choice belongs to `Q11`" for two days after `D-97` made that choice — `B-012`.)* **`0002` remains blocked — by `Q11`'s open NAMING half and the rest of the S1 window, not by its shape.** `Q10` is closed (`D-73`). *(Note: The final Q10 explanation document is pending lock-in at the Alpha Portfolio milestone).*

> **Corrected 2026-08-30 (`D-161`, closing `B-061`) — this and the two preceding paragraphs are
> history.** `Q11`'s NAME is decided (`D-111` — `line_separation_status`), the S1 window closed
> (`D-114`), and `0002` is no longer blocked. `0002_s1_editorial_schema.sql` exists, is applied,
> and `build-config.ts`'s field remains named `JUDGMENT_INDEPENDENCE_STATUS_VALUES` pending a
> separate symbol-rename pass — the stored column name (`line_separation_status`) and the config
> constant name are not required to match.

| **S0 — Lane A, provisioned ahead** | `docs/DECISION_LOG.md` · `docs/CONFIG_LOG.md` · `docs/v1/drafts/` *(the hold location, `G27` closed)* — **all three exist as of 2026-08-21 (`D-91`)** |
| **S0 — Lane B** | `lib/config/build-config.ts` · `lib/config/flags.ts` · Stripe scaffolding **removed** |

**The `0002` draft is NOT an S0 artifact — corrected 2026-08-21 (`D-93`, raised as `B-001`).** As
first written this row listed `docs/v1/drafts/0002_three_lines.sql.draft` among S0's Lane B
deliverables, while `D-91` — set in the same pass — says the draft *"stays unwritten, since
`G64`/`Q11` still gate it."* **A derived tier was made to contradict the register by the decision
that wrote the register's text.** `D-58` arbitrates: the register wins.

**What S0 delivers is the hold location, not the draft.** `docs/v1/drafts/` exists; the file does
not. **Writing the draft is the pre-authorization act for S1** — irreversibility begins when a
field name is committed to text an executor will apply — **not evidence required to close S0.**
| **T1 / S0** | Test runner · `__tests__/` with one passing test · `.github/workflows/` CI *(`R3` — **installed 2026-08-21**, `D-70`; the precondition for every DoD below is met)* |
| **S1** | `supabase/migrations/0002_*.sql` **applied** · `publication_targets` and `publications` tables exist · `allowed_transitions` exists |
| **S2** | Blind-first-pass reveal ordering live at T5 · `T6→T5` return events distinctly queryable |
| **S3** | Board renders and filters on all four dimensions · audit view exposes the `T6→T5` return rate |
| **S4** | WordPress publish path · LinkedIn `ManualReady` path · T11 manual-confirm path · retry job table |

**Standing rule:** if a sprint's artifacts do not exist, the sprint is not done — regardless of what any narrative says. This exists because `G32` demonstrated that a status line can claim completion the files do not support.

## 6. Out of scope for v1

| Item | Why |
|---|---|
| S5 — Line 3, degraded mode | `Q1` (degraded-mode roster). **`Q2` answered `D-57`** — v1 has no independent assurance, so **`FR-11` is not built in v1**, governed directly by `D-57`; neither `OD3` (roster shape) nor `OD4` (deferred Proposer→Critics→Judge remedy) governs that disposition (`D-168`). Condition `C-13` places a BCP observability surface in **S3**, not S5 — it must exist before the `OD2` evidence it displays matters. **`G60` closed 2026-08-20** (`D-62`) — `FR-14`, `US-14`, and `AC-21` now exist in `Modular_PRD`. **S3 is unblocked**; the surface displays observations existing requirements already define and introduces no new measurement or threshold |
| S6 — auth and scoped RLS | `SEC-03`, gated on `OD1`–`OD3`. **Cannot be called done while they are open** |
| `G7b` systematized POC exposure | Needs S2 identity, enforcement completes at S6 |
| Tier 3 Fallout — legal/defamation crises | Generating activities excluded: `NG-11` removes fundraising; PoC §8.2 excludes whistleblower publication without safe handling |
| Multi-team accounts, and `S6` — auth and scoped RLS (`SEC-03`) | **`NG-02`, Charter-level, standing per `D-79`.** `S6` is the general case; `M-POC`'s scoped client-account variant (`D-145`) is one instance of it, not a second item. **Rationale and "Ready when" condition live in `Modular_PRD.md` §2.5 (`D-148`)** — cited here, not restated, because this table freezes with v1 and that condition must still be checkable after it does |
| Monetization features | **`V1/NG-03`, Charter-level — excludes `PBL-02`** (`D-188`). *Paraphrase corrected `D-188`: this row previously read "Revenue is a business activity, never a product feature (`D-04`)". **`D-04` says no such thing** — it reads "Revenue may attach to the business and the service, never to **a specific editorial decision**", an editorial-independence control that never spoke to product features. `D-04` is unchanged; the paraphrase was the defect.* Revenue is a business outcome; monetization **software** may be a future capability, which is why `PBL-02` has an identity and no rank. `D-96`: the POC commercial flow is original project scope; Stripe scaffolding was removed by `X8` (`D-121`, verified `67706ca`). **Rationale and version-reconsideration condition live in `Modular_PRD.md` §2.5 (`D-148`); capability identity lives in §2.5.2** — cited here, not restated |
| `G113` — automated semantic-attribution check | **Backlog, not scheduled against S0–S5.** `bun run check` verifies that an `OD`/decision citation *arrives* at a location (`tier-sweep`), not that it names the *correct* governing decision — confirmed by negative test when `D-168` restored `AC-17`'s retired `OD3`-blocked wording and the full suite stayed green. `scripts/checks/` is Lane A's own surface (`D-84`), so this is this lane's future work, not a cross-lane dependency. No phase gates on it |
| **POC manual lane — deferred scope, shape now decided** | **One engine, two exposures** (`§7` invariant 1; `D-59` one origin, two paths). The **MVP** and **POC** are two flows of the same editorial brief, and the POC sells **exactly one item: publicly-expandable content with a report**, entering at the trigger and traversing **the same phase gates** — no separate pipeline, no second state machine. **Deferred, not authorized:** no charter, PRD, spec, config row, or migration authority is created here, and **no POC commercial field goes near `AP-01`'s `Q11`/`0002`**. **Ready when:** `G7a` charters the manual lane and `B-P0-06`'s ten boundaries carry real values — tracked at `§5` above, not restated here |
| **POC built commercial model (`B-008`) — NOT adopted** | *Split from the row above by `D-150`, closing `G106`: one row carried two deferred items under a single condition that fitted only the manual lane, so this half would have read ready the moment `G7a` and `B-P0-06` resolved.* **Not adopted** (`D-96`) — no `cart_id`, no payment-provider config, no payment or obligation drains, no asynchronous account claiming or delivery portal, no provider-ID/editorial-ID split. **Ready when BOTH** — a prohibition lifted is not scope authorized (`Modular_PRD.md` §2.5.1 step 5): ① `NG-02` **and** `NG-03`'s own conditions resolve, cited from `Modular_PRD.md` §2.5 and not restated here; **and** ② a **separate POC Charter and Product Requirements** are authorized at Alpha Portfolio level — `B-008` option 2, a Charter-level act, not a sprint and not a version |
| Auto-advance on confidence score | `NG-10`/`TC9`. Fixed, not configurable |
| **`T1`–`T5` phase-gate/task-execution model — spec propagated, construction not authorized** (`D-234`/`D-235`/`D-239`) | The role-selection lifecycle, `T5` RACI normalization, Final Sign-Off `A`-coverage extension, Chief Journalist child-task draft (dissolved, `D-236`) and role-identity split (`D-238`) are documented at `requirements-traceability-map.md` §6.3, `factory-route-operation-crosswalk.md` §4.2, `FN-GATES-01-05.md` §3.0a/§4.2 and the storyboard overlay (Panel A9). **`D-239` reframes V1's actual boundary as UI/UX assistance for newsworthiness ranking and routing** (§6.4) — not workflow execution; `OP-FINAL-SIGNOFF` enforcement, Draft-signature validation, external-GRC exchange, `T6`, and any Line 3 workflow are explicitly outside V1. **No schema, code, persisted field, or API change is authorized by any of this propagation** — it remains a Register/spec-tier act only (`D-54`). **Ready when:** a distinct Chief Editor work order authorizes construction, naming the sprint it lands in |

### 6.1 Backlog path — moved to the living tier (`D-148`, corrects `D-147`)

**The version-reconsideration procedure lives in `Modular_PRD.md` §2.5.1; living capability
identities, ranks and readiness live in §2.5.2** — not here. This section retains `V1`'s dated
exclusions and links to those owners. *(Corrected 2026-09-08, `B-081` `R2-3`: this had read*
*"the four-step procedure", a restated count that had drifted from §2.5.1's actual steps — the*
*`G55` tally shape inside a pointer. **Propagate the fact, never the tally.**)* `D-147` first named the pattern in this document; `D-148`
found the placement wrong: this file freezes at v1's sprint close (`D-36`), and a mechanism meant
to stay checkable across v2, v3, and beyond cannot be authored only in a document that will stop
being edited. **This section is kept as a pointer, not deleted**, so a reader who remembers it
being here finds where it went rather than a silent gap.

**This table above still records what v1, specifically, excluded — accurately, and permanently,
once frozen.** That is the correct kind of content for a tracking file: a dated snapshot. The
living condition for when an exclusion *stops* applying is a different kind of fact, and now has
the different kind of home it needs.

## 7. Standing invariants

1. **Never fork the pipeline.** One editorial engine, two exposures.
2. **Never edit `0001_init.sql`.** Schema changes are new migrations.
3. **Never edit `PRD.md` or the frozen Charter.**
4. **Charter-level invariants live in Postgres**, because the anon key is public and application checks are advisory (`TC1`).
5. **Never overwrite a record — supersede it.** Applies to reports, articles, and corrections alike.
6. **`MockPublished` never satisfies `Published`.**
7. **No invented numbers.** `AGENT_HEADCOUNT` and `LINE1_AGENT_ROSTER` stay `UNSET`.
8. **One hard stop:** a negative `OD2` resolution is a pre-launch blocker, at any point.
9. **Stay in your lane (`D-75`).** Specify work belonging to another lane; never apply it. Crossing a lane boundary requires a handoff, not a commit. **Enforced at commit time since `D-88`** — `.githooks/commit-msg` requires a `Lane-Crossing: <reason>` trailer on a multi-lane commit. It does not forbid crossings, and `--no-verify` bypasses it; `lane-boundary` still reports one afterwards.
10. **B/C integration requires the evidence contract first (`D-229`).** Before any Lane B application signal is consumed by a Lane C workflow, or any Lane C deficiency is filed against Lane B, both sides read `docs/LANE-B-WORK-ORDER.md` §6 and `.github/WORKFLOWS-SPEC.md` §7 — the Judge-accepted allowlist and deficiency schema. Neither lane invents an endpoint, event schema or Product requirement to fill a gap the contract does not name; a missing signal is a C-series entry, not an improvisation. `docs/specs/SPECS-VERIFICATION-APPARATUS.md` §16 carries the positive/negative proof each side's construction DoD must satisfy — a B/C integration is not done merely because a workflow is green.
11. **The governed-intent graph excludes the handoff worklog (`D-231`).** `graph-coverage` and `docs-drift` share one matcher (`scripts/checks/governed-intent.mjs`): `docs/handoff/**` and `docs/.graphify/**` are excluded from both curated-graph coverage and staleness detection. A handoff-only commit passes both checks without a rebuild; a governed-doc or code commit still fails until the next `graphify hook-rebuild`; a mixed commit fails — the exclusion is per-path, not per-commit. DoD: `graph-coverage` reports the excluded class, not a bare count; `docs-drift` inspects actual changed paths via an argument-safe Git call (`B-109`) and fails closed if the analyzed commit cannot be resolved; eight fixture cases (five exclusion, three argument-safety) pass from a clean tree. **Amended by `D-246` (2026-09-20):** `graph-coverage` additionally excludes an exact, glob-free **coverage-only manifest** (non-authoritative plan-pack documents and named historical journals) that `docs-drift` does **not** exclude; coverage evidence is a node whose `source_file` equals the document's path, not a basename appearing anywhere in the graph; and a manifest journal that a live source later cites fails the check and names the citation. The manifest's identity lives in the Register and `scripts/checks/governed-intent.mjs`, not here. The `D-246` fixture cases pass from a clean tree.

## 8. Scope limits

Authorizes no code, schema, migration, or deployment. Every sprint above requires its own separate build authorization. Approval of a decision is not permission to implement it.

`D-22`–`D-28` are documentation and governance controls only. They add no product payment feature, financial-accounting feature, automated signature, new application role, or change to the editorial pipeline.
