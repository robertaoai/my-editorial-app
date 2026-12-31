# Modular Product Requirements Document — AI-Driven Trending Article Tracker

> **Relationship to `docs/PRD.md`.** This document does **not** supersede or replace `docs/PRD.md`. That file is the project's original requirement record, written at scaffolding time, and is retained unchanged.
>
> The two serve different purposes and are both kept:
>
> | Document | What it is | Status |
> |---|---|---|
> | `docs/PRD.md` | The original project requirement doc. Concise, substrate-accurate, written before the governing documents were available. The requirements the scaffolding was built from | **Retained, unchanged** |
> | `docs/Modular_PRD.md` *(this file)* | The governed requirement specification, derived from the full governing set and structured on the modular PRD template with end-to-end traceability | Active |
>
> **The Project PRD is the frozen customer baseline; this document elaborates it within `D-29`'s hierarchy, and conflicts follow `D-58` (frozen documents win).** *Corrected 2026-10-15 (`D-438`, B-136 IR-1): this sentence earlier read "Neither governs the other".* `docs/PRD.md` is the customer's statement of wants, derived from the Business Charter, and its approval authorised scaffolding. This document is the project team's specification drawn from it, per the PMI requirements flow: customer → project sponsor → project team, with feedback returning the same way.
>
> A difference between the two is one of exactly two things:
>
> - an **elaboration** — this document specifying *how* a customer want is met. Expected; record the `CR-xx` anchor and proceed.
> - a **change request** — this document departing from, exceeding, or omitting what the customer asked for. **Routes back to the customer through the sponsor.**
>
> A downstream edit never approves a scope change: the frozen baseline stands, and a departure routes to the customer through the sponsor. The mapping in both directions, with content-hash anchors on every customer statement, is `docs/governance/requirements-traceability-map.md`. **Six items in this document currently have no customer origin — four functional requirements (FR-06, FR-11, FR-12, FR-13) and two non-goals (NG-10, NG-11)** — all justified by the Addendum or Entry 007, none yet disclosed to the customer. That is feedback item FB-04. *(Corrected from "five" — see v1.1 changelog; an external audit caught the same miscount this project's own §12 warns against.)*
>
> `docs/PRD.md` is not expected to carry Lines, state machines, or traceable ids. The customer is the subject-matter expert on their own business, not on SDLC; those are this document's job.

---

## 0. Document Control

| Field | Value |
|---|---|
| **Product / Feature Name** | AI-Driven Trending Article Tracker |
| **Document** | `docs/Modular_PRD.md` — the governed requirement specification. Complements `docs/PRD.md`, which is retained unchanged |
| **PRD Owner** | Chief Editor (robertaoai) — Line 2, Risk & Compliance |
| **Reviewers / Approvers** | Chief Editor is the sole human approver. **No Eng Lead, Design Lead, Data Lead, or Legal function exists on this project.** Not an omission — see §0.3 |
| **Status** | `Draft` — planning only. ~~No application code, no migration applied, no env pulled, no push~~ **Current, 2026-09-26 (`D-268`):** application scaffolding exists; `supabase/migrations/0002_s1_editorial_schema.sql` is applied and tested on local PostgreSQL (`D-114`, `D-121`); hosted Supabase behaviour is unverified (`DEP-05`); `V1-SM05` construction is `BLOCKED` (`D-264`); the working branch is pushed. No claim is made here about environment files |
| **Version** | 1.46 *(was stated as 1.8 until 2026-09-26, `D-267`)* — this document's own lineage; it does not continue `docs/PRD.md`'s version history, and it is **not** a build version — see §8.0 |
| **Last Updated** | 2026-11-02 (`D-476`, B-158 U-DC) |
| **Jira Project Key** | **Not provisioned.** **Current execution tracking is `docs/v1/V1-BUILD-SPEC.md` §4 for sprint scope and holds, `docs/LANE-B-WORK-ORDER.md` for any separately authorized bounded unit, and `docs/v1/V1-PHASE-CLOSURE.md` §5 for lane state.** Work-order §2.2d is historical and held. Read §2.3 for the read-only review route. The existence of a work-order section does not authorize construction. `docs/journal/2026-08-16-sprint-plan.md` §6 is **historical lineage**, not current tracking *(corrected 2026-09-08, `B-084`; it had been named as the execution tracker)* |
| **Confluence / Wiki Link** | **Not provisioned.** This repo's `docs/` is the wiki |
| **Design Figma Link** | **Not provisioned.** No design function on this project |
| **Analytics Dashboard** | **Not provisioned.** Blocks K-02 through K-05 measurement — see §3.5 |

> **On the empty fields above.** They are left empty deliberately. Populating them with plausible URLs or role names would be fabrication, and this project's standing rule — carried since Entry 001 — is that a citation is not verification. Where a tool or function does not exist, the PRD says so and names what that blocks.

### 0.1 Changelog

| Version | Date | Author | Change Summary |
|---|---|---|---|
| **1.0** | **2026-08-16** | Chief Editor, drafted with Claude | Created against the modular PRD template, consolidated from the complete governing set, the deviation register, and journal Entries 006/007 and the sprint plan. Adds the governing-context section (§0.4), the ID namespace register (§0.5), traceability from Charter down to acceptance criteria, and NFRs derived from the nine measured technical constraints. **Corrected same day:** originally written over `docs/PRD.md` in error. `docs/PRD.md` has been restored byte-identical from `53ace36` and is retained; this is a separate, complementary document |
| **1.1** | **2026-08-17** | Claude, from an external EMS gap-analysis audit (`EMS-Modular-PRD-Gap-Analysis.md` — **not retained in this repository**; what stands in its place is the routed findings `A20`–`A28` in `docs/journal/2026-08-16-sprint-plan.md` §3. Citation preserved, never deleted — `D-16`), Chief Editor reviewing | **Fixed a miscount (§12's own predicted failure mode, caught by the audit):** §0's prologue and `Q8` said "five requirements have no customer origin" while naming six (FR-06, FR-11, FR-12, FR-13, NG-10, NG-11). Corrected to "six items — four FRs, two non-goals" in both places. **Added Q10, Q11, Q12** from the audit's Phase 09 action framework — tool-vs-product scope, the `judgment_independence_status` naming/identity-provenance rename, and the stale Three Lines Model citation (independently verified: superseded 2026-07-08, five weeks before this PRD's date). All three are decisions or investigations, not resolved here. The audit's other findings (blind-first-pass at T5, reviewer fatigue, throughput model, paired north-star metric, M1's DB-dependency, guardrail renaming) are tracked in the sprint plan, not duplicated into this document |
| **1.2** | **2026-08-17** | Claude, from a second external review of v1.1's sprint-plan companion, Chief Editor reviewing | **`Q11` was under-costed.** Both mentions of it in the sprint plan called the rename "minutes — a naming confirmation, not a design task," but `NFR-03` ("never null, never inferred at read") directly forbids the null `judgment_independence` value the rename requires, and `AC-07`, `AC-08`, `G-02`, and `FR-05`'s own Outputs line all still assert the retired field name unqualified. Re-costed Q11's row to "minutes to decide, one pass to propagate," and **marked five downstream locations** rather than leaving them silently unqualified while claiming to be the governed spec sprints build against (§0.4). *(This entry's own count was wrong — the fix actually touched six locations, silently dropping `TR-DM-02` from this sentence; and the marker applied was an undefined `⚠⚠`, not the single `⚠` this entry claims. Both corrected in v1.3 — see below.)* **`M1`'s exit criterion corrected**, alongside the sprint plan's matching S1 DoD: it required a live database rejection test while `DEP-05` is deliberately withheld two rows below it in this same document — a live contradiction, not a deferral. Restated as "trigger written and unit-tested; live anon-key behaviour unverified until `DEP-05` is answered." No open decision closed, no Charter text touched, no number invented |
| **1.3** | **2026-08-17** | Claude, from a third external review, Chief Editor reviewing | **The v1.2 fix introduced an undefined marker and then miscounted its own scope describing it — a third live instance of the project's own named count-drift defect.** Six rows (`G-02`, FR-05's Outputs line, `TR-DM-02`, `NFR-03`, `AC-07`, `AC-08`) had been given a doubled `⚠⚠`, which §0.4 never defined — it defines exactly one marker, single `⚠`, tied explicitly to an OD. §12's ritual ("has its OD moved?") and countermeasure list had no answer for four of the six rows, which have no OD behind them, only `Q11`. Both changelog entries describing the fix said "five" — the sprint-plan entry named all six in its own parenthetical and miscounted anyway; this document's v1.2 entry named only five, silently dropping `TR-DM-02`. **Resolved, not just documented:** confirmed via the pre-existing "Three FRs are provisional… FR-05 (OD2)" note that `G-02` and FR-05's Outputs line carry a genuine second proviso independent of Q11, while the other four have no OD relationship in their own text. Replaced `⚠⚠` throughout with two distinct, defined markers: `⚠` stays OD-only; new `[Q11]` marks rows depending on the Q11 naming decision alone. `G-02` and FR-05's Outputs line now carry both; the other four carry `[Q11]` only. Defined `[Q11]` in §0.4, added a `[Q11]`-specific line to §12's ritual, and named `TR-DM-02`/`NFR-03` explicitly in §12's countermeasure list. Annotated, not rewrote, the v1.2 entry above. No open decision closed, no Charter text touched, no number invented |
| **1.4** | **2026-08-17** | Claude, from a fourth external review, Chief Editor reviewing | **v1.3's fix was accurate everywhere it touched — the six table rows — but didn't reach every place stating the same fact.** §10's own `Q11` decision-request row, the section a decision-maker reads to decide whether to answer Q11 at all, still said "propagates into five places," still omitted `TR-DM-02` despite naming it in the same row's own "Unblocks" column, and still described every affected row as "marked ⚠ pending Q11" — stale even against v1.3's own fix, since two of the four rows it named (`AC-07`, `AC-08`) had just been correctly changed to `[Q11]`-only. **Fourth live instance of the count-drift defect, this time in the section that decides whether the whole chain of fixes was worth reading.** Corrected: §10's `Q11` row now names all six locations, states the marker split explicitly (⚠ for `G-02`/FR-05's Outputs only, `[Q11]` for all six), and says "six marked rows." Also added a cross-reference to the sprint plan's newly-defined `[S1-IRREVERSIBLE]` marker (§0.4), since that plan's `A21`/`A22`/`Q10`/`Q11` rows had been using a bare, undefined `⚠` that directly contradicted this section's own "never interchangeable" rule the moment the rule was written — same glyph, two files, two meanings, same rows. See sprint plan register row A28. No open decision closed, no Charter text touched, no number invented |
| **1.5** | **2026-08-17** | Codex, Graphify-assisted requirement reconstruction | **Corrected the scope/type category error in §7.** Functional versus non-functional describes requirement behaviour; Product versus Project Scope describes provenance and purpose. Product Scope now contains customer-anchored functional, non-functional, security, and data requirements. Project Scope now contains unanchored functional requirements and delivery/governance enablers that support the Customer Request indirectly. Mixed rows retain a customer-derived outcome in Product Scope while their implementation mechanism is separated into Project Scope. Added the uncovered CR-14 and partial CR-06 gaps to the scope view; renamed §7.3 so it no longer implies every NFR is Project Scope. No requirement text or customer statement changed |
| **1.6** | **2026-08-19** | Antigravity | **Three decision-free disclosures, no scope change.** Added the report immutability rule to §6.3 under `PSK-10` — stating the rule the S1 report design must satisfy, explicitly *not* restating `NFR-02`'s `workflow_transitions` wording, which awaits counsel (T2/TX). Disclosed in §0.3 that independent assurance is an Absent function: the Chief Editor's disposition is a management assertion, not an audit opinion; substantive remedy is `Q2`. Annotated `NG-02` as a v1 exclusion so the S1 tenancy boundary does not read as a Charter breach — boundary preserved, no multi-team capability built. No open decision closed, no Charter text touched, no number invented |
| **1.7** | **2026-08-19** | Claude, T1 runbook Steps 4-5, Chief Editor reviewing | **Two wording corrections and one citation annotation; no scope change.** `G23`: `US-13`'s `regulatory_retraction_order` said it *"bypasses T8 entirely"*, which would skip publishing the retraction notice. Restated so a binding order bypasses **deliberation only** — whether to retract is not open when a court has ordered it — while the notice is still drafted, mirrored to every target the original reached, and logged. `D-16`: annotated the `EMS-Modular-PRD-Gap-Analysis.md` citation to record that the report is **not retained in this repository**, and named the routed findings `A20`–`A28` as what stands in its place; citation preserved, never deleted. Also carries the v1.6 repair recorded under `G32`, where three disclosures had been applied in abbreviated form that dropped the `Q2` remedy pointer, the `A23` warning, the correction-ladder link and the `NG-02` tenancy explanation — all restored without re-bumping, so v1.6 now contains what its own changelog claimed. No open decision closed, no Charter text touched, no number invented |
| **1.8** | **2026-08-19** | Claude, from Chief Editor direction on build-version tracking | **Added §8.0 build-version tracking (`D-35`). No requirement changed.** This document now tracks **sprints**; the Alpha Portfolio plan tracks **projects**. A sprint stays inside one project, so the two trackers do not overlap. Recorded a notation rule to prevent a collision this project has already had three times: `V1`/`V2` (capital V, no decimal) is a **build version**; `1.7`/`1.8` (decimal, no prefix) is **this document's revision lineage**. They are unrelated — `Modular_PRD` v1.8 has nothing to do with build `V1`. `D-22`, which separated two meanings of *cost baseline*, is the precedent. Also recorded the `V1`→`V2` freeze-integrity question as deliberately deferred: `V2` will modify files that frozen `V1` specs describe, leaving them frozen and inaccurate unless a supersession treatment is chosen. It costs nothing while `V2` does not exist and must be settled before `V2` opens. No open decision closed, no Charter text touched, no number invented |
| **1.9** | **2026-08-20** | Claude, under `D-54` propagation | **Tracking correction, no scope change.** §8 `V1` status row updated to record `G33a`/`G33b` closed and the `SPECS` tier opened. Landed under `D-54`, which requires an artifact-creating decision to reach every tier that owns a facet of it — this row had been stale since `D-52`. |
| **1.10** | **2026-08-20** | Claude, from Chief Editor direction on the `X3` reading | **Tracking correction, no scope change.** §8 `V1` row records `G57` closed by `D-55`; S1 no longer gated on the backfill mapping. |
| **1.11** | **2026-08-20** | Claude, from Chief Editor direction on `R3` scope | **Tracking correction, no scope change.** §8 `V1` row records `R3` specified by `D-56`; S0's gate is now installation, not design. |
| **1.12** | **2026-08-20** | Claude, from Chief Editor direction on `Q2` and the BCP layer | **Tracking correction plus one disclosed capability gap.** §8 `V1` row records `Q2` answered by `D-57`. A business-continuity observability surface is required as condition `C-13`; it has **no functional requirement** — candidate `FR-14`, recorded as `G60` and **not written here**, since a new capability needs a proper §5 pass (`D-29`). |
| **1.13** | **2026-08-20** | Claude, from Chief Editor direction on `G11` | **Tracking correction, no scope change.** §8 `V1` row records `G11` closed by `D-58` — the project's last unowned gap. Precedence codified from `D-29` and `D-54`; detection carried as `C-14`, specified but not installed. |
| **1.14** | **2026-08-20** | Claude, from Chief Editor direction on `QC` | **Tracking correction, no scope change.** §8 `V1` row records `G10` closed by `D-59` — lanes separated by path on one origin, apex `UNSET`. `C-15` carries promotion to distinct origins before POC holds real client data. |
| **1.15** | **2026-08-20** | Claude, `G54` source verification | **Tracking correction, no scope change.** §8 `V1` row records `G54` closed by `D-60`. Upstream command surface verified from source rather than by installing a toolchain; `D-51` stands on upgraded evidence. |
| **1.16** | **2026-08-20** | Claude, `X4` specification | **Tracking correction plus one disclosed index gap.** §8 `V1` row records `X4` specified by `D-61` and coupled to `X5`. `G61` opened: the `X3`/`X4`/`X5`/`X7`/`X8` series is absent from the §5.1 index and tracked only in a journal the governing set calls non-authoritative. |
| **1.17** | **2026-08-20** | Claude, from Chief Editor direction on the BCP layer | **One new capability, disclosed as Project Scope.** Adds `US-14`, `FR-14`, `AC-21`, a §7.2 Project Scope row, and NFR coverage for a business-continuity observability surface. Closes `G60` (`D-62`). **No Customer Request origin** — it is the compensating control `C-13` attaches to `D-57`, and it is disclosed rather than folded into an existing `CR`. |
| **1.18** | **2026-08-20** | Claude, `G61` backfill | **Tracking correction, no scope change.** §8 `V1` row records `G61` closed by `D-63`: all eight `X`-series divergences indexed in `V1-DECISION-REGISTER` §5.1. The gap statement had said five — that was the still-open `D5` subset, not the series. |
| **1.19** | **2026-08-21** | Claude, `G59` closed | **Tracking correction, no scope change.** §8 `V1` row records `G59` closed by `D-64`: `bun.lockb` generated and committed, 413 packages pinned. First executable artifact of the engagement. `R3` remains specified-not-installed. |
| **1.20** | **2026-08-21** | Claude, `R3` bundle challenge | **One disclosed prerequisite, no scope change.** §8 `V1` row records `G62` opened by `D-65`: `bun run typecheck` exits 2 with ten implicit-`any` errors and `bun run lint` exits 1 with no ESLint config, so `R3` DoD D-4 is unachievable until both are remediated. `0002` is confirmed gated on `Q11`, not on the build guardrail. |
| **1.21** | **2026-08-21** | Claude, `G62`b decided | **Tracking correction, no scope change.** §8 `V1` row records `G62`b closed by `D-66`: lint migrates to the ESLint CLI with `next/core-web-vitals`. `AC-NF-03` is unchanged — dropping lint would have required amending it, so that option was never available. Both presets measured at 0 findings. |
| **1.22** | **2026-08-21** | Claude, `G62`a closed | **Tracking correction, no scope change.** §8 `V1` row records `G62`a closed by `D-67`: `tsc --noEmit` now exits 0. The ten implicit-`any` errors were two overload-resolution causes in Supabase scaffolding — `createServerClient` declares two cookie-API overloads and TypeScript will not contextually type an inline object literal across them — not ten defects in project-authored logic. Four lines across two files, no dependency, no runtime change; verified by a negative test rather than only by a green run. `AC-NF-03` unchanged. |
| **1.23** | **2026-08-21** | Claude, `Q11` deferred | **One decision recorded, one gap opened, no scope change.** §10's `Q11` row and §8's `V1` row record the Chief Editor's decision to defer `Q11` past S1 (`D-68`). Records the finding that the deferral is not neutral — the sprint plan's S1 migration line already instructs the `line_boundary_crossed` fallback, so deferring selects the boolean shape by default. Opens `G64`: `FR-05`'s three independence states cannot be stored in a boolean without read-time inference, which `NFR-03` forbids and `G-02` would depend on — a second `NFR-03` conflict, alongside the null clause `Q11`'s row already named. No field name decided, no marker changed, no open decision closed, no Charter text touched, no number invented. |
| **1.24** | **2026-08-21** | Claude, `G64` specified | **Two disclosure notes and one withdrawal, no scope change and no requirement text amended.** `G-02`'s Data Source column now discloses that under a boolean shape it cannot compute its own definition — excluding logged overrides needs `not_applicable` and `override_not_four_eyes` distinguishable, and a boolean maps both to `false`. `NFR-03` now discloses `C-16`: *"inferred at read"* is undefined anywhere in this corpus and measured by nothing, so the rewrite `Q11` already requires must define it or drop it. **Withdrawn:** `G64` as opened in v1.23 also claimed an `NFR-03` inference violation; that limb is unfounded — `NFR-03`'s measured target is "100% non-null", which a boolean meets, and `G-03` already computes a metric directly off a stored `event_type`. No field shape chosen, no marker changed, no open decision closed, no Charter text touched, no number invented. |
| **1.25** | **2026-08-21** | Claude, Stages A/B/C installed | **One status disclosure, no scope change.** §8's `V1` row records `D-70`: the verification apparatus is installed and no longer specified-not-installed. `R3`'s six DoD conditions are met — CI runs typecheck, lint and test as separate steps and is green on a real run, and a deliberate type error was shown to turn it red before being reverted. `C-14` detection is installed with a stated limit: three checks run in CI, and graph coverage is local-only because its input is a gitignored build artifact whose curated layer is not rebuildable from `docs/`. `G62` closed. **Stage D was requested and is not completable** — `0002` remains blocked on `Q10`, the open S1 window, and `G64`'s shape choice, which is `Q11`'s and deferred. No migration written, no schema changed, no open decision closed, no Charter text touched, no number invented. |
| **1.26** | **2026-08-21** | Claude, `D-71` correction pass | **Six corrections and two gaps opened, no scope change.** §10's `Q2` row is corrected from "Open" to answered by `D-57`; §8's `V1` row records `D-71`. The pattern matters more than the fixes: all six stale claims passed a `C-14` run, because the `D-54` tier sweep verifies that a decision **arrived** in a tier, not that the tier is **correct** — opened as `G65`. `G66` opened: `.claude/settings.json` is checked in and shared across three agents with no check covering it, demonstrated live when an invalid-JSON edit silently disabled both hooks. `G25` reopened and closed properly — `docs/README.md` had zero references to `docs/v1/`. No open decision closed, no field shape chosen, no Charter text touched, no number invented — and §5.1's decision tally is removed rather than restated. |
| **1.27** | **2026-08-21** | Claude, `D-72` | **Two checks installed, no scope change and no decision made.** §8's `V1` row records `G65` and `G66` closed. `G65` is closed on a **narrower promise than it opened with**, and that is stated rather than glossed: a script cannot semantically validate prose, so the check cross-references decision **status** between the register and this document's §10 in both directions. Its first live catch was that `Q1`, `Q7` and `Q10` are Open and Chief-Editor-owned but were absent from §5.1's outstanding list — `Q10` being the named blocker for Stage D. Those three are now listed; **none of them is decided**. No Charter text touched, no number invented, no tally restated. |
| **1.28** | **2026-08-21** | Claude, `D-73` | **One major decision recorded, Stage D unblocked.** §10's `Q10` row is closed (`D-73`): the application is a multi-tenant "Product" functioning as a digital twin of the business, requiring account access for natural person employees. The `0002` schema migration **must** include a tenancy column. |
| **1.29** | **2026-08-31** | Claude, `F3` draft, `docs/handoff/B-068-*.md` | **§2.3 split, not rewritten.** Added §2.3.1: separates system user (`USR-*`), audience/external/deferred (`AUD-*`/`EXT-*`/`CAP-*`/`ARCH-*`), executor role, and logical gate node into distinct catalogs — §2.3's own table conflated all four in one `Persona`/`Line` column (`B-068` §2). §2.3's table is unedited and remains the current-build record; the four agent rows' canonical definitions moved to `raci-involvement-matrix.md` §8, their target node mapping to `FN-GATES-01-05.md` §11. No FR/AC/NFR text changed; `D-171`'s S2 hold is not reopened. |
| **1.30** | **2026-09-02** | Claude, `D-178`, `F7` propagation, `docs/handoff/B-068-*.md` §19 | **`F7` propagation pass — annotations, not rewrites, per this document's own established convention.** Two corrections: (1) §2.3.1 repeated the exact alias error `D-175` had already corrected — "Chief Journalist agent" was described as `ROLE-CHIEF-EDITORIAL-DESK`'s alias; it is `ROLE-CHIEF-JOURNALIST`, its own role. (2) §8's M2/S2 status row said "S2 Unit 1 authorized," stale since `D-171` held both the current and target order. Corrected. Added one consolidated note near FR-04/FR-05 (§0.4) — not eight per-row annotations — stating neither order is presently build-authorized regardless of Entry 007's Phase 0 provisional-acceptance path; `US-04`, `US-05`, `G-02`, `G-05`, `SEC-01`, `AC-05`–`AC-08` covered by reference, not restated. No FR/AC/NFR requirement text itself changed; `D-171`'s S2 hold is not reopened, and no build is authorized. |
| **1.31** | **2026-09-02** | Claude, `D-179`, independent review of `D-178`, `docs/handoff/B-068-*.md` §20 | **A pointer is not propagation — `D-178`'s annotation-only approach left live `FR`/`AC`/`US` rows asserting the superseded order with no target row to query instead.** Corrected: `US-04`/`US-05`, `FR-04`/`FR-05`, `AC-05`–`AC-08` marked `[historical_current_documented_held]`/`[historical]` inline (not deleted); added `US-04a`/`US-05a`, `FR-04a`/`FR-05a`, `AC-05a`/`AC-05b`/`AC-06a`/`AC-07a`/`AC-07b`/`AC-08a` as the `[decided_target_held]` set covering route-dependent `T5` cardinality, the non-judgment bundle join, the canary moved to `T6`, blind order, disagreement, and scoped return. `AC-09` onward untouched — suffix IDs only. No `D-171` hold change; every target row states plainly it is not build-authorized. |
| **1.32** | **2026-09-16** | Claude, `D-232` propagation from `docs/handoff/B-117` | **Tracking correction, no scope change.** §8.0's `V1` row and §8.1's table header now cross-reference the `SETUP-SPIKE-000`/`V1` namespace separation: the `S0`–`S6` rows there predate `D-232` and are not presumed to map onto `V1-SM05`(`MMF-V1-CORE`)/`V1-SM06`(`MMF-V1-USABLE`) by number. Both qualified IDs recorded as `Not started; not selected`. No FR/AC/NFR requirement text changed; no sprint reconstruction performed — that remains open DoR work per `docs/handoff/B-117`. |
| **1.33** | **2026-09-16** | Claude, `D-232` follow-on from `docs/handoff/B-117`'s Sheet 1 journey round | **Tracking pointer, no scope change.** §8.1's qualifier note now cites `requirements-traceability-map.md` §6.1, the new row-level `V1-SM05`/`V1-SM06` journey joining Sheet 1 route/accountability to existing gate executors and `CR`/`FR`/`AC` anchors — not duplicated here. `UJ1` (route-selection authority/timing) and `UJ2` (Desk Editor's observable accountability act) are recorded as explicitly open in that table; this row does not resolve either. No FR/AC/NFR requirement text changed. |
| **1.34** | **2026-09-16** | Claude, Judge clarification via `docs/handoff/B-117` (commit `e01b73e`) | **Tracking correction, no scope change.** §8.1's note corrected — `UJ1`/`UJ2` are resolved, not open; see `requirements-traceability-map.md` §6.1's evidence-contract column for the pre-T1 ordering (accepted manual record → Senior Journalist `EW` → `OP-PITCH` route classification → T1) and Desk Editor's observable-assignment evidence. No FR/AC/NFR requirement text changed; no construction authorized. |
| **1.35** | **2026-09-17** | Claude, `D-232` second follow-on via `docs/handoff/B-117` (commits `aead9d8`/`73e4e8b`/`e978c73`) | **Tracking pointer, no scope change.** `B071-R204`'s `OP-PITCH`/`OP-DRAFT` application-selection now resolved (`factory-route-operation-crosswalk.md` §4.1); `business:T3` corrected to `ROUTE-PROD-2` (`requirements-traceability-map.md` §6.2, new business/technical/planning `T`-namespace map). `OP-FINAL-SIGNOFF` remains a **proposed**, not accepted, execution contract. No FR/AC/NFR requirement text changed; no construction authorized. |
| **1.36** | **2026-09-17** | Claude, `D-233` (split from `D-232`), independent-review corrections | **Tracking correction, no scope change.** These facts are now recorded under **`D-233`**, not `D-232` — filing them under the slot-assignment decision was itself a defect, corrected. `OP-DRAFT`'s Route-1 executor is **Reporter**, not Journalist (row 1.35 above named the wrong role for Route-1's DoR scope — Journalist belongs to `ROUTE-PROD-2`). `OP-FINAL-SIGNOFF` is now **accepted**, not proposed — five conditions in `D-233`. No FR/AC/NFR requirement text changed; no construction authorized. |
| **1.37** | **2026-09-24** | Claude, `D-258`, Judge approval via `docs/handoff/B-132` Parent 1 | **Tracking change, no scope change.** §8.1: `SETUP-SPIKE-000` closed — `S2`–`S4` terminally `Deferred — closed without DoD credit`, residual owners unchanged (`D-244`). Status cells annotated, not relabelled. No FR/AC/NFR text changed; `D-171`'s hold is not lifted; no V2 opens. |
| **1.38** | **2026-09-24** | Claude, `D-261`, Judge approval via `docs/handoff/B-134` | **Scope addition, `[V1]`.** New Product feature group owning `V1-SM05`'s `business:T1`–`T5` evidence slice (Judge Option A, `D-260`): `US-15` (§4), `FR-15` (§5), `AC-23`–`AC-26` (§9.1). Closes the `D-29` inversion `B-134` found — `FN-GATES-01-05.md` §4.3/§4.4 scenarios now elaborate these rows instead of standing in for them. **No existing row changed**: `FR-01`–`FR-05`, `FR-04a`/`FR-05a`, `AC-01`, `AC-03`–`AC-06a`, `AC-11`/`AC-12` keep their text and tags; the held `transition:T5`/`T6` rows stay under `D-171`. §8 unaffected (no sprint closes, no tier opens). |
| **1.39** *(was 1.38; relabelled 2026-09-26, `D-267`)* | **2026-09-25** | Claude, `D-264`, Judge rulings via `docs/handoff/B-136` | **Tracking change, no scope change.** §8.1: `SETUP-SPIKE-000` root continues (supersedes 1.37's root closure) as the container for attempt `SV-002`; `S2`–`S4` stay terminally deferred; `V1-SM05` packet status `BLOCKED`. No FR/AC/NFR text changed; no tier opens. |
| **1.40** *(was 1.39; relabelled 2026-09-26, `D-267`)* | **2026-09-25** | Claude, `D-265`, `docs/handoff/B-137` | **Correction, no scope change.** Current-state clauses corrected in place with strikethrough and a dated successor: the Migration row and `XF-05` (`0002_s1_editorial_schema.sql` is the delivered candidate, local replay only); `XF-03`/`XF-04` Done on evidence; the Investigator actor, `US-02`, `TR-DM-04` and `AC-03` (`reliability_tier` exists in schema, while T2 behaviour is not built). No FR/AC/NFR requirement text changed. |
| **1.41** | **2026-09-26** | Claude, `D-267`, Judge answer G4 option (a) via `docs/handoff/B-139` | **Document-control correction, no scope change.** Two rows carried 1.38: `D-261` (`719e72b`) and `D-264` (`10ec465`), and `D-261`'s row sat after 1.39. Renumbered in commit order: `D-261` keeps 1.38 and moves above `D-264`; `D-264` is relabelled 1.39 and `D-265` (`0d4fc73`) 1.40. Decision dates and commit order are separate facts; each row keeps its own date. Register citations *"changelog 1.38"* in `D-264` and *"changelog 1.39"* in `D-265` read as 1.39 and 1.40 (`D-267` item 7). §0 header set to 1.41, 2026-09-26. No FR/AC/NFR text changed; §8 unaffected. |
| **1.42** | **2026-09-26** | Claude, `D-268`, Judge answers via `docs/handoff/B-139` (Lane B finding R3) | **Document-control correction, no scope change.** §0 `Status` said *"No application code, no migration applied, no env pulled, no push"*; that clause is kept struck through and a dated current-state statement follows it: scaffolding exists, `0002` is applied and tested locally, hosted behaviour is unverified, `V1-SM05` is `BLOCKED`, the branch is pushed. Header set to 1.42. No FR/AC/NFR text changed; §8 unaffected. |
| **1.43** | **2026-09-27** | Claude, `D-271`, Judge confirmation in chat of the clarifications Lane B recorded in `docs/handoff/B-139` | **Project-scope addition, no Product scope change.** §0.5 registers the `AIG-` prefix (global Project-scope AI governance; `AIG-NN.Rn`/`.Cn`). §0.6 records this document as the live overall Project/Product tracker, refining `D-203`; tracking is not owning. New §7.2a: a non-feature global Project-scope index, `AIG-01`–`AIG-06`, with no Sprint column. No `US`/`FR`/`AC`/`NFR` text changed; §0.6.1 and `docs/modules/` unchanged; §8 unaffected. |
| **1.44** | **2026-09-27** | Claude, `D-283`, Judge approval "apply TR-DM data requirement" | **Product data-requirement addition.** It adds `TR-DM-07`, the working editorial-metadata package, to §6.3, the immutability table, §7.1 and §7.3's `FR-01` row. It is logical only; the physical store is Lane B's, at the `D-242` work order. The contract is `FN-GATES` §4.5 (`D-281`/`D-282`). It closes the Gate 1B limb of `SV-002` §3.3 `B-096.TR-DM-01`, pending Lane B verification |
| **1.45** | **2026-10-22** | Claude, `D-453`, B-159 (SR3-04; F3-b per the D-453(c) draft review) | **Document-control correction, no scope change.** The header kept 2026-09-27 although the prologue and the Q8 disposition carry `D-438` corrections dated 2026-10-15. Header set to 1.45, 2026-10-22. §8.2 `XF-04`'s CI-skip parenthesis now points to the maintained list in `.github/WORKFLOWS-SPEC.md` §3 and keeps its former count as dated history (B-158 F03). No FR/AC/NFR text changed; readiness and lane status unchanged; §8 scope unaffected. |
| **1.46** | **2026-11-02** | Claude, `D-476`, B-158 U-DC | **Document-control and wording correction, no scope change, `[V1]`.** Document Control's tracking row no longer names work-order §2.2d as the executable unit. §6.1's Stack row leaves versions to `package.json` and the lockfile; it read "Next.js 15 / React 19 / TypeScript / Tailwind v4". §6.3's ABSENCE paragraph now agrees with `AC-12a` (`D-381`, `D-404`); it cited the 5-year archival of rejected work (`D-134`) as the concrete v1 case; `AC-12a` is unchanged. The same §2.2d pointer is corrected in the hierarchy diagram. §8's dated note carrying that pointer is labelled superseded. |

### 0.2 Decision Log

> This PRD **does not maintain its own decision log.** Decisions live in instruments that already exist and carry authority this document does not:

| Instrument | Location | Holds |
|---|---|---|
| Ratification Log | Addendum §2.4 | The only place a decision becomes ratified. `Ratified?` = Yes requires a date and an approval artifact |
| Provisional Deviation Register | `docs/governance/provisional-deviation-register.md` | Departures from a higher document, with closing triggers — rows **D1–D5** |
| Build Readiness Journal | `docs/journal/` | Dated decision sheets, including Entry 007's Phase 0 approval |

**Rule:** a decision recorded only in this PRD is not a decision. Route it to the Ratification Log.

### 0.3 Team-shape adaptation

The template assumes an organisation: Eng Lead, Design Lead, Data Lead, Legal, QA Lead, Marketing/GTM, Support/Ops. This project is **one human Chief Editor directing virtual agents** (Charter, "For:"). Every Owner field would resolve to the same person or to an invention.

Owners are therefore assigned **by Line**, which is the project's real accountability structure under the Three Lines Model:

| Owner label | Means | Template role it replaces |
|---|---|---|
| **Line 1** | Operations — Reporter, Investigator, Journalist, Chief Journalist. Agent-primary | Engineering execution |
| **Line 2** | Risk & Compliance — the Chief Editor. Human-primary | Product, QA sign-off, approval |
| **Line 3** | Independent Assurance — triggered, not standing | Audit, independent review |
| **Absent** | No such function exists on this project | Design, Legal, GTM, Support/Ops, Data |

**Functions marked Absent are risks, not conveniences.** Legal absence is load-bearing: Entry 006 §13 row S4 requires pre-publication legal review for high-sensitivity content, and Entry 007 removed fundraising from scope pending independent legal review. Neither can be discharged internally.
**Independent Assurance is Absent.** The Chief Editor disposition is a management assertion, not an independent audit opinion. No independent opinion exists anywhere in the model, so the same party both performs the editorial work and attests to it. Presenting that disposition as independent assurance would misrepresent it. The substantive remedy is `Q2` — Line 3 external, or state plainly that v1 has none — and **not** the Chief Editor, since `A23` records that naming him collides Line 2 with Line 3. **This entry discloses the gap; it does not close it.**

### 0.4 Governing context — what this PRD may and may not do

This PRD sits **below** the governing set and inherits from it. It is an execution-layer document.

```
Project Charter v1            ← source of truth; frozen; OD1–OD3 Open
  └── V1 Build Readiness Addendum v1.5    ← build specifications
       └── Blueprint v1.4                  ← architecture, product meaning
            └── Business Case v2.3         ← rationale
                 └── Provisional Deviation Register   ← departures, D1–D5
                      └── Journal (Entry 007, Sprint Plan rev 5)
                           └── ** THIS PRD **
```

| This PRD **may** | This PRD **may not** |
|---|---|
| Restate governing requirements as FRs, TRs, and ACs | Create a requirement that contradicts a higher document |
| Add execution detail — personas, stories, metrics, instrumentation | Close OD1, OD2, or OD3, or record a ratification |
| Surface gaps and route them as open questions | Convert a provisional item into a settled one by restating it without its qualifier |
| Mark a requirement provisional and name the OD it depends on | Supply an agent headcount, or back-derive one |

> **The failure mode this section exists to prevent.** Five times in this project's history, an Open decision has been silently upgraded to settled by a downstream document restating it without its hedge — most recently in the deviation register itself (sprint plan §3, row A1). A PRD full of confident FRs is the most likely sixth. Every requirement below that depends on OD1, OD2, or OD3 carries a **⚠ Provisional** marker and names the OD.
>
> **A second, distinct marker: `[Q11]`.** Not every provisional row depends on a Charter-level Open Decision — some depend on an ordinary Chief Editor decision request, resolvable in R1, that just hasn't been answered yet. `judgment_independence_status` and its proposed rename touch six rows in this document (`G-02`, FR-05's Outputs line, `TR-DM-02`, `NFR-03`, `AC-07`, `AC-08`), and only two of them (`G-02`, FR-05's Outputs — both already ⚠-marked as OD2-provisional in their own right, per the "Three FRs are provisional" note above) have a genuine OD dependency alongside the naming question. The other four (`TR-DM-02`, `NFR-03`, `AC-07`, `AC-08`) depend on `Q11` alone — a naming decision, not an Open Decision — and carry `[Q11]` with no `⚠`. **A row may carry `⚠`, `[Q11]`, both, or neither; the two markers are never interchangeable and a doubled `⚠⚠` is not a valid third state.** *(This corrects a genuine defect from the 2026-08-17 Q11 pass: six rows briefly carried an undefined `⚠⚠`, §12's ritual and countermeasure list didn't cover four of them, and two changelog entries each miscounted the affected rows — one said "five" while naming six, the other said "five" while naming only five and silently dropping `TR-DM-02`. See register row A27.)*
>
> **A third marker exists, and it lives in the other document.** The sprint plan (`docs/journal/2026-08-16-sprint-plan.md`, §6 R1) uses `[S1-IRREVERSIBLE]` on `A21`, `A22`, `Q10`, `Q11` — a scheduling property (becomes far more expensive after S1 ships), unrelated to `⚠`'s OD-dependence meaning here. It briefly reused the bare `⚠` glyph for that instead, which directly contradicted this section's own "never interchangeable" rule the moment this section was written — same glyph, two governing files, two different meanings, describing the same `Q11`/`Q10` rows in both. Corrected the same day (A28b). If you're cross-referencing between documents: `⚠` here means OD-dependent; `[S1-IRREVERSIBLE]` there means schedule-critical; a row can be either, both, or neither, and the sprint plan's marker is never written as `⚠` here or there.

### 0.5 ID namespace register

> The project's existing ID spaces already collide. Recorded here so this PRD does not make it worse, and so a reader who sees a bare `D3` or `A2` knows which register to open.

| Prefix | Meaning | Owner document | Collides with |
|---|---|---|---|
| `OD1`–`OD4` | Open decisions | Charter | — |
| `A1`–`A7` | Assumed defaults | Charter (A1 only), Addendum §2.1 | **`A1`–`A8` sprint-plan actions** |
| `D1`–`D8` | Legacy build decisions | Blueprint §7 | **`D1`–`D5` deviation register** |
| `D1`–`D5` | Provisional deviations | Deviation register | **`D1`–`D8` Blueprint** |
| `S1`–`S9` | Surgical inversion rows | Entry 006 §13, Entry 007 | **`S0`–`S6` sprints** |
| `S0`–`S6` | Sprints | Sprint plan §6 | **`S1`–`S9` Entry 006** |
| `G1`–`G10` | Governance addendum items | Addendum §9 | `G-01`–`G-06` guardrails below |
| `T1`–`T11` | State transitions | Addendum §3.1 | — |
| `TC1`–`TC9` | Technical constraints | Sprint plan §4 | — *(renamed from T to avoid T1–T11)* |
| `AT-xxx` | Acceptance tests | Addendum §8, Blueprint §14.8 | — |
| `SC1`–`SC6` | Success criteria | Sprint plan §7 | — |
| `Q0`–`Q6` | Decision requests | Sprint plan §8 | `Q-01`… below — **this PRD uses `Q0`–`Q6` directly rather than minting new ids** |
| `AIG-01`… | **Global Project-scope AI-governance keys** — the AI tools that build the codebase (`D-271`). Requirements `AIG-NN.Rn`, governance checks `AIG-NN.Cn` | this document §7.2a (index); `docs/fn-specs/FN-MULTI-LANE-AI-GOVERNANCE.md` (behaviour) | — *added 2026-09-27. Distinct from the editorial-business `PSK-*` keys; never a Product `US-*`/`FR-*`/`AC-*`* |

**New in this PRD, chosen to avoid every prefix above:** `O-xx` objectives · `NG-xx` non-goals · `K-xx` KPIs · `G-0x` guardrails *(hyphenated, distinct from Addendum `G1`–`G10`)* · `US-xx` user stories · `FR-xx` functional requirements · `NFR-xx` non-functional requirements · `SEC-xx` security · `TR-DM-xx` data model · `AC-xx` acceptance criteria · `DEP-xx` dependencies · `AS-xx` assumptions · `RK-xx` risks · `XF-xx` cross-functional tasks.

---

### 0.6 Dependency module index — `D-98`

**Added 2026-08-22 on Chief Editor direction.** The structure above **conflates three tiers** —
Alpha **Portfolio**, the **Project** (`docs/PRD.md`), and this **Product** requirements document —
and a reader arriving at a requirement cannot tell which tier owns it. **This index is the
separation**, and it is the anchor a module's `Fn_Specs` attach to.

**Why an index rather than more sections.** **Another module's** requirements written *inside* this
document would inherit `M-MVP`'s `FR`/`US`/`AC` namespace and its `⚠`/`[Q11]` markers, and every
propagation ritual would silently sweep both. *(Wording corrected 2026-09-08, `B-081`: this had read*
*“a second product's”, which contradicts `FN-POC-ENGAGEMENT-01-13.md` §Overview — **“`M-POC` is a way***
***of working, supported by the existing product — not a second product.”** One engine, two exposures.)* **Modules are indexed here and specified in their
own documents**; only the index row lives in this file.

| Tier | Owns | Document | Never |
|---|---|---|---|
| **Portfolio** | Cross-project continuity, closure, business case | `docs/governance/alpha-portfolio-business-continuity-implementation-plan.md` *(Tier 1, `D-74`)* | Product behaviour |
| **Project** | All scopes — commercial, operational, product | `docs/PRD.md` *(**frozen**)* + `docs/source/project-charter-v1.md` *(**frozen**)* | Edited by any agent |
| **Product** | Behaviour of **one** product module | this document, per module below | Portfolio or project scope |

> **Tracker role, corrected 2026-09-27 (`D-271`, Judge).** This document is the **live overall Project/Product
> tracker**, refining `D-203`'s *"product-level tracker"*. **Tracking is not owning:** the Product row above still
> never owns Project scope, and `docs/PRD.md` and the Charter stay frozen. What this adds is a **global Project-scope
> index** at §7.2a for work that serves every module and has no customer story — first, the AI tools that build the
> codebase (`AIG-*`). §0.6.1 keeps module status authority; `docs/modules/M-*` keep module tracking; `M-MVP`'s
> requirements stay where they are (`D-203`'s positional checks).

#### 0.6.1 Module register

| Module | Product | Status | Requirements live in | `Fn_Specs` |
|---|---|---|---|---|
| **`M-MVP`** | Editorial pipeline — the five-gate tracker | **Active** | **This document's module-specific sections** — not every section in it; see the ownership note below. **Module tracking: `docs/modules/M-MVP-REQUIREMENTS.md`** (`D-203`) — tracking and links only; **no prose was moved** | `docs/fn-specs/FN-*` — four, `FR-01`–`FR-13` |
| **`M-POC`** | **P0-EVR** — Professional Evidence Review | **Requirements and behaviour written; not built** | `docs/modules/M-POC-REQUIREMENTS.md` | `docs/fn-specs/FN-POC-ENGAGEMENT-01-13.md` — `PR-01`–`PR-13` |

> **Row corrected 2026-09-07 (`B-080`), navigation only.** It previously read *"Indexed,
> unspecified / not yet written / none"* while both documents existed, were created 2026-08-22 under
> `D-99`, and were inventoried — a reader was sent looking for requirements that were already
> written. **Nothing about `M-POC`'s authority changes.** It still has **no `SPECS` tier and no UX**,
> because the Judge ruled there is not enough clarity for either, and this row confers **no build
> authority**. `M-POC`'s existing readiness and exclusion conditions in §0.6.2 stand unaltered.

**`M-MVP` is retroactive labelling, not a change.** The sections from §1 onward were written as one
module's requirements; naming that module lets another be distinguished from it. **No requirement
text moves and no ID changes.**

> **This document has two roles, and conflating them is the defect `B-081` records (2026-09-08).**
> It is the **overall tracer** — module index, ownership, dependencies, build-version scope and
> sprint references — **and** it currently holds `M-MVP`'s detailed requirements. **Shared tracer
> sections are not `M-MVP` content merely because they share this file**: §8's build-version and
> sprint tracking, and §2.5's capability catalog and execution mapping, describe the project across
> modules. `M-POC` is **traced** here and **specified** in `docs/modules/M-POC-REQUIREMENTS.md`
> with behaviour in `docs/fn-specs/FN-POC-ENGAGEMENT-01-13.md`; the index points at those sources
> and neither copies nor redefines them. `M-MVP`'s requirements stay where they are unless a
> separately reviewed relocation identifies a concrete need to move them.
>
> **A module is not a build version, and a build version is not a sprint.** `M-MVP` is a module that
> continues across versions — **it is not another name for `V1`**. `V1` is one build version
> containing multiple sprints. **A section's `[V1]` introduction marker records when it was written,
> never a promise to build it**, and a module's existence is not an allocation to a sprint.

#### 0.6.2 `M-POC` — P0-EVR, the first indexed module

**Named from its history of introduction, which is where its authority comes from.** The manual
P0-EVR lane was chartered as a **portfolio-level business-continuity measure**, not as a product
feature — that origin is why it may exist while `NG-03` holds, and why it cannot be specified by
copying MVP requirements.

| | |
|---|---|
| **Origin** | `docs/governance/board-proposal-professional-evidence-review-poc.md` — the P0-EVR manual evidence lane |
| **Charter item** | `G7a` — charter the manual lane, phase **T3** |
| **Boundaries** | `B-P0-06`'s ten: topic in/out list · spend cap · time stop-loss · payment mechanics · cohort and WIP limit · originality-search sign-off · exclusivity window · named escalation contact · `Q7` legal placeholder · fixed review date |
| **Route** | `/request-brief` (`D-59`) — one origin, two paths; `/editorial` is `M-MVP`'s |
| **What it sells** | **Exactly one item: publicly-expandable content with a report** (`D-96`), entering at the trigger and traversing **the same gates** — one engine, two exposures |
| **Excluded** | `B-008`'s cart, payment-provider config, event/obligation drains, async account claiming, delivery portal, provider-ID split — **not adopted** (`D-96`) |

**What this index does and does not authorize.** It **creates the anchor** an `M-POC` `Fn_Spec`
requires, satisfying the guardrail that spec input be *a feature group, never a prose
description*. It **does not** write `M-POC`'s requirements, and **`Fn_Specs` cannot be drafted
from this row alone** — a module index entry is a pointer, not a feature group. **The feature-group requirements are written** in `docs/modules/M-POC-REQUIREMENTS.md`, with
behaviour in `docs/fn-specs/FN-POC-ENGAGEMENT-01-13.md` (`D-99`). **The index alone remains
insufficient input for a functional spec** — the two sentences above still hold. Consult those
existing documents and the current work authorization for the next step; **their existence
authorizes no `SPECS`, no UX and no build** (corrected 2026-09-08, `B-080`).

**`NG-03` is untouched.** `M-POC` is indexed as deferred scope; **no monetization capability is
authorized, specified, or built**, and no `M-POC` field goes near `AP-01`'s `Q11`/`0002`.

---

## 1. Executive Summary

For a single Chief Editor curating trending articles across professional-certification and AI topics, finding and vetting material consumes 3–5 hours per week across LinkedIn, Facebook, blogs, and guest platforms — and, more consequentially, nothing structurally prevents an unreviewed article from going live. This PRD defines a five-gate editorial pipeline in which virtual agents execute operational work under the Three Lines Model, every state transition is logged with who, when, and why, and independence is enforced at the Line 1 / Line 2 boundary. The primary success signal is **zero articles reaching publication without passing every gate in sequence**, with the time saving as the secondary benefit.

The problem is a **compliance-absence problem, not a dashboard problem** (Business Case). A tool that surfaced trending articles faster but still permitted an unreviewed publish would fail this PRD entirely.

---

## 2. Product Vision & Objectives

### 2.1 Vision Statement

Every published article carries a complete, tamper-evident record of who reviewed it, when, and why — so editorial trust is demonstrable from the audit log rather than asserted.

### 2.2 Problem Statement

| Dimension | Detail |
|---|---|
| **Who** | One human Chief Editor (Line 2), directing Line 1 agents across five pipeline roles |
| **What** | Trending articles must be found, verified, adapted, and reviewed before publication. Discovery is manual and slow; review is unenforced, so compliance depends on diligence rather than structure |
| **When / How often** | Continuous. Discovery daily; review on every article; the failure mode fires whenever attention lapses |
| **Cost of inaction** | 3–5 hours/week of manual hunting *(the project's one measured baseline)*, plus an unbounded tail risk: a single unreviewed publish that is factually wrong, defamatory, or subject to a regulatory takedown |
| **Evidence** | Charter, "Problem" and "What it replaces or earns"; Business Case, "What do you want to build". **Note the asymmetry:** the time saving is measured, the compliance risk is not quantified anywhere in the governing set. No incident data exists — this is a greenfield system |

### 2.3 Target Users & Personas

> **Adaptation.** The template assumes human personas. Here the primary *executors* are agents, and the sole human is a reviewer, not an operator. Agent personas are included because they are who the system is designed around — an unusual shape that follows directly from the Charter's agent-directed operating model.

| Persona | Role / Context | Line | Primary Need | Current Pain |
|---|---|---|---|---|
| **Chief Editor** | Sole human operator. The only Line 2 executor | Line 2 | See pipeline state at a glance; review at T5 with enough context to judge; never be the bottleneck for work that doesn't need judgment | Single point of failure. Addendum §6.4 documents the risk and specifies no mitigation beyond stalling |
| **Reporter agent** | Origination — finds and logs articles, tags at intake | Line 1 | Log a URL with topic tags and a trend signal without human handoff | — *(new capability)* |
| **Investigator agent** | Verification — validates source, confirms trend evidence | Line 1 | Source metadata and reliability tier available to validate against | ~~**Blocked: `sources.reliability_tier` does not exist** (TC3)~~ **Corrected 2026-09-25 (`D-265`):** the column exists in `0002` (line 132, local replay only); T2 validation behaviour is **not yet built or accepted** |
| **Journalist agent** | Standards fit — drafts the editorial adaptation | Line 1 | Preserve the original's meaning while adapting it | — |
| **Chief Journalist agent** | Operational final approval at T6 | Line 1 | Confirm all prior gates before releasing to publication | — |
| **Line 3 assurance** | Independent audit, triggered by risk signal | Line 3 | Unrestricted read access to relevant evidence and an independent reporting/authority path — Lines 1/2 cannot control its scope or conclusions (`D-166`) | **Not built in v1** (`D-57`, answering `Q2`) — v1 discloses no independent assurance; `C-13`'s BCP surface is a compensating control, never Line 3. Governed directly by `D-57`; neither `OD3` (agent headcount/roster shape) nor `OD4` (deferred Proposer→Critics→Judge remedy) governs this disposition (`D-168`) |
| *Reader — Agile/DevOps/ITIL professional* | Consumes published output | — | Timely, verified certification content | Not a system user; no requirement in this release |
| *Reader — AI practitioner* | Consumes published output | — | Discourse on agentic systems, guardrails, context engineering | Not a system user; no requirement in this release |

#### 2.3.1 Persona/role/node catalog split (`F3`, 2026-08-31 — `docs/handoff/B-068-*.md`, `D-171`–`D-173`, `D-175`–`D-178`)

**The table above is unedited and remains the current-build record** — it still describes the
build-authorized `T`/Line assignment (`D-171`'s S2 hold covers whether it may be built next, not
whether it is accurately described here). What the table conflates, per `B-068` §2's terminology
finding: a **system user** (a human with an account and needs), an **executor role** (a business
function a gate node can be filled by), and a **logical gate node** (`FN-GATES-01-05.md` §11) are one
column here. Split, without deleting or reordering the table above:

| ID | Canonical name | Kind | System status |
|---|---|---|---|
| `USR-CHIEF-EDITOR` | Chief Editor | Human system user | Present. Current `T5`/target `T6` contract both held pending `D-171`'s hold |
| `AUD-PROFESSIONAL` | Agile/DevOps/ITIL professional reader | Audience | Not a system user, matches the table row above |
| `AUD-AI-PRACTITIONER` | AI practitioner reader | Audience | Not a system user, matches the table row above |
| `EXT-GRC` | Government Institution / regulator | External authority/stakeholder (`EA`, `D-170` §5.1) | No internal persona or access right by default |
| `CAP-LINE3` | Independent Line 3 assurance | Deferred capability | Not built in v1 (`D-57`), matches the table row above |
| `ARCH-OD4` | Proposer / Critics / Judge | Deferred architecture | Not a persona, gate, `EW`, or Line mapping (`D-168`) |

The four agent rows above the readers (Reporter, Investigator, Journalist, Chief Journalist) are
**executor roles**, not personas — they have no account, no need of their own, and exist to be
assigned to a gate node. Their canonical definitions moved to
`docs/governance/raci-involvement-matrix.md` §8's role catalog: `ROLE-REPORTER`, `ROLE-INVESTIGATOR`,
`ROLE-JOURNALIST`, and the current build's "Chief Journalist agent" is `ROLE-CHIEF-JOURNALIST`.
**Corrected 2026-09-02 (`D-175`, `D-178`) — `ROLE-CHIEF-JOURNALIST` is not an alias of
`ROLE-CHIEF-EDITORIAL-DESK`.** An earlier version of this row claimed it was; the two are separate,
independently `EG4`-eligible roles with route-dependent target cardinality (`raci-involvement-matrix.md`
§8's cardinality table) — one, the other, or both in parallel depending on route. Which node each role
fills is `FN-GATES-01-05.md` §11 (current: Sections 1–10 above it; target: §11's `decided_target_held`
table, now route-dependent per `D-175`). No row in this subsection is presented as current build
behaviour unless the table above already says so — `USR-CHIEF-EDITOR`'s "target `T6` contract" is
`decided_target_held`, not built.

### 2.4 Strategic Objectives

| ID | Objective | Type | Traces to | Success Indicator |
|---|---|---|---|---|
| `O-01` | No article reaches publication without passing every gate in sequence | Business | Charter success criteria; Blueprint §1 Meaning Invariance Lock | `SEQUENCE_BYPASS_TOLERANCE` holds at 0, verified at the database |
| `O-02` | Every review decision is attributable — who, when, why — and the record cannot be altered | Business | Charter, "Every step is logged" | 100% of transitions carry non-null executor, timestamp, reason; `workflow_transitions` rejects UPDATE and DELETE |
| `O-03` ⚠ | Review independence is structurally enforced, not merely intended | Business | Charter OD2 *(**Open**)* | `INDEPENDENCE_BYPASS_TOLERANCE` at 0. **Reported as provisionally satisfied pending OD2 — never as unconditional** (register D1) |
| `O-04` | Reduce manual article hunting | User | Charter, "What it replaces or earns" | 3–5 h/week → measurably lower. The only objective with a real baseline |
| `O-05` | The Chief Editor can see and steer the whole pipeline without opening the database | User | Charter success criteria | Board filterable on state, topic, category, and Line |

> ⚠ **O-03 is provisional.** It depends on OD2, which is Open at Charter level. If OD2 resolves negatively, O-03 has no valid mechanism and Charter OD4 branch ② applies: pre-launch blocker.

### 2.5 Non-Goals

| ID | Non-Goal | Excludes (`D-188`) | Rationale | Source |
|---|---|---|---|---|
| `NG-01` | No mobile app — web only | `PBL-03` | Single operator, desktop workflow | Charter |
| `NG-02` | No multi-team accounts — one Chief Editor account | `PBL-04` | **v1 exclusion only.** "Operating model is one human" describes v1 and lapses when the business has more people. A tenancy boundary exists in the data model to preserve the option; **no multi-team capability is built, and `NG-02` stands.** Nothing forecloses later accounts for multiple natural persons with roles mapped to virtual agents or phase gates. **Backlogged candidate for that later account set (`D-145`, 2026-08-28):** a scoped, read-only client account for `M-POC` engagement delivery — raised, evaluated, correctly not built while `NG-02` holds. **Ready when** (`D-148`): `OD1`–`OD3` resolve, **or** the Charter's line 53 is amended directly — whichever comes first | Charter |
| `NG-03` | **No monetization features** | `PBL-02` | Charter-level v1 exclusion. **Stripe scaffolding shipped against this and was removed** — `X8`, closed `D-121`, verified `67706ca` (`B-003`). *Row corrected `D-147`: previously read present-tense, as if removal were still pending — the same staleness class `G65` names*. **Ready when** (`D-148`): the Charter's line 54 is amended directly — no other trigger resolves it, since nothing else in the governing set gates in-app monetization | Charter |
| `NG-04` | No automated Facebook publishing — manual cross-posting only | `PBL-05` | Requires Meta Business verification | Charter |
| `NG-05` | No real-time trend-detection algorithm — RSS intake only | `PBL-06` | Unvalidated; scoring formula is v0 and unreviewed | Charter |
| `NG-06` | No multi-language support | `PBL-07` | — | Charter |
| `NG-07` | No bookmarklet — copy-paste URL form only | `PBL-08` | Deferred to Week 2–3 | Charter, A7 |
| `NG-08` | No email or Slack notifications — in-app only | `PBL-09` | Deferred to Week 4–6 | Charter, A5 |
| `NG-09` | No Proposer / Critics / Judge governance model | `ARCH-OD4` | OD4, Resolved-rejected for v1, with a two-branch reopening condition | Charter |
| `NG-10` | **No auto-advance on confidence score** | `TC9`/`O-01` control | `INTELLIGENCE_LAYER.md` specifies "0.6 minimum to auto-advance." Every gate has a named executor; auto-advancing past one is a gate bypass by definition and would violate O-01 | TC9 — **new non-goal, added to prevent a specified behaviour from being built** |
| `NG-11` | **No fundraising or solicitation tied to editorial events** | legal/compliance policy — owner TBD | Removed from the workflow entirely; requires independent legal and compliance review before any tooling | Entry 006 §13, Entry 007 |

### 2.5.1 Two linked procedures — version exclusion, and feature intake (`D-148`, split by `D-188`)

**`D-188` split what this section used to call one path.** A Non-Goal's reconsideration inside its
own version, and a capability's readiness for refinement, are different questions with different
owners:

| Procedure | Owner | Question it answers |
|---|---|---|
| **Version exclusion / reconsideration** | `V*/NG-*` | What would permit reconsidering this **inside that version**? |
| **Feature intake / promotion** | `PBL-*` | Is the capability ready for **refinement**, and what is its rank? |

**Neither is build authorization.** That is a third record — the Register's Judge act, with a
bounded unit and DoD. The five steps below remain the **version exclusion** procedure.

**Lives here, not in `docs/v1/`, because this table must outlive v1.** `D-36` freezes every
`docs/v1/V1-*.md` file at its sprint's close; a mechanism meant to still be checkable in v2, v3,
or whenever a "Ready when" condition actually resolves cannot be authored only in a document that
will stop being edited. **This document carries no version prefix and never freezes** — the
correct, and only, place for backlog state meant to survive the version that raised it.

**Five steps**, none of them new — named here so they are repeatable rather than reconstructed
per item:

| # | Step |
|---|---|
| 1 | **Record the exclusion**, with a rationale, in this table |
| 2 | **Preserve the option** in the data model where reversal would otherwise be expensive — decided case by case, not automatic (example: `0002`'s tenancy column, kept for `NG-02`) |
| 3 | **State a "Ready when" condition** — added to every applicable row above as of `D-148` |
| 4 | **Record the disposition in `V1-DECISION-REGISTER.md`** whenever an item is actively re-checked — not on a schedule, only when someone asks (example: `D-121`, `D-145`) |
| 5 | **State BOTH conditions where an item has two** — added `D-150`, closing `G106`. **A prohibition being *lifted* is not the same act as scope being *authorized*.** `NG-02`/`NG-03`'s own "Ready when" lifts a prohibition; **it does not authorize anyone to build the thing.** Where a separate charter, PRD, or approval is also required, name it alongside. **An item with one condition stated and the other unnamed reads ready when it is not** — the live instance was `B-008`'s POC commercial model, carried under the manual lane's condition alone |

**A version's own `V1-BUILD-SPEC.md` §6 cites this table; it does not restate it.** That
document's *"out of scope for v1"* list is a legitimate, version-scoped snapshot — accurate about
what v1 excluded — but the living condition that says when an exclusion stops applying belongs
here, where it can still be read and refined after that snapshot freezes. **This is also where
ad-hoc Scrum/Agile backlog refinement happens** — any Non-Goal above can be re-evaluated at any
time, independent of which version's sprint is currently active, because nothing about editing
this table depends on a sprint being open.

### 2.5.2 Stable capability identities (`D-187`, direction corrected by `D-188`)

**These rows own capability identity only.** The exclusion edge lives on the versioned Non-Goal and
points here — `V1/NG-03 ── excludes ──► PBL-02` — so **no row below cites a Non-Goal**. A capability
does not carry a growing list of which versions excluded it; §2.5's `Excludes` column carries that.

**Identity is not demand, rank, refinement or authorization.** A `PBL-*` row exists because some
version named the capability. Its presence proves nothing about whether anyone wants it, and its
**absence from a later version's Non-Goal list never means it is included** (`D-188`).

| ID | Capability | Rank | Feature readiness |
|---|---|---|---|
| `PBL-01` | **T6 global assurance** — assurance service and evidence | **Bottom**, retained | Not refinement-ready |
| `PBL-02` | **In-app monetization** — software supporting commercial access and transactions | **Unranked** | Not refinement-ready |
| `PBL-03` | Mobile application | **Unranked** | Identity only |
| `PBL-04` | Multi-team accounts | **Unranked** | Identity only. Contains the `D-145` scoped read-only client-account variant for `M-POC` delivery |
| `PBL-05` | Automated Facebook publishing | **Unranked** | Identity only |
| `PBL-06` | Real-time trend detection | **Unranked** | Identity only. **Not** merged with `FB-05`/`Q9` — no decision proves they are the same capability |
| `PBL-07` | Multi-language support | **Unranked** | Identity only |
| `PBL-08` | Bookmarklet | **Unranked** | Identity only |
| `PBL-09` | Email / Slack notifications | **Unranked** | Identity only |
| `PBL-11` | **Reporter-gate AI tagging and scoring** — application-generated topic, source and trend-signal values at `T1` | **Unranked** | Identity only. **Distinct from `CR-14`'s ratified manual-input contract** (`D-194`; Addendum §2.4) — that contract is the human-entered package and this is a future capability that would generate those values. **Not** merged with `PBL-06`, nor with `FB-05`/`Q9`, whose closure conditions do not transfer here (`B-081`, 2026-09-08) |

> **`PBL-10` is deliberately unallocated here.** `B-071` and `V1-B071-CORRECTIVE-PLAN.md` already
> propose it for automated negative-result handling. It is not yet registered in this table, so the
> number is claimed but not allocated — **taking it here would collide**, and the gap is a reservation,
> not an omission (`B-081`, 2026-09-08). **Check registered *and* pending identifiers before
> assigning the next one.**

**Identity-only** means the row records a name and nothing else. No requirements, acceptance
criteria, demand or priority are implied, and creating one is not refinement.

**Not every excluded object is a capability.** `NG-09` resolves to `ARCH-OD4` (deferred
architecture, not a Product feature). `NG-10` and `NG-11` are **standing controls** and take no
`PBL-*`: `NG-10`'s rule is the `TC9`/`O-01` no-bypass control, and `NG-11`'s is a separately
governed legal/compliance policy whose owner is **not yet assigned** (`D-188`, open). Inventing a
feature to make the table uniform would turn a permanent prohibition into optional backlog work.

**`PBL-01` and `PBL-02` are siblings, not parent and child.** A future commercial offer may sell
access to T6, and the coupling stops there:

| Claim | Status |
|---|---|
| Payment authorizes, satisfies or changes a T6 judgment | **Never** — `D-04` and T6's independence both forbid it |
| T6 completion evidences payment | **Never** — different objects, different evidence |
| Promoting `PBL-01` promotes `PBL-02` | **No** — independent ranks and promotion paths |
| Promoting `PBL-02` changes T6 scope | **No** |

**Revenue is a business outcome; monetization software may be a capability.** `D-04` is unchanged
and unnarrowed — it prevents revenue attaching to **a specific editorial decision** and never spoke
to product features. `PBL-02` existing does not make revenue a feature.

**`B-008`'s detailed commercial model is NOT adopted** (`D-96`) — no `cart_id`, payment-provider
configuration, obligation drain, asynchronous account claiming or provider/editorial ID split.
Historical reference only.

### 2.6 Strategy-to-Execution Traceability Ladder

> **Adaptation.** The template's ladder starts at a Company OKR. This project's starts at the Charter, and three of its decisions are Open — so the ladder gains a rung above the objectives and a provisional marker below them. There is no Jira; the execution rung is the sprint plan.

```
Project Charter v1  (OD1–OD3 Open — constrains, does not close)
  └── Strategic Objective (O-0x)
       └── Persona Need (§2.3)
            └── User Story (US-xx)
                 └── Functional Requirement (FR-xx)   [⚠ if OD-dependent]
                      └── Technical Requirement (NFR-xx / TR-DM-xx / SEC-xx)
                           └── Sprint (S0–S6; scope and holds in `V1-BUILD-SPEC.md` §4, any separately authorized bounded unit in `LANE-B-WORK-ORDER.md` — the sprint plan §6 is historical rationale, `B-085`)
                                └── Acceptance Criterion (AC-xx ← AT-xxx)
```

| Charter anchor | Objective | User Outcome | Functional Req. | Technical Req. | Sprint |
|---|---|---|---|---|---|
| "No article reaches publication without passing every gate in sequence" | `O-01` | Gate-skipping is impossible, not merely discouraged | `FR-01, FR-02, FR-03` | `NFR-01, TR-DM-01` | `S1` |
| "Every step is logged" | `O-02` | Any decision can be reconstructed months later | `FR-06, FR-07` | `NFR-02, TR-DM-02` | `S1, S3` |
| OD2 ⚠ | `O-03` | The reviewer is structurally not the author | `FR-04, FR-05` | `NFR-03, SEC-01` | `S2` |
| "Replaces 3–5 h/week" | `O-04` | Discovery and drafting stop consuming the human | `FR-01, FR-09` | `NFR-05` | `S1, S4` |
| "Team can see and filter a board" | `O-05` | Pipeline state is legible at a glance | `FR-08` | `NFR-06` | `S3` |

---

## 3. Success Metrics

> **Read §3.5 before using any target below.** This is a greenfield system with **one measured baseline**. The template's own warning applies with unusual force here: "Without a baseline, targets are guesses." Targets are recorded as specified by the governing documents; baselines are recorded as `N/A — greenfield` where none exists, rather than invented.
>
> Every numeric target is a **named config variable**, per the project's standing rule that no success-scenario number appears as a literal (sprint plan §5).

### 3.1 North-Star Metric

| Metric | Definition | Baseline | Target | Window | Data Source | Owner |
|---|---|---|---|---|---|---|
| **Gate-sequence compliance** | Articles reaching `Published` having passed every state in `PIPELINE_ACTIVE_STATES` in order ÷ all articles reaching `Published` | **0% — the shipped seed data fails this today** (X3: no `Validated` state, so every seeded article skipped a gate) | 100% (`SEQUENCE_BYPASS_TOLERANCE` = 0) | Continuous from S1 | `workflow_transitions` | Line 2 |

> The north star is a compliance measure, not an engagement measure. That follows from the Business Case's framing: this is a compliance-absence problem. A tool with high usage and one gate bypass has failed.

### 3.2 Primary KPIs

| ID | Metric | Definition | Baseline | Target | Config variable | Window | Data Source | Owner | Objective |
|---|---|---|---|---|---|---|---|---|---|
| `K-01` | Articles logged | Articles entering the pipeline | N/A — greenfield | ≥ 5 | `SUCCESS_ARTICLES_LOGGED_MIN` | Week 1 | `articles` | Line 1 | O-04 |
| `K-02` | Articles published or ManualReady | Reaching `Published`, or a target at `ManualReady` with formatted content generated | N/A — greenfield | ≥ 2 | `SUCCESS_ARTICLES_PUBLISHED_MIN` | Week 1 | `publications` | Line 1 | O-04 |
| `K-03` | Audit completeness | Transitions with non-null executor, Line, timestamp, and reason ÷ all transitions | **0% — no `actor_id` column exists** (TC4) | 100% | — *(invariant)* | Continuous | `workflow_transitions` | Line 2 | O-02 |
| `K-04` | Board filter coverage | Filter dimensions operational ÷ `BOARD_FILTER_DIMENSIONS` | 0 of 4 | 4 of 4 | `BOARD_FILTER_DIMENSIONS` | S3 exit | UI | Line 1 | O-05 |
| `K-05` | Time-in-pipeline (median) | `Discovered` → `Published`, P50 | N/A — greenfield | < 5 days | `SLA_DWELL_HOURS` | Month 1 | `workflow_transitions` | Line 2 | O-04 |
| `K-06` | Approval rate | Articles reaching `Approved` ÷ articles logged | N/A — greenfield | > 60% | — | Month 1 | `articles` | Line 2 | O-04 |
| `K-07` | Manual hunting time | Chief Editor self-reported hours/week | **3–5 h/week** *(the one real baseline)* | Measurably lower | — | Month 3 | Self-report | Line 2 | O-04 |

> `K-07` is self-reported, which is weak instrumentation for the project's headline benefit. Recorded as-is rather than upgraded, because no better source exists and inventing one would not make it true.

### 3.3 Guardrail Metrics

> Metrics that must not degrade while pursuing the KPIs. **`G-05` is the most consequential row in this PRD** — it is the detector for the one condition the Charter names as a pre-launch blocker.

| ID | Metric | Definition | Baseline | Threshold | Window | Source | Owner |
|---|---|---|---|---|---|---|---|
| `G-01` | Sequence bypasses | Transitions accepted between non-adjacent states | **Unknown — unmeasurable today** (TC1: enforcement is advisory) | 0, no exceptions | Continuous | DB trigger rejections | Line 2 |
| `G-02` ⚠ | Independence bypasses | T5/T6 crossings without Line separation, excluding logged overrides | Unknown | 0. **Reported provisionally, pending OD2. Target counterpart is `G-02a` (`D-181`); this row describes the current-order metric, not build-authorized (`D-171`)** | Continuous | `workflow_transitions.line_separation_status` **(`Q11` closed — `D-97` fixed the three-value shape, `D-111` the name. This metric excludes logged overrides, which needs `not_applicable` and `override_not_four_eyes` distinguishable; the three-value column supplies both from ONE field, so this Data Source needs no amendment. `G64` closed.)** | Line 2 |
| `G-02a` `[decided_target_held]` (added `D-181`, `B068-R55`) | Independence bypasses, target order | Target `T5`/`T6` crossings without Line separation, excluding logged overrides — **only `T6` may be `satisfied`; `T1`–`T5` and Delivery are `not_applicable`** (`raci-involvement-matrix.md` §3.1) | N/A | 0, no exceptions besides a logged `override_not_four_eyes`. Not build-authorized (`D-171`) | Continuous | `workflow_transitions.line_separation_status` | Line 2 |
| `G-03` | HumanOverride rate | `event_type = HumanOverride` ÷ all transitions | N/A | **No threshold set — deliberately.** A rising rate means the agent-directed model is not holding, but no governing document specifies an acceptable level. Instrument and observe; setting a threshold now would be inventing one | Rolling 7-day | `workflow_transitions` | Line 2 |
| `G-04` | Return-loop escalations | Articles hitting `RETURN_LIMIT_BEFORE_ESCALATION` | N/A | Observe | Rolling 30-day | `articles.return_count` | Line 2 |
| `G-05` ⚠ `[historical_current_documented_held]` | **Line 1 / Line 2 judgment agreement rate** | Proportion of articles where the Line 2 review reaches the same conclusion the Line 1 draft implied | N/A | **An agreement rate approaching 100% is the OD2 failure signal**, not a success signal — it suggests Line separation is not producing distinct judgment. Threshold unset pending Q4. **Target counterpart is `G-05a` (`D-180`); this row describes the current-order metric definition, `T5`-evaluated, not build-authorized (`D-171`)** | Rolling 30-day | Derived | **No independent owner in v1** — `FR-14`/Line 2 (Chief Editor) observes and escalates as a compensating control, never as Line 3 (`D-168`, `D-169`) |
| `G-06` | Audit mutability | Successful UPDATE or DELETE on `workflow_transitions` | **Currently permitted** — `0001` grants `for all using (true)` | 0 | Continuous | DB permissions | Line 2 |

> **Why `G-05` matters more than its position suggests.** Addendum §9 G9 defers Line-separation verification to "post-launch monitoring." But OD2 resolving negatively is a *pre-launch* blocker (Charter OD4 branch ②). A detector that only fires post-launch reports the blocker after the thing it was meant to block. Raised as **Q4**.

### 3.4 Instrumentation & Measurement Plan

| Metric | Instrumentation | Trigger | Storage | Status |
|---|---|---|---|---|
| `G-01`, `G-06` | Postgres trigger rejection count | Any attempted invalid write | DB log | **Planned — S1.** Cannot be instrumented before TC1's triggers exist |
| `K-03`, `G-02`, `G-03` | Row written before every state change | Every transition | `workflow_transitions` | **Planned — S1/S2.** Blocked on `actor_id` (TC4) |
| `G-02a` | Row written before every state change | Every transition | `workflow_transitions` | **Target counterpart added below (`D-181`). Not build-authorized (`D-171`)** |
| `K-01`, `K-02`, `K-04`, `K-06` | Direct query | On read | `articles`, `publications` | Planned — S3/S4 |
| `K-05`, `G-04` | Derived from transition timestamps | On read | `workflow_transitions` | Planned — S3 |
| `G-05` `[historical_current_documented_held]` | Comparison of Line 1 draft disposition against Line 2 outcome | At T5 | Derived | **Blocked on Q4. Target counterpart added below (`D-180`)** |
| `G-05a` `[decided_target_held]` | Comparison of the sealed human preliminary disposition against the sealed `T5` review-act recommendation set, per-reviewer disagreement retained (never averaged) | At `T6`, after `T5_review_bundle_revealed_to_EG5` — never at `T5` | Derived | **Blocked on Q4, same as `G-05`; not build-authorized (`D-171`)** |
| `K-07` | Self-report | Weekly | None | **No instrumentation. Accepted limitation** |

### 3.5 Measurement honesty statement

Five of seven KPIs have no baseline because the system does not exist yet. Three metrics are **currently unmeasurable**, not merely unmeasured: `G-01` and `G-06` because enforcement is advisory until TC1's triggers land, and `K-03` because no executor identity column exists (TC4).

This means **no KPI in §3.2 can be judged before S1 completes**, and the north-star metric currently reads 0% against the shipped seed data. That is the honest baseline. Recording it as "N/A — new system" would have concealed a real defect.

---

## 4. User Stories & Use Cases

| ID | Persona | Story | Priority | Linked FRs | Linked ACs | Depends on | Sprint | Edge cases / unhappy paths |
|---|---|---|---|---|---|---|---|---|
| `US-01` | Reporter agent | As a Reporter agent, I want to log an article from a source reference with **exactly one subject topic** and a trend signal — **all supplied by the Chief Editor** (`D-194`, `D-197` `A1`) — so that it enters the pipeline with the supply and the execution **recorded as separate facts**. *(Corrected 2026-09-08, `B-084`: read "by URL with topic tags … without human handoff" — pre-`D-38` cardinality, and a no-human-handoff claim that the ratified manual contract contradicts. Analytical tags remain separate and many, `G39`.)* | P0 | FR-01 | AC-01, AC-02 | — | S1 | Same submitter, same brief, same day at the POC surface → refused with a reason (`AC-02`, re-keyed by `D-121`); **the same brief on a different day and manual trigger creation are permitted** — there is **no global source-URL uniqueness condition** *(corrected 2026-09-08, `B-085`; read "Duplicate URL → blocked … no unique index, TC5" before)*. Missing subject topic or trend-signal description → `T1` refused, naming the component. Metadata extraction fails → nullable fields flagged for the Investigator, **without blocking `T1`** |
| `US-02` | Investigator agent | As an Investigator agent, I want to validate the source and confirm trend evidence, so that unverified material never reaches drafting | P0 | FR-02 | AC-03 | US-01 | S1 | ~~**Blocked: `sources.reliability_tier` does not exist**, so T2's required fields cannot be satisfied (TC3)~~ **Corrected 2026-09-25 (`D-265`):** the column exists in `0002` (line 132, local replay only); T2 behaviour is **not yet built or accepted** |
| `US-03` | Journalist agent | As a Journalist agent, I want to draft the editorial adaptation against a meaning-invariance checklist, so that adaptation does not distort the original | P0 | FR-03 | AC-04 | US-02 | S1 | Angle drifts from the one identified at T3 → `plan_deviation` flag (Entry 007 S2) |
| `US-04` `[historical_current_documented_held]` | Chief Editor | As the Chief Editor, I want T5 review to be mine alone and recorded as mine, so that accountability is unambiguous | P0 | FR-04 | AC-05, AC-06 | US-03 | S2 | Agent assistance recorded as `assisting_agent_id`, never as executor. **The shipped seed violates this** (X4). **Superseded as a target by `US-04a` below (`D-179`)** — this row remains the current-build record; not build-authorized (`D-171`) |
| `US-05` ⚠ `[historical_current_documented_held]` | Chief Editor | As the Chief Editor, I want the system to refuse to mark a transition independent when it isn't, so that compliance is never silently assumed | P0 | FR-05 | AC-07, AC-08 | US-04 | S2 | Chief Editor executes a Line 1 gate → `HumanOverride` + `override_not_four_eyes`, allowed but never counted as compliant. ⚠ OD2. **Superseded as a target by `US-05a` below (`D-179`)** — this row remains the current-build record; not build-authorized (`D-171`) |
| `US-04a` `[decided_target_held]` | Chief Editor | As the Chief Editor, I want the route's required `T5` review(s) — one on a production route, both Chief Editorial Desk and Chief Journalist in parallel on a fallout/GRC route — sealed and attributable before I decide, so that I judge on a complete, honest record | P0 | `FR-04` target (`D-175`, `D-177`) | `AC-05a`, `AC-05b` | **`US-03`** (corrected 2026-09-02, `D-180`, `B068-R50` — was `US-04`, a historical dependency; the target chain must not traverse a superseded story) | — (`D-171` hold; not build-authorized) | Non-judgment bundle join chooses no winner and is never an executor or `A` |
| `US-05a` `[decided_target_held]` | Chief Editor | As the Chief Editor, I want the system to refuse an agent at `T6` and require every route-required `T5` review sealed before I see any of them, so that my final judgment is both exclusive and independent | P0 | `FR-05` target (`D-175`, `D-177`) | `AC-06a`, `AC-07a`, `AC-07b` | **`US-04a`** (corrected 2026-09-02, `D-180`, `B068-R50` — was `US-05`, a historical dependency) | — (`D-171` hold; not build-authorized) | Canary moves from `T5` to `T6` under the target order |
| `US-06` | Chief Editor | As the Chief Editor, I want to return an article with a mandatory reason, so that the author knows what to fix and the reason is permanent | P0 | FR-06 | AC-09, AC-10 | US-03 | S1 | Return without reason → blocked. Third return to the same state → auto-escalate |
| `US-07` | Chief Editor | As the Chief Editor, I want an append-only log answering who, when, and why for every transition, so that trust is demonstrable rather than asserted | P0 | FR-07 | AC-11, AC-12 | US-01 | S1, S3 | **Log is currently mutable by anyone** (G-06). Revision reasons must be undeletable |
| `US-08` | Chief Editor | As the Chief Editor, I want to filter the board by state, topic, category, and Line, so that I can steer without opening the database | P0 | FR-08 | AC-13 | US-07 | S3 | Filter with no matches → explicit empty state, not a blank board |
| `US-09` | Chief Journalist agent | As a Chief Journalist agent, I want approval to trigger publication to WordPress or mark LinkedIn ready, so that approved work ships without manual re-entry | P0 | FR-09 | AC-14, AC-15 | US-05 | S4 | Credentials absent → `MockPublished`, which does **not** satisfy Published. Partial failure across targets → **not representable today** (TC2). **V1 current scope (`D-243`/`D-250`):** V1 has no approval trigger; the LinkedIn `ManualReady` event is requested by `ROLE-SENIOR-JOURNALIST` after the final `business:T5` record, and no article `Published` outcome exists. `[V1]` origin retained |
| `US-10` | Chief Editor | As the Chief Editor, I want to confirm a manual LinkedIn publish by entering the live URL, so that manual targets are audited identically to automated ones | P1 | FR-10 | AC-16 | US-09 | S4 | First live URL flips the article to `Published`; subsequent targets do not. **V1 current scope (`D-243`):** this story is a V2-target backlog item; `[V1]` origin retained |
| `US-11` | Line 3 assurance | As Line 3, I want unrestricted read access to relevant evidence and an independent reporting/authority path Lines 1/2 cannot control, so that assurance is not a rubber stamp | P1 ⚠ | FR-11 | AC-17 | US-07 | S5 | **Not built in v1** (`D-57`, answering `Q2`) — governed directly by `D-57`; neither `OD3` nor `OD4` governs this disposition (`D-168`). If Line 3 ever exists, it must not share an identity with Line 1 |
| `US-12` | Chief Editor | As the Chief Editor, I want Line 1 to keep working while I am unavailable, so that my absence delays review rather than halting the pipeline | P1 | FR-12 | AC-18 | US-04 | S5 | Under `CHIEF_EDITOR_ABSENCE_DEGRADED_HOURS` is already covered by Addendum §6.4. **Only the >48h case is new** (Entry 007 S7, EMS-corrected) |
| `US-13` | Chief Editor | As the Chief Editor, I want an external regulatory or court order to force retraction immediately, so that a binding order is not queued behind internal review | P1 | FR-13 | AC-19 | US-09 | S5 | `regulatory_retraction_order` = true bypasses T8 **deliberation only** — *whether* to retract is not open when a court has ordered it. It does **not** bypass publication mechanics: the retraction notice is still drafted, still mirrored to every target the original reached, and still logged (`G23`). Internal low-risk concerns stay in the normal revision path (Entry 007 S3) |
| `US-14` | Chief Editor | As the Chief Editor, I want the defined critical continuity conditions shown in one place, so that a condition **nobody is independently watching** is at least **continuously visible** | P1 | FR-14 | AC-21 | FR-06, FR-08, FR-09, FR-12, FR-13 | S3 | A condition that has never fired must render as **not observed**, never blank — an empty reading is indistinguishable from a healthy one |
| `US-15` `[V1]` | Chief Editor | As the Chief Editor, I want each accepted commission's `business:T1`–`T5` judgments, role selections, scoped tasks and evidence stored append-only and shown with their provenance, so that I can audit who classified, dispatched, compared, ranked and routed the work **without treating those records as technical gate execution** (`D-260`, `D-261`) | P0 | FR-15 | AC-23, AC-24, AC-25, AC-26 | US-01 | V1 (`V1-SM05`) | A record shown without its source provenance is a defect; a business record presented as a `transition:T*` gate outcome is a defect |

**Priority discipline.** Ten of thirteen stories are P0. That would normally be P0 inflation — but the MoSCoW test is "if we cut this, does the feature still solve the core problem?" The core problem is compliance absence, so every story on the gate-sequence and audit path is genuinely must-have. The three P1s (US-11, US-12, US-13) are assurance and resilience: the pipeline solves the stated problem without them.

---

## 5. Functional Requirements

| ID | Requirement | Priority | Objective | User Story | AC | Owner | Sprint | Provisional? |
|---|---|---|---|---|---|---|---|---|
| `FR-01` | Log an article from **a source reference — a URL *or another reference*** (`D-121`) with **exactly one subject topic** (`G39`/`D-38`; analytical tags are separate and many) and a trend signal, **all supplied manually by the Chief Editor** (`D-194`, `D-197`); article enters at the pipeline entry state. **The row IS the editorial brief and the trigger** (`D-111`), one per commission or manual submission | P0 | O-01, O-04 | US-01 | AC-01, AC-02, AC-01b (target, `[decided_target_held]`, `D-181` — was misnumbered `AC-01a` by `D-180`, colliding with the historical Fn_Spec `AC-01a` from `G39`; renumbered, not renamed) | Line 1 | S1 | *(`D-121`: read *"from a URL"* until 2026-08-25. A client-commissioned POC brief may cite a document, a claim or a statement that has no URL, and both this row and `articles.url not null` demanded one)* |
| `FR-02` | Validate source and confirm trend evidence as two distinct transitions (T2, T3), not one | P0 | O-01 | US-02 | AC-03 | Line 1 | S1 | — |
| `FR-03` | Draft the editorial adaptation with a completed meaning-invariance checklist and ≥1 publication target | P0 | O-01 | US-03 | AC-04 | Line 1 | S1 | — |
| `FR-04` ⚠ `[historical_current_documented_held]` | T5 review is executed by a Line 2 human; agent contribution is metadata, never the executor | P0 | O-03 | US-04 | AC-05, AC-06 | Line 2 | S2 | **OD1**. **Not build-authorized** (`D-171`); target is `FR-04a` below (`D-179`) |
| `FR-05` ⚠ `[historical_current_documented_held]` | Classify every transition's independence as `satisfied`, `not_applicable`, or `override_not_four_eyes`; never silently treat an override as compliant | P0 | O-03 | US-05 | AC-07, AC-08 | Line 2 | S2 | **OD2**. **Not build-authorized** (`D-171`); target is `FR-05a` below (`D-179`) |
| `FR-04a` `[decided_target_held]` | `T5`'s required reviewer(s) are route-dependent: `ROLE-CHIEF-EDITORIAL-DESK` alone (`ROUTE-PROD-1`), `ROLE-CHIEF-JOURNALIST` alone (`ROUTE-PROD-2`/`PROD-3`), or both in parallel (fallout/GRC routes) sealed into one non-judgment bundle join; agent contribution is never `T6`'s executor | P0 | O-03 | US-04a | AC-05a, AC-05b | `T5`: Line 1 (`not_applicable` — no Line crossing); `T6`: Line 2 | S2 (target; `D-171` hold) | `D-175`, `D-177`. **V1 current scope (`D-479` item 5, decided 2026-11-07):** selected for `ROUTE-PROD-1` only, in `V1-SM05`; on that route `EG4` is `ROLE-CHIEF-EDITORIAL-DESK` alone. Other routes and `AC-05b` stay held under `D-171`. Requirement text unchanged |
| `FR-05a` `[decided_target_held]` | Classify `T6`'s crossing as `satisfied` (the only genuine target-order Line crossing); refuse an agent at `T6`; require every route-required `T5` review sealed, with the human's own preliminary disposition sealed before the bundle is revealed | P0 | O-03 | US-05a | AC-06a, AC-07a, AC-07b | Line 2 | S2 (target; `D-171` hold) | `D-172`, `D-175`, `D-177`. **V1 current scope (`D-479` item 5, decided 2026-11-07):** selected for `ROUTE-PROD-1` only, in `V1-SM05`; `EG5` is `ACCESS-ROLE-CHIEF-EDITOR`, human only, with the blind order of `FN-GATES-01-05.md` §11.1. `AC-07b` stays held under `D-171`. Requirement text unchanged |
| `FR-06` | Return an article to a prior state with a mandatory reason; auto-escalate at the return limit | P0 | O-01, O-02 | US-06 | AC-09, AC-10, AC-08a (target scoped-return, `[decided_target_held]`, `D-180`) | Line 1/2 | S1 | — |
| `FR-07` | Write an append-only transition record before every state change, carrying executor identity, Line, timestamp, and reason | P0 | O-02 | US-07 | AC-11, AC-12 | Line 1 | S1 | — |
| `FR-08` | Present a board grouped by state and filterable on every `BOARD_FILTER_DIMENSIONS` value | P0 | O-05 | US-08 | AC-13 | Line 1 | S3 | — |
| `FR-09` | On approval, publish to WordPress or mark a target ManualReady with formatted content; per-target status | P0 | O-04 | US-09 | AC-14, AC-15, AC-14a (target, `[decided_target_held]`, `D-180`) | Line 1 | S4 | **V1 current scope (`D-243`/`D-244`):** LinkedIn target-level `ManualReady` only, in `V1-SM06`; automated WordPress is a V2 target. `[V1]` origin retained |
| `FR-10` | Confirm a manual publish by entering a live URL; article becomes Published on the first live target | P1 | O-02, O-04 | US-10 | AC-16, AC-16a (target, `[decided_target_held]`, `D-180`) | Line 2 | S4 | **V1 current scope (`D-243`):** runtime confirmation and `Published` promotion are a V2 target, outside V1. `[V1]` origin retained; no `[V1→V2]` marker while no V2 build exists (`D-178`). **Amended (`D-479` items 3 and 7, decided 2026-11-07):** the deferral above is superseded for the LinkedIn target only. In `V1-SM06` the Chief Editor enters and confirms the live LinkedIn URL; on success one `Published` event is written for that target, and the article becomes `Published` in the same transaction if this is its first live target. Automated WordPress publication, retry and credentials stay a V2 target |
| `FR-11` ⚠ | Trigger a Line 3 audit on defined risk conditions; Line 3 reports independently | P1 | O-03 | US-11 | AC-17 | Line 3 | S5 | **Not built in v1 (`D-57`); governed directly by `D-57`, not `OD3` or `OD4`** (`D-168`) |
| `FR-12` | Operate in degraded mode when the Chief Editor is absent beyond the configured threshold | P1 | O-01 | US-12 | AC-18 | Line 1 | S5 | — |
| `FR-13` | Force immediate retraction on an external regulatory or court order, bypassing normal revision | P1 | O-01 | US-13 | AC-19 | Line 2 | S5 | — |
| `FR-14` | Present a business-continuity surface displaying the defined critical observations, each with its current value and when it was last evaluated | P1 | O-01 | US-14 | AC-21 | Line 2 | S3 | — |
| `FR-15` `[V1]` | Record `business:T1`–`T5` stage judgments, stage-appropriate role selections, scoped task instances and evidence for one accepted commission on `ROUTE-PROD-1`, ending in a `business:T5` ranking and routing record to the Desk Editor; refuse missing intake and duplicate triggers, treat a repeat of an existing operation attempt as a replay and legitimate new work under a distinct identity; revise only the affected business scope while retaining history and current downstream evidence; display Line/RACI context without enforcement; execute no `transition:T*`, `T6` or article-state change (`D-249`, `D-260`, `D-261`). **Direct customer anchors:** `CR-09` (intake), `CR-19` (partially, `D-247`); `CR-01`, `CR-10` and `CR-11` are context only | P0 | O-01 | US-15 | AC-23–AC-26 | Line 1 records; Line 2 context display only | V1 (`V1-SM05`) | — partial `CR-19` (`D-247`) |

> **Two FRs are provisional and buildable now.** FR-04 (`OD1`), FR-05 (`OD2`) — each buildable under Entry 007's Phase 0 provisional acceptance, behind a config flag; neither may be reported as finally satisfied until its OD is ratified at Charter level. **FR-11 is not provisional-and-buildable — it is decided not built in v1** (`D-57`), governed directly by `D-57`, not `OD3` (agent headcount/roster shape) or `OD4` (the Charter's deferred Proposer→Critics→Judge remedy, triggerable but not self-authorizing) — neither OD is `FR-11`'s dependency (`D-168`).
>
> **Correction 2026-09-02 (`D-178`, `B-068` §19, `B068-R44`) — "buildable now" no longer holds for either.**
> `FR-04`'s "T5 review is executed by a Line 2 human" and `FR-05`'s independence classification both
> describe the **pre-`D-171` current order** (still accurate as a historical record of what was
> specified). `D-171` placed an explicit S2 hold on **both** the current order above and the target
> order (`T6` human-final; `T5` route-dependent `ROLE-CHIEF-EDITORIAL-DESK`/`ROLE-CHIEF-JOURNALIST`
> cardinality, `D-175`–`D-178`) — **neither is presently build-authorized**, regardless of the
> Entry 007 Phase 0 provisional-acceptance path named above. `US-04`, `US-05`, `G-02`, `G-05`, `SEC-01`,
> and `AC-05`–`AC-08` below carry the same historical-versus-held distinction; none is restated per
> row. `V1-BUILD-SPEC.md` S2's `D-178` note carries the target DoD.

### FR-05 detail — independence classification

The most consequential requirement, and the one most at risk of being quietly overstated.

- **Behavior:** on every transition, evaluate the executor's Line against the target gate's Line. Crossing Line 1 ↔ Line 2 → `satisfied`. Within a Line → `not_applicable`. Executor outside the target Line → `override_not_four_eyes` and `event_type = HumanOverride`.
- **Inputs:** executor identity and Line assignment, source state, target state, gate Line.
- **Outputs** ⚠**:** a `line_separation_status` on the transition record, typed and never null. *(⚠ inherited from FR-05's own OD2-provisional status above, per the "Three FRs are provisional" note. `Q11` is CLOSED — `D-97` fixed the three-value shape and `D-111` the name. `identity_assurance` is separate executor-provenance data and not an independence output; `judgment_independence` stays reserved and null until an instrument exists. **"Never inferred at read" is dropped** — `D-69` found the term undefined corpus-wide and measured by nothing.)*
- **Edge cases:**
  - Same actor holds a Line 1 and a Line 2 role → **hard block.** Not a config value; a Three Lines Model requirement.
  - Emergency publish → bypasses the independence check only. Does not skip gates, required fields, audit logging, or publication confirmation. Logged as `EmergencyBypass` (enum) with the reason string carrying the lowercase `emergency_bypass` label — **two distinct fields**, a conflation two governing documents have each had to correct once.
  - Line 2 executes a Line 1 gate when no agent is available → allowed, logged as override, **not** counted toward `G-02`.
- **Out of scope:** deciding *whether* Line separation is sufficient independence. That is OD2, and it is not this PRD's to answer.

---

## 6. Technical Requirements

### 6.1 Architecture

| Aspect | Description | Linked FRs |
|---|---|---|
| **Pattern** | Next.js App Router monolith on Vercel; Supabase PostgreSQL. **Invariants enforced in the database, not the application layer** — see NFR-01 | All |
| **Stack** | Next.js / React / TypeScript / Tailwind / Supabase (`@supabase/ssr`) / Bun / Vercel. `package.json` and the lockfile own the declared dependencies and resolved versions. This row does not assert the deployed versions. | All |
| **Ratification status** | A2 was re-scoped to this stack by the Chief Editor. **Recorded in the Addendum's `Resolved?` column, not `Ratified?`** — see Q0. Blueprint and Business Case still specify FastAPI | — |
| **Publish path** | Supabase Edge Function, with `pg_cron` as the retry scheduler — **decided `D-143`, confirmed `D-146`** (`Q3`/`Q5`); `docs/specs/SPECS-PUBLICATION.md` specifies it. `TC8`'s route-handler recommendation was knowingly not followed and stays as history, not current direction. *(Corrected 2026-09-20, `D-244`: this row still carried the pre-decision recommendation beside `Q3`'s decided row.)* V1's LinkedIn `ManualReady` (`D-243`) needs no external-channel credential; automated publication is a V2 target | FR-09 |
| **Deployment** | Git push to `main` → Vercel. Never `vercel deploy` | — |

### 6.2 API Contracts

| ID | Endpoint | Method | Purpose | Auth | FRs | Status |
|---|---|---|---|---|---|---|
| `TR-API-01` | `/api/articles` | POST | Log an article | None in Phase 0 ⚠ | FR-01 | Drafted |
| `TR-API-02` | `/api/articles/[id]/transition` | POST | Execute a gate transition with actor context | None in Phase 0 ⚠ | FR-02…FR-06 | Drafted |
| `TR-API-03` | `/api/publish/wordpress` | POST | WordPress REST publish. **The first genuine need for `SUPABASE_SERVICE_ROLE_KEY`**, declared in `.env.example` and used nowhere | Server-only credentials | FR-09 | Drafted — **V2 target (`D-243`)**; the publish runtime is the `D-143` Edge Function, not a route handler (`D-244`), so this route name is historical |
| `TR-API-04` | `/api/publications/[id]/confirm` | POST | Confirm a manual publish | None in Phase 0 ⚠ | FR-10 | Drafted — **V2 target (`D-243`)**; `[V1]` origin retained |

> ⚠ **No API authentication exists in Phase 0.** `CLAUDE.md` mandates demo-first with no login wall, so every endpoint is anonymous. Executor identity is therefore *self-asserted* until S6. This is a stated Phase 0 limitation (X7), not a satisfied requirement — and it is why NFR-01 puts enforcement in the database.

### 6.3 Data Model

| ID | Entity | Key fields | Status | FRs |
|---|---|---|---|---|
| `TR-DM-01` | `articles` | + `revision_reason`, `revision_target_state`, `return_count`, `emergency_publish`, `source_id`, `source_author`, `source_published_date`, `editorial_angle`, `editorial_adaptation`, **`risk_tier`** (`standard` | `sensitive` | `high_sensitivity` — typed, **never a lifecycle state**, never silently recomputed after publication; `D-11`, domain decided `D-112` closing `C-29`) with **`risk_tier_assigned_by`, `risk_tier_assigned_at`, `risk_tier_reason`, `risk_tier_ruleset_version`** (null in v1), **`article_kind`** (`standard` | `retraction_notice`) and **`original_article_id`** (`D-110`); ⛔ **NO unique index on the source reference** — **specified for removal by `D-121`**: the row is the **brief/trigger** (`D-111`), so two commissions on one source are two rows and a unique index on the source forbids the second. **`supabase/` is Lane B's surface — specified, not applied** (`D-56`). Plus **`brief_hash`** — hash of the **normalized source reference alone** (`G95` closed by `D-133`; framing/notes are not hashed, so the reuse-window has something to gate and a pre-gate edit to prose is inert) and a **submitter** (`G96` — no column exists, and until **S6** the value is self-asserted); ten-state enum | **Extend — S1.** Current enum omits `Discovered`, `Validated`, `Needs Revision` and collapses T2/T3 (X3) | FR-01…FR-06 |
| `TR-DM-02` | `workflow_transitions` | + `actor_id`, `line_assignment`, `line_separation_status` **(`Q11` CLOSED — `D-97` the three-value shape, `D-111` the name. Typed and non-null per `D-110`.)**, `identity_assurance`, `event_type`, `agent_id`, `agent_run_id`, `supervising_human_id`, `assisting_agent_id`; `actor_type` + `system` | **Extend — S1. No longer blocked**; `0002` authorized by `D-112`. No executor identity column exists at all (TC4) | FR-05, FR-07 |
| `TR-DM-03` | `publication_targets`, `publications` | Per-article, per-target status, retry count, `published_url`. **Append-only status EVENTS, never a mutable status column** (`D-114` 5c-3) — otherwise retry and partial-failure history is lost. **`publication_targets` rows are created EAGERLY at approval** (`D-114`, closing `C-12`): a target that was never attempted is then a row with **no events**, so non-performance is queryable rather than inferred from absence. **The seven values are `Pending` \| `Published` \| `Failed` \| `Scheduled` \| `Cancelled` \| `ManualReady` \| `MockPublished`** — from `v1-build-readiness-addendum.md` §231 and `blueprint.md` §500/§969, both **governing** documents. *(`G85` claimed they were "listed nowhere in the corpus" and was **WITHDRAWN** by `D-118`, raised as `B-042`: the search that opened it never covered `docs/source/`. **`MockPublished` never satisfies `Published`** — a mock target does not transition the article, and that rule is fixed, not configurable.)* | **Create — S1.** A single `publication_target` enum cannot represent "WordPress Published + LinkedIn ManualReady" (TC2) | FR-09, FR-10 |
| `TR-DM-04` | `sources` | + `reliability_tier`, `ingestion_method`; unique on name | **Extend — S1.** ~~Absence blocks T2's required fields and the trend-score tier weight (TC3)~~ **Corrected 2026-09-25 (`D-265`):** both columns exist in `0002` (lines 132–133, local replay only); schema presence is not T2 behaviour or a working score | FR-02 |
| `TR-DM-05` | `topics` | + `evolves_from`, `evolution_notes`, `scope_boundary` | **Extend — S1.** Absence blocks editorial-priority lineage depth (TC3) | FR-01 |
| `TR-DM-06` | `allowed_transitions` | from_state, to_state, gate_role, line | **Create — S1.** Backs the NFR-01 trigger; makes the sequence data-driven rather than hard-coded | FR-02, FR-06 |
| `TR-DM-07` `[V1]` | **Working editorial-metadata package** *(logical; the physical entity and its name are Lane B's, `D-56`)* | Package identity, one per commission (`FN-GATES-01-05.md` §4.3 commission identity); version identity and a version number increasing by one; the version payload, which for version 1 is the `FR-01` entry set (source reference, exactly one subject topic, trend-signal description) plus source information; supplier and entry time as separate facts. **No workflow or publication state** | **Required — `V1-SM05` (`D-283`).** The logical contract is `FN-GATES-01-05.md` §4.5 (accepted `D-282`), and its parent is Choice A (`D-281`). **Append-only**: versions are never updated or deleted. Absent from `0001` and `0002`; `0002`'s `editorial_reports` is the frozen report, **not** this store. The physical store, its migration and the real-database proof are named in the `D-242` work order (Gate 2) | FR-01, FR-15 |

#### Table classification — immutability and retention *(adopted `D-114`, closing `GA2` and `C-11`)*

**Two different properties, kept apart deliberately** — conflating them is what produced the `GA5`
contradiction. **Immutability** asks whether a row may change *during its life*; **retention** asks
how long it must exist *at all*. A table may forbid UPDATE and DELETE for its whole retention life
and still be lawfully disposed of at end of life under policy.

| Table | Immutability | Note |
|---|---|---|
| `workflow_transitions` | **Append-only** (`NFR-02`) | Already correct |
| **`publications` / `publication_targets`** | **Append-only status events** | A mutable status column loses retry and partial-failure history. Targets created **eagerly at approval** |
| **Report record** | **Insert/read-only** | Carries the frozen snapshot (`D-111` §3a, `D-14`) |
| **`trend_signals`** | **Append-only** | If signals were recomputed in place, the newsworthiness decision behind `CR-06` becomes unexplainable |
| `allowed_transitions` | **Effective-dated** | An audit must show which rules were in force *then*, not now (`PSK-09`) |
| `articles` | **Mutable by design** | `revision_reason`, `return_count`, changing state. **This is *why* reports carry frozen snapshots rather than references** |
| `topics`, `sources` | Mutable master data | Resolved values are **frozen into the report snapshot** — a renamed topic or re-tiered source must not silently rewrite historical reports |
| **Working editorial-metadata package** (`TR-DM-07`) | **Append-only versions** | A change appends a new version, and earlier versions stay readable. It never carries state, and it is never the report (`FN-GATES-01-05.md` §4.5, Choice A `D-281`). Added `D-283` |

**Enforcement:** `REVOKE UPDATE, DELETE` **and** a `BEFORE UPDATE OR DELETE` trigger. `REVOKE`
is the declaration; the trigger is what survives a privileged session, since `REVOKE` does not bind
the table owner or `service_role` and `TR-API-03` introduces exactly that connection at S4.
**Neither stops a deliberate `DISABLE TRIGGER` by whoever holds the key** — that control is
governance, not schema, and is recorded rather than solved.

**Retention:** **`workflow_transitions` is retained per the governing policy
(`RET-EDITORIAL 0.1-provisional`, `docs/source/business-case.md` §Compliance & Governance
Disclosures — ruled in full `D-134`), not less than its ruled minimum for the originating record's
class; disposal only under that same documented, approved policy** — restated `D-114` from *"never
deleted"*, because **append-only immutability and infinite retention are different properties** and
the old wording conflated them. **The period itself is not restated here** — cited from the Business
Case, per `D-54`'s discipline against copying a value across tiers (`NFR-02` closed, `D-134`,
wording applied `D-135`).

**"Archived" means MOVED AND STILL RETRIEVABLE — never deleted** *(defined `D-115`, closing `G86`;
the word was used here and in `AC-12a` and defined nowhere)*. **Archival and disposal are both
EXTERNAL to this system** — operations on the database substrate, not product behaviour. The
application neither archives nor disposes; `DATA_RETENTION_ARCHIVE_DAYS` **describes an external
archival boundary**, not a disposal date, and is **RATIFIED at 90 days** (`A6`) as the first
UI-visible operational/PDPA boundary *(corrected `[V1]` 2026-10-03, `D-404`, applying `D-381`; it read
"5 years for rejected/unpublished editorial work" under `D-134`)*. At that boundary the application may
consume a supplied external handoff or archive fact and remove the record from its current view. It
never performs archival, disposal or deletion, and never infers them from elapsed time. Where the
external record is a TAX/ACRA financial record, the external records system then applies the five-year
rule, and a financial or legal retention duty prevents disposal at day 90. **The editorial UI shows no
five-year value.** Other external retention follows its own record class in `RET-EDITORIAL`.
**Confirmed independent of the workflow's `REUSE-WINDOW-90`** (also 90 days) — not the same clock,
`D-134` correcting `D-128`'s earlier guess.

> **Product intake receipt `[V1]`, 2026-10-01 (`D-374`, from `docs/handoff/B-106`).** This section, and `RK-05`
> in §7.6, receive `B-106`'s configuration ratification as Product scope; the Judge classified it as Product. **No
> value changes here.** The Chief Editor's 2026-09-15 act approved `DATA_RETENTION_ARCHIVE_DAYS = 90` (`A6`) and
> `SCORING_REVIEW_THRESHOLD_ARTICLES = 50` (`A4`). The paragraph above still reads `A6` as ratified at 5 years
> (`D-134`). `B-106` records a Judge clarification: 90 days is the first UI-visible operational boundary, and the
> 5-year tax rule is an external, financial-record-only workflow. **That collision awaits a Register arbitration
> act** after the reads `B-106` requires (`D-134`, `D-135`, `D-198`, `B-085`). Until then, the text above governs.
> The runtime values in `lib/config/build-config.ts` sit on Lane B's surface (`D-56`). This receipt establishes
> ownership; it does not clear `B-106` (`D-364` item 4).
>
> **Arbitrated `[V1]`, 2026-10-02 (`D-381`).** The Register now records the sequential model: 90 days is the first
> UI-visible operational/PDPA boundary, where the record leaves the current view and is handed to the external
> workflow (never deletion, never inferred from elapsed time); where the external record is a TAX/ACRA financial
> record, the external system then applies five-year retention, and a financial or legal hold prevents disposal.
> The editorial UI shows no five-year value. **The paragraph above and `AC-12a` are not yet rewritten**: that
> literal correction is `B-106`'s remaining propagation. Until it lands, `D-381` governs where they conflict
> (`D-58`).
>
> **Applied `[V1]`, 2026-10-03 (`D-404`).** The paragraph above and `AC-12a` now state `D-381`'s sequential model,
> and `A6` is ratified at 90 days under that meaning. The sentence above saying they are not yet rewritten is kept as
> history. Lane B verifies the applied diff (`B-106`); `B-106` is not closed by this application.

**Rejected work archives; published work does not — and that is two regimes, not an inconsistency**
*(resolved `D-115`)*. **GRC on retraction binds data while it is in the CURRENT set**, so:

| | |
|---|---|
| **Rejected → archived** after `DATA_RETENTION_ARCHIVE_DAYS` | It was never published, so **no retraction can ever apply** and GRC never attaches. Archival moves it; retrievability keeps the audit chain intact |
| **Published → kept indefinitely** | It stays current, so **GRC always attaches and retraction is always possible** |

> ⚠️ **`G87` — a retraction order for an article no longer in the current set has no path, and is a
> BACKLOG FEATURE, not v1.** It became reachable only when `NFR-02` stopped saying *"never deleted"*:
> disposal is now permissible, and an order arriving afterwards has nothing to act on. Handling work
> never triggered from this system is a different intake shape.

> ⚠️ **`G88` — partially answered, `D-134`.** `AC-12a` requires this product to state the policy,
> version, period and archive location of an external act it is never told about. **The semantic
> contract now exists in full** — the Business Case's *"Supplied absence fact"* section names every
> field an external act must supply. **What remains open**: the mechanism that actually supplies it
> at runtime is deferred (Project Scope, until the product is live, `D-134`), so the product still
> holds no live instance of this fact. `G46`'s shape one tier down, narrowed but not closed.

**Retention and archival are PROJECT SCOPE, not product scope** *(`D-116`, closing `C-31` by
re-tiering)*. `PSK-09` and `PSK-10` are global scope keys **with no CR**, and a scope key with no
Change Request is owned by the business by default. **This document does not set the retention
period and does not perform archival** — the values are ruled at the Alpha Portfolio record with
detail in the business case and blueprint (`C-32` answered in full, `D-134`); this document cites
them, it does not restate them.

**What the product owns is the ABSENCE** — when a record is absent from a view, the view explains the supplied external handoff or archive fact. If no valid external fact is supplied, keep the record in its last proved state and show that the external evidence is not established. `AC-12a` defines this behaviour at the `A6` UI boundary under `D-381`/`D-404`. The application does not infer archival or disposal from elapsed time. External financial retention is not an editorial UI value.
**Report Immutability (PSK-10):** An issued report is never edited and never deleted; a superseded report is answered by issuing a new report citing the original. The correction ladder — Clarify → Correction → Retraction — is the editorial restatement mechanism. *This states the rule the design must satisfy; the report record itself is designed in S1 (`GA1`).* **Scope boundary:** this is the **report** rule and does not restate `NFR-02`'s `workflow_transitions` wording, which awaits counsel (T2/TX).
**PII:** articles sourced from individuals on social platforms may carry personal data. GDPR handling is deferred to Phase 2 (Addendum G2) — recorded as an accepted gap, not a solved problem.

### 6.4 Non-Functional Requirements

> Derived from the nine measured technical constraints in sprint plan §4, not from generic quality wishes.

| ID | Category | Requirement | Target | Measurement | FRs | Constraint |
|---|---|---|---|---|---|---|
| `NFR-01` | **Integrity** | Gate sequence enforced by a Postgres trigger, not application code | Invalid transition rejected **at the database**, including a direct anon-key write | Attempt the bypass with the Supabase JS client and assert rejection | FR-02, FR-06 | **TC1** |
| `NFR-02` | Auditability | `workflow_transitions` append-only; the transition row precedes the state change. **Retained for not less than the period set by the Project Scope retention policy; disposal only under that policy** *(restated `D-114` from "never deleted" — immutability and infinite retention are different properties, and only the first is a database control. **Re-anchored `D-116`**: `D-114` said "the statutory period", and **no statute is named anywhere in this corpus for editorial-flow data**, so that clause had a floor of zero. The period is **Project Scope, not product** — owed at `C-32`)* | UPDATE and DELETE revoked **by grant AND by trigger**; 0 orphan state changes | Permission check + reconciliation query | FR-07 | TC1 |
| `NFR-03` | Independence | `line_separation_status` is computed on every transition and is never null **(rewritten `D-112`, closing `C-16`. The "never inferred at read" clause is DROPPED, not defined: `D-69` found the term undefined anywhere in this corpus and measured by nothing, and an unfalsifiable requirement can be neither satisfied nor breached. What survives is what the Method can actually test.)** | 100% non-null | Column constraint | FR-05 | **`Q11` closed.** `identity_assurance` is separate executor provenance and carries its own non-null rule; `judgment_independence` stays reserved and null until an instrument exists, which is deliberately the opposite of this requirement and not a breach of it |
| `NFR-04` | Verifiability | Test runner and CI exist before any sprint claims a DoD | `bun test` and CI green | CI status | All | **TC6** |
| `NFR-05` | Resilience | Publication retries to `PUBLISH_RETRY_MAX`, then ManualReady | Retry honoured; **backoff interval is aspirational — no scheduler exists** | Job table inspection | FR-09 | **TC7** |
| `NFR-06` | Usability | Board renders and filters `SUCCESS_ARTICLES_LOGGED_MIN` articles without pagination | 4 of 4 dimensions operational | Manual + integration test | FR-08 | — |
| `NFR-07` | Secret handling | Publication credentials server-side only, never client-bundled | 0 secrets in the client bundle | Bundle inspection | FR-09 | — |
| `NFR-08` | Observability | Every transition reconstructable from the log alone **within the governing retention policy** (`RET-EDITORIAL 0.1-provisional`, `C-32` closed `D-134`); absence outside that window is explained, not silent (`AC-12a`) — bounded, `G40` closed `D-134`, wording applied `D-135` | 100% carry who, when, why, within the retained window | Query | FR-07 | TC4 |

> **NFR-01 is the load-bearing one, and it is forced rather than chosen.** The anon key is public, RLS is permissive, `lib/supabase/server.ts` uses the anon key too, and Phase 0 has no auth — so no layer above the database holds more authority than a browser. Application-layer validation is advisory here. O-01 is only achievable in Postgres.

> **NFR-04 exists because none of the others are currently checkable.** There is no test runner, no CI, and `next.config.ts` disables type and lint gates at build. A project whose premise is enforced compliance gates has none in its own delivery pipeline.

### 6.5 Security & Compliance

| ID | Requirement | Standard | FRs | Owner | Status |
|---|---|---|---|---|---|
| `SEC-01` `[historical_current_documented_held]` | Line 1 and Line 2 roles are never held by the same identity | Editorial RACI — four-eyes across a Line boundary, `R(prior task) ≠ R(this task)` (e.g. `R(T4) ≠ R(T5)`); **not** `R ≠ A` within one task — at T5, `R = A` by design and that is expected (`D-163`/`D-165`, closing `Q12`) | FR-04, FR-05 | Line 2 | Drafted — S2. **Target counterpart is `SEC-01a` below (`D-180`); not build-authorized (`D-171`)** |
| `SEC-01a` `[decided_target_held]` | Line 1 and Line 2 roles are never held by the same identity | Editorial RACI — four-eyes across each Line boundary: `R(T4) ≠ R(each required T5 act)`, and `R(each required T5 act) ≠ R(T6)`; **not** `R ≠ A` within one task — at target `T6`, `R = A` by design (the boundary moved from `T5` to `T6`, `D-175`) | FR-04a, FR-05a | Line 2 | Target; not build-authorized (`D-171`) |
| `SEC-02` | Publication credentials in server env only | OWASP A02 | FR-09 | Line 1 | Drafted — S4 |
| `SEC-03` `[historical_current_documented_held]` | RLS replaced with owner- and role-scoped policies; only Line 2 executes T5 and T11 | — | All | Line 2 | **S6 — cannot be called done while OD1–OD3 are unratified. Target counterpart is `SEC-03a` below (`D-180`)** |
| `SEC-03a` `[decided_target_held]` | RLS replaced with owner- and role-scoped policies; target `T5` reviewer(s) execute as Line 1; only Line 2 executes `T6` and `T11` | — | All | Line 2 | Target; **S6 — cannot be called done while OD1–OD3 are unratified; not build-authorized (`D-171`)** |
| `SEC-04` | GDPR Art. 17 erasure for personal data in sourced articles | GDPR Art. 17 | FR-01 | **Absent — no legal function** | **Deferred to Phase 2** (Addendum G2) |
| `SEC-05` | Pre-publication legal review for high-sensitivity content ahead of any emergency bypass | Investigative-journalism practice (Entry 006 §13, S4) | FR-13 | **Absent — no legal function.** **Its trigger now exists** (`D-112`): `articles.risk_tier = 'high_sensitivity'`. **Anyone may RAISE a tier; only the Chief Editor may LOWER it** — raising is a safety act and must never be blocked | **Cannot be discharged internally.** The trigger is buildable; **the legal review it triggers is not** |
| `SEC-06` | **Organizational assurance.** The internal audit/assurance function is positioned to perform its responsibilities without interference. Independence is evidenced by a documented mandate and board-equivalent reporting path; autonomy over scope, method, conclusions, escalation, and communication; unrestricted read access to relevant evidence; protection from undue influence; and disclosed safeguards for actual, potential, or perceived impairments, including self-review. Coordination and evidence access are required and do not by themselves impair independence. | IIA, *Global Internal Audit Standards* (IPPF 2024), issued 9 January 2024 and effective 9 January 2025, Standards 2.2, 7.1, and 9.5 — **not** a "2026 Standards"/Statement of Position; supplementary IIA material through 2026 is out of scope this phase unless a governing decision adopts it (`D-166`) | — | Line 3 — **absent for v1** (`X8`/`AS-03`) | **Specified, not built; absent for v1.** `FR-11`'s risk-triggered per-article function is an additional project control and is not, by itself, evidence organizational assurance exists. No IIA-conformance or `SEC-06`-satisfied claim is permitted until the role, mandate, reporting path, safeguards, access, scope autonomy, and evidence exist. `SEC-01` covers per-article/per-task four-eyes and no longer cites this standard (`D-163`) |

> **SEC-04 and SEC-05 have no owner.** This project has no legal function (§0.3). Both are recorded as unownable rather than assigned to the Chief Editor, who is not qualified to discharge them. This is a real pre-production gap, not a documentation formality.

> **`SEC-01` and `SEC-06` were one row until `D-163` (closing `Q12`), and they govern different things.** `SEC-01` is the daily editorial four-eyes control — successor-node separation across a Line boundary, `R(prior task) ≠ R(this task)` (e.g. `R(T4) ≠ R(T5)`), not `R ≠ A` within one task; at T5, `R = A` by design — and comes from the project's own RACI design, not an external standard. `SEC-06` is the organizational question of whether the whole editorial system is independently assured, governed by the IIA *Global Internal Audit Standards* (IPPF 2024, effective 9 January 2025) — there is no separate "2026 Standards" edition; later IIA material is supplementary and out of scope this phase unless adopted (`D-166`). Citing the IIA for `SEC-01` was importing an organizational-assurance standard to source a workflow-layer rule; the rule holds regardless of which IIA edition governs `SEC-06`, because it was never really about the IIA. `FR-11` (the risk-triggered, per-article "Line 3" check) is a project control distinct from both — its name or a passing test cannot by itself discharge `SEC-06`'s organizational-assurance requirement.

### 6.6 Compatibility & Migration

| Aspect | Detail |
|---|---|
| **Platforms** | Web only, desktop-first. WordPress REST; LinkedIn manual until OAuth review; Facebook manual in v1 |
| **Migration** | `0001_init.sql` is never edited. ~~`0002_three_lines.sql` is additive: new state enum alongside the old, backfill, cut over, drop later. **Written but not applied under this plan**~~ **Corrected 2026-09-25 (`D-265`):** no `0002_three_lines.sql` exists; the delivered candidate is `supabase/migrations/0002_s1_editorial_schema.sql`, replayed on disposable local PostgreSQL only; **not applied to hosted Supabase** (`D-252`; live behaviour unverified under `DEP-05`). It is allocated to `V1-SM05` |
| **Backward compatibility** | Seed data must survive migration with corrected states. The seed rows encoding an agent-executed T5 are **corrected, not preserved** (X4) |
| **Rollback** | Git revert plus a down-migration per `0002` step. **Untested — no staging environment exists** |

---

## 7. Release Scope

### 7.1 Product Scope Matrix

> **Classification rule.** Requirement type and scope are independent dimensions. A functional requirement is not automatically Product Scope, and a non-functional requirement is not automatically Project Scope. An item belongs in Product Scope when it is anchored to, or is a necessary elaboration of, a Customer Request. Everything else belongs in Project Scope and supports the Customer Request indirectly.

| Requirement | Type | Product capability or quality | Customer anchor | Anchor status | Sprint |
|---|---|---|---|---|---|
| FR-01 | Functional | Log an article from **a source reference**, with **exactly one subject topic** and a trend-signal description **supplied manually by the Chief Editor** (`D-121`; `D-194`/`D-197`) | CR-09, **CR-14** | Full — `CR-14` covered as the **ratified manual contract**; future AI tagging/scoring is `PBL-11` | S1 |
| FR-02 | Functional | Validate and investigate as distinct gates | CR-10 | Full | S1 |
| FR-03 | Functional | Draft with meaning-invariance checklist | CR-10 | Full | S1 |
| FR-04 ⚠ | Functional | Line 2 review at T5 | CR-10 | **Partial** — the gate is requested; human-only execution is team-added | S2 |
| FR-05 ⚠ | Functional | Prevent a bypass from being treated as compliant | CR-19 | **Partial** — zero bypasses is requested; the four-eyes mechanism is team-added | S2 |
| FR-07 | Functional | Preserve who, when, and why for every transition | CR-07, CR-11 | Full | S1 |
| FR-08 | Functional | Show and filter the editorial board | CR-13 | Full; Line filter is an elaboration | S3 |
| FR-09 | Functional | Publish to WordPress or mark LinkedIn ManualReady | CR-12 | Full | S4 |
| FR-10 | Functional | Confirm manual publication with a live URL | CR-12 | **Partial** — necessary elaboration of ManualReady | S4 |
| NFR-01 | Non-functional — integrity | Reject invalid gate transitions regardless of write path | CR-10, CR-19 | Derived quality; the Postgres-trigger mechanism is Project Scope | S1 |
| NFR-02 | Non-functional — auditability | Keep the transition history immutable and complete | CR-07, CR-11 | Derived quality | S1 |
| NFR-05 | Non-functional — resilience | Fail publication safely to ManualReady after bounded retries | CR-12 | Derived quality | S4 |
| NFR-06 | Non-functional — usability | Render and filter the requested board at the success-scenario volume | CR-13, CR-19 | Derived quality | S3 |
| NFR-08 | Non-functional — observability | Reconstruct every transition from the log alone | CR-07, CR-11 | Derived quality | S1 |
| SEC-03 | Non-functional — access control | Restrict the production system to the single Chief Editor account and scoped roles | CR-15 | Derived quality; deliberately deferred to S6 | S6 |
| TR-DM-01 | Data requirement | Represent articles and trend-signal inputs | CR-03, CR-06 | Direct; CR-06 remains partially implementable | S1 |
| TR-DM-02 | Data requirement | Represent who, when, why, and actor/Line context for transitions | CR-07, CR-11 | Direct | S1 |
| TR-DM-03 | Data requirement | Represent per-target WordPress and LinkedIn publication status | CR-08, CR-12 | Direct | S1 |
| TR-DM-04 | Data requirement | Represent article sources | CR-05 | Direct | S1 |
| TR-DM-05 | Data requirement | Represent topic taxonomy | CR-04 | Direct | S1 |
| TR-DM-06 | Data/integrity requirement | Represent the allowed sequential transitions | CR-10, CR-19 | Derived quality | S1 |
| TR-DM-07 | Data requirement | Represent each commission's working editorial metadata as a versioned, append-only package, separate from state and from the report | CR-09 | Derived: Choice A (`D-281`), with the bounded contract at `FN-GATES` §4.5 (`D-282`) | `V1-SM05` |

#### Product-scope gaps

| Customer request | Missing or incomplete Product Scope | Classification |
|---|---|---|
| CR-06 | Trend-signal scoring is not computable on the current schema | Partial non-functional/data requirement — FB-06 |
| CR-14 | ~~No FR requires AI topic, source, and trend-signal tagging at the Reporter gate~~ **Corrected 2026-10-02 (`D-392`, `GR-004`):** covered by `FR-01` as the ratified manual-input contract (`D-194`/`D-197`); application-generated tagging and scoring is future `PBL-11`, not a V1 gap | **Covered — no Product-scope gap** (historical: Missing functional requirement — FB-05) |

### 7.2 Project Scope Matrix

| Scope ID | Requirement type | Supporting item | Why it is Project Scope | Serves | Sprint |
|---|---|---|---|---|---|
| FR-06 | Functional | Return with mandatory reason and escalation | No Customer Request origin; Addendum-defined workflow support | CR-10, CR-11 indirectly | S1 |
| FR-11 ⚠ | Functional | Triggered Line 3 audit | No Customer Request origin; governance assurance | CR-19 indirectly | S5 |
| FR-12 | Functional | Degraded mode after prolonged Chief Editor absence | No Customer Request origin; operating resilience | CR-10 indirectly | S5 |
| FR-13 | Functional | Regulatory/court-order retraction | No Customer Request origin; external compliance response | CR-12 indirectly | S5 |
| FR-14 | Functional | Business-continuity observability surface | **No Customer Request origin.** Chief Editor direction, recorded as condition `C-13` on `D-57` — the compensating control for v1 having no independent assurance | CR-10 indirectly | S3 |
| NFR-03 | Non-functional — independence | Independence evaluator | Team-selected governance mechanism, not requested by the customer | FR-05 | S2 |
| NFR-04 | Non-functional — verifiability | Test runner and CI | Delivery assurance; does not change customer-visible product behaviour | All Product Scope | S0 |
| NFR-07 | Non-functional — secret handling | Server-only credentials | Delivery/security control not stated by the customer | FR-09 | S4 |
| NFR-01 / implementation clause | Technical enabler | Postgres transition trigger | The Product Scope outcome is rejection of invalid transitions; the database mechanism is a project choice | NFR-01 | S1 |
| SEC-01 | Security/governance | Line-exclusivity constraint | Team-selected Three Lines control | FR-04, FR-05 | S2 |
| SEC-02 | Security | Publication credential isolation | Internal implementation control | FR-09 | S4 |
| SEC-04 | Compliance | GDPR erasure handling | External compliance obligation, unrequested and deferred | TR-DM-01 | Phase 2 |
| SEC-05 | Compliance | Pre-publication legal review for high-sensitivity content | External assurance obligation with no internal owner | FR-13 | S5 |
| TR-API-01…04 | Technical | HTTP endpoint contracts | Implementation interface chosen by the project | FR-01…FR-10 | S1–S4 |
| SHARED-01 | Technical/config | `build-config.ts` and flags | Shared delivery infrastructure | All Product Scope | S0 |
| SHARED-02 | Governance | Decision and config logs | Shared governance infrastructure | All provisional Product Scope | S0 |
| NG-10 | Scope control | No confidence-score auto-advance | Team-added constraint preventing a bypass | CR-19 indirectly | S0 |
| NG-11 | Scope control | No fundraising tied to editorial events | Team-added legal/compliance boundary | Customer Request indirectly | S0 |

> Data contracts `TR-DM-01…06` remain in Product Scope because the Customer Request explicitly names the tracked objects and workflow semantics. Writing and applying migration `0002` is Project Scope execution work; it does not move those data requirements out of Product Scope.

### 7.2a Global Project-scope index — non-feature (`D-271`) `[V1]`

**Added 2026-09-27.** Work that serves **every module** and has **no customer story**. It is not a Product feature: no
`US-*`, `FR-*` or `AC-*`, no module, and **no Sprint column**, because it takes no Product sprint slot. It is still
real, scheduled work: its sequence and gates live in `docs/v1/V1-BUILD-SPEC.md` §1 and attempt `SV-002`
(`SETUP-SPIKE-000`). Behaviour: `docs/fn-specs/FN-MULTI-LANE-AI-GOVERNANCE.md`.

| Key | Concern | Governing decisions | Evidence path |
|---|---|---|---|
| `AIG-01` | Lane ownership, the commit lock, and request/response between lanes | `D-75`, `D-156`, `D-227`, `D-271` | `lane-state`, `lane-boundary`; `SV-002` §3.1 |
| `AIG-02` | The handoff channel and its lifecycle | `D-90`, `D-184`; `B-097`, `B-113` | `handoff-response`, `terminal-return` |
| `AIG-03` | What each AI tool actually loads, and silence diagnosis before removal | `D-266` items 2–3, `D-270`, `D-271` | `SV2-U02` (`SV2-DOD-03`) |
| `AIG-04` | Code navigation: before a change or a review, a surface finds the definitions, call sites, tests, SQL objects and workflow dependencies that the change touches, within a declared scope. Each selected surface has a bounded task and an applicability rationale, recorded separately from tool availability *(amended `[V1]`, `D-433`)* | `D-266` item 7, `D-270`, `D-433` | `SV2-U03` (`SV2-DOD-04`); surface tables in `FN-MULTI-LANE-AI-GOVERNANCE.md` §4.4 |
| `AIG-05` | Review levels and independent verification | `D-266` item 1, `D-102`, `D-183` | `closure-readiness`; `Verified-By` |
| `AIG-06` | Rule-file size targets and the measured refactor | `D-266` items 2–4 | After the `SV2-U02` report; `rule-budget` (`D-337` replaced `shared-core-hash`) |

> **`AIG-04` need and limits** *(added `[V1]`, `D-433`)*. The need is a dependable answer to "what does this change
> touch?" for each surface that changes code, reviews it, or runs it through a workflow. A tool name is not the need.
> Lane ownership restricts writes. It does not prove that reading dependency code is unnecessary. Tool availability
> is a separate, measured status. Navigation is separate from Graphify (which maps governed documents and some code
> symbols, and is orientation, not proven caller completeness) and from the SQL fallback (migration logic that a code
> parser may not read). Navigation proves how code is found. It never proves that product behaviour is correct.

### 7.3 Functional-to-Quality/Technical Cross-Reference

| Functional requirement | Served or constrained by | Coverage |
|---|---|---|
| FR-01 | NFR-04, NFR-08, TR-DM-01, TR-DM-05, TR-DM-07, SHARED-01 | Covered |
| FR-02 | **NFR-01**, NFR-04, TR-DM-04, TR-DM-06 | Covered |
| FR-03 | NFR-04, TR-DM-01 | Covered |
| FR-04 ⚠ | NFR-03, SEC-01, NFR-04 | Covered — **pending OD1** |
| FR-05 ⚠ | NFR-03, SEC-01, NFR-08, NFR-04 | Covered — **pending OD2** |
| FR-06 | NFR-01, NFR-02, TR-DM-01, TR-DM-06 | Covered |
| FR-07 | NFR-02, NFR-08, TR-DM-02 | Covered |
| FR-08 | NFR-06, NFR-04 | Covered |
| FR-09 | NFR-05, NFR-07, SEC-02, TR-DM-03 | Covered |
| FR-10 | NFR-02, TR-DM-03 | Covered |
| FR-11 ⚠ | NFR-08 | **⚠ Not built in v1 (`D-57`, answering `Q2`) — governed directly by `D-57`, not `OD3` or `OD4` (`D-168`). Cannot be estimated while undecided whether a later phase builds it** |
| FR-12 | NFR-05 | Covered |
| FR-13 | NFR-02, **SEC-05 (unownable)** | **⚠ Under-specified — no legal function** |
| FR-14 | NFR-05, NFR-08 | Covered — **displays** existing observations; defines no new measurement |

#### Coverage Summary

| Status | Count | FRs |
|---|---|---|
| **Covered** | 11 | FR-01…FR-10, FR-12 |
| **Under-specified** | 2 | FR-11 (decided not built in v1, `D-57`; governed directly by `D-57`, not `OD3` or `OD4`, `D-168`), FR-13 (no legal owner) |
| **Uncovered** | 0 | — |

> Both under-specified FRs are P1 and land in S5. Neither blocks the MVP milestone. Both are blockers for their own estimation — they should not be sprint-planned until Q2 and SEC-05's ownership are resolved.

### 7.4 Release Milestones

> Milestones are the sprint plan's S0–S6. No dates: this is a one-person project with no committed delivery schedule, and inventing dates would make the milestone table fiction.

| Milestone | Scope | Dependencies | Exit Criteria | Status |
|---|---|---|---|---|
| **M0 — Foundation** (S0) | SHARED-01, SHARED-02, NFR-04 | Q0 | Config spine exists; **CI green**; no literals in logic; Stripe removed | **Done** *(corrected 2026-08-30, `D-161`/`B-061`)* |
| **M1 — Core pipeline** (S1) | FR-01, FR-02, FR-03, FR-06, FR-07; TR-DM-01…06; NFR-01, NFR-02, NFR-08 | M0 | **Trigger written and unit-tested; live anon-key DB rejection unverified until `DEP-05` is answered (A26a — the exit criterion as originally written required a live database while `DEP-05` is deliberately withheld, which is a contradiction, not a deferral).** AC-01…AC-04, AC-09…AC-12 pass against the unit-tested trigger | **Done — local PostgreSQL unit-tested (`C-33`); live anon-key behaviour unverified under `DEP-05`, per exit criteria** *(corrected 2026-08-30, `D-161`/`B-061`)* |
| **M2 — Independence** (S2) | FR-04, FR-05; NFR-03, SEC-01 | M1; Q1 | AC-05…AC-08 pass. **Phase 0 done only — production done needs OD1 and OD2 ratified** | `Q12`/`Q1` Phase-0 closed (`D-163`). **Corrected 2026-09-02 (`D-178`, `B-068` §19): "S2 Unit 1 authorized" is stale.** `D-164`/`D-165`'s Unit 1/Unit 2 authorization is **held for both the current and the target order** (`D-171`, extended `D-172`/`D-175`/`D-177`) — neither is presently build-authorized. A target DoD exists (`V1-BUILD-SPEC.md` S2's `D-178` note) but requires a fresh, separate authorization before either unit resumes. `Q1` production half stays with `OD3` |
| **M3 — Visibility** (S3) | FR-08; NFR-06 | M1 | AC-13 passes; K-04 at 4 of 4 | Not started |
| **M4 — Publication** (S4) | FR-09, FR-10; NFR-05, NFR-07, SEC-02 | M1; Q3, Q5 | AC-14…AC-16 pass; K-02 met. **Done-with-exception: reassignment deferred to OD3** | Not started |
| **M5 — Assurance** (S5) | FR-11, FR-12, FR-13 | M2; Q2, Q4 | AC-17…AC-19 pass; every Entry 007 row flag-mapped | Not started |
| **M6 — Lock down** (S6) | SEC-03 | M1–M5; **OD1, OD2, OD3 ratified**; G10 | Anonymous cannot execute any gate. **Cannot be called done while any OD is unratified** | Blocked |

### 7.5 Dependencies

| ID | Dependency | Type | Owner | Blocking | Status |
|---|---|---|---|---|---|
| `DEP-01` | **OD1 ratified at Charter level** | Governance | Chief Editor | M2 production done; M6 | **Open** |
| `DEP-02` | **OD2 ratified at Charter level** | Governance | Chief Editor | M2 production done; M6. **Negative resolution = pre-launch stop** | **Open** |
| `DEP-03` | **OD3 — agent headcount and roster shape** | Governance | Chief Editor | M4 reassignment, M6 | **Open — no number exists at any level.** `FR-11` no longer depends on this: `D-57` already decided it is not built in v1, independent of headcount (`D-167`) |
| `DEP-04` | Q0 — A2 ratification recorded in the Ratification Log, and Blueprint/Business Case amended off FastAPI | Governance | Chief Editor | Deviation register D4's closure | **Open — minutes to resolve** |
| `DEP-05` | Supabase credentials pulled to `.env.local` | Technical | Line 1 | M1 | **Deliberately withheld under the current plan** |
| `DEP-06` | WordPress application password | Technical | Line 2 | M4 real publish *(mock mode works without)* | Not started |
| `DEP-07` | LinkedIn OAuth app review | External | Line 2 | Automated LinkedIn publish *(ManualReady works without)* | Not started |
| `DEP-08` | **Legal function for SEC-04, SEC-05** | Compliance | **Absent** | Production go-live | **Unowned** |
| `DEP-09` | **Business Charter and exit strategy** | Governance | Chief Editor | Production go-live only — explicitly not Phase 0 | **Open** (Entry 006 §7, Entry 007 §3) |
| `DEP-10` | Git identity verified on the GitHub account | Technical | Chief Editor | First push | **Open** — `CLAUDE.md` pins a different address |

### 7.6 Assumptions & Risks

| ID | Type | Description | Impact | Likelihood | Mitigation | Owner |
|---|---|---|---|---|---|---|
| `AS-01` | Assumption | A1–A7 stand as provisional defaults for prototype development | If overridden, config changes; no code change | Low | Every default is a named config variable | Line 2 |
| `AS-02` | Assumption | Line separation produces genuinely distinct judgment | **If wrong, OD2 resolves negatively and production halts** | **Unknown — this is precisely what OD2 asks** | `G-05` as the detector; Q4 | **No independent owner in v1** — `FR-14`/Line 2 (Chief Editor) observes and escalates as a compensating control, never as Line 3 (`D-168`, `D-169`) |
| `AS-03` | Assumption | One Line 1 identity across gates is acceptable for Phase 0 | If wrong, executor model reworked in S2 | Medium | Register D2; roster UNSET pending Q1 | Line 2 |
| `AS-04` | Assumption | Vercel + Supabase suffices without a queue | Retry granularity degrades | Medium | Q5 | Line 1 |
| `RK-01` | Risk | **Agents in different Lines produce identical judgments from shared training data** | **Pre-launch blocker. Charter OD4 branch ②** | Unknown | `G-05`; OD4 reopens if it fires | **No independent owner in v1** — `FR-14`/Line 2 (Chief Editor) observes and escalates as a compensating control, never as Line 3 (`D-168`, `D-169`) |
| `RK-02` | Risk | Chief Editor unavailable — sole Line 2 executor | Pipeline stalls at T5 | Medium | Degraded mode (FR-12); Acting Chief Editor via board-approved LOA (Entry 007 S5) | Line 2 |
| `RK-03` | Risk | **A publish occurs that should not have** | The failure this system exists to prevent | Low once NFR-01 lands, **high today** | NFR-01 at the DB; FR-13 retraction | Line 2 |
| `RK-04` | Risk | The plan pack is built from instead of the governing set | Wrong product — no Lines, no return path, agent on the Line 2 gate | **Realised once already** — it is the committed schema | `docs/README.md`; `CLAUDE.md` amended in S0 | Line 2 |
| `RK-05` | Risk | Scoring formula v0 weights are unvalidated | Poor prioritisation | High | Review after `SCORING_REVIEW_THRESHOLD_ARTICLES`; deferred until TC3 schema exists | Line 2 |
| `RK-06` | Risk | No legal review capability for SEC-04/SEC-05 | Regulatory exposure on high-sensitivity content | Medium | **No internal mitigation. Requires external counsel** | **Absent** |

---

## 8. Execution Mapping

> **No Jira exists.** Rather than invent keys, execution maps to the sprint plan. *(Corrected 2026-09-08, `B-085`: this read "which is the real tracker". **Current execution tracking is `V1-BUILD-SPEC.md` §4, `LANE-B-WORK-ORDER.md` §2.2d and `V1-PHASE-CLOSURE.md` §5**; the sprint plan is **historical rationale**, not a second tracker. **Superseded pointer (`D-476`):** work-order §2.2d is historical and held; Document Control states the current route.)* The template's Epic → Feature → Story → Sub-task hierarchy maps as: **Sprint → FR → US → TR/NFR.**

### 8.0 Build-version tracking — `D-35`

**This document tracks sprints. The Alpha Portfolio tracks projects.** A sprint stays inside one project; a new project is a portfolio event. The two trackers do not overlap.

| Tracker | Scope | Changes when |
|---|---|---|
| **`Modular_PRD` §8** *(here)* | Build versions and their sprints — `V1`, `V2`, `V3`… | A sprint completes or a build version opens |
| **Alpha Portfolio plan** | Projects — `AP-01`, `AP-02`, `AP-OD4` | A project is chartered, closed, or transferred |

#### Notation, to prevent a collision this project has already had three times

| Form | Means | Example |
|---|---|---|
| **`V1`, `V2`** — capital V, no decimal | **Build version.** A body of work with its own sprints and its own frozen `V*-*.md` operative set | `V1` is a build version containing **its authorized sprints** — read them from the build-version row below and `V1-BUILD-SPEC.md`, never from an example here |
| **`1.7`, `1.8`** — decimal, no prefix | **This document's own revision lineage.** Unrelated to build versions | `Modular_PRD` v1.8 |

`Modular_PRD` v1.8 has nothing to do with build `V1`. Writing "version 1" for a build, or "V1.8" for a document, is an error. The precedent for taking this seriously is `D-22`, where two meanings of *cost baseline* required a decision to separate.

#### Build-version status

| Build | Sprints | Operative set | Status |
|---|---|---|---|
| **`V1`** | S0 · S1 · S2 · S3 · S4 · *(S5 beyond v1 scope)* — **historical/derived numbering; superseded for V1 identity by `V1-SM05`/`V1-SM06` (`D-232`), see below** | `docs/v1/V1-BUILD-SPEC.md` §1 for the qualified sequence; `docs/v1/V1-*.md` otherwise | **Active.** T0 complete · T1 in progress · **planning tiers complete**: `G33a` closed (four `Fn_Specs`, `FR-01`–`FR-13` covered) and `G33b` closed (`D-52` — 18 candidates → 4 `SPECS` documents) · `SPECS` tier opened with `SPECS-TRANSITION-ENFORCEMENT` (`D-53`), the only one S1 requires · S0 not started — `R3` **specified** (`D-56`), installation gated on the build guardrail · `G65` and `G66` **closed** (`D-72`) — two checks installed, taking `C-14` to six; `G65` closed on a **narrower promise than it opened with**, stated, because a script cannot validate prose. Its first live catch: `Q1`, `Q7` and `Q10` were Open and Chief-Editor-owned but absent from §5.1's list, `Q10` being the named blocker for Stage D · **Six stale claims corrected** (`D-71`) across register, build spec, inventory and §10; `G65` opened — the tier sweep verifies a decision **arrived**, not that the tier is **correct**, and all six passed it; `G66` opened — `.claude/settings.json` is shared and covered by no check; `G25` **closed properly** against all three of its targets · **Verification apparatus installed** (`D-70`) — `R3` all six DoD conditions met, CI green on a real run with typecheck, lint and test as separate steps; `C-14` detection installed, three checks in CI and graph coverage local-only. `G62` **closed**. **Stage D not completable** — `0002` still blocked on `Q10`, the S1 window and `G64`'s shape choice · `G64` **specified, not applied** (`D-69`) — the surviving defect is that `G-02` cannot be computed from its own declared Data Source under a boolean shape; the `NFR-03` inference limb is **withdrawn** as unfounded, and `C-16` opened because *"inferred at read"* is undefined · `Q11` **deferred past S1** (`D-68`) — still open; deferral selects the boolean fallback by default, and `G64` opened for the `NFR-03` inference conflict that shape carries. `0002` stays blocked by `Q10` regardless · `G62` **part a closed** (`D-67`) — `tsc --noEmit` exits 0; the ten errors were two overload-resolution causes in Supabase scaffolding, not ten defects · **part b decided** (`D-66`) — ESLint CLI, `next/core-web-vitals`, 0 findings, **config file not yet created**, and `R3` DoD D-4 is now blocked solely on that one file · `G59` **closed** (`D-64`) — `bun.lockb` committed, 413 packages pinned; `R3` still specified-not-installed · `G61` **closed** (`D-63`) — all eight `X`-rows indexed · `X4` **specified** (`D-61`) — closes with `X5` in `0002`; `G61` opened, the `X`-series is unindexed · `G54` **closed** (`D-60`) — upstream surface verified from source · `G10` **closed** (`D-59`) — one origin, two paths; apex `UNSET` · `G11` **closed** (`D-58`) — register precedence, Chief Editor owns; detection carried as `C-14` · `Q2` **answered** (`D-57`) — no independent assurance in v1, conditional on `C-13`'s BCP surface; `FR-11` not built in v1 · `G57` **closed** (`D-55` — `X3` mapping specified as data, role-keyed) · S1 now gated only on its own window decisions · **Corrected 2026-08-30 (`D-161`, closing `B-061`), per `D-54`'s sprint-completion propagation rule: S0 and S1 are DONE, not "not started."** `0002_s1_editorial_schema.sql` is written and applied; `Q11`'s name and shape are both decided (`D-97`, `D-111`); `Q10` is closed (`D-73`); the S1 window closed with `0002`'s authorization unconditional (`D-114`); `C-33`'s PostgreSQL trigger test passes. **S2 is the current blocker** — open on `Q12` (Line-exclusivity citation, blocks S2 build) and `Q1`, both Chief Editor decisions; no next Lane B code unit is defined until one resolves or a `Q12`/`Q1`-independent subset is authorized. **Corrected 2026-09-08 (`B-082`) — that sentence is stale in both halves, and the dated evidence above is preserved as history.** `Q12` and `Q1`'s Phase-0 decisions are **closed by `D-163`**, which §7.4's `M2` row and §8.1 both record; **they are not open blockers and must not be re-asked**. **The current S2 boundary is the `D-171` hold** — extended by `D-172`/`D-175`/`D-177`, covering **both the historical and the target order** — whose sources are `V1-BUILD-SPEC.md` §4 and `LANE-B-WORK-ORDER.md` §2.2d, **not this narrative**. **`V1` being `Active` is not evidence that a coding sprint is currently executable, and a lane being `Active` is not a sprint status.** |
| `V2` | — | `docs/v2/V2-*.md` *(not created)* | Not opened |

**When `V2` opens:** `V1-*.md` freeze, `V2-*.md` becomes the active operative set, and this table records the handover. Both remain inside the same project unless the Alpha Portfolio charters a new one.

> **Open at the `V1`→`V2` boundary, not before.** `V2` is expected to modify files that frozen `V1` specs describe, which would leave those specs frozen *and* inaccurate with nothing marking them. The treatment — forward pointers, a supersession index, or reissue — is undecided. It costs nothing to defer while `V2` does not exist, and it must be settled before `V2` opens. Recorded so it is not discovered at the boundary.

### 8.1 Sprint → Requirement Mapping

> **`S0`–`S6` below are the historical/derived scaffold sequence, not `V1`'s qualified identity
> (`D-232`, from `docs/handoff/B-117`).** `SETUP-SPIKE-000/S0…S4` and delivery `V1` are separate
> namespaces; `V1`'s two functional increments are `V1-SM05` (`MMF-V1-CORE`) and `V1-SM06`
> (`MMF-V1-USABLE`), both `Not started`. This table's `S0`/`S1` rows remain accurate as completed
> **setup** evidence. Its `S2`/`S3`/`S4` rows are **not** presumed to map onto `V1-SM05`/`V1-SM06`
> by number — reconstructing that mapping from the original MMF outcome is open work, not yet done.
> `S5`/`S6` (Assurance/resilience; Lock down) are unrelated post-v1 features and are unaffected.
>
> **`V1-SM05`/`V1-SM06` journey mapping exists at `requirements-traceability-map.md` §6.1**
> (`D-232` follow-on, from `docs/handoff/B-117`) — row-level, joining Sheet 1 route/accountability
> (`factory-route-operation-crosswalk.md`, `ROUTE-PROD-1`: `ROLE-REPORTER`=R, `ROLE-DESK-EDITOR`=A)
> to the existing target gate executors and to `CR`/`FR`/`AC` anchors already defined below. **Not
> duplicated here** — cited so this table and §6.1 cannot silently disagree. `UJ1` (route selection
> timing) and `UJ2` (Desk Editor's observable accountability act) are **resolved** by Judge
> clarification, 2026-09-14/16 — see §6.1's evidence-contract column; four implementation-readiness
> specification details remain, named there, not a further business decision.
>
> **V1's actual boundary is UI/UX assistance for newsworthiness ranking and routing, not workflow
> execution — corrected 2026-09-17 (`D-239`, from `docs/handoff/B-118`).** §6.1's row-level journey
> above is unaffected — it maps Sheet 1 route/accountability and target gate executors, which `D-239`
> does not change. **§6.1's own pointer is one section short**: the `T1`–`T5` role-selection/ranking
> model and its V1 boundary now live at `requirements-traceability-map.md` §6.3 (matrix, retained/
> superseded disposition) and §6.4 (`T5` routing matrix, `T3` fields, explicit in/out-of-V1 table) —
> read both, not §6.1 alone. `T5`'s function in V1 is a **newsworthiness ranking and routing record**,
> not the "accountability/readiness judgment" `D-234` originally described; `OP-FINAL-SIGNOFF`
> enforcement, external-GRC exchange, `T6`, and any Line 3 workflow remain outside V1, unchanged.

> **Publication boundary and setup transfer — recorded 2026-09-20 (`D-243`, `D-244`, from
> `docs/handoff/B-119`).** V1 may append a target-level LinkedIn `ManualReady` event in `V1-SM06`; that
> event is a `publication_event_type`, not an article state, and follows the `business:T5` ranking/
> routing record. `FR-10`/`T11` live-URL confirmation and automated WordPress are a **V2-target backlog
> item** — a target only: no `V2` is opened, the affected sections keep their `[V1]` origin, and
> `[V1→V2]` is not used (`D-178`). `SETUP-SPIKE-000`'s `S2`–`S4` behaviours each move to one named
> destination under `D-244`; `S0`/`S1` stay completed setup evidence and the `S2`–`S4` rows below are
> **not** re-labelled. Every other `D-239` exclusion keeps its own disposition. Full text lives in the
> Register, not here.
>
> **Boundary, closure and partial `CR-19` — 2026-09-21 (`D-247`–`D-251`).** V1 ends at the bounded LinkedIn
> `ManualReady` outcome and **satisfies `CR-19` only partially**; no destination is inferred for the five-gate
> execution or Chief Journalist approval it names. The setup programme is **"transfer mapped; closure
> pending"** (`D-248`): it stays open while `S2`–`S4` or their residuals are non-terminal, and the `S2`–`S4`
> rows below are unchanged. The `ManualReady` contract is `D-250`. Natural-person access is
> `ACCESS-ROLE-CHIEF-EDITOR` (`D-251`). No sprint closes and no tier opens, so §8's tracker is unchanged.
>
> **Setup closed — 2026-09-24 (`D-258`).** `S2`–`S4` are each terminally **`Deferred — closed without DoD
> credit`**, and the `SETUP-SPIKE-000` root is closed under `D-248`'s condition. Every residual keeps its one
> `D-244` owner: the `D-171` held scope, or the V2-target backlog. The rows below keep their history and gain
> a closure annotation only, with no relabelling. No DoD is credited, no V2 opens and no build is authorized.
>
> **Setup continues — 2026-09-25 (`D-264`), superseding the root closure above.** `SETUP-SPIKE-000` remains open as the
> container for validation attempt `SV-002`, while `S2`–`S4` stay terminally deferred. `V1-SM05` is **`BLOCKED`** (a
> packet status) until `SV-002` is accepted and the Judge lifts the block. No FR/AC/NFR changes and no tier opens.
>
> **V1 re-slot (`D-479` item 6, decided 2026-11-07).** `V1` now has five slots: `V1-SM05` `MMF-V1-PIPELINE`, `V1-SM06`
> `MMF-V1-PUBLISH`, `V1-SM07` `MMF-V1-CORE`, `V1-SM08` `ENB-V1-RELEASE` and `V1-SM09` (IP iteration);
> `docs/v1/V1-BUILD-SPEC.md` §1 holds the table. `MMF-V1-USABLE` is retired. Text above dated before this note reads
> `V1-SM05` as the `FR-15` evidence slice, now `V1-SM07`, and `V1-SM06` as board and `ManualReady`. The rows below keep
> their history. No FR, AC or NFR changes.

| Sprint | Theme | Objective | FRs | TRs / NFRs | ACs | Priority | Status |
|---|---|---|---|---|---|---|---|
| S0 | Foundation and config spine | All | — | SHARED-01, SHARED-02, **NFR-04** | — | P0 | **Done** *(corrected 2026-08-30, `D-161`/`B-061`)* |
| S1 | Data model and sequence guard | O-01, O-02 | FR-01, FR-02, FR-03, FR-06, FR-07 | TR-DM-01…06, NFR-01, NFR-02, NFR-08 | AC-01…AC-04, AC-09…AC-12 | P0 | **Done — narrow claim, see M1** *(corrected 2026-08-30, `D-161`/`B-061`)* |
| S2 | Line assignment and independence | O-03 ⚠ | FR-04, FR-05 | NFR-03, SEC-01 | AC-05…AC-08 | P0 | `Q12`/`Q1` Phase-0 closed (`D-163`). **Held under `D-171` for both the historical and the target order** (extended `D-172`/`D-175`/`D-177`): `D-164`/`D-165`'s Unit 1 authorization is **not executable**, and Unit 2 was never authorized. A target DoD exists, but **a fresh, separate authorization is required** before either unit resumes. The current boundary is `V1-BUILD-SPEC.md` §4 and `LANE-B-WORK-ORDER.md` §2.2d, not this row. *(Corrected 2026-09-08, `B-082`: this had read "Unit 1 authorized … not started" — the exact phrase §7.4's `M2` row had already recorded as stale since `D-178`. Two tables in one document disagreed.)* **Closed 2026-09-24 (`D-258`): `Deferred — closed without DoD credit`; the held residual stays under `D-171`.** |
| S3 | Board, filters, audit view | O-05 | FR-08 | NFR-06 | AC-13 | P0 | Not started. **Closed 2026-09-24 (`D-258`): `Deferred — closed without DoD credit`; behaviour owned by `V1-SM06`** |
| S4 | Publication and fallback | O-04 | FR-09, FR-10 | NFR-05, NFR-07, SEC-02 | AC-14…AC-16 | P0 | Not started. **Closed 2026-09-24 (`D-258`): `Deferred — closed without DoD credit`; `ManualReady` owned by `V1-SM06`, the remainder is a V2 target** |
| S5 | Assurance and resilience | O-01, O-03 | FR-11 ⚠, FR-12, FR-13 | NFR-08, SEC-05 | AC-17…AC-19 | P1 | Not started |
| S6 | Lock down | O-02, O-03 | — | SEC-03 | AC-20 | P0 | **Blocked on DEP-01…03** |

### 8.2 Cross-Functional Task Tracking

| ID | Function | Task | Owner | Status | Depends on |
|---|---|---|---|---|---|
| `XF-01` | Governance | **Record A2's ratification in Addendum §2.4 — `Ratified?`, date, artifact** | Chief Editor | Not started | Q0 |
| `XF-02` | Governance | Amend Blueprint §2.2/§7/D1 and Business Case §A2 off FastAPI | Chief Editor | Not started | XF-01 |
| `XF-03` | Engineering | Amend `CLAUDE.md` — it directs agents to the plan pack as authoritative and carries a superseded git identity | Line 1 | ~~Not started~~ **Corrected 2026-09-25 (`D-265`):** **Done** — `CLAUDE.md` now opens with the plan-pack warning (`D5`) and pins the current git identity (Deploy & data) | — |
| `XF-04` | Engineering | Stand up test runner and CI | Line 1 | ~~Not started~~ **Corrected 2026-09-25 (`D-265`):** **Done** — `bun test` runs `__tests__/`, and `.github/workflows/ci.yml` runs typecheck, lint, tests and `bun run check` (the checks that cannot run in a default CI checkout SKIP there; the maintained list is `.github/WORKFLOWS-SPEC.md` §3; `D-89`. *Corrected 2026-10-22 (B-158 F03): this parenthesis earlier read "three checks SKIP in CI".*) | — |
| `XF-05` | Engineering | ~~Write `0002_three_lines.sql`. **Do not apply**~~ **Corrected 2026-09-25 (`D-265`):** superseded — the delivered candidate is `0002_s1_editorial_schema.sql`, replayed on disposable local PostgreSQL only; **not applied to hosted Supabase** (`D-252`; live behaviour unverified under `DEP-05`) | Line 1 | ~~Not started~~ **Written** (hosted application follows `D-252`) | XF-04 |
| `XF-06` | Governance | Answer Q1 and Q2, or state Line 3 is human/external for v1 | Chief Editor | **Done — Q1 answered Phase-0 (`D-163`), Q2 answered (`D-57`): Line 3 absent for v1** | — |
| `XF-07` | Governance | Decide Q4 — G9 scope as the OD2 detector | Chief Editor | Not started | — |
| `XF-08` | Engineering | Decide Q3 and Q5 — publish path, retry scheduler | Line 1 | Not started | — |
| `XF-09` | **Legal — absent** | SEC-04 GDPR erasure; SEC-05 pre-publication review | **Unowned** | **Blocked** | DEP-08 |
| `XF-10` | Design | — | **Absent.** UI is functional-first; no design function | n/a | — |
| `XF-11` | GTM / Support | — | **Absent.** Single-operator internal tool; no launch or support motion | n/a | — |

---

## 9. Acceptance Criteria

> Derived from the acceptance tests already specified in Addendum §8 and Blueprint §14.8, restated in Given/When/Then. **AT-ids are the source; AC-ids are this PRD's handle on them.** Per NFR-04, none of these are executable until a test runner exists.

### 9.1 Functional

| ID | FR | AT source | Given | When | Then |
|---|---|---|---|---|---|
| `AC-01` | FR-01 | AT-001 | A Reporter agent is active | It logs a valid URL with **exactly one subject topic** and a trend signal, **supplied by the Chief Editor** | The article is created at the entry state; a transition row records executor (**the Reporter agent**, `D-197` `A1`), `line_assignment = Line1`, agent id, timestamp, **and the supplier as a separate fact** |
| `AC-02` | FR-01 | AT-004 | **The same submitter** already logged **the same brief** — matched on its **hash of key fields** (`G95`) — **today** | The same submitter attempts it again **on the same day** | **The POC surface refuses it and says why.** **The same brief on a different day is permitted**, and **trigger creation is never blocked** — the Chief Editor may always submit a brief manually to start the MVP flow *(re-keyed `D-121`; read *"a second log of URL X is rejected"* until 2026-08-25)* |
| `AC-01b` `[decided_target_held]` (renumbered from `AC-01a` by `D-181`, correcting `D-180`/`B068-R54` — `AC-01a` is the existing Fn_Spec analytical-tag criterion, `G39`, `FN-GATES-01-05.md` §3.1; this row never shared that meaning, only the ID) | FR-01 | — | A route is entered | A Senior Journalist action emits the `EW`-start trigger | The trigger is logged and linked to the route/work order; it cannot itself advance or substitute for `T1`–`T4` (`FN-GATES-01-05.md` §11.1 owns the full behavior table this elaborates) |
| `AC-02a` | FR-01 | — | The guard above | It is enforced | ⚠️ **At the SURFACE, not the database.** Until **S6** no API authentication exists and **executor identity is self-asserted** (`X7`, §6.2's Phase 0 note), so a submitter-keyed database constraint would build a control on a field this system calls a claim. **`TC5` inverts**: it records the *absence* of `articles_url_uidx` as the defect, and under `D-121` **the index is the defect**. Not rewritten — `TC5` is a journal entry recording what was true when found (`D-121`) |
| `AC-03` | FR-02 | AT-010, AT-011 | An article is at `Logged` | The Investigator validates, then investigates | Two distinct transitions are recorded, each `not_applicable` for independence. ~~**Blocked — `sources.reliability_tier` missing** (TC3)~~ **Corrected 2026-09-25 (`D-265`):** the column exists in `0002`; the acceptance case is **not yet run** |
| `AC-04` | FR-03 | AT-012 | An article is at `Investigated` | A Journalist agent drafts | State becomes `Drafted` with a non-empty adaptation, ≥1 target, and a completed checklist |
| `AC-05` ⚠ `[historical]` | FR-04 | AT-016 | An article is at `Drafted` | The Chief Editor executes T5 | State becomes `Reviewed`; the record shows `executor_type = human`, `line_assignment = Line2`, independence `satisfied`; any assisting agent appears only as `assisting_agent_id`. **Not build-authorized** (`D-171`) |
| `AC-06` ⚠ `[historical]` | FR-04 | AT-016 | An article is at `Drafted` | **An agent attempts T5** | **The transition is refused.** Line 2 is human-primary. *This is the case the committed seed data currently violates* (X4). **Not build-authorized** (`D-171`) |
| `AC-07` `[historical]` | FR-05 | AT-017 | An article is at `Reviewed` | A Chief Journalist agent executes T6 | State becomes `Approved`; **`line_separation_status = 'satisfied'`** at the Line 2 → Line 1 boundary. *(`Q11` closed: the VALUE `satisfied` was never retired — `D-97` kept it. Only the column name changed, `D-111`.)* **Not build-authorized** (`D-171`) |
| `AC-08` `[historical]` | FR-05 | AT-018, AT-043 | An article is at `Reviewed` | The Chief Editor executes T6, a Line 1 gate | The transition is allowed but recorded `event_type = HumanOverride`; **`line_separation_status = 'override_not_four_eyes'`**. *(`Q11` closed: the value survives `D-97`; `identity_assurance` records WHO, separately, and does not replace this classification.)* It is never counted toward `G-02`. **Not build-authorized** (`D-171`) |
| `AC-05a` `[decided_target_held]` | FR-04a | — | An article completes `T4` on `ROUTE-PROD-1` | Chief Editorial Desk executes `T5` | `T5_review_sealed` recorded for that one required reviewer; `T5_review_bundle_sealed` join completes `T5` with no second reviewer required. **V1 current scope (`D-479` item 5, decided 2026-11-07):** in `V1-SM05` on `ROUTE-PROD-1` (`EG4`). Criterion text unchanged; `AC-05b` stays held |
| `AC-05b` `[decided_target_held]` | FR-04a | — | An article completes `T4` on a fallout/GRC route | Both Chief Editorial Desk and Chief Journalist execute `T5` in parallel | Two separately attributable `T5_review_sealed` events exist before `T5_review_bundle_sealed`; neither review is discarded; the join chooses no winner and holds no `A` |
| `AC-06a` `[decided_target_held]` | FR-05a | — | An article's required `T5` review set is sealed | **An agent attempts T6** | **The transition is refused.** `T6` is human-primary under the target order — the canary moves from `T5` (`AC-06`) to `T6`. **V1 current scope (`D-479` item 5, decided 2026-11-07):** in `V1-SM05`, for `ROUTE-PROD-1` only (`EG5`, human only). Criterion text unchanged |
| `AC-07a` `[decided_target_held]` | FR-05a | — | An article's required `T5` review set is sealed | The Chief Editor reviews | `EG5_preliminary_disposition_sealed` is recorded **before** `T5_review_bundle_revealed_to_EG5`; a bundle revealed first fails the blind-order proof. **V1 current scope (`D-479` item 5, decided 2026-11-07):** in `V1-SM05` on `ROUTE-PROD-1`. Criterion text unchanged; `AC-07b` stays held |
| `AC-07b` `[decided_target_held]` | FR-05a | — | Two `T5` reports disagree | The Chief Editor records `T6` | Both reports remain visible and unaltered; `EG5_final_decision_recorded` is the only resolution — no automatic winner, no silent merge |
| `AC-08a` `[decided_target_held]` | **`FR-06` (corrected 2026-09-02, `D-180`, `B068-R50` — was misattached to `FR-05a`; this is return/rerun behavior, `FR-06`'s domain, not independence classification)** | — | The Chief Editor returns work at `T6` | Return scope is recorded | A single-reviewer defect reruns only that reviewer against the unchanged sibling report; a shared-evidence defect invalidates the bundle and reruns every required `T5` review; prior versions remain retrievable, never presented as current |
| `AC-09` | FR-06 | AT-013 | An article is in any active state | A return is attempted with an empty reason | The write is rejected: reason is mandatory |
| `AC-10` | FR-06 | AT-014 | An article has been returned to the same state `RETURN_LIMIT_BEFORE_ESCALATION` times | A further return is attempted | It auto-escalates to the Chief Editor for a reject-or-keep decision |
| `AC-11` | FR-07 | AT-040 | Any transition occurs | It completes | Exactly one transition row precedes the state change, carrying article, executor, type, Line, from, to, decision, reason, timestamp, independence status — **no nulls** |
| `AC-12` | FR-07 | AT-041 | A transition row exists | UPDATE or DELETE is attempted, including with the anon key | The database refuses. **Fails today** (`G-06`) |
| `AC-12a` | FR-07 | — | Records for a period are **missing from a view** — in v1 this is an applicable record **leaving the current view at the `A6` 90-day boundary on a supplied external archive or handoff fact** (`D-381`, applied `D-404`; it read "the 5-year archival of rejected/unpublished editorial work", `D-134`), which is external to this system (`D-115`) | The board or audit surface is opened for that period | It states that records **existed and are not shown here**, and names the governing policy and version, the period, and where they went — the fields are fully specified in `RET-EDITORIAL`'s *"Supplied absence fact"* section. **It never renders absence as "nothing happened"** (`G41`). **Elapsed time alone never establishes archival or disposal:** with no valid supplied fact, the record stays in its last proved state, and missing or invalid external evidence is shown as not established. No five-year financial value is shown (`D-381`). *(Promoted from `FN-AUDIT-VISIBILITY-07-08` by `D-116`: it was a `[V1]` commitment made in a derived tier with **no creating decision** — `G89`, still open. Its **archived** limb is the v1 requirement; its **disposed** limb has a ruled policy (`D-134`) but no v1 disposal act. **Testable acceptance criterion — not yet built or tested; the ruling supplies its input, not its implementation.**)* |
| `AC-13` | FR-08 | AT-050…AT-053 | `SUCCESS_ARTICLES_LOGGED_MIN` articles span states, topics, categories, and Lines | The Chief Editor filters on each dimension | Only matching articles show; a no-match filter shows an explicit empty state |
| `AC-14` | FR-09 | AT-020 | An article is `Approved` with a WordPress target | The publication job runs | The post is created; `published_url` is stored; the target is `Published`; the article becomes `Published`. **V1 current scope (`D-243`):** WordPress automation is a V2 target; this criterion is outside V1. `[V1]` origin retained |
| `AC-15` | FR-09 | AT-021, AT-023 | An article has WordPress and LinkedIn targets and WordPress succeeds while LinkedIn does not | The job completes | WordPress is `Published`, LinkedIn is `Failed` or `ManualReady`, **both statuses held simultaneously**, article `Published`. **Not representable today** (TC2). **V1 current scope (`D-243`):** outside V1 — only the LinkedIn `ManualReady` event is in scope. `[V1]` origin retained |
| `AC-16` | FR-10 | AT-022 | A target is `ManualReady` | The Chief Editor enters a live `published_url` and confirms | That target becomes `Published`; if it is the first live target, the article becomes `Published`; the confirmation is audited identically to an automated publish. **V1 current scope (`D-243`):** this criterion is a V2-target item, outside V1; `[V1]` origin retained. **Amended (`D-479` items 3 and 7, decided 2026-11-07):** in V1 for the LinkedIn target, in `V1-SM06`; the entered URL must pass item 7's validation, and no network fetch is made |
| `AC-14a` `[decided_target_held]` | FR-09 | — | Delivery is about to execute | Any attempt to alter editorial judgment, reason, route evidence, or authority record occurs during Delivery | The mutation is refused; Delivery consumes the approved immutable `T6` disposition and executes the target outcome only (`FN-PUBLICATION-09-10-13.md` §11 owns the full rule) |
| `AC-16a` `[decided_target_held]` | FR-10 | — | A route requires external acceptance (fallout/GRC) | A manual publish confirm is attempted | Delivery/confirmation is blocked until `external_acceptance_or_mandate_record` exists (`FN-EXCEPTIONS-06-11-12.md` §11.2 owns the trigger/acceptance record shapes). **V1 current scope (`D-243`):** the confirm action is a V2-target item; the held rule is unchanged |
| `AC-17` ⚠ | FR-11 | AT-044, AT-074 | A Line 3 trigger condition fires | Line 3 completes its audit | `event_type = Line3Audit`, `line_assignment = Line3`, finding and recommendation recorded, with **unrestricted read access to relevant evidence and an independent reporting/authority path Lines 1/2 cannot control** (`D-166`). **Not built in v1** — governed directly by `D-57`, not `OD3` or `OD4` (`D-168`) |
| `AC-18` | FR-12 | — | The Chief Editor has been unavailable beyond `CHIEF_EDITOR_ABSENCE_DEGRADED_HOURS` | Line 1 continues working | Line 1 gates still execute; articles queue at T5; **no publishing occurs**. *Under the threshold is already covered by Addendum §6.4 — only the over case is new* |
| `AC-19` | FR-13 | — | A published article receives an external regulatory or court order | `regulatory_retraction_order` is set true | The order bypasses **deliberation only** — not publication mechanics (`G23`/`D-10`). A retraction notice is created as an ordinary `article_kind` record referencing the original via `original_article_id` (`D-06`), inherits the original's publication targets (`D-08`), and runs the same five gates; **the original article is never edited and the state enum gains no eleventh value** — `Retracted` is not a state. The order's issuing authority and date are recorded on the notice. *(Corrected `D-140` — this row retained the pre-`D-06` framing after `US-13`'s neighbouring row was fixed in v1.7; `B-032` item 5 named the gap, 2026-08-24, and this closes it.)* |
| `AC-21` | FR-14 | — | The observations defined in `C-13` — `T6→T5` return rate, degraded-mode state, escalation backlog, agent stall, retraction clock, publication retry exhaustion | The business-continuity surface is opened | **Each** is displayed with its current value and its last-evaluated time. A condition never yet observed reads **not observed**, never blank |
| `AC-22` `[decided_target_held]` (added `D-181`, `B068-R53`) | FR-01, FR-02, FR-03, FR-04a, FR-05a | — | Any of `EG1`–`EG5` is about to complete | Its applicable `F4` operation evidence is evaluated | Completion proceeds only if the required or triggered evidence exists and is not a `milestone_pending_decomposition` placeholder presented as complete; otherwise completion is refused (`FN-GATES-01-05.md` §11.1 owns the full behavior table this elaborates — cited once, not duplicated per gate `FR`) |
| `AC-23` `[V1]` | FR-15 | — | An accepted manual intake and the Senior Journalist's `EW`-start | The commission follows the `business:T1`–`T5` normal path | One workflow identity is kept; each stage appends its judgment, its stage-appropriate selected role (Reporter, Investigator, Journalist, Senior Journalist, Chief Editorial Desk), its scoped task instance and evidence, each labelled `B` or `EG`; legitimate new work gets a distinct workflow identity; the path ends in one ranking and routing record to the Desk Editor; no technical gate advances and the article state does not change |
| `AC-24` `[V1]` | FR-15 | — | `business:T5` finds required `business:T3` evidence incomplete | Ranking is attempted | Only `business:T3` is returned; a new scoped execution opens; prior evidence stays as history, marked not-current; downstream `T4` evidence stays current (`W2`) |
| `AC-25` `[V1]` | FR-15 | — | A commission with recorded business evidence | The UI is opened | Every visible fact traces to one recorded source; RACI/Line context, reminders and signatory roles are display-only; the Final Sign-Off reminder enforces nothing |
| `AC-26` `[V1]` | FR-15 | — | An action lacks an accepted intake, repeats an existing workflow or operation attempt, fails its completion conditions, or reaches the `V1-SM05` exclusion boundary | The action is evaluated | Missing prerequisites and duplicates are refused with a named reason; a failed attempt appends failure evidence; no second workflow or completion is created; no `transition:T*` row, `T6` gate, article-state change, `ManualReady`, `Published` or WordPress path is created or offered |

### 9.2 Non-Functional

| ID | NFR | Given | When | Then |
|---|---|---|---|---|
| `AC-NF-01` | **NFR-01** | The app is running with permissive RLS and no auth | **A direct `update articles set workflow_state` is issued with the anon key, skipping the app entirely** | **The database rejects it.** This — not a UI-level check — is the test that O-01 holds |
| `AC-NF-02` | NFR-02 | A transition row exists | UPDATE or DELETE is attempted by any client | Refused at the database |
| `AC-NF-03` | NFR-04 | A change is pushed | CI runs | Typecheck, lint, and tests all execute and must pass |
| `AC-NF-04` | NFR-07 | The client bundle is built | It is inspected for secrets | No WordPress credential and no service-role key appear |
| `AC-NF-05` | NFR-08 | Any published article is selected | Its full transition history is queried | Every gate is reconstructable from the log alone, with no external context needed |

### 9.3 Security

| ID | SEC | Given | When | Then |
|---|---|---|---|---|
| `AC-SEC-01` | SEC-01 | An identity holds a Line 1 role | It is assigned a Line 2 role | The assignment is refused. A hard constraint, not a config value |
| `AC-20` | SEC-03 | Auth is enabled (S6) | An anonymous request attempts any gate transition | It is refused and the attempt is logged |

### 9.4 Release Readiness Checklist

**Phase 0 (proof of concept) exit:**
- [ ] All P0 acceptance criteria for M0–M4 pass, **with provisional ACs (⚠) reported as provisional**
- [ ] `G-01` and `G-06` at 0, verified by direct anon-key attempt
- [ ] `K-03` audit completeness at 100%
- [ ] CI green; NFR-04 satisfied
- [ ] Every provisional value traceable to its OD in the config log
- [ ] Deviation register reviewed; D2 and D5 still accurate

**Production go-live — additionally required, none currently met:**
- [ ] **OD1, OD2, OD3 ratified at Charter level** with dates and approval artifacts
- [ ] Addendum §9 G10 — Three Lines Model formally signed off
- [ ] **Business Charter supplied** (Entry 006 §7, Entry 007 §3)
- [ ] **Exit strategy supplied**
- [ ] **SEC-04 and SEC-05 reviewed by qualified counsel** — cannot be discharged internally
- [ ] SEC-03 complete; anonymous access impossible
- [ ] `G-05` reviewed — if Line separation is not producing distinct judgment, **stop: Charter OD4 branch ② applies**
- [ ] Rollback tested against a real environment

---

## 10. Open Questions

> Uses the sprint plan's `Q0`–`Q6` ids rather than minting a parallel set.

| ID | Question | Owner | Blocking | Blocks | Status |
|---|---|---|---|---|---|
| `Q0` | Record A2's ratification in Addendum §2.4's `Ratified?`, date, and artifact columns — the re-scoping currently sits in `Resolved?` — then amend Blueprint and Business Case off FastAPI | Chief Editor | Yes | D4's closure; §6.1's accuracy | **Open — minutes to resolve** |
| `Q1` | Line 1 roster shape: one agent per gate (Charter) or combinable (Addendum, D2)? | Chief Editor | Yes | FR-04, FR-05, M2 | **Decided for Phase 0, 2026-08-30 (`D-163`).** One agent instance may hold multiple Line 1 roles across gates (Reporter at T1, Investigator at T2, etc.), provided each gate records the distinct role and executor it acted as (`RACI-02` — RACI constrains roles, not instances; no headcount is back-derived from it). **Production inherits the Charter's one-agent-per-gate default until `OD3` ratifies otherwise** — this decision is Phase-0 scope only, not a Charter amendment |
| `Q2` | Line 3 executor. Supply a headcount including a distinct instance, **or state that Line 3 is human or external for v1** | Chief Editor | Yes | FR-11, M5 | **Answered 2026-08-20 by `D-57`** — no independent assurance in v1, conditional on `C-13`’s BCP surface; `FR-11` not built in v1. *Row corrected 2026-08-21 (`D-71`): it still read "Open" long after the decision, because the `D-54` tier sweep verifies a decision **arrived** in this document, not that its rows agree (`G65`).* |
| `Q3` | Publish path: Next.js route handler (recommended, TC8) or Supabase Edge Function? | Line 1 | Yes | FR-09, M4 | **Decided (`D-143`, confirmed `D-146`, 2026-08-28).** Supabase Edge Function, ruled together with `Q5`. **`TC8`'s recommendation is knowingly not followed** — `pg_net` means `pg_cron` could reach a Route Handler directly, so Edge Function is a choice, not a technical requirement; the Chief Editor accepted the second deploy pipeline `TC8` warned against. `docs/specs/SPECS-PUBLICATION.md` specifies the ruling |
| `Q4` | `G-05` / G9 scope: post-launch monitoring per Addendum §9, or in-product now as the OD2 detector? | Chief Editor | Yes | `G-05` threshold, `FR-14`/Line 2 compensating path | Open — decoupled from `FR-11`/M5, which `D-57`/`D-168` already exclude from v1 |
| `Q5` | Retry scheduler: pg_cron, Vercel Cron at coarser granularity, or drain on demand and drop the 5-minute promise? | Line 1 | No | NFR-05 fidelity | **Decided (`D-143`, 2026-08-28).** `pg_cron`, on infrastructure already provisioned (`D-120`). `docs/specs/SPECS-PUBLICATION.md` specifies the job |
| `Q6` | Re-enable `typescript.ignoreBuildErrors` and `eslint.ignoreDuringBuilds` once CI exists? | Line 1 | No | NFR-04 strength | Open |
| `Q7` | **New.** Who discharges SEC-04 and SEC-05? No legal function exists on this project | Chief Editor | Yes — **production only** | Go-live | **Open — unowned** |
| `Q8` | **Restated.** An earlier draft asked which of the two PRDs "governs"; `D-29`/`D-58` settle that (see the prologue). *Corrected 2026-10-15 (`D-438`).* **The real question:** route the eight feedback items in `docs/governance/requirements-traceability-map.md` §7 to the customer via the sponsor. **FB-04 is the material one** — six items here (four FRs, two non-goals) have no customer origin and represent funded scope the customer did not request | Project sponsor | Yes | Customer acceptance of specified scope | **Open** |
| `Q10` | **New — from external EMS audit.** Is this an internal tool for one Chief Editor, or a product for editorial businesses generally? The brief that commissioned the audit said "product"; the Charter and every non-goal (single account, no monetization, no multi-tenancy) says "tool." Read the Charter, decide, route via the sponsor. If "product," a tenancy boundary belongs in `TR-DM-01`/`TR-DM-02` **before S1** — it is a column now and a migration of an append-only table later | Chief Editor | Yes | Whether S1's schema needs a tenancy column | **Decided (`D-73`), narrowed (`D-79`).** `0002` carries a **tenancy column** to preserve the option. **`NG-02` stands** — no multi-team capability is built, and access control remains at `SEC-03`/S6. Stage D is **not** unblocked: `Q11`'s deferred shape (`G64`) and the S1 window still gate `0002`. |
| `Q11` | **New — from external EMS audit. Re-costed 2026-08-17. Corrected 2026-08-17 (A28a) — this row itself carried the count-and-marker defect A27 had just fixed six sections earlier.** `judgment_independence_status` names a cognitive fact (independence of judgment) but the code only ever writes a structural fact (whether a Line label was crossed). Once `NFR-02` makes `workflow_transitions` append-only, this becomes permanent. Rename before S1: `line_boundary_crossed` (mechanism, always knowable) + `identity_assurance` (`self_asserted` \| `authenticated`, so Phase-0 rows stay distinguishable from post-S6 rows forever) + reserve `judgment_independence` as null until an instrument exists. **Confirming "yes" propagates into six places in this document alone: `TR-DM-02` (the migration this rename targets), `NFR-03` (forbids the null value the rename requires and needs its own rewrite, not a passthrough), `AC-07`/`AC-08` (assert `satisfied`/`override_not_four_eyes`, both values of the old field), `G-02` (Data Source column names the old field literally), and `FR-05`'s Outputs line — all still assert the old field name. Marker split, not uniform: only `G-02` and FR-05's Outputs line carry `⚠` (they have an independent OD2 tie); `TR-DM-02`, `NFR-03`, `AC-07`, `AC-08` carry `[Q11]` alone, no `⚠` — see §0.4.** | Chief Editor | Yes | S1 schema (TR-DM-02), FR-05, NFR-03, G-02, AC-07/AC-08 | **Shape decided 2026-08-22 (`D-97`) — the field is a THREE-VALUE status, not a boolean.** The Chief Editor accepted Lane A's Shape B: the column carries `satisfied` \| `not_applicable` \| `override_not_four_eyes`, as `FR-05` already states. **The reason is arithmetic, not preference** — `G-02` excludes logged overrides, which requires `not_applicable` and `override_not_four_eyes` to be distinguishable, and a boolean maps both to `false`. Under the boolean fallback `G-02` cannot be computed from its own declared Data Source (`G64`). **A crossing boolean, if any reader wants one, is a derived view over this column — never a stored duplicate.** *(Two claims struck from this row as stale: the *"second `NFR-03` conflict — inference at read"* limb was **withdrawn by `D-69`** — the term is undefined corpus-wide and `NFR-03`'s measured target is "100% non-null"; and *"`0002` remains blocked by `Q10`"* is false since **`Q10` was decided** by `D-73`, narrowed by `D-79`. Both stood in this row from 2026-08-21 to 2026-08-22 and were reported by Lane B as `B-009`; Lane A deliberately left them untouched as `C-23` until the decision landed, because rewriting an open decision request is answering it by edit.)* **`Q11` is CLOSED. Name decided 2026-08-25 (`D-111`): `workflow_transitions.line_separation_status`.** The column names what the system can **prove structurally**; `judgment_independence_status` was rejected because the code only ever writes a structural fact — **the original defect this row reported, now closed rather than renamed around** — and `line_boundary_crossed` was the boolean `D-97` already refused. `identity_assurance` remains **separate executor-provenance data**, not a second independence output; `judgment_independence` stays **reserved and null** until an instrument exists. **Propagation performed in one pass (`D-112`): all six marked rows cleared** — `TR-DM-02`, `NFR-03` (rewritten, closing `C-16`), `AC-07`, `AC-08`, `G-02`, `FR-05` Outputs. `G-02` and `FR-05` keep their `⚠`, which is an independent `OD2` tie |
| `Q12` | **New — from external EMS audit.** The Three Lines Model citation throughout the governing set reads "(IIA, 2020, updated 2024)." Independently verified: the IIA published a replacement Statement of Position on 2026-07-08, five weeks before this PRD's date, targeting the board as primary audience with new independence tests for blended roles — exactly what SEC-01 governs. Re-anchoring the citation is a factual correction (queued, not yet done — see governing-set files). **Re-deriving SEC-01's actual rule against the new text is a judgment call this PRD cannot make un-read** — someone needs to read the 2026 Statement of Position and confirm SEC-01 still holds | Chief Editor / Line 2 | Yes | SEC-01, S2 | **CLOSED 2026-08-30 (`D-163`) — the premise was wrong, not just the citation.** `SEC-01` is an editorial four-eyes control — successor-node separation across a Line boundary, `R(prior task) ≠ R(this task)` (e.g. `R(T4) ≠ R(T5)`), **not** `R ≠ A` within one task; at T5, `R = A` by design and that is expected (`D-165`) — sourced from the project's own RACI design (`docs/governance/raci-involvement-matrix.md` §4, `RACI-02`) — it was never actually a Three Lines Model rule, so the 2026 IIA Statement of Position does not touch it. **Re-sourced, not re-derived**: `SEC-01`'s Source column now cites the RACI; the Three Lines Model is split into its own requirement, `SEC-06`, governing organizational assurance (Line 3), which `SEC-01` never depended on. No longer blocks S2 |
| `Q9` | **New.** `CR-14` — "AI tags topics, sources, trend signals at Reporter gate" — is a customer MVP checkbox with **no functional requirement in this document**. In or out of v1? | **Chief Editor** (`B-080` `R1` — was "Customer, via sponsor"; superseded by the M-MVP audience ruling) | Yes | Whether an FR is added before S1 *(historical timing; **not** an instruction to restart bounded S1 work — `D-196`)* | **Decided 2026-09-08 (`D-194`, `D-197`).** **In v1, as a manual contract.** The Chief Editor manually enters the trigger package; `D-197` selected `A1` — the **Reporter agent remains the `T1` executor** with the Chief Editor recorded as a **separate supplier** — and `B1` — author/date **auto-extraction retained**. Behaviour is in `FN-GATES` §3.1. **Future AI tagging/scoring is `PBL-11`**, unranked. **`FB-05` remains open pending independent verification** of that specification |

---

## 11. Appendices

| Category | Link | Description |
|---|---|---|
| **Project Charter v1** | `docs/source/project-charter-v1.md` | Source of truth. **Frozen — never amended in place** |
| V1 Build Readiness Addendum v1.5 | `docs/source/v1-build-readiness-addendum.md` | Build specifications, state-transition matrix, acceptance tests, Ratification Log |
| Blueprint v1.4 | `docs/source/blueprint.md` | Architecture, meaning-invariance lock, scoring formulas |
| Business Case v2.3 | `docs/source/business-case.md` | Rationale, Three Lines mapping |
| Precedence and reading order | `docs/source/README.md` | Which document wins, and how amendments work |
| **Provisional Deviation Register** | `docs/governance/provisional-deviation-register.md` | D1–D5, with closing triggers |
| Entry 006 | `docs/journal/2026-08-16-entry006.md` | Inversion cross-reference, SOP grounding for S1–S9 |
| Entry 007 | `docs/journal/2026-08-16-entry007-decision-sheet.md` | Phase 0 approval; ratifies nothing |
| **Sprint Plan rev 5** | `docs/journal/2026-08-16-sprint-plan.md` | S0–S6, TC1–TC9, gap register, OD gating, Q0–Q6 |
| **Original PRD** | `docs/PRD.md` | The project's original requirement record, retained unchanged. See the relationship note at the top of this file and Q8 |
| Repo plan pack | `docs/ARCHITECTURE.md`, `DATA_MODEL.md`, `AGENTIC_LAYER.md`, `INTELLIGENCE_LAYER.md`, `SECURITY.md`, `TASKS.md`, `TEST_PLAN.md` | **Not governing.** Accurate about the substrate, wrong about governance — see `docs/README.md` |
| Three Lines Model | IIA Statement of Position (2020, updated 2024) | The independence framework |
| ITIL 4 | "Start where you are", "keep it simple and practical" | Applied to the stack decision and to this PRD's scope |

---

## 12. How this PRD stays honest

**Living-document rituals:**

| Cadence | Ritual | Output |
|---|---|---|
| Per sprint | Update §8.1 status and §7.4 exit criteria | Current state visible |
| Per sprint | Re-check every ⚠ marker — has its OD moved? | No silent upgrade from provisional to settled |
| Per sprint | **`Q11` closed `D-111`; all six markers cleared `D-112`. Retained as the pattern for the next provisional-marker set.** Re-check every `[Q11]` marker separately — has `Q11` been answered?** These have no OD behind them; "has its OD moved" has no answer for a `[Q11]`-only row and will silently clear it if the ritual isn't run against both markers | No `[Q11]` row clears itself under the ⚠ ritual by accident |
| On any governing amendment | Re-read §0.4 and reconcile | PRD stays below the governing set |
| Per milestone | Run §9.4 | Go / no-go |
| Post-launch | Record actual against target in §3 | Real baselines replace `N/A — greenfield` |

**The specific anti-pattern this project is prone to.** The template warns about frozen PRDs, vague ACs, orphan requirements, and P0 inflation. This project's actual recurring failure is different and more subtle: **an Open decision gets restated without its qualifier and becomes settled by attrition.** It has happened five times. A PRD is the most likely place for a sixth, because FRs read as commitments and qualifiers look like clutter.

The countermeasures are the ⚠ markers on O-03, FR-04, FR-05, FR-11, `G-02`, `G-05`, and the affected ACs; the `[Q11]` markers on `G-02`, FR-05's Outputs line, `TR-DM-02`, `NFR-03`, `AC-07`, and `AC-08` — named explicitly here rather than folded into "the affected ACs," since `TR-DM-02` and `NFR-03` are neither ACs nor OD-dependent and a catch-all phrase cannot stretch to cover them; §0.4's explicit statement that this document cannot ratify; and §0.2's routing of all decisions to the Ratification Log.

**If you read one thing here:** the north-star metric currently reads **0%** against the shipped seed data, and three of the six guardrails are not merely unmeasured but **unmeasurable** until S1 lands. That is the honest starting position.
