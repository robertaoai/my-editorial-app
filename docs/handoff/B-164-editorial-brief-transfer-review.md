# B-164 — Review the external editorial brief and full inventory before transfer

- **Raised:** 2026-12-23 by Lane B
- **Kind:** finding
- **Phase:** 1
- **Blocks:** nothing, reporting only
- **Status:** Open
- **Lane A:**
- **Acknowledged:** at minimum (disposition pending review); raised by Lane B
- **Verified-By:** — not yet dispositioned; raised by Lane B
- **Evidence:** Original file hashes and Git comparison below, [D-479](../v1/V1-DECISION-REGISTER.md#L31499), [D-489](../v1/V1-DECISION-REGISTER.md#L31904) and [B-162](B-162-consolidated-findings-and-delivery-controls.md#L4911).
- **Verified-At-Commit:** 410e3e4086d866ca9654bef2cc1b5fb2904d2896

## What happened

### 1. Parent task — Decide what belongs in the handoff

Lane A, review the **full inventory in place first**. Identify which sources the brief needs and which records already cover them. Then compare all eight answers and propose only missing or conflicting wording. The Judge requested review before any copying.

| Source available on this workstation | Bytes | SHA-256 of original bytes | Proposed treatment |
|---|---:|---|---|
| [Full review inventory](C:/CoWork/outputs/editorial-review-410e3e4.tsv) | 78,692,603 | `3764f7cdcd37bcd7b41865bd460102ce3bb84e916a2b03a4ba204298784c4812` | Review the TSV itself for relevance, access and retention. Hold transfer. |
| [Eight-answer brief](C:/CoWork/outputs/editorial-brief-410e3e4.md) | 7,812 | `564df65e9c9729c1db66c6b11d988d5b1105108a0eacf822212f04e72c17e79b` | Candidate planning reference. Preserve the original if selected. |
| [Pasted revision](C:/Users/rober_24syk4j/.codex/attachments/2b4edbbc-ef0d-4e64-8b90-aeba280e2a4f/Pasted%20text.txt) | 10,685 | `6d9b64a92e26517d3a027f434fbe6b4e9bfdb6a7d3dc6d08271dcd5c6857bb4a` | Compare its reconciliation notes with the brief. Keep this overlapping version external. |

None of these files appears in the TSV or matches a Git blob inspected. The [traceability map](../governance/requirements-traceability-map.md#L33) already records the eight questions.

**Scope of comparison.** Local `410e3e4086d866ca9654bef2cc1b5fb2904d2896` includes D-489. On 2026-12-23 `git ls-remote` returned `e3a1b0b04ab5b0a723a9ef9ee896db01a5f2cbb0` for `origin/features/feature-V1-SM05`. Only the Register differs. D-489 closes the §6.1 map update locally.

Lane B parsed all 400,421 TSV data rows. 362,746 rows carry 17,317 distinct hashes. The rest are 37,358 `other` and 317 `excluded`. Use the TSV’s `path` column for file-level review.

| Inventory group | Rows | Review action |
|---|---:|---|
| `docs/handoff/` | 1,193 | All paths tracked. All 1,061 recorded hashes match local files. Sixteen differ from Git only by line endings. |
| `C:/CoWork/reference/` | 16 | All 16 hashes confirmed. Reuse [B-068](B-068-persona-line-raci-od4-and-grc-axes-are-conflated.md#L53) for both newsroom CSV hashes and [B-162](B-162-consolidated-findings-and-delivery-controls.md#L385) for the Universal Business Charter review. Hold the other 13 unless tied to a gap. |
| `C:/CoWork/outputs/` | 398,416 | Screen for existing evidence and duplicate exports. Keep unrelated worktrees, session material and configuration out of the brief. |
| Proof and preflight trees (794) and two remaining `C:/CoWork/` paths | 796 | Reuse the owning records. No bulk transfer. |

**Duplicate check.** For 399,228 external paths, Lane B compared recorded hashes with 5,208 raw Git blobs reachable from local refs. Of 17,293 distinct external hashes, 977 match both tips, one matches only the remote tip, 483 more match its history and two more match other refs. **15,830 have no exact match.** These are candidates for screening only. Another 37,543 external rows lack hashes, including 298 environment file paths and 315 Git metadata paths. Lane B checked the index entries without opening every listed file. The reported chat count remains unverified.

## What you need

### 2. After source selection — Check all eight answers

The supplied Lane B summary already covers the URL example, five gates, final human approval, manual LinkedIn publication, board and weekly targets. The external brief adds role assignments, evidence rules and the commercial pilot. Check those details against the [frozen PRD](../PRD.md), [Charter](../source/project-charter-v1.md), [D-479 items 3–8](../v1/V1-DECISION-REGISTER.md#L31499) and [current journey](../governance/requirements-traceability-map.md#L216). Preserve dated wording. Use qualified slot names in current prose.

| Questions | What Lane A should check | Existing owner or source |
|---|---|---|
| 1 and 8 · Problem and value | The 3–5 hours per week measure article hunting. Measure pipeline savings separately. The manual pilot shares the editorial process. Payment cannot buy approval. | Chief Editor confirms benefit. [B-162 G2](artifacts/B-162/task2-v1-sm05/r5/answer-r5.md#L12) is a proposal. D-04, D-05 and [Build Spec §5](../v1/V1-BUILD-SPEC.md#L804). |
| 2 and 7 · People | One human Chief Editor directs virtual roles. The Desk Editor is accountable for the route. The Chief Editorial Desk reviews. Readers and pilot customers gain no operator rights. Independence and headcount remain open. | Charter OD2 and OD3, journey §6.1. |
| 3 · Intake | The Chief Editor supplies a source reference, one subject topic and a trend signal. Tags are separate. Different briefs can cite one source. A URL is the example. A Markdown representation of a blocked source must retain its URL. | [FR-01](../Modular_PRD.md#L578), D-121, [§4.6](../fn-specs/FN-GATES-01-05.md#L415). Keep pipeline applicability with [B-162 G10, B-151 O2](artifacts/B-162/task2-v1-sm05/r5/g10-map-r5.md#L29) for the Judge. |
| 4 · Pipeline | On `ROUTE-PROD-1`, the Reporter logs the brief at EG1. The Investigator validates the source and separately checks the evidence at EG2. The Journalist drafts the adaptation, checks its meaning and identifies a target at EG3. The Chief Editorial Desk seals its EG4 review. At EG5 the Chief Editor seals a preliminary judgment, reads the review and decides. Log each transition and require return reasons. Escalate a further same-state return at the configured limit. | `V1-SM05`, [gates §11.1](../fn-specs/FN-GATES-01-05.md#L578), [AC-10](../fn-specs/FN-EXCEPTIONS-06-11-12.md#L97). |
| 4 and 5 · Delivery and proof | Approval makes the LinkedIn target eligible. Only the Senior Journalist can request `ManualReady` for the accepted version. Once ready, the Chief Editor posts manually and confirms the live URL. Valid confirmation records one `Published` event for the target. The first live target makes the article `Published` in the same transaction. A refusal leaves state unchanged. | `V1-SM06`, [publication §12](../fn-specs/FN-PUBLICATION-09-10-13.md#L204). [B-162 G5](artifacts/B-162/task2-v1-sm05/r5/answer-r5.md#L15) proposes using one article ID for gate reconstruction and separate publication proof under [AC-NF-05](../Modular_PRD.md#L1142). |
| 5 · Weekly targets | At least five articles progressing, two confirmed publications, zero bypasses. Show actor, time and reason. Filter by state in `V1-SM05`, then topic and category with the audit view in `V1-SM06`. | Measure at `V1-SM08`. No one-week delivery promise. |
| 6 · Boundaries | Retain the web-only exclusions. Distinguish manual intake from automated discovery. Keep generated tagging in PBL-11 and WordPress automation, credentials and retries in V2. Keep newsdesk ranking and routing outside the weekly path. | [Intent Index §3](../v1/V1-INTENT-INDEX.md#L30). `V1-SM07` remains blocked pending normalization and the D-434 lift. |

### 3. Return one answer here

1. Acknowledge receipt and confirm access to the full TSV. For the three inputs, recommend **reuse**, **keep external** or **transfer**, with reasons. Group inventory rows by treatment. List only exceptions individually. Flag inaccessible or changed files.
2. For proposed transfers, use [B-162 C06](B-162-consolidated-findings-and-delivery-controls.md#L315) and [B-136 custody](B-136-multi-lane-governance-canonical-owners-and-state2-gate.md#L25477). Use `docs/handoff/artifacts/B-164/` with original filenames as the proposed destination. Give the Judge each exact path pair, owner, version, seal if any, bytes, hash and retention terms. Reuse [B-158 F04](B-158-consolidated-documentation-review.md#L165). After a separate release, require a destination commit and independent byte comparison. Keep originals.
3. For each question, cite existing coverage or give the smallest proposed wording change, owning file and section, authority, follow-up phase and acceptance evidence. Link existing B-162 work without reopening it. Record any unresolved choice for the Judge. Lane B reviews Lane A’s proposal at Level 1, then Lane C at Level 2 here under D-478.

## What you did instead

Lane B used Graphify for navigation only. Its last analyzed commit was `8c225e6`. The cited files at `410e3e4` supplied the wording. Only this review was written. All originals, holds and feature permissions remain unchanged.

| Verdict | Scope | Follow-up phase |
|---|---|---|
| Approve | Review the full inventory and brief in place | Phase 1 intake |
| Approve-with-conditions | Propose refinements only for gaps with evidence and an owner | Phase 1 Lane A answer |
| Defer | Any file transfer or governed edit | Separate Judge decision after review |
| Reject | Bulk import, duplicate tracking or counting readiness as publication | Phase 1 custody and V1-SM06 acceptance |
