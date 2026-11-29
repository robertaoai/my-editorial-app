# Fn_Specs — Editorial Gate Features `FR-01` … `FR-05`

**Date:** 2026-08-19
**Tier:** `Fn_Specs` — functional specification. Third tier of `D-29`: `PRD` → `Modular_PRD` → **`Fn_Specs`** → `SPECS`.
**Status:** Draft. Planning only — no build authorized.
**Source:** `docs/Modular_PRD.md` §5 (`FR-01`–`FR-05`), ~~§6~~ §9.1 (`AC-01`–`AC-08`; anchor corrected 2026-09-26, `D-267` — §6 is Technical Requirements; each AC row keeps its own held/current status), Addendum §3.1 (T1–T6). **§4.3/§4.4 also elaborate `FR-15` and `AC-23`–`AC-26`** (`V1-SM05`'s `business:T1`–`T5` evidence slice; added 2026-09-24, `D-261`).
**Scope:** the five gate features. Board, publication, and exception features follow in separate documents.

> **`D-30` redundancy rule applies.** Behaviour is stated here to be **sufficient**. A `SPECS` document is written only where functional definition alone cannot determine implementation — §9 names exactly which parts qualify and why.

---

## 0. Section origin — `D-36`

This is a **living** document: it carries no build-version prefix and does not freeze. Each section
records the build version that introduced it, so the record of what a sprint delivered survives later
edits. A section revised by a later build keeps its origin and gains a revision note.

| Marker | Meaning |
|---|---|
| `[V1]` | Section originated in build `V1` |
| `[V1→V2]` | Originated in `V1`, materially revised in `V2` |
| `[V2]` | Section added in build `V2` |

**All sections below are `[V1]`** — this document was written entirely within build `V1`. Later builds
must mark their additions and revisions rather than editing silently, which is what makes per-section
content hashing meaningful: an unmarked change to a `[V1]` section is a defect, not an update.

**Revision note, 2026-09-27 (`D-280`, applying `D-222`'s Fn_Spec child verbatim).** Still within build `V1`, so no
marker changes. The eight intake-source statements — §1 strategic alignment, §2.1 `FR-01`, §2.3 item 1, §3.1
*Required on entry* and *Supply*, §3.2 *T2 requires*, the §4 flow label and §5 `AC-01` — now carry `D-222`'s
canonical phrase: **a source reference — a URL, or a manually prepared `.md` representation when the content cannot
be reached by URL** (`D-121`, `D-219`). Each previously read URL-only (`D-219`–`D-222` enumerate the prior text).

## 1. Overview

The five gates are the product. Everything else in the system exists to record, display, or publish what they decide.

**User value:** the Chief Editor gets a pipeline where an article cannot skip a step, every transition answers *who, when, and why*, and the review that matters is performed by a human rather than asserted by an agent.

**Strategic alignment:** this is `CR-19`'s success scenario end to end — *supply a source reference → five gates with logged transitions → approve → publish, with zero bypasses.* **The illustrative path is a pasted URL; a manually prepared `.md` representation is equally valid when the content cannot be reached by URL** (`D-121`, `D-219`). `FR-01`–`FR-05` cover intake through independent review; `FR-06`–`FR-13` handle the rest.

**Boundary:** these features define **behaviour at each gate**. They do not define storage, field names, or interfaces — see §9.

## 2. Requirements

### 2.1 Functional

| ID | Requirement | Gate | Line | Executor |
|---|---|---|---|---|
| `FR-01` `[V1]` | Log an article from **a source reference — a URL, or a manually prepared `.md` representation when the content cannot be reached by URL** (`D-121`, `D-219`) with **exactly one subject topic** and a trend signal; **analytical tags are separate, optional and many**; the article enters at the pipeline entry state. *(`G39` — restated from "≥1 topic tag", which conflated two concepts; see §3.1)* | T1 | 1 | Agent |
| `FR-02` | Validate source and confirm trend evidence as **two distinct transitions** (T2, T3), never one | T2, T3 | 1 | Agent |
| `FR-03` | Draft the editorial adaptation with a completed meaning-invariance checklist and ≥1 publication target | T4 | 1 | Agent |
| `FR-04` ⚠ | T5 review is executed by a **Line 2 human**; agent contribution is metadata, never the executor | T5 | **2** | **Human** |
| `FR-05` ⚠ | Classify every transition's independence; **never silently treat an override as compliant** | all | — | — |

`⚠` marks `OD`-dependent provisionality per `Modular_PRD` §0.4. `FR-04` depends on `OD1`; `FR-05` on `OD2`.

### 2.2 Non-functional

| ID | Requirement | Why it lands here |
|---|---|---|
| `NFR-01` | Invalid transitions are rejected **by the database**, not by application code | `TC1`: the anon key is public and RLS is permissive, so application checks are advisory only |
| `NFR-02` | The transition record is append-only; the transition row is written **before** the state changes | Ordering is behavioural, not implementational — a state change with no preceding row is a defect regardless of storage |
| `NFR-08` | Every transition is reconstructable from the log alone | Defines what the log must *answer*, not how it stores it |

### 2.3 Constraints and assumptions

1. **The entry boundary is a source reference** — a URL, or a manually prepared `.md` representation when the content cannot be reached by URL (`D-121`, `D-219`). **Nothing enters as a bare topic.** Commissioned POC work resolves to one *before* intake (`B2` in the storyboard).
2. **Same-agent adjacency is permitted within Line 1.** T1→T2→T3→T4 may share an executor. This is the standard rule under the Three Lines Model, not an exception.
3. **Four-eyes is satisfied at Line boundaries only** — T5 (1→2) and T6 (2→1).
4. **No auto-advance.** `NG-10`/`TC9`: no confidence score advances a gate, ever. Not configurable.
5. **`OD2` negative voids `FR-04`/`FR-05`'s model entirely** — a pre-launch hard stop, not a backlog item.

## 3. Gate behaviour

### 3.0 Precondition — before `T1` begins `[V1]` (`D-232` follow-on, Judge clarification via `docs/handoff/B-117`)

**Three events precede `T1`, in order, and none of them is a gate:**

1. The human Chief Editor supplies the manual source package through the UI (§3.1's `FB-05`-answered
   supply contract — unchanged, cited not restated).
2. A Senior Journalist agent action emits the `EW`-start event (`docs/handoff/B-071` Round 56).
3. `OP-PITCH` records and completes the Route-1 classification — logged pitch: topic, trend signal,
   route classification (`docs/governance/factory-route-operation-crosswalk.md` line 156: `EW` is
   `OP-PITCH`'s entry trigger, route classification is its completion evidence).

**`V1-SM05` fixes the route to `ROUTE-PROD-1`** (`requirements-traceability-map.md` §6.1) — no
free-form route chooser exists in V1. Sheet 1 records `ROLE-REPORTER` = R and `ROLE-DESK-EDITOR` = A
on this route; that assignment is an **observable work-order/route record**, not a gate, button, or
T5-style sign-off, and does not authorize or perform `T1`. Neither the Chief Editor's supply act nor
the Senior Journalist's `EW` emission completes `T1` — only the Reporter's own T1 execution below
does.

**`OP-PITCH` (step 3 above) now has a decided application-selection rule, not settled by this
precondition itself.** Sheet 2's multi-`R` row (Reporter, Journalist) stays preserved; for `V1-SM05`'s
fixed route (`ROUTE-PROD-1`), Reporter is the selected executor — see
`factory-route-operation-crosswalk.md` §4.1 and `requirements-traceability-map.md` §6.2 for the full
contract; not restated here. `docs/handoff/B-071`'s `B071-R204` originally named this as one of three
open questions (with `OP-DRAFT` and `OP-FINAL-SIGNOFF`); **`B-071` itself is unedited and still shows
all three as open** — the resolution lives in `D-233` and the crosswalk/traceability-map sections
just cited, not in `B-071`. `OP-PITCH`/`OP-DRAFT` are resolved; `OP-FINAL-SIGNOFF` is accepted, same
locations.

### 3.0a Phase-gate lifecycle — judgment, dispatch and completion are distinct events `[V1]`
(`D-234`'s accepted intent, applied by `D-235`, propagated 2026-09-17, `B117-R44`/`R45`)

**This section governs every `business:T1`–`T5` node** (`requirements-traceability-map.md` §6.3),
not only the `T1` precondition above — §3.0's three pre-`T1` events are one concrete instance of the
general rule stated here. A phase gate does not close in one step:

1. **Enter** the phase-gate node.
2. **Judgment** — perform the route/rank comparison for that node.
3. **Selection** — record the selected role as an append-only event; this is not gate completion.
4. **Dispatch** — the selected role's `EG`/task-workflow bundle opens as a **scoped execution
   instance** (`factory-route-operation-crosswalk.md` §4.2) — the same operation type may recur across
   `T1`–`T5` without overwriting a prior node's evidence.
5. **Evidence** — task and RACI evidence is collected against that instance.
6. **Completion** — the phase gate is marked complete only once its required bundle is satisfied.
7. **Advance**, or on revision **return only the affected scope**, not the whole gate.

Closing a `T` node at step 3 (selection) before its step 4–5 task evidence exists is **rejected** —
it would advance before the evidence that justifies advancing exists. Candidate event names for steps
1–3 and 6 (`phase_entered`, `judgment_recorded`, `role_selected`, `phase_completed`) and the task
dispatch/completion events at step 4–5 remain **candidates, not chosen** — canonical vocabulary
selection is `B117-R45`, still open.

### 3.1 `FR-01` — T1 Intake *(Reporter, Line 1, Agent)*

`Discovered → Logged`

**Required on entry:** a **source reference** — `source_url`, or a supplied `.md` representation when the content cannot be reached by URL; **exactly one subject topic**; a trend-signal description. **Analytical tags remain optional and many.**

*(Pointer, 2026-09-27, `D-288`: for a `.md` representation, §4.6 governs, and it is accepted (`D-286`). The Markdown is always paired with the original article's URL; "cannot be reached by URL" means the original site blocks automated retrieval; a `.md` with no original URL is refused (`D-285`). The short wording above is read through §4.6 and authorizes nothing beyond it.)*

> **`G39` — two concepts, one word.** In an editorial business the **topic is the subject**: what the article *is about*. Exactly one, held as `articles.topic_id`. **Analytical tags are separate and many** — `trend_signals` with `signal_type = 'topic_tag'` — and serve trending and different-angle analysis, not subject identity. The original wording *"≥1 topic tag"* read as cardinality on one concept when there are two. **The schema is correct as applied; only the wording was imprecise** (`D-38`). Author and publication date are auto-extracted where possible and flagged for Investigator review when extraction fails.

**Behaviour:**
1. **Duplicate handling is scoped, not blanket** (`D-121`, `AC-02`, corrected 2026-09-08 `B-084`).
   Do **not** refuse an editorial commission merely because another commission cites the same
   source. The guard is **same submitter, same brief — matched on a hash of key fields (`G95`) —
   same day**, and it applies **at the POC surface**; the same brief on a different day is
   permitted. **Manual trigger creation is never blocked**: the Chief Editor may always submit a
   brief to start the MVP flow. Associating an engagement with an existing article (`PR-02`) is a
   different act from submitting another commission, and creates neither a global
   source-uniqueness rule nor a second editorial engine. *(Read "reject the URL if an article
   already exists" until 2026-08-25; `AC-02` was re-keyed by `D-121`.)*
2. Create the article at the entry state.
3. Write the transition record **before** the state exists.

> **`FB-05` answered — the producer is defined `[V1]`.** `D-194` ratified the intake unit as **one
> manually assembled editorial trigger package**, and `D-197` selected the two remaining choices.
> **Supply:** the Chief Editor supplies the **source reference** (`source_url`, or a manually prepared `.md` representation when the content cannot be reached by URL), the one subject topic, source information and
> the trend-signal description **through the UI**. **The application does not generate these values
> and must not claim it did**; where a value came from an upstream article, unknown upstream
> authorship **stays unknown**.
> **Execution (`D-197` `A1`):** the **Reporter agent remains the `T1` executor** at `Line 1`, exactly
> as the heading and Addendum §3.1 state. **Supplier and executor are separate recorded facts, and a
> human is never recorded as an agent.** The record identifies the supplier, the source reference and
> the entry time.
> **Author and date (`D-197` `B1`):** unchanged — nullable, auto-extracted where possible, flagged
> for Investigator review on failure, and re-confirmed at `T2`. Extraction from a supplied source is
> **not** generation of the intake inputs.
> **Completion:** a **missing required value prevents `T1` completion** — no article reaches `Logged`
> on incomplete input, and **no incomplete draft state is created by this rule**. A missing or empty
> required value produces a **named validation failure** identifying the component, and **no
> transition row claiming `T1` completed**.
> **Not resolved here:** future AI tagging and scoring is a separate capability, `PBL-11`, unranked
> and unauthorized. `FB-05` closes on this specification **plus independent verification**, not on
> the ratification alone.

### 3.2 `FR-02` — T2/T3 Validation and investigation *(Investigator, Line 1, Agent)*

`Logged → Validated → Investigated`

**Two transitions, never collapsed into one.** That separation is the requirement, not an implementation detail: T2 establishes *the source is real and characterised*; T3 establishes *the story is worth pursuing and not duplicated*. Merging them loses the distinction between a bad source and a weak angle.

- **T2 requires:** the **source reference validated** — `source_url` confirmed live, **or** the supplied representation available and readable with its source information examinable (**never labelled *URL confirmed live***); platform identified; source reliability tier set; author and publication date confirmed or entered.
- **T3 requires:** duplicate check passed; trend-signal evidence and reviewer confidence recorded; topic confirmed against the scope boundary; editorial angle identified.

**Four-eyes:** `not_applicable` for both — within Line 1.

### 3.3 `FR-03` — T4 Drafting *(Journalist, Line 1, Agent)*

`Investigated → Drafted`

**Requires:** a non-empty editorial adaptation; ≥1 publication target assigned; the meaning-invariance checklist completed.

**Meaning invariance is the load-bearing check** — the adaptation must not change what the source claims. A draft that is well-written but alters the source's meaning fails this gate.

### 3.4 `FR-04` — T5 Independent review *(Line 2, human-executed)* ⚠

`Drafted → Reviewed` · **four-eyes `satisfied`** — Line 1 → Line 2 boundary

**Requires:** fact check passed; taxonomy compliance passed; meaning invariance confirmed; editorial quality meets standard.

**Behaviour:**
1. **An agent attempting T5 is refused.** Line 2 is human-primary. This is the gate's defining property, not a configuration.
2. Agent contribution is recorded as **assisting metadata**. The human signs.
3. **Blind first pass:** Line 2 records its own disposition **before** the Line 1 recommendation and confidence are revealed.

> **Why the blind pass is functional, not cosmetic.** An agreement rate measured *after* exposure to the Line 1 recommendation cannot distinguish genuine agreement from anchoring. Without it `G-05` — this project's pre-launch `OD2` detector — cannot produce a meaningful signal. The reveal order **is** the requirement.

### 3.5 `FR-05` — Independence classification ⚠

Every transition carries an independence classification. Three outcomes, and **no fourth silent state**:

| Outcome | When |
|---|---|
| `satisfied` | A Line boundary was crossed — T5, T6 |
| `not_applicable` | Within a Line, or system-executed |
| `override_not_four_eyes` | A Line 2 actor executed a Line 1 gate, or vice versa |

**The requirement is the third value.** An override is *permitted* and must be *visible as an override*. Silently recording it as compliant is the failure this feature exists to prevent.

> **`[Q11]` decided (`D-97`, `D-111`) — corrected 2026-08-30 (`D-161`, closing `B-061`).** `judgment_independence_status` claimed a cognitive fact the system can only prove structurally, which is why it was renamed. **The decided column is `line_separation_status`**, typed `satisfied` | `not_applicable` | `override_not_four_eyes` (`D-97`'s shape, `D-111`'s name) — asserting the mechanism (which Line executed the gate), not a claim of cognitive independence. `identity_assurance` remains reserved and unbuilt; no `judgment_independence` field exists. **Applied in `0002_s1_editorial_schema.sql`**, written after S1's window closed (`D-114`) — no longer reversibility-pending.

## 4. User flow

```
Chief Editor supplies source reference (URL or .md)
  → T1 Reporter        logged, tagged, trend-signalled
  → T2 Investigator    source validated
  → T3 Investigator    evidence confirmed, angle identified
  → T4 Journalist      drafted, meaning-invariance checked
  → T5 CHIEF EDITOR    human review, blind first pass    ← Line 1→2
  → T6 Chief Journalist approval                          ← Line 2→1
```

Returns (T8) and rejections (T9) may occur at any active state and are specified in the exception features.

### 4.1 Storyboard / UML / data-flow cross-reference — `V1-SM05`/`V1-SM06` `[V1]` (`D-232`)

**No standalone UML or data-flow artifact is created here.** `B-087` §4 and `B-096`'s `S17` already
settled this: story panels are sections of one storyboard, and its Mermaid sequences/flowcharts are
the inspected UML-style interaction/data-flow views. Duplicating them into a second document would
be the exact redundancy `D-30` tests against. This subsection instead **references and annotates**
the existing views, per feature group, so Lane B/C have enough to implement from without Lane A
inventing a `V1-SM05`/`V1-SM06`-to-panel mapping it has no authority to decide yet — that mapping is
still open DoR "user journey" work per `docs/handoff/B-117`.

**Source of record:** `docs/journal/2026-08-18-storyboard-business-and-digital-twin.md`.

| Panel | Kind (Mermaid) | Covers (this gate spec's own T-numbers) | Note |
|---|---|---|---|
| A2 — T1 Intake | Sequence | `FR-01` (§3.1 above) | Reporter/Line 1/Agent, as drafted in this spec |
| A3 — T2/T3 Validation and investigation | Sequence | `FR-02` (§3.2 above) | Investigator/Line 1/Agent |
| A4 — T4 Drafting | Sequence | `FR-03` (§3.3 above) | Journalist/Line 1/Agent |
| A5 — T5 Independent review | Sequence | `FR-04` (§3.4 above) | Line 2, human-executed — the panel this file's own `⚠` markers concern |
| A6 — T6 Approval | Sequence | — | Chief Journalist/Line 1/Agent |
| A7 — T7/T10/T11 Publication; A8 — T8/T9 Exceptions | Flowchart | Returns/rejections referenced above | Out of this file's §3 scope; see `FN-PUBLICATION-09-10-13.md`, `FN-EXCEPTIONS-06-11-12.md` |
| B1–B8 | Sequence/flowchart | — | **Not this file's scope.** Storyboard's own "Lane A (MVP)"/"Lane B (POC)" split is a business-engagement distinction, not this project's development-lane vocabulary (`B-083`) — B-panels track the separate POC/client-commissioned track, not `V1`. |

**What this table does not do:** assign panels A2–A8 to `V1-SM05` (`MMF-V1-CORE`) versus `V1-SM06`
(`MMF-V1-USABLE`) specifically. `docs/handoff/B-117` records that as the still-open reconstruction
(`V1-SM05`/`V1-SM06`'s own DoR "user journey" row) — asserting it here, ahead of that DoR pass, would
be exactly the "map by matching numbers" error `B-117` warns against.

**`[V1]` Pointer added 2026-09-24 (`D-256`).** `V1-SM05`'s normal/revision journey and data flow now have
one owner: storyboard **Panel A11** (`DOR-R5`). It is a panel in the same storyboard, not a standalone UML
or data-flow artifact, so this subsection's rule stands. It is authored, not yet accepted. The
A2–A8-to-slot mapping above is still not asserted here.

**`[V1]` Dated successor note, 2026-09-26 (`D-267`, from `docs/handoff/B-139` G1).** The sentence *"It is authored,
not yet accepted"* above was true on 2026-09-24 and is now history: Panel A11 was accepted the same day by `D-259`
(Chief Editor walkthrough and Lane B/C review, recorded in A11.5), and §4.4 already treats it as accepted. That
acceptance covers `V1-SM05`'s `business:T1`–`T5` evidence journey (Option A, `D-260`) only. It does **not** assert the
A2–A8-to-slot mapping, which stays unasserted here, and it does not extend Panel A10 beyond its `ManualReady` sequence.

**Forward direction, recorded for later, not built now.** Once `V1-SM05`/`V1-SM06` are implemented,
the intent behind this table is that the storyboard/UML/data-flow view for the built code becomes
generated from the codebase itself (traceable implementation → knowledge base), rather than
hand-maintained prose diverging from what shipped. Nothing here creates that generation pipeline;
it is a direction, not a `D-54` artifact fact.

### 4.2 V1 UI states — newsworthiness ranking and routing `[V1]` (`D-239`, `docs/handoff/B-118`)

**V1 UI states, spec-only — no build authorized by this section.** Every state below must
distinguish three evidence tiers so a reminder is never confused with a completed control: `required
externally` (the action itself happens outside V1), `recorded locally as reminder` (V1 stores that
the user was told), and `verified complete` (**V1 never reaches this tier for any state below** —
see the boundary at the end of this section).

| UI state | Trigger | What it shows | Tier |
|---|---|---|---|
| Ranking evidence incomplete | `T5` opened before required `T1`–`T4` evidence/`T3` fields exist | Which fields are missing; blocks ranking submission | `recorded locally as reminder` |
| Route-ranked recipient displayed | `T5` ranking recorded | The routing matrix's recipient for the article's current route (`requirements-traceability-map.md` §6.4) | `recorded locally as reminder` |
| Final Sign-Off reminder displayed | `T5` ranking complete, `OP-FINAL-SIGNOFF` applicable | External-tracking-system requirement; **not** a signature control | `required externally` |
| Draft additional-signatory reminder displayed | `OP-DRAFT` involved in the current route | A second signatory is required in the separate tracking system | `required externally` |
| External-GRC context displayed | Route family `ROUTE-FALLOUT-3`/`ROUTE-GRC` | Route, trend update, `EDITORIAL-ROLE-EDITOR-IN-CHIEF` source `R`/`EXT-GRC` source `A` context only | `recorded locally as reminder` |

**Boundary, restated because it is the one a UI can violate silently.** No V1 state above may render
as validated-complete, refuse a package, mutate article/publication state, exchange an external
package, or claim independent assurance. A reminder rendered as if it were a completed signature is
the exact failure this boundary exists to prevent (`docs/handoff/B-118`'s failure-derived acceptance
case "Ranking-only boundary").

### 4.3 `V1-SM05` failure and replay contracts `[V1]` (`D-249`; `DOR-R2`–`DOR-R4`)

**Added 2026-09-21.** Observable behaviour only — no table, key, endpoint or framework choice (`SPECS` and a later
authorized Lane B refinement own those). Each row names the namespace it means, because `V1-SM05` is a limited
evidence slice and **does not claim `transition:T*` execution**: **B** = a `business:T*` judgment record, **EG** = a
V1 task/evidence record, **TR** = a technical `transition:T*` state. **No `V1-SM05` criterion is a TR row.**

**Replay/attempt identity, added 2026-09-22 (`docs/handoff/B-121` Parent 2).** Schema-neutral —
Lane B chooses the physical key later, under a bounded work order; this section owns the behaviour
only.

- **Commission identity** — same submitter + same brief hash + same business day. Two attempts
  sharing this identity are the same commission; the duplicate/new-work classification (`AC-02`,
  `D-121`) is decided on it.
- **Workflow identity** — created once, from one accepted commission's `EW`-start. It does not
  change for the life of that commission.
- **Operation-attempt identity** — workflow identity + the specific operation (`OP-PITCH`,
  `OP-DRAFT`, …) + the applicable revision or scope of that operation.
- **Replay** — a repeat of an existing operation-attempt identity. It creates no second effective
  outcome; the repeat stays visible in the audit trail.
- **Legitimate new work** — a different commission (any element of commission identity differs,
  including the same brief on a different business day) or a new applicable revision/scope inside
  an existing commission. It creates a new workflow or operation-attempt identity, never a replay.

| Contract | Given | When | Then | Ns | Product |
|---|---|---|---|---|---|
| `DOR-R2` positive | An accepted manual record and an `EW`-start from the Senior Journalist | `OP-PITCH` runs on `ROUTE-PROD-1` | Exactly one completed pitch and route classification is recorded | B/EG | `FR-15` / `AC-23` |
| `DOR-R2` duplicate | A completed pitch for that record | The same operation-attempt identity (`OP-PITCH` on that workflow) is repeated — a replay | **No second completion**; the repeat stays visible in the audit trail | EG | `FR-15` / `AC-26` |
| `DOR-R2` failure | A pitch that cannot complete (for example, no classification) | It is attempted | Nothing advances; failure evidence is appended; a later valid attempt yields one completion | EG | `FR-15` / `AC-26` |
| `DOR-R3` missing intake | No accepted manual record | An `EW`-start arrives | It is refused with a named reason; **no gate, state or workflow identity is created** | EG | `FR-15` / `AC-26` |
| `DOR-R3` duplicate `EW` | An accepted record whose `EW` was already recorded | A second `EW` arrives | No second workflow; the workflow identity is stable | EG | `FR-15` / `AC-26` |
| `DOR-R3` new work | An accepted record whose commission identity differs (a different brief, or the same brief on a different business day) | Its `EW` arrives | A distinct workflow identity is created — legitimate new work, not a replay of the old one | EG | `FR-15` / `AC-23` |
| `DOR-R4` executor | `ROUTE-PROD-1`, `OP-DRAFT` dispatched | It runs | The Reporter is the executor of record; the recorded application-default `A` is the Chief Editorial Desk; a repeat dispatch does not create a second execution | EG | `FR-15` / `AC-23` |
| `DOR-R4` final sign-off | `OP-FINAL-SIGNOFF`'s accepted A-only contract | V1 reaches the Final Sign-Off point | The **external-tracking reminder is displayed and nothing is enforced or executed**; the contract stays the future target | B | `FR-15` / `AC-25` |

**Product column added 2026-09-24 (`D-261`, `docs/handoff/B-134`):** each row now names the `Modular_PRD` requirement
and acceptance row it elaborates. No Given/When/Then text changed.

Refusal reasons are named, and the exact vocabulary is Lane B's. These rows complete `DOR-R2`/`DOR-R3`'s
failure and replay detail; they do **not** make either work packet DoR-complete (`DOR-R5` and `DOR-R6`
remain).

**`DOR-R4` coverage — contract-review boundary, corrected 2026-09-22 (`docs/handoff/B-121` Parent 3,
recommended option).** This table does **not** carry per-operation failure/replay evidence for every
required Route-1 operation — an earlier claim to that effect was wrong. `V1-SM05` implements/displays
no `OP-FINAL-SIGNOFF` execution and constructs no `OP-COPY-EDIT` failure/replay behaviour; `DOR-R4`
feasibility instead verifies that the accepted target contracts (`OP-COPY-EDIT`'s source `R`, and
`OP-FINAL-SIGNOFF`'s five-condition A-only contract, `D-233`/`D-236`–`D-238`) are representable and
traceable from what this table and the crosswalk already state. **Explicitly deferred, not covered
here:** `OP-COPY-EDIT` failure/replay cases, and `OP-FINAL-SIGNOFF`'s refusal, same-revision replay,
relevant-revision re-attestation and retained-prior-evidence rules (`factory-route-operation-
crosswalk.md` §4.1/§4.2). Executing any of these is a scope expansion requiring its own Judge act, not
a `DOR-R4` feasibility clarification.

### 4.4 `V1-SM05` business-stage journey scenarios `[V1]` (`D-260`; Judge Option A)

**Added 2026-09-24.** The accepted `DOR-R5` journey (storyboard Panel A11, accepted by `D-259`) given stable
scenario IDs so the packet DoD and Jev System One can cite it. **No new behaviour:** each row restates what
Panel A11.1/A11.2/A11.4 already show. Under the Judge's Option A, `V1-SM05` is the evidence slice of
`business:T1`–`T5` stage, task and evidence records; technical `transition:T5` review bundles and
`transition:T6` approval gates stay held under `D-171` and appear here only as exclusions. Namespaces as
§4.3: **B** = `business:T*` judgment record, **EG** = V1 task/evidence record. Failure and replay stay in §4.3,
not repeated here. **Product owner (`D-261`):** `FR-15` and `AC-23`–`AC-26` in `Modular_PRD.md` — each row names its
anchor in the Product column; this section elaborates them and does not stand in for them.

| Scenario | Stage | Given | When | Then | Ns | Product |
|---|---|---|---|---|---|---|
| `SM05-N1` | pre-`T1` | The Chief Editor has submitted a manual trigger package (topic, source, trend-signal description) | It is accepted and the Senior Journalist's `EW`-start arrives | The intake record with its acceptance event and supplier, one `EW` event, one workflow identity and a `ROUTE-PROD-1` route record (route `R` Reporter, route `A` Desk Editor) are appended; no gate advances | EG | `FR-15` / `AC-23` |
| `SM05-N2` | `business:T1` | A workflow with its `ROUTE-PROD-1` route record | `business:T1` runs | An `OP-PITCH` Route-1 classification judgment, a `ROLE-REPORTER` selection, one scoped `OP-DRAFT` task instance (Reporter executor, Chief Editorial Desk application `A`) and its task and RACI evidence are recorded, each labelled with its namespace; `business:T1` is complete | B/EG | `FR-15` / `AC-23` |
| `SM05-N3` | `business:T2` | `business:T1` is complete | `business:T2` runs | A judgment, the selected role, each `T2a`/`T2b` branch applicability (a false branch recorded explicitly) and the join disposition are recorded; the route stays `ROUTE-PROD-1`; no research or complex-series operation executes | B | `FR-15` / `AC-23` |
| `SM05-N4` | `business:T3` | `business:T2` is complete | `business:T3` runs | An `OP-PITCH` judgment in the Journalist context, the newsworthiness fields (score 1–10, periods, fresh sources, revision reference), one scoped `OP-DRAFT` task instance and its evidence are recorded; `business:T3` is complete | B/EG | `FR-15` / `AC-23` |
| `SM05-N5` | `business:T4` | `business:T3` is complete | `business:T4` runs | The Senior Journalist fallout-comparison judgment, the selected role and applicable-task evidence are recorded; no legal-risk operation executes; `business:T4` is complete | B/EG | `FR-15` / `AC-23` |
| `SM05-N6` | `business:T5` | `business:T1`–`T4` evidence is complete | The Chief Editorial Desk ranks the article | One ranking and routing record naming the Desk Editor as recipient on `ROUTE-PROD-1` is appended, and the UI shows the handoff; nothing is signed, approved or published, and the article state does not change | B | `FR-15` / `AC-23` |
| `SM05-RV1` | return | `business:T5` is opened while `business:T3` newsworthiness fields are incomplete | Ranking is attempted | Ranking is blocked and names the missing fields; a return event naming the affected scope `business:T3` only is appended; a new scoped `business:T3` execution opens with a new operation-attempt identity and the next revision reference | B/EG | `FR-15` / `AC-24` |
| `SM05-RV2` | revision reach (`W2`) | A return to `business:T3` has opened a new `T3` execution | The new `T3` execution completes and `business:T5` ranks again | The prior `T3` execution is retained as history, marked not-current, never overwritten; `T1`/`T2` evidence is untouched; existing `T4` evidence stays current; the new ranking combines the current `T3` with the existing `T4`; the UI shows both `T3` executions, the return reason and which one is current | B/EG | `FR-15` / `AC-24` |
| `SM05-F1` | visible facts | A workflow with recorded `business:T1`–`T5` evidence | The V1 UI is opened for it | Every fact in Panel A11.4 is shown and traces to its one recorded source; source-RACI/Line context, `OP-COPY-EDIT` provenance and the Final Sign-Off and Draft-signatory reminders are labelled display-only and enforce nothing; the article state is shown read-only | B | `FR-15` / `AC-25` |
| `SM05-X1` | exclusions | Any `V1-SM05` workflow | Any `V1-SM05` action runs | No `transition:T*` row, `T6` gate, article-state change, Line 3 workflow, `OP-FINAL-SIGNOFF` enforcement, `OP-COPY-EDIT` execution, WordPress path, `ManualReady` or `Published` is created, offered or shown as available | — | `FR-15` / `AC-26` |

**`V1-SM05` no longer cites `AC-01` (`D-261`, superseding `D-260`'s pin to §5's `[V1]` row).** Its intake is
anchored to `AC-23` through `SM05-N1`. `AC-01` keeps one meaning per tier as written; `Modular_PRD` §9's
*"a transition row records executor"* clause stays with the later transition increment.

### 4.5 Working editorial-metadata versions — bounded `S15` contract `[V1]` (`D-281`; `docs/handoff/B-096`)

**Added 2026-09-27. Status: text accepted by the Judge (`D-282`), awaiting Lane B's verification.**
*(Read "drafted and applied; awaiting the Judge's acceptance" until 2026-09-27; `D-282`.)* This section describes observable behaviour only. As in §4.3, it names no table, key, column or JSON
layout: the physical design belongs to Lane B (`D-56`), and the data requirement is a separate `Modular_PRD` act
(`SV-002` §3.3 `B-096.TR-DM-01`).

**Parent: Choice A** (the Chief Editor, 2026-09-14; recorded by `D-281`). There are four kinds of fact, and each has
exactly one authoritative place:
- **current workflow state:** one typed field;
- **state and publication history:** append-only typed events;
- **working editorial metadata:** a versioned, append-only package, covered by this section;
- **frozen explainable report:** insert-only snapshots.

**Bound.** This covers what `V1-SM05` consumes: the first version, written by `SM05-N1`'s intake. Rules 2–4 hold for
any later version. When and why a later version is triggered (a pre-gate correction under `G95`/`D-133`, or a
reassessment) is **not** defined here, and `V1-SM05` offers no such edit. That remainder stays with `B-096`'s `S15`.

| # | Rule | Observable when | Refused or never observed |
|---|---|---|---|
| 1 | **One package per commission.** Accepting a manual intake (`SM05-N1`) creates exactly one working editorial-metadata package for that commission (commission identity, §4.3). The package's identity never changes | The intake acceptance event is appended | A second package for the same commission; a package with no accepted intake |
| 2 | **Versions are identified and ordered.** Each version has its own identity and a version number that increases by one within its package. **Version 1 is the intake as accepted.** Order comes from the version number, never from a timestamp | A package is read | Two versions with the same number; a gap in the numbering |
| 3 | **Append-only.** A later version is a new version. No version is updated or deleted, and earlier versions stay readable. A change never overwrites an earlier version | Any version exists | An update or delete of any version is refused, and the version is unchanged afterwards |
| 4 | **Separate from state (Choice A, both directions).** Writing a version never changes article or workflow state. A state change never writes, edits or requires a metadata version. The package carries no authoritative state | A version is written, or a state change occurs | State held or changed through the package; a state transition that rewrites metadata |
| 5 | **Version 1 content.** The `FR-01` entry set: the **source reference** (§3.1, the `D-222` phrase), **exactly one subject topic** and the trend-signal description, plus source information. It also records the supplier (the Chief Editor) and the entry time, **as separate facts** from the executor (§3.1 `FB-05`, `D-197`). The application generates none of these values | `SM05-N1` completes | Any value claimed as application-generated; the `B-084` A4 template fields (`S2`, `S4`, `S6`–`S8`), unless a separate decision adds them (`B-141`) |
| 6 | **Traceable.** Every visible metadata fact (`SM05-F1`) traces to one specific version of one package | The V1 UI shows a metadata fact | A displayed fact with no version source |
| 7 | **Not the report.** A frozen explainable-report snapshot (`0002`'s `editorial_reports`) is never used as the working package, and never edited in its place | — | A report snapshot read or written as working metadata |

**Open, and not decided here:**
- ~~how a supplied `.md` representation is referenced and retained (`SV-002` §3.3 `D-219.R1`);~~ *settled by §4.6, which is accepted (`D-286`). Dated 2026-09-27, `D-288`; no change of meaning*
- what triggers a later version (the remainder above);
- the physical store and its migration (Lane B, at the `D-242` work order).

`S16` (the report projection) is unaffected.

### 4.6 Supplied `.md` representation — admission, reference and retention `[V1]` (`D-284`; `D-219`–`D-222`)

**Added 2026-09-27. Status: text accepted by the Judge (`D-286`), as revised under the rulings in `D-285`; awaiting
Lane B's verification.** *(Read "awaiting the Judge's acceptance" until 2026-09-27; `D-286`.)* This section defines `D-219`'s routed residual (`SV-002` §3.3 `D-219.R1`). `D-221` requires it to be
defined before any readiness claim, and routing it does not count. It is behaviour only, and it uses the existing
record: the working editorial-metadata package (§4.5, `TR-DM-07`). **No file service, upload interface, converter,
OCR or new table is chosen** (`D-219`).

**The pair model (Judge ruling, `D-285`).** A `.md` representation and its original article's URL are **a pair**:
the Markdown carries the URL of the original source article. **"Cannot be reached by URL"** means the original site
prevents automated retrieval, for example by blocking scraping. It never means the article has no URL. A source with
no URL at all (print or offline) is not a `.md` intake; it stays with the separately backlogged physical-source
workflow (`D-219`). Rows 1, 2, 3 and 6 were revised on 2026-09-27 (`D-285`).

| # | Rule | Refused or never observed |
|---|---|---|
| 1 | **Form.** The representation is Markdown **text**, prepared manually by the Chief Editor (a human step, `D-219`) and supplied through the UI as text. **Resources such as images are referenced by link inside the Markdown** (Judge ruling, `D-285`). They are not embedded, fetched or retained; the links stay as text | A converted, OCR'd, uploaded-binary or application-fetched representation; embedded resources retained in place of their links |
| 2 | **Admission.** A `.md` source is admitted only if **all** of these hold: the text is non-empty; **the original article's URL is recorded**; the supplier records, as a fact, that the original site prevents automated retrieval, so the content cannot be reached by URL (`D-285`); the source information identifies the original (what it is and where it appeared, with author and date nullable under `D-197` `B1`); and the supplier is recorded. If any part is missing, §3.1's named validation failure applies and `T1` does not complete | A `.md` intake with empty text, **no original URL**, no stated retrieval reason, or no identification of the original |
| 3 | **Reference.** The source reference of a `.md` intake is **the pair**: the original article's URL, plus the representation identified by the **SHA-256 digest of its exact text**. **The duplicate check stays anchored on the source URL, for `.md` intakes as for URL intakes** (`G95`, `D-133`; Judge ruling `D-285`). The digest identifies the stored text; it is not the duplicate anchor. **A filename is never the reference and never evidence** (`D-219`) | A filename or path recorded as the reference; a duplicate check keyed on the digest instead of the source URL; two different texts sharing one digest |
| 4 | **Retention.** The full text is retained inside the version payload of the commission's working editorial-metadata package (§4.5 rules 2–3). It is append-only: a correction is a new version with a new digest, and the earlier text stays readable. How long it is kept follows `RET-EDITORIAL`, cited, not restated | The text edited in place; a reference whose text is no longer retrievable |
| 5 | **No authenticity claim.** The representation does not show that the original was online, authentic or reliable. No URL, network check, metadata or authorship is invented to fill a field (`D-219`). At `T2` it is examined under §3.2 ("available and readable, source information examinable"), never labelled *URL confirmed live* | A `.md` intake shown or recorded as URL-verified |
| 6 | **Three fixtures** (`D-222`, the second worded under the pair model by `D-285`), carried into `V1-SM05`'s acceptance at Gate 2: a valid URL **passes**; an admitted Markdown representation whose original URL is recorded but cannot be reached **passes**; no source reference of any kind **fails** with the named validation failure | — |

**Intake source scenarios `[V1]`** (added 2026-10-01, `D-373`; the Judge chose this home and the `FR-15` anchors).
These rows give rule 6's three fixtures and rule 2's refusal one ID each, so readiness tooling can pin them. They
carry `V1-SM05`'s DoD item "Intake source fixtures" (`D-287`, `D-288`) and add no rule. Cases 1–2 anchor to
`AC-23` (accepted manual intake), and cases 3–4 to `AC-26` (missing prerequisites refused with a named reason).
`V1-SM05` reaches `FR-01` only through `AC-02` (`D-261`), so `AC-01` is not an anchor.

| ID | Given | When | Then |
|---|---|---|---|
| `SM05-IN1` `[V1]` | A manual intake whose source reference is a valid URL (rule 6) | It is submitted at `T1` | It **passes** source-reference validation; the accepted manual intake may then follow `AC-23` (`D-222`) |
| `SM05-IN2` `[V1]` | A Markdown representation that meets rule 2: non-empty text, the original article's URL recorded, the recorded fact that the original site prevents automated retrieval, the original identified and the supplier recorded | It is submitted at `T1` | It **passes**. Its reference is the pair: the URL plus the SHA-256 digest of its exact text (rule 3). It is never shown as *URL confirmed live* (rule 5), and the accepted manual intake may then follow `AC-23` (`D-222`, `D-285`) |
| `SM05-IN3` `[V1]` | An intake with no source reference of any kind (rule 6) | It is submitted at `T1` | It **fails** with §3.1's named validation failure; `T1` does not complete and nothing is admitted (`AC-26`; `D-222`) |
| `SM05-IN4` `[V1]` | A Markdown representation with **no original URL** recorded (rule 2) | It is submitted at `T1` | It is **refused at admission** with the named validation failure; `T1` does not complete and nothing is admitted (`AC-26`; `D-285`, `D-288`) |

**Open, and not decided here:**
- a maximum text size (a physical limit, Lane B's under `D-56`, to be stated in the `D-242` work order);
- what triggers a later version (§4.5's remainder, `B-096`).

## 5. Acceptance criteria

| ID | Given | When | Then |
|---|---|---|---|
| `AC-01` `[V1]` | A Reporter agent is active | It logs **a valid source reference — a URL, or a supplied `.md` representation when the content cannot be reached by URL** — with **exactly one subject topic** and a trend signal; **analytical tags optional and many** | The article is created at the entry state |
| `AC-01a` `[V1]` | An article exists with a subject topic | Analytical tags are added via `trend_signals` | **Many** are permitted; the subject topic is unchanged. *(`G39` — the two are distinct)* |
| `AC-02` | An article with URL X exists | A second log of URL X is attempted | **Corrected 2026-08-30 (`D-121`, closing `B-061`'s finding) — the original criterion is retired, not merely unmet.** The article row **is** the editorial commission (`D-111`); two commissions on one source are two rows, so **the second log is ACCEPTED**, not rejected. The duplicate guard moved to same submitter + same brief hash + same day, refused at the surface (`G95`, `D-121`, `D-133`) — a different key than this row originally named |
| `AC-03` | An article is at `Logged` | The Investigator validates, then investigates | **Two distinct transitions** are recorded |
| `AC-04` | An article is at `Investigated` | A Journalist agent drafts | State becomes `Drafted` with non-empty adaptation, ≥1 target, checklist complete |
| `AC-05` ⚠ | An article is at `Drafted` | The Chief Editor executes T5 | State becomes `Reviewed`; executor recorded as human |
| `AC-06` ⚠ | An article is at `Drafted` | **An agent attempts T5** | **The transition is refused** |
| `AC-07` | An article is at `Reviewed` | A Chief Journalist agent executes T6 | State becomes `Approved`; boundary crossing recorded |
| `AC-08` | An article is at `Reviewed` | The Chief Editor executes T6, a Line 1 gate | Allowed, but recorded as an **override** |

**`AC-06` is the canary.** If an agent can execute T5, `FR-04` has failed regardless of what any other test reports.

## 6. Edge cases

| Case | Required behaviour |
|---|---|
| Author/date extraction fails at T1 | Flag for Investigator review; do not block intake |
| Same agent executes T1–T4 | Permitted. Log the shared executor so it is visible in data |
| Chief Editor executes a Line 1 gate | Permitted as **override**; recorded as `override_not_four_eyes`, never `satisfied` |
| Required trend-signal description absent or empty at T1 | **Identify the missing component in a named validation failure.** Do **not** complete `T1`, do not enter `Logged` on that incomplete package, and do not write a transition asserting `T1` completion. The Chief Editor supplies the value manually (`D-194`/`D-197`). **This rule introduces no incomplete-article state** |
| Author/date extraction fails at T1 | The separate `B1` case: flag for Investigator review and **do not** block `T1` on that failure alone; re-confirmed at `T2` |
| Same submitter, same brief, same day | Refused **at the POC surface** and told why (`AC-02`, re-keyed by `D-121`). The same brief on a different day is permitted, and **manual trigger creation is never blocked** |

## 7. Integration points

| Dependency | Nature |
|---|---|
| Trend-signal producer | **Chief Editor, supplied manually at `T1`** (`D-194`; `D-197` `A1`). The application does not generate it. Future AI generation is `PBL-11`, unranked |
| Publication targets | Assigned at T4, consumed by `FR-09`/`FR-10` |
| Audit log | Consumes every transition (`FR-07`) |
| Board | Displays state and Line (`FR-08`) |

## 8. Verification

Sequence integrity is verified **at the database**, not through the UI — per `NFR-01` and `TC1`, an application-layer test proves nothing a browser could not bypass.

| Test | Asserts |
|---|---|
| `AT-001` | `AC-01` intake — **including refusal when no subject topic is supplied, and acceptance of one subject topic alongside multiple analytical tags** (`G39`) |
| `AT-004` | `AC-02` — refusal of the **same submitter's same brief on the same day at the POC surface**, and **acceptance** of the same brief on a different day and of manual trigger creation (`D-121`) |
| `AT-010`, `AT-011` | `AC-03` two distinct transitions |
| `AT-012` | `AC-04` draft requirements |
| `AT-016` | `AC-05`, `AC-06` — **including agent refusal at T5** |
| `AT-017`, `AT-018`, `AT-043` | `AC-07`, `AC-08` classification and override |

**Success metric:** `SEQUENCE_BYPASS_TOLERANCE` holds at 0 against a direct anon-key write, not merely against the application.

## 9. What requires a `SPECS` document — and what does not

Applying `D-30`: a `SPECS` document is written **only** where behaviour above cannot determine implementation.

**No `SPECS` needed** — fully determined here:

- Gate ordering and the two-transition rule (`FR-02`)
- Which gate requires which fields
- Human-only execution at T5 and agent refusal
- The three independence outcomes and override visibility
- Blind-first-pass reveal ordering
- Duplicate refusal at intake

**`SPECS` required** — behaviour alone cannot settle these:

| Component | Why functional definition is insufficient |
|---|---|
| `TR-DM-01`/`TR-DM-02` schema | Column types, the ten-state enum migration path, and the tenancy boundary are not derivable from behaviour |
| `[Q11]` field naming | **Decided** (`D-97`, `D-111`) — `line_separation_status`, applied in `0002`. Historical: named a claim the system can prove only structurally |
| Sequence-enforcement trigger | "Reject invalid transitions" does not specify trigger timing, the allowed-transitions table shape, or lock behaviour |
| Independence classification storage | Typed columns versus JSON payload changes what is enforceable (`QA3`) |
| Duplicate refusal | **Corrected 2026-08-30 (`D-121`, closing `B-061`)** — retired, not a unique index: `AC-02` above records the actual key (submitter + brief hash + day) |

**Five components need `SPECS`; the rest do not.**

> **Corrected 2026-08-20 `[V1]` — `D-52`/`G33b`.** This section previously claimed each of the five *"maps to an item already inside the S1 eight-decision window."* **Verified: four of five do.** The **sequence-enforcement trigger** does not — it is a mechanism design, not a schema decision, and no window item covers it. It is therefore the **only `SPECS` document required before S1** (`SPECS-TRANSITION-ENFORCEMENT`). The window holds **nine** decisions, not eight.

The other four absorb into the S1 window — the expected result if `Fn_Specs` was written to be sufficient.

## 10. Scope limits

Closes no Open Decision. `FR-04` and `FR-05` remain `OD`-provisional. Authorizes no code, schema, or migration.
**`CR-14` has a ratified manual-supply requirement in `FR-01`** (`D-194`; `A1`/`B1` selected in `D-197`), and **future AI tagging/scoring remains `PBL-11`**, unranked. **`FB-05` is no longer missing a producer** — its residual is the **incomplete reconciliation of input scope, requiredness and dependent clauses**, followed by **independent verification**. **Coverage establishes neither that verification nor any implemented behaviour.** Field names shown are decided (`Q11` closed by `D-97`/`D-111`) and applied in `0002`. *(Superseded 2026-09-08, `B-085`: this paragraph previously ended "`FB-05`'s missing trend-signal provenance is recorded, not resolved — it must be settled before S1", which now contradicts the producer statement two sentences above it. The provenance **is** specified; the residual is the reconciliation named there, and the "before S1" timing is historical — see `D-196`.)*

## 11. Editorial node catalog `[V1]` — `F3` draft, `D-171`/`D-172`/`D-175`–`D-178`

**Added 2026-08-31, `docs/handoff/B-068-*.md` `F3`.** Sections 1–10 above describe the currently
governed `T1`–`T6` gates and remain unedited — under `D-171`'s explicit S2 hold, they are the *record
of what is currently specified*, not a claim about what is safe to build against without a fresh
authorization. This section adds the separate **logical node catalog** `B-068`'s terminology map
requires (§2: an Editorial Virtual Node Agent is a logical workcell, not a persona or an executor
identity) and marks each node's lifecycle explicitly so a reader cannot mistake a decided target for
current behaviour.

> **Namespace note `[V1]`, 2026-10-04 (`D-414`, GR-010).** The `EG1`–`EG5` nodes below are held technical-catalog context. They are not V1 `EG` task/evidence records (§4.4–§4.6), and a shared label is not identity or execution evidence.

> **Lifecycle note `[V1]` (`D-479` item 5, decided 2026-11-07).** The `D-171` hold is released for one contract: the single-reviewer production route `ROUTE-PROD-1`. On that route `EG4` is `ROLE-CHIEF-EDITORIAL-DESK` alone, and `EG5` is `ACCESS-ROLE-CHIEF-EDITOR`, human only, with the blind order of §11.1. That contract is selected for `V1-SM05`. The lifecycle column below stays `decided_target_held` for every other route; multi-reviewer routes, `AC-05b`, `AC-07b` and the current order of Sections 1–10 stay held. Sections 1–10 are unchanged.

| Node | Transition mapping (held technical `transition:T*`, `D-414`) | Target executor role (`ROLE-*`, see `raci-involvement-matrix.md` §8) | Lifecycle |
|---|---|---|---|
| `EG1` | `T1` | `ROLE-REPORTER` | `decided_target_held` |
| `EG2` | `T2`+`T3` | `ROLE-INVESTIGATOR` | `decided_target_held` |
| `EG3` | `T4` | `ROLE-JOURNALIST` | `decided_target_held` |
| `EG4` | `T5` | Route-dependent: `ROLE-CHIEF-EDITORIAL-DESK` and/or `ROLE-CHIEF-JOURNALIST`, singly or in parallel — never aliases (`D-175`; cardinality table `raci-involvement-matrix.md` §8) | `decided_target_held` |
| `EG5` | `T6` | `ACCESS-ROLE-CHIEF-EDITOR` entitlement (renamed `D-251`); a human executor is required | `decided_target_held`; human executor required, refused otherwise |
| Delivery | `T7`/publication actions | `ROLE-SYSTEM-DELIVERY` | no editorial authority; `not_applicable` Line |

**Lifecycle values, used exactly as named — no bare `current` or `active` while `D-171`'s hold stands:**
`current_documented_held` (Sections 1–10's `T1`–`T6` gates, still the only documented-and-once-authorized
order, currently held), `decided_target_held` (this table — decided, not build-authorized), `external`,
`not_built_v1`, `deferred`.

An Editorial Virtual Node Agent (this table) is never a persona and never a system user — see
`Modular_PRD.md` §2.3.1's catalog split and `raci-involvement-matrix.md` §8's role catalog for those.
`EG4`'s and `EG5`'s target Line/executor-type/blind-review/return-metric/override content is
`D-172`/`D-175` (`V1-DECISION-REGISTER.md` §5.14dy, §5.14e1), not restated here to avoid a second copy
drifting from the first.

**Corrected 2026-09-02 (`D-178`, target content added `D-179`).** The line above previously pointed
only to `D-177`/`D-178`'s behavior contract without stating it here — an independent review (`B-068`
§20, `B068-R47`) found a pointer is not propagation. §11.1 below states the actual target behavior.

### 11.1 Target behavior and acceptance — `[decided_target_held]`, `D-179`

Not build-authorized while `D-171`'s hold stands. Covers what this Fn_Spec owns; `Modular_PRD.md`'s
`FR-04a`/`FR-05a`/`AC-05a`–`AC-08a` own the requirement/AC identifiers this elaborates, along with
`AC-01b` (`FR-01`, `EW` start — renumbered from the colliding `AC-01a` by `D-181`) and `AC-22`
(`FR-01`/`FR-02`/`FR-03`/`FR-04a`/`FR-05a`, consuming-gate evidence — added `D-181`).

| Behavior | Rule | Refusal condition |
|---|---|---|
| `EW` start | A Senior Journalist action emits the start trigger; it cannot itself advance `T1`–`T4` | Trigger attempts to skip or replace any of `T1`–`T4` (`Modular_PRD.md` `AC-01b`) |
| Consuming-gate evidence | Each of `EG1`–`EG5` requires its applicable `F4` operation evidence (or an explicit not-applicable/untriggered disposition) before it may complete | Required or triggered operation evidence is missing, or a `milestone_pending_decomposition` placeholder is presented as complete (`Modular_PRD.md` `AC-22`) |
| `T5`/`EG4` cardinality and join | Route-dependent: one sealed `T5_review_sealed` (production route) or two in parallel (fallout/GRC route). **Each sealed act records its judgment; the article remains `Drafted`.** The `T5_review_bundle_sealed` non-judgment join then performs the single `Drafted → Reviewed` transition, immediately once every route-required act is sealed — no other step changes article state at this stage (`D-181`, `B068-R56`; `raci-involvement-matrix.md` §3.1 carries the RACI table) | A required reviewer is missing; a sealed act itself changes article state; the join chooses a winner, impersonates a reviewer, or is treated as a second gate |
| Blind `T6` order | `EG5_preliminary_disposition_sealed` before `T5_review_bundle_revealed_to_EG5` before `EG5_final_decision_recorded`; only a human executor is eligible | Reveal precedes the preliminary seal; an agent attempts `T6` |
| Assessment identity | A `T5` cycle creates an assessment carrying identity and revision; every seal, join evaluation, evidence item, judgment and report in that cycle resolves to the same article and revision (`D-191`) | Inputs resolve to different articles or revisions |
| Judgment record | `T5-FINAL` creates a durable judgment record bound to one assessment revision, its deciding actor and authority context, stated result, reasons and applicable evidence — before a report is produced **for that judgment** (`D-191`) | A result is inferred from article state; a judgment's article differs from its assessment's |
| Retry | An exact retry returns the original judgment and result and adds no outcome, approval or Delivery effect; a conflicting outcome is refused as a retry and requires a fresh assessment (`AC-08e`, `docs/v1/V1-B071-CORRECTIVE-PLAN.md` §16.2, `[decided_target_held]` draft — not an applied Product row) | A changed outcome is presented as a retry; fresh analysis inherits an earlier approval |

Delivery's mutation-refusal rule and the external-authority record separation are owned by
`FN-PUBLICATION-09-10-13.md` and `FN-EXCEPTIONS-06-11-12.md` respectively (`D-179`) — not duplicated
here.
