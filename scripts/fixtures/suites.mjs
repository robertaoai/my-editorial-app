// The fixture suites, one per check that claims to have been negative-tested.
//
// Each suite opens with a POSITIVE CONTROL — the live repository, unmutated,
// expected to stay green. A suite with no green case proves only that a check
// can fail, never that it can pass, and a check that fails on everything is as
// useless as one that fails on nothing.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fixture, read, write, withRetry, TRANSIENT_CODES, existsSync, rmSync, mkdirSync, runCheck, snapshot } from "./harness.mjs";
import { join, resolve } from "node:path";
import { readdirSync, readFileSync, rmdirSync, writeFileSync, symlinkSync, lstatSync, unlinkSync, renameSync, linkSync } from "node:fs";
import { field, ENTRY_FILE } from "../checks/handoff-fields.mjs";
import { classify } from "../checks/lane-boundary.mjs";
import { classifyChangedPaths } from "../checks/governed-intent.mjs";
import { getChangedPaths } from "../checks/docs-drift.mjs";
import {
  isAuditOnlyDiff,
  isRecordOnlyDiff,
  resolutionAfterDiff,
  coveredCommits,
  currentEpisodeStart,
  walkEpisodes,
  fileHistory,
  diffAt,
  recloseHistoryFindings,
  WORKTREE,
} from "../checks/terminal-return.mjs";

const CHECK = (n) => new URL(`../checks/${n}`, import.meta.url).href;

const HANDOFF = "scripts/checks/handoff-response.mjs";
const CLOSURE_CHK = "scripts/checks/closure-readiness.mjs";
const SYNCDOCS = "scripts/checks/sync-docs-uniqueness.mjs";
const LANESTATE = "scripts/checks/lane-state.mjs";
const CHANNEL = "scripts/checks/channel-docs.mjs";

const ENTRY = "docs/handoff/B-001-s0-completion-boundary.md";
// `D-272`: a `C-` entry names its receiver. `C-001` is the live example (Receiver: Lane A).
const C_ENTRY = "docs/handoff/C-001-rename-required-check.md";
const CLOSURE = "docs/v1/V1-PHASE-CLOSURE.md";
const README = "docs/handoff/README.md";
const TEMPLATE = "docs/handoff/TEMPLATE.md";
const CANON = ".claude/skills/sync-docs/SKILL.md";

/**
 * The live channel's counts, READ rather than restated (`G93`, `D-119`).
 *
 * The `G83`/`G84` fixtures asserted absolute literals — "0 still carry NO
 * resolution; 3 turn report(s)". **The channel grows, so the literals went
 * stale within two turns**, which is `C-21`'s tally problem inside the very
 * apparatus that exists to catch it, and `G91`'s lesson one file over:
 * **a fixture must assert a RELATIONSHIP, not a live value.**
 */
function channelBaseline() {
  let unresolved = 0;
  let reports = 0;
  for (const f of readdirSync("docs/handoff").filter((x) => ENTRY_FILE.test(x))) {
    const t = readFileSync("docs/handoff/" + f, "utf8");
    const kind = field(t, "Kind");
    const isReport = kind !== null && /^turn-report/i.test(kind);
    if (isReport) reports++;
    else if (!field(t, "Resolution")) unresolved++;
  }
  return { unresolved, reports };
}

/**
 * The live Open count, counted the same way `handoff-response.mjs` counts it
 * (`^Open\b` against `Status`) — `B-108`. A separate function from
 * `channelBaseline()` rather than a field added to it: that one's two
 * counters are consumed together by other fixtures, and a caller wanting only
 * the Open count should not have to know or preserve the other two.
 */
function openBaseline() {
  let open = 0;
  for (const f of readdirSync("docs/handoff").filter((x) => ENTRY_FILE.test(x))) {
    const t = readFileSync("docs/handoff/" + f, "utf8");
    const status = field(t, "Status") ?? "";
    if (/^Open\b/i.test(status)) open++;
  }
  return open;
}

/**
 * The run identifiers, READ from the two places that own them (`D-124`).
 *
 * `G91` and `G93` both record the same lesson from the other direction: a
 * fixture that hardcodes a live value goes stale the moment the corpus moves.
 * A run that is free today is taken the moment Lane B files its next report, so
 * **which** run is free is derived, never written down here.
 */
function runFacts() {
  const table = readFileSync(CLOSURE, "utf8");
  const start = table.split("\n").findIndex((l) => /^#{2,4}\s+5\.0a\b/.test(l));
  const rest = table.split("\n").slice(start + 1);
  const end = rest.findIndex((l) => /^#{2,4}\s/.test(l));
  const block = (end < 0 ? rest : rest.slice(0, end)).join("\n");
  const assigned = [...block.matchAll(/`([^`]+)`/g)]
    .map((m) => m[1].trim())
    .filter((v) => /^L[A-C]-[A-Z]\d+-\d+$/.test(v));

  const used = new Set();
  for (const f of readdirSync("docs/handoff").filter((x) => ENTRY_FILE.test(x))) {
    const t = readFileSync("docs/handoff/" + f, "utf8");
    const kind = field(t, "Kind");
    if (kind === null || !/^turn-report/i.test(kind)) continue;
    const run = field(t, "Run");
    if (run) used.add(run.split(/[\s—–,;]/)[0]);
  }
  const free = assigned.find((r) => !used.has(r));
  const taken = assigned.find((r) => used.has(r));
  if (!free || !taken) {
    throw new Error(
      "fixtures: §5.0a must assign at least one run a report uses and one it does not; " +
        `assigned=${assigned.join(",")} used=${[...used].join(",")}`,
    );
  }
  return { free, taken };
}

/** `D-102`, raised as `B-013` and `B-017` — entry metadata and closure fields. */
export async function handoffFields(results) {
  const { free: FREE_RUN, taken: TAKEN_RUN } = runFacts();
  // `ENTRY` currently resolves and is not a turn report, so each mutation below
  // moves exactly one counter by one. Asserted as base±1, never as a literal.
  const base = channelBaseline();
  const orig = read(ENTRY);
  const restore = () => write(ENTRY, orig);
  const verified = (by, at) =>
    orig
      .replace(/^- \*\*Resolution:\*\*.*$/m, "- **Resolution:** Verified")
      .replace(/^- \*\*Verified-By:\*\*.*$/m, `- **Verified-By:** ${by}`)
      .replace(/^- \*\*Verified-At-Commit:\*\*.*$/m, `- **Verified-At-Commit:** ${at}`);
  // A VALID turn report built from the live entry (`D-124`): the kind changes,
  // a run is named, and the three closure-only markers are REMOVED rather than
  // blanked — blank is precisely what `B-051` reported and `B-056` asked to be
  // made detectable. `Evidence` stays, filled, because a report points at what
  // the turn produced.
  const asTurnReport = (run) =>
    orig
      .replace(/^- \*\*Kind:\*\*.*$/m, `- **Kind:** turn-report\n- **Run:** ${run}`)
      .replace(/^- \*\*Resolution:\*\*.*$\n?/m, "")
      .replace(/^- \*\*Verified-By:\*\*.*$\n?/m, "")
      .replace(/^- \*\*Verified-At-Commit:\*\*.*$\n?/m, "");

  await fixture(results, {
    name: "handoff: the live entries, unmutated",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "handoff: blank Kind directly above another field",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, orig.replace(/^- \*\*Kind:\*\*.*$/m, "- **Kind:** ")),
    restore,
    expect: "present but BLANK",
  });
  await fixture(results, {
    name: "handoff: blank Phase",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, orig.replace(/^- \*\*Phase:\*\*.*$/m, "- **Phase:** ")),
    restore,
    expect: "no **Phase:** value",
  });
  await fixture(results, {
    name: "handoff: Phase names no row in the register",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, orig.replace(/^- \*\*Phase:\*\*.*$/m, "- **Phase:** 9")),
    restore,
    expect: "no such phase in the register",
  });
  // `G83`, `D-113`. AN OPEN ENTRY WITH A BLANK `Lane A` MUST BE COUNTED OPEN.
  // The branch handling that case used to `continue` before any counter ran, so
  // the check reported `0 open` with four unread entries in the directory —
  // **the one line a human reads, wrong in the direction that hides work.**
  // Asserting on the FINDING alone would still have passed: the finding fired,
  // the count did not. This is the first fixture in the apparatus to assert on a
  // detail line, and the defect is why the harness gained `expectDetail`.
  //
  // `B-108`: this used to assert the literal `expectDetail: "1 open"`, true
  // only while the channel had zero Open entries at authoring time. `ENTRY`
  // is read fresh and is not itself Open before mutation, so counting the
  // live baseline BEFORE mutating it and asserting `baseOpen + 1` afterward
  // proves the same relationship without copying today's backlog size.
  const baseOpen = openBaseline();
  await fixture(results, {
    name: "handoff: an unread entry is COUNTED open, not merely reported",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(
        ENTRY,
        orig
          .replace(/^- \*\*Status:\*\*.*$/m, "- **Status:** Open")
          .replace(/^- \*\*Lane A:\*\*.*$/m, "- **Lane A:**"),
      ),
    restore,
    expect: "present but BLANK",
    expectDetail: `${baseOpen + 1} open`,
  });
  // The other half. A blank `Lane A` is an UNFINISHED entry; an absent one is a
  // MALFORMED file, and they need different messages because they need
  // different repairs. `fieldPresent()` existed for exactly this and this
  // caller did not use it.
  await fixture(results, {
    name: "handoff: an ABSENT Lane A line is malformed, not merely blank",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, orig.replace(/^- \*\*Lane A:\*\*.*$\n/m, "")),
    restore,
    expect: "no **Lane A:** field",
  });
  // `D-272`. Each series has a receiver: `B-` is always Lane A; a `C-` entry
  // names Lane A or Lane B in `Receiver:` and the check reads THAT lane's field.
  // Four cases: missing receiver, invalid receiver, a Lane B receiver with no
  // Lane B field (fail), and a Lane B receiver that has answered (pass).
  const cOrig = read(C_ENTRY);
  const cRestore = () => write(C_ENTRY, cOrig);
  await fixture(results, {
    name: "handoff: a C- entry with no Receiver is malformed (D-272)",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(C_ENTRY, cOrig.replace(/^- \*\*Receiver:\*\*.*$\n/m, "")),
    restore: cRestore,
    expect: "no **Receiver:** field",
  });
  await fixture(results, {
    name: "handoff: a C- entry may only name Lane A or Lane B as Receiver (D-272)",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(C_ENTRY, cOrig.replace(/^- \*\*Receiver:\*\*.*$/m, "- **Receiver:** Lane C")),
    restore: cRestore,
    expect: "is not `Lane A` or `Lane B`",
  });
  await fixture(results, {
    name: "handoff: a C- entry routed to Lane B is read from the Lane B field, not Lane A (D-272)",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(C_ENTRY, cOrig.replace(/^- \*\*Receiver:\*\*.*$/m, "- **Receiver:** Lane B")),
    restore: cRestore,
    expect: "no **Lane B:** field",
  });
  await fixture(results, {
    name: "handoff: a C- entry answered by its Lane B receiver passes (D-272)",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(
        C_ENTRY,
        cOrig.replace(
          /^- \*\*Receiver:\*\*.*$/m,
          "- **Receiver:** Lane B\n- **Lane B:** Acknowledged and answered (fixture)",
        ),
      ),
    restore: cRestore,
    shouldPass: true,
  });
  // `G84`, `D-113`. A turn report can never carry a terminal `Resolution`, so
  // it must not be counted among the entries that lack one. Asserting the
  // EXCLUSION rather than the presence of a message: the bug was arithmetic.
  //
  // `D-124`: this fixture used to set `Kind: turn-report` and blank the
  // `Resolution`, leaving `Verified-By` and `Verified-At-Commit` standing and
  // naming no run. **That shape is now itself a failure**, so the fixture builds
  // a VALID report — which is the coupling working: a rule with no fixture to
  // break is a rule nothing holds in place.
  await fixture(results, {
    name: "handoff: a turn-report is excluded from the unresolved count",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, asTurnReport(FREE_RUN)),
    restore,
    shouldPass: true,
    expectDetail: `${base.unresolved} still carry NO resolution; ${base.reports + 1} turn report(s)`,
  });
  // `D-124`, raised as `B-055` — the key the uniqueness control protects was
  // itself optional. Missing and blank are SEPARATE fixtures because they are
  // separate repairs and the check gives them different messages.
  await fixture(results, {
    name: "handoff: a turn-report naming NO run",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, asTurnReport(FREE_RUN).replace(/^- \*\*Run:\*\*.*$\n/m, "")),
    restore,
    expect: "no **Run:** field",
  });
  await fixture(results, {
    name: "handoff: a turn-report whose run is BLANK",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, asTurnReport("")),
    restore,
    expect: "present but BLANK",
  });
  await fixture(results, {
    name: "handoff: a turn-report minting a run the phase record never assigned",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, asTurnReport("LB-S9-99")),
    restore,
    expect: "is not in the run table",
  });
  await fixture(results, {
    name: "handoff: two canonical turn-reports naming one run",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, asTurnReport(TAKEN_RUN)),
    restore,
    expect: "duplicates the canonical turn report",
  });
  // `D-124`, raised as `B-056`. Tested per marker: `D-123` normalized the shape
  // and installed nothing that could detect a regression, so each prohibited
  // field gets its own proof that its return turns the suite red — including
  // when it comes back BLANK, which `field()` cannot see by construction.
  for (const marker of ["Resolution", "Verified-By", "Verified-At-Commit"]) {
    await fixture(results, {
      name: `handoff: a turn-report carrying a blank ${marker}`,
      modulePath: CHECK("handoff-response.mjs"),
      mutate: () =>
        write(ENTRY, asTurnReport(FREE_RUN).replace(/^- \*\*Phase:\*\*/m, `- **${marker}:**\n- **Phase:**`)),
      restore,
      expect: `a turn report carries no **${marker}:**`,
    });
  }
  // The positive control for the set above — `Evidence` is PERMITTED on a
  // report and only its blankness is a defect. Without this the six fixtures
  // prove only that fields can be banned, not that the right ones were.
  await fixture(results, {
    name: "handoff: a turn-report keeps a FILLED Evidence line",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(ENTRY, asTurnReport(FREE_RUN).replace(/^- \*\*Evidence:\*\*.*$/m, "- **Evidence:** the S0 packet")),
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "handoff: a turn-report whose Evidence is blank",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(ENTRY, asTurnReport(FREE_RUN).replace(/^- \*\*Evidence:\*\*.*$/m, "- **Evidence:**")),
    restore,
    expect: "BLANK on a turn report",
  });
  // The positive control for the exclusion. The SAME entry, unresolved, as an
  // ordinary kind — it must land in the count. Without this the fixture above
  // proves only that a number can be made smaller.
  await fixture(results, {
    name: "handoff: the same entry as a finding IS counted unresolved",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(
        ENTRY,
        orig
          .replace(/^- \*\*Kind:\*\*.*$/m, "- **Kind:** finding")
          .replace(/^- \*\*Resolution:\*\*.*$/m, "- **Resolution:**"),
      ),
    restore,
    shouldPass: true,
    expectDetail: `${base.unresolved + 1} still carry NO resolution`,
  });
  await fixture(results, {
    name: "closure: Verified-At-Commit is not hexadecimal",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => write(ENTRY, verified("Lane B", "not-a-sha")),
    restore,
    expect: "is not a commit identifier",
  });
  await fixture(results, {
    name: "closure: a well-formed SHA that does not exist",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => write(ENTRY, verified("Lane B", "deadbeefdead")),
    restore,
    expect: "no such commit in this repository",
  });
  await fixture(results, {
    name: "closure: Verified-By is the answering side",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => write(ENTRY, verified("Acknowledged", "983f058")),
    restore,
    expect: "not an independent verifier",
  });

  // `C-39` — the leading-actor allowlist, proven BOTH ways; Judge-approved as
  // "the 9-accept / 6-reject fixture". ACCEPT: the nine live values `C-39`
  // names, READ from each cited entry at run time and never retyped — so a later
  // edit to any of them fails here instead of being silently tolerated.
  for (const id of ["B-044", "B-058", "B-078", "B-079", "B-080", "B-081", "B-082", "B-083", "B-085"]) {
    const file = readdirSync("docs/handoff").find((f) => f.startsWith(`${id}-`));
    const live = file ? (read(`docs/handoff/${file}`).match(/^- \*\*Verified-By:\*\* *(.*)$/m) || [])[1] : undefined;
    await fixture(results, {
      name: `closure C-39 accept: ${id}'s live Verified-By`,
      modulePath: CHECK("closure-readiness.mjs"),
      mutate: () => {
        if (!live) throw new Error(`${id}: no live Verified-By to read`);
        write(ENTRY, verified(live, "983f058"));
      },
      restore,
      shouldPass: true,
    });
  }

  // REJECT: `C-39`'s must-fail probes verbatim from the register — including
  // "both em-dash disclaimer forms", which the register defines as the initial
  // audit record raised by Lane B "(or Lane C)" — plus the one excluded token the
  // old regex never listed: `Claude Cowork`, the answering side since `D-200`.
  // Each case names the RULE it must trip, so a rejection for the wrong reason is
  // a MISS, not a pass.
  const C39_UNKNOWN = "does not open with a known actor token";
  const C39_ANSWERING = "is the answering side or a receipt state";
  for (const [probe, why] of [
    ["Lane A", C39_ANSWERING],
    ["reviewed by Lane A", C39_UNKNOWN],
    ["verified by Lane A", C39_UNKNOWN],
    ["\u2014 not yet dispositioned; raised by Lane B", C39_UNKNOWN],
    ["\u2014 not yet dispositioned; raised by Lane C", C39_UNKNOWN],
    ["Claude Cowork", C39_ANSWERING],
  ]) {
    await fixture(results, {
      name: `closure C-39 reject: "${probe}"`,
      modulePath: CHECK("closure-readiness.mjs"),
      mutate: () => write(ENTRY, verified(probe, "983f058")),
      restore,
      expect: why,
    });
  }
  await fixture(results, {
    name: "closure: Verified-At-Commit reads pending",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => write(ENTRY, verified("Lane B", "pending — this pass")),
    restore,
    expect: "no **Verified-At-Commit:**",
  });
  await fixture(results, {
    name: "closure: malformed Resolution while NO phase is closed",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => write(ENTRY, orig.replace(/^- \*\*Resolution:\*\*.*$/m, "- **Resolution:** Done")),
    restore,
    expect: "is not one of Verified, Applied",
  });
}

/** `D-102`, `B-013` item 6 — closure gating is phase-scoped, both halves. */
/**
 * `D-102`, `B-013` item 6 — closure gating is phase-scoped, both halves.
 *
 * `B-107`: this used to borrow B-017 (Phase 1) and B-016 (Phase 3) exactly as
 * they stood live, on the assumption that B-017 was Open and B-016 was a
 * live Phase-3 blocker. Both are long since terminal, so the isolation case
 * could no longer manufacture the Phase-3 finding it needed to prove
 * exclusion — reporting `MISS` — and the terminal-entry case could pass
 * without ever observing a transition, because B-017 was already terminal
 * before the fixture mutated it. Every case below now manufactures its own
 * non-terminal state from the real entries' saved bytes (never a live
 * value), and each assertion names the specific entry it is proving
 * something about, not a generic phrase any open Phase-1 entry could satisfy.
 */
export async function phaseScope(results) {
  const orig = read(CLOSURE);
  const p1 = "docs/handoff/B-017-handoff-closure-parser-false-green.md"; // real Phase 1 entry, terminal today
  const p3 = "docs/handoff/B-016-lane-c-required-check-transition-defects.md"; // real Phase 3 entry, terminal today
  const blocker = "docs/handoff/B-999-fixture-phase-scope-blocker.md"; // synthetic-only; never a real ID
  const p1Orig = read(p1);
  const p3Orig = read(p3);
  const restore = () => {
    write(CLOSURE, orig);
    write(p1, p1Orig);
    write(p3, p3Orig);
    if (existsSync(blocker)) rmSync(blocker);
  };

  // Close Phase 1 by filling its `Closed` cell.
  const closePhase1 = (text) => {
    const lines = text.split("\n");
    const i = lines.findIndex((l) => /^\|\s*\*\*A\*\*\s*\|/.test(l) && /1 — Orchestration/.test(l));
    if (i < 0) throw new Error("Phase 1 row not found");
    const cells = lines[i].split("|");
    const header = lines.find((l) => /^\|\s*Lane\s*\|/.test(l));
    const names = header.split("|").map((c) => c.replace(/\*/g, "").trim().toLowerCase());
    const iClosed = names.findIndex((c) => c.startsWith("closed"));
    if (iClosed < 0) throw new Error("Closed column not found");
    cells[iClosed] = " 2026-08-24 ";
    lines[i] = cells.join("|");
    return lines.join("\n");
  };

  // Manufacture a non-terminal control from a real entry's own saved bytes:
  // drop the `Resolution:` line entirely, which is exactly the `!resolution`
  // shape `closure-readiness.mjs` names by PATH in its own finding — so
  // asserting on the entry's ID is asserting on the manufactured state, not
  // on whichever real entries happen to be open the day this fixture runs.
  const stripResolution = (text) => text.replace(/^- \*\*Resolution:\*\*.*\n/m, "");

  const blockerText = [
    "# B-999 — fixture-only synthetic Phase 1 blocker",
    "",
    "- **Raised:** fixture",
    "- **Kind:** finding",
    "- **Phase:** 1",
    "- **Status:** Open",
    "- **Lane A:**",
    "",
    "Synthetic entry, created and removed by `phaseScope()` in `scripts/fixtures/suites.mjs` (`B-107`).",
    "It exists only so \"the gate stays live for other Phase 1 entries\" does not depend on which real",
    "handoff entries happen to be open when this fixture runs.",
    "",
  ].join("\n");

  await fixture(results, {
    name: "phase scope: an OPEN Phase 1 entry fails Phase 1 closure",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => {
      write(CLOSURE, closePhase1(orig));
      write(p1, stripResolution(p1Orig));
    },
    restore,
    expect: "B-017",
  });

  // The other half: a Phase 3 entry must NOT fail Phase 1's boundary. Both
  // controls are manufactured non-terminal so the finding can only come from
  // the phase-scoping logic itself, never from incidental live state.
  {
    write(CLOSURE, closePhase1(orig));
    write(p1, stripResolution(p1Orig));
    write(p3, stripResolution(p3Orig));
    try {
      const mod = await import(`${CHECK("closure-readiness.mjs")}?t=${Date.now()}`);
      const out = mod.run();
      const leaked = out.findings.some((f) => f.includes("B-016"));
      const gated = out.findings.some((f) => f.includes("B-017"));
      results.push({
        name: "phase scope: an OPEN Phase 3 entry does NOT fail Phase 1 closure",
        ok: !leaked && gated,
        detail: leaked ? "a Phase 3 entry failed Phase 1's boundary" : gated ? "scoped correctly" : "the gate did not fire at all — it may be disabled rather than scoped",
      });
    } finally {
      restore();
    }
  }

  // Making the entry terminal must silence the gate FOR THAT ENTRY. A
  // separately manufactured Phase 1 blocker (never B-017 itself) proves the
  // gate has not simply gone silent for everyone — the claim this fixture
  // makes is narrow: B-017 specifically stops being named, nothing broader.
  {
    write(CLOSURE, closePhase1(orig));
    write(p1, stripResolution(p1Orig).replace(/^(- \*\*Status:\*\*.*)$/m, "$1\n- **Resolution:** Withdrawn"));
    write(blocker, blockerText);
    try {
      const mod = await import(`${CHECK("closure-readiness.mjs")}?t=${Date.now()}`);
      const out = mod.run();
      const stillNamed = out.findings.some((f) => f.includes("B-017"));
      const otherBlockerNamed = out.findings.some((f) => f.includes("B-999"));
      results.push({
        name: "phase scope: a terminal Phase 1 entry stops blocking",
        ok: !stillNamed && otherBlockerNamed,
        detail: stillNamed
          ? "B-017 is terminal and the gate still names it"
          : otherBlockerNamed
            ? "B-017 silenced while the manufactured B-999 blocker keeps the gate live"
            : "the gate went silent entirely — that is a disabled gate, not a satisfied one",
      });
    } finally {
      restore();
    }
  }
}

/** `D-102`, raised as `B-014` and `B-018` — exactly one propagation runbook. */
export async function syncDocs(results) {
  const canon = read(CANON);
  const dupDir = ".agents/skills/sync-docs";
  let undoDup;

  await fixture(results, {
    name: "sync-docs: the live repository, unmutated",
    modulePath: CHECK("sync-docs-uniqueness.mjs"),
    mutate: () => {},
    restore: () => {},
    shouldPass: true,
  });
  await fixture(results, {
    name: "sync-docs: an UNTRACKED duplicate runbook",
    modulePath: CHECK("sync-docs-uniqueness.mjs"),
    // `D-396`: baseline restore. The old file-only restore removed SKILL.md and left
    // `.agents/skills/sync-docs/` behind on every run (`GR-012`, `GR-013`).
    mutate: () => {
      undoDup = snapshot([".agents", ".agents/skills", dupDir, `${dupDir}/SKILL.md`]);
      mkdirSync(dupDir, { recursive: true });
      write(`${dupDir}/SKILL.md`, "# duplicate\nAGENTS.md, AGENTS.md, graphify.md\n");
    },
    restore: () => undoDup?.(),
    expect: "duplicate sync-docs procedure",
  });
  await fixture(results, {
    name: "sync-docs: the canonical runbook deleted from disk",
    modulePath: CHECK("sync-docs-uniqueness.mjs"),
    mutate: () => rmSync(CANON, { force: true }),
    restore: () => write(CANON, canon),
    expect: "does not exist",
  });
  await fixture(results, {
    name: "sync-docs: the canonical triple omits CLAUDE.md",
    modulePath: CHECK("sync-docs-uniqueness.mjs"),
    mutate: () => write(CANON, canon.replace(/CLAUDE\.md/g, "AGENTS.md")),
    restore: () => write(CANON, canon),
    expect: "omits `CLAUDE.md`",
  });
}

/** `D-103` — exactly one lane is `Active`. */
/**
 * `D-103`/`D-108` — the lane lock as a state machine.
 *
 * LANE-AGNOSTIC BY CONSTRUCTION (`G91`, `D-117`). Every mutation below used to
 * name a lane letter, which silently assumed Lane A held the lock. **The first
 * time the lock moved, three of these fixtures would have stopped testing what
 * their names claim** — one would have produced a single `Active` instead of
 * two, and two would have fired a different finding than the one asserted.
 *
 * That is `D-106`'s lesson repeating: *retarget at structure, not at a live
 * value.* A fixture suite that only works while one particular lane is `Active`
 * is a suite that breaks on **the exact event it exists to protect** — the
 * boundary. The suite now reads which lane holds the lock and mutates by role.
 */
export async function laneState(results) {
  const orig = read(CLOSURE);
  const restore = () => write(CLOSURE, orig);

  // Replace a lane row's STATE cell, leaving Phase and every trailing column
  // untouched. Anchored on the lane letter, so no phase label is hard-coded.
  const row = (L) => new RegExp(`^\\| \\*\\*${L}\\*\\* \\|([^|]*)\\|([^|]*)\\|`, "m");
  const setState = (text, L, state) =>
    text.replace(row(L), (_m, phase) => `| **${L}** | ${phase.trim()} | ${state} |`);
  const stateOf = (L) => (row(L).exec(orig) ?? [])[2] ?? "";

  const LANES = ["A", "B", "C"];
  const active = LANES.find((L) => /`Active`/.test(stateOf(L)));
  // Between turns there is no `Active` lane and these fixtures have no role to
  // mutate. Saying so beats emitting confident nonsense.
  if (!active) {
    results.push({
      name: "lane-state: suite requires a turn in progress",
      ok: false,
      detail: "no lane is `Active` in the live register — the role-based mutations have no subject",
    });
    return;
  }
  const others = LANES.filter((L) => L !== active);

  await fixture(results, {
    name: "lane-state: the live register, unmutated",
    modulePath: CHECK("lane-state.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: `lane-state: TWO lanes are Active (${active} + ${others[0]})`,
    modulePath: CHECK("lane-state.mjs"),
    mutate: () => write(CLOSURE, setState(orig, others[0], "**`Active`**")),
    restore,
    expect: "lanes are `Active`",
  });
  // `D-156` inverted three of these against `D-108` (`G110`). Kept as fixtures
  // rather than deleted: the pairs below are the proof the inversion took
  // effect, and a deleted negative test leaves no evidence either way.
  // The third lane is set `Blocked` explicitly rather than inherited: when the
  // live register already nominates it (`D-296` nominated C), inheriting its
  // state made this "one Eligible" case two, and the fixture tested nothing.
  await fixture(results, {
    name: `lane-state: ONE Eligible beside Active is the nomination (${others[0]} offered while ${active} runs)`,
    modulePath: CHECK("lane-state.mjs"),
    mutate: () =>
      write(
        CLOSURE,
        setState(
          setState(orig, others[0], "**`Eligible`**"),
          others[1],
          `**\`Blocked\`** on the Lane ${active} run`,
        ),
      ),
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: `lane-state: TWO lanes are Eligible (${others[0]} + ${others[1]})`,
    modulePath: CHECK("lane-state.mjs"),
    mutate: () =>
      write(
        CLOSURE,
        others.reduce((t, L) => setState(t, L, "**`Eligible`**"), orig),
      ),
    restore,
    expect: "lanes are `Eligible`",
  });
  await fixture(results, {
    name: "lane-state: NO lane is Active — every lane Eligible",
    modulePath: CHECK("lane-state.mjs"),
    mutate: () =>
      write(
        CLOSURE,
        LANES.reduce((t, L) => setState(t, L, "**`Eligible`**"), orig),
      ),
    restore,
    expect: "NO lane is `Active`",
  });
  await fixture(results, {
    name: `lane-state: NO lane is Active — ${active} steps out with others Blocked`,
    modulePath: CHECK("lane-state.mjs"),
    mutate: () =>
      write(
        CLOSURE,
        others.reduce(
          (t, L) => setState(t, L, `**\`Blocked\`** on the Lane ${active} run`),
          setState(orig, active, "**`Eligible`**"),
        ),
      ),
    restore,
    expect: "NO lane is `Active`",
  });
  await fixture(results, {
    name: `lane-state: ${others[1]} carries a state outside the four`,
    modulePath: CHECK("lane-state.mjs"),
    mutate: () => write(CLOSURE, setState(orig, others[1], "**`Paused`**")),
    restore,
    expect: "no recognised state",
  });
  await fixture(results, {
    name: `lane-state: ${others[1]} is Blocked naming nothing it is blocked on`,
    modulePath: CHECK("lane-state.mjs"),
    mutate: () => write(CLOSURE, setState(orig, others[1], "**`Blocked`**")),
    restore,
    expect: "names nothing it is blocked on",
  });
}

export async function channelDocs(results) {
  const r0 = read(README);
  const t0 = read(TEMPLATE);
  const restore = () => { write(README, r0); write(TEMPLATE, t0); };

  await fixture(results, {
    name: "channel-docs: the live documents, unmutated",
    modulePath: CHECK("channel-docs.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "channel-docs: README drops a resolution the check implements",
    modulePath: CHECK("channel-docs.mjs"),
    mutate: () => write(README, r0.replace(/\bApplied\b/g, "Landed")),
    restore,
    expect: "does not name the `Applied` resolution",
  });
  await fixture(results, {
    name: "channel-docs: template drops a resolution the check implements",
    modulePath: CHECK("channel-docs.mjs"),
    mutate: () => write(TEMPLATE, t0.replace(/\bWithdrawn\b/g, "Retracted")),
    restore,
    expect: "does not offer the `Withdrawn` resolution",
  });
  await fixture(results, {
    name: "channel-docs: template declares a field no check reads",
    modulePath: CHECK("channel-docs.mjs"),
    mutate: () => write(TEMPLATE, t0.replace("- **Evidence:**", "- **Provenance:**\n- **Evidence:**")),
    restore,
    expect: "declares **Provenance:** and no check reads it",
  });
  await fixture(results, {
    name: "channel-docs: template drops a field the checks read",
    modulePath: CHECK("channel-docs.mjs"),
    mutate: () => write(TEMPLATE, t0.replace(/^- \*\*Phase:\*\*.*$/m, "")),
    restore,
    expect: "a check reads **Phase:** and the template does not declare it",
  });
  await fixture(results, {
    name: "channel-docs: a prose tally returns",
    modulePath: CHECK("channel-docs.mjs"),
    mutate: () => write(README, r0.replace("The dispositions are", "There are three dispositions:")),
    restore,
    expect: "is a restated count",
  });
}

/**
 * `D-227` — the retired Cowork/Code tool-crossing classifier stays retired.
 *
 * `classify()` is a pure function of a path list; no file mutation or restore
 * is needed. The positive control proves ordinary single-lane and
 * multi-lane behaviour is unaffected; the negative-shaped cases prove the
 * specific regression this suite exists to catch: a `docs/` + `scripts/`
 * change — the exact shape the removed `A_SUB` classifier used to flag as an
 * "A-cowork + A-code" surface crossing — must classify as Lane A only, with
 * no sub-classification signal anywhere in the returned shape.
 */
export async function laneBoundaryToolCrossing(results) {
  const cases = [
    {
      name: "lane-boundary: docs/ only classifies as Lane A (positive control)",
      files: ["docs/Modular_PRD.md"],
      check: (r) => r.byLane.size === 1 && r.byLane.has("A"),
      detail: (r) => `byLane=${[...r.byLane.keys()].join(",")}`,
    },
    {
      name: "lane-boundary: app/ only classifies as Lane B (positive control)",
      files: ["app/page.tsx"],
      check: (r) => r.byLane.size === 1 && r.byLane.has("B"),
      detail: (r) => `byLane=${[...r.byLane.keys()].join(",")}`,
    },
    {
      name: "lane-boundary: docs/ + app/ still reports an A+B lane crossing",
      files: ["docs/Modular_PRD.md", "app/page.tsx"],
      check: (r) => r.byLane.size === 2 && r.byLane.has("A") && r.byLane.has("B"),
      detail: (r) => `byLane=${[...r.byLane.keys()].sort().join("+")}`,
    },
    {
      name: "lane-boundary: docs/ + scripts/ — the former A-cowork+A-code shape — is Lane A only, no sub-classification",
      files: ["docs/Modular_PRD.md", "scripts/check-consistency.mjs"],
      check: (r) => r.byLane.size === 1 && r.byLane.has("A") && !("bySub" in r),
      detail: (r) => `byLane=${[...r.byLane.keys()].join(",")}, bySub present=${"bySub" in r}`,
    },
    {
      name: "lane-boundary: .agents/rules/graphify.md + docs/graph-fragments/*.json — the former exact-file exceptions — carry no sub-classification either",
      files: [".agents/rules/graphify.md", "docs/graph-fragments/frag131.json"],
      check: (r) => r.byLane.size === 1 && r.byLane.has("A") && !("bySub" in r),
      detail: (r) => `byLane=${[...r.byLane.keys()].join(",")}, bySub present=${"bySub" in r}`,
    },
  ];

  for (const c of cases) {
    const r = classify(c.files);
    const ok = c.check(r);
    results.push({ name: c.name, ok, detail: c.detail(r) });
  }
}

/**
 * `D-231` — the shared governed-intent exclusion matcher, and `docs-drift`'s
 * use of it, per `docs/handoff/B-102`'s four named cases. `classifyChangedPaths`
 * is a pure function of a path list, exactly like `classify()` above, so these
 * cases need no git commits, file mutation or restore.
 */
export async function governedIntentExclusion(results) {
  const cases = [
    {
      name: "governed-intent: a handoff-only advance is excluded-only (passes)",
      paths: ["docs/handoff/B-999-example.md"],
      check: (r) => r.excludedOnly === true && r.governed.length === 0,
      detail: (r) => `excludedOnly=${r.excludedOnly}, governed=${JSON.stringify(r.governed)}`,
    },
    {
      name: "governed-intent: graphify scratch output is also excluded",
      paths: ["docs/.graphify/GRAPH_REPORT.md"],
      check: (r) => r.excludedOnly === true && r.governed.length === 0,
      detail: (r) => `excludedOnly=${r.excludedOnly}, governed=${JSON.stringify(r.governed)}`,
    },
    {
      name: "governed-intent: a governed-doc advance is NOT excluded-only (fails)",
      paths: ["docs/Modular_PRD.md"],
      check: (r) => r.excludedOnly === false && r.governed.length === 1,
      detail: (r) => `excludedOnly=${r.excludedOnly}, governed=${JSON.stringify(r.governed)}`,
    },
    {
      name: "governed-intent: a mixed handoff+governed advance is NOT excluded-only (fails)",
      paths: ["docs/handoff/B-999-example.md", "docs/Modular_PRD.md"],
      check: (r) => r.excludedOnly === false && r.governed.length === 1 && r.governed[0] === "docs/Modular_PRD.md",
      detail: (r) => `excludedOnly=${r.excludedOnly}, governed=${JSON.stringify(r.governed)}`,
    },
    {
      name: "governed-intent: no changed paths at all is excluded-only (the matching-analysis case passes)",
      paths: [],
      check: (r) => r.excludedOnly === true && r.governed.length === 0,
      detail: (r) => `excludedOnly=${r.excludedOnly}, governed=${JSON.stringify(r.governed)}`,
    },
  ];

  for (const c of cases) {
    const r = classifyChangedPaths(c.paths);
    const ok = c.check(r);
    results.push({ name: c.name, ok, detail: c.detail(r) });
  }
}

/**
 * `B-109` — `docs-drift`'s range lookup passes Git arguments as an array,
 * never shell text. An injected mock executor records exactly what it was
 * called with, proving the argument SHAPE without spawning a real process —
 * and a real process is the wrong tool anyway: a shell-metacharacter value
 * cannot exist as an actual Git object to diff against, so the only way to
 * prove it is passed through inert is to intercept the call itself.
 */
export async function docsDriftArgumentSafety(results) {
  const cases = [
    {
      name: "docs-drift: getChangedPaths calls git with an argument array, not a shell string",
      analyzed: "abc1234",
      head: "def5678",
      mockOutput: "docs/handoff/B-999.md\n",
      check: (calls, out) =>
        calls.length === 1 &&
        calls[0].cmd === "git" &&
        Array.isArray(calls[0].args) &&
        calls[0].args.join(" ") === "diff --name-only abc1234 def5678" &&
        JSON.stringify(out) === JSON.stringify(["docs/handoff/B-999.md"]),
    },
    {
      name: "docs-drift: a shell-metacharacter analyzed value is passed as ONE inert argument",
      analyzed: "$(rm -rf /); echo pwned",
      head: "def5678",
      mockOutput: "",
      check: (calls) =>
        calls.length === 1 &&
        calls[0].args.length === 4 &&
        calls[0].args[2] === "$(rm -rf /); echo pwned",
    },
    {
      name: "docs-drift: a real unreachable-commit failure still propagates (fail-closed, not swallowed here)",
      analyzed: "0000000",
      head: "def5678",
      mockThrows: true,
      check: (calls, out, threw) => threw && calls.length === 1,
    },
  ];

  for (const c of cases) {
    const calls = [];
    const mockExec = (cmd, args, opts) => {
      calls.push({ cmd, args, opts });
      if (c.mockThrows) throw new Error("simulated: unknown revision");
      return c.mockOutput;
    };
    let out;
    let threw = false;
    try {
      out = getChangedPaths(c.analyzed, c.head, mockExec);
    } catch {
      threw = true;
    }
    const ok = c.check(calls, out, threw);
    results.push({
      name: c.name,
      ok,
      detail: ok ? "argument array confirmed" : `calls=${JSON.stringify(calls)}, threw=${threw}`,
    });
  }
}

/** `D-105` — the crossing declaration must be what git parses as a trailer. */
export async function laneGate(results) {
  const CI = ".github/workflows/ci.yml";
  const CFG = "docs/CONFIG_LOG.md";
  const ci0 = read(CI);
  const cfg0 = read(CFG);
  // `D-396`: in a git worktree `.git` is a pointer FILE, so the scratch folder is resolved
  // through git and restored to its baseline instead of being deleted recursively.
  const gitDir = execFileSync("git", ["rev-parse", "--absolute-git-dir"], { encoding: "utf8" }).trim();
  const msgDir = join(gitDir, "lane-gate-fixture");
  const msgPath = join(msgDir, "msg");
  let undoMsg;

  const setup = () => {
    undoMsg = snapshot([msgDir, msgPath], { roots: [gitDir] });
    mkdirSync(msgDir, { recursive: true });
    write(CI, `${ci0}\n# fixture\n`);
    write(CFG, `${cfg0}\n<!-- fixture -->\n`);
    execFileSync("git", ["add", CI, CFG]);
  };
  const teardown = () => {
    try { execFileSync("git", ["restore", "--staged", CI, CFG]); } catch { /* nothing staged */ }
    write(CI, ci0);
    write(CFG, cfg0);
    undoMsg?.();
  };

  const cases = [
    {
      name: "lane-gate: declaration IN the trailer block",
      msg: "docs: thing\n\nbody\n\nLane-Crossing: authorised\nCo-Authored-By: X <x@y>\n",
      expectCode: 0,
      expectText: "",
    },
    {
      name: "lane-gate: declaration separated by a blank line — the `d6d406a` shape",
      msg: "docs: thing\n\nbody\n\nLane-Crossing: authorised\n\nCo-Authored-By: X <x@y>\n",
      expectCode: 1,
      expectText: "NOT in the trailer block",
    },
    {
      name: "lane-gate: no declaration at all",
      msg: "docs: thing\n\nbody\n",
      expectCode: 1,
      expectText: "spans lanes",
    },
  ];

  try {
    setup();
    for (const c of cases) {
      write(msgPath, c.msg);
      let code = 0;
      let out = "";
      try {
        out = execFileSync(process.execPath, ["scripts/lane-gate.mjs", msgPath], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
      } catch (e) {
        code = e.status ?? 1;
        out = `${e.stdout ?? ""}${e.stderr ?? ""}`;
      }
      const codeOk = code === c.expectCode;
      const textOk = !c.expectText || out.includes(c.expectText);
      results.push({
        name: c.name,
        ok: codeOk && textOk,
        detail: codeOk ? (textOk ? `exit ${code}, message names it` : `exit ${code} but message did not name "${c.expectText}"`) : `exit ${code}, expected ${c.expectCode}`,
      });
    }
  } finally {
    teardown();
  }
}

/**
 * `C-17` / `D-95` — `CONFIG_LOG.md` ↔ `lib/config/`, both directions.
 *
 * **`D-106` claimed `G80` closed and left this check with no fixture at all** —
 * along with `C-19` below. `B-007` and `B-010` cite exactly these two as their
 * negative-test evidence, so **two of the fourteen claims `D-106` set out to
 * back were still unbacked when it recorded the gap as closed.** Raised by Lane
 * B as `B-024` and `B-025`, and they are right (`D-107`).
 */
export async function configCoupling(results) {
  const LOG = "docs/CONFIG_LOG.md";
  const BUILD = "lib/config/build-config.ts";
  const log0 = read(LOG);
  const build0 = read(BUILD);
  const restore = () => { write(LOG, log0); write(BUILD, build0); };

  await fixture(results, {
    name: "config-coupling: the live pair, unmutated",
    modulePath: CHECK("config-coupling.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });

  // The direction `C-17` was opened for: a published value nobody implemented.
  // The pre-existing test could not fail here, which is why `C-17` exists.
  await fixture(results, {
    name: "config-coupling: an authoritative row with no declaration",
    modulePath: CHECK("config-coupling.mjs"),
    mutate: () =>
      write(LOG, log0.replace(/^\| `SUCCESS_ARTICLES_LOGGED_MIN`/m, "| `FIXTURE_UNIMPLEMENTED_VALUE` | 1 | fixture | — | No |\n| `SUCCESS_ARTICLES_LOGGED_MIN`")),
    restore,
    expect: "FIXTURE_UNIMPLEMENTED_VALUE",
  });

  // And the inverse, which a one-way check would license.
  await fixture(results, {
    name: "config-coupling: a declaration with no authoritative row",
    modulePath: CHECK("config-coupling.mjs"),
    mutate: () => write(BUILD, `${build0}\nexport const FIXTURE_UNDOCUMENTED_VALUE = 1;\n`),
    restore,
    expect: "FIXTURE_UNDOCUMENTED_VALUE",
  });

  // `D-94`'s rule: a derived view must NOT be required to have a declaration.
  // Without this the check would push Lane B into storing two sources of truth.
  await fixture(results, {
    name: "config-coupling: a §7.2 derived view needs no declaration",
    modulePath: CHECK("config-coupling.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });
}

/**
 * `C-19` / `D-95` — `Reopens-Phase:` cannot name a phase that never closed.
 *
 * The other claim `D-106` left unbacked (`B-025`). Reopening presupposes a
 * closure, and **no phase has ever closed**, so every use is currently an
 * error — which is exactly why the check is not vacuous.
 */
export async function reopensPhase(results) {
  const orig = read(ENTRY);
  const restore = () => write(ENTRY, orig);
  const withField = (v) => orig.replace(/^(- \*\*Status:\*\*.*)$/m, `$1\n- **Reopens-Phase:** ${v}`);

  await fixture(results, {
    name: "C-19: the live entries carry no Reopens-Phase",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "C-19: Reopens-Phase names a phase that never closed",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, withField("1")),
    restore,
    expect: "has never closed",
  });
  await fixture(results, {
    name: "C-19: Reopens-Phase names no phase at all",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, withField("soon")),
    restore,
    expect: "names no phase number",
  });
  await fixture(results, {
    name: "C-19: Reopens-Phase names a phase not in the register",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, withField("9")),
    restore,
    expect: "no such phase in the register",
  });
}

/**
 * `G98`, `D-124` (raised as `B-054`) — the tier sweep's fallback.
 *
 * The sweep required "at least one ID from the row's Item cell appears in the
 * mapped document". Item cells usually name an ENTRY or a CONDITION, not the
 * decision — so a condition already mentioned in the target file from an
 * earlier pass satisfied a claim about a NEW edit. `D-123` went green on a
 * Phase-closure propagation it never performed.
 */
const REGISTER = "docs/v1/V1-DECISION-REGISTER.md";

// `G114`, found while drafting and negative-testing `D-252`'s own tier table
// and CLOSED in the same pass, not allowlisted: `tier-sweep.mjs` only ever
// parsed the `Item | <tier columns>` shape. 66 of the register's
// applicability tables use `Tier | Disposition`/`Applicability` instead —
// rows ARE tiers — and were never read at all. Extending the parser surfaced
// nine findings (`D-210`/`D-211`, `D-213`, `D-228`, `D-232`/`D-233`, `D-235`,
// `D-249`/`D-250`), each individually reviewed and corrected — a missing
// citation added where the content already lived, or the claim corrected to
// point at the decision that actually owns it. None were suppressed, so the
// positive control below is the plain live register, no neutralization.
export async function tierSweep(results) {
  const orig = read(CLOSURE);
  const restore = () => write(CLOSURE, orig);
  const origReg = read(REGISTER);
  const restoreReg = () => write(REGISTER, origReg);

  await fixture(results, {
    name: "tier-sweep: the live register, unmutated",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => {},
    restore,
    shouldPass: true,
  });
  // Proves the shape-2 branch is actually reached: a `Tier | Disposition`
  // table whose ✅ claim for `V1-BUILD-SPEC.md` cites an ID absent from it.
  // Before this fix, this table shape was invisible to the check and this
  // fixture would have found nothing to fail on.
  await fixture(results, {
    name: "tier-sweep: Tier | Disposition shape now parsed (shape 2)",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => {
      const table =
        "\n## 5.99z `D-999` — fixture-only probe\n\n| Tier | Disposition |\n|---|---|\n| **Build spec** | ✅ `G00` nowhere real |\n";
      write(REGISTER, origReg + table);
    },
    restore: restoreReg,
    expect: 'marked ✅ for "**Build spec**" but absent',
  });
  // The other shape-2 branch: a tier row naming something with neither a
  // known synonym nor a resolvable repository path stays a hard "unmapped"
  // finding rather than silently passing.
  await fixture(results, {
    name: "tier-sweep: Tier | Applicability unmapped label still flagged (shape 2)",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => {
      const table =
        "\n## 5.99y `D-998` — fixture-only probe\n\n| Tier | Applicability |\n|---|---|\n| Nonexistent Tier `G00` | ✅ nowhere real |\n";
      write(REGISTER, origReg + table);
    },
    restore: restoreReg,
    expect: "is not mapped to a document",
  });
  // `preferSection` regression (`D-210`/`D-211`'s exact shape): a `Tier |
  // Disposition` row's free-prose disposition cell can mention an UNRELATED
  // decision in passing ("the file `D-999` failed to open"). Before this
  // correction the ID-scrape picked that mention over the section's own
  // decision (`D-998` here) and checked the wrong, absent ID — this fixture
  // proves the section's own decision is required, not the incidental one.
  await fixture(results, {
    name: "tier-sweep: Tier | Disposition prefers its own section's decision over an incidental ID (preferSection)",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => {
      const table =
        "\n## 5.99x `D-998` — fixture-only probe\n\n| Tier | Disposition |\n|---|---|\n| **Build spec** | ✅ the file `D-999` failed to open |\n";
      write(REGISTER, origReg + table);
    },
    restore: restoreReg,
    expect: 'D-998 marked ✅ for "**Build spec**" but absent',
  });
  // Range-citation regression (`D-248`/`D-249`/`D-250`'s exact shape): the
  // TARGET file can cite a decision as part of a range (`` `D-996`–`D-998` ``)
  // rather than spelling out every member. Before `bodyContainsId`'s range
  // check, `D-997` — never spelled out literally, only inside the range —
  // read as absent even though the citation genuinely reached the file.
  const buildSpecOrigForRange = read("docs/v1/V1-BUILD-SPEC.md");
  await fixture(results, {
    name: "tier-sweep: a decision cited only as part of a range is not treated as absent",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => {
      write("docs/v1/V1-BUILD-SPEC.md", buildSpecOrigForRange + "\nFixture-only range probe (`D-996`–`D-998`).\n");
      const table =
        "\n## 5.99w `D-997` — fixture-only probe\n\n| Tier | Disposition |\n|---|---|\n| **Build spec** | ✅ covered by the range above |\n";
      write(REGISTER, origReg + table);
    },
    restore: () => {
      write("docs/v1/V1-BUILD-SPEC.md", buildSpecOrigForRange);
      restoreReg();
    },
    shouldPass: true,
  });
  // The `B-054` shape exactly: the decision's own citation is removed from the
  // TARGET tier's own file (`D-124` mapped to "Phase closure" is
  // `V1-PHASE-CLOSURE.md`, not this file) while the register row still claims
  // ✅ for it — which is what used to be rescued by any other ID in the cell.
  await fixture(results, {
    name: "tier-sweep: a claimed tier edit whose decision never landed there",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => write(CLOSURE, orig.replace(/D-124/g, "D-000")),
    restore,
    expect: "marked ✅ for",
  });
  // `D-125`'s critic pass backtested `sectionDecision` against all 74 live rows
  // that depend on it — zero mismatches — but zero of those rows exercise the
  // OTHER branch: a row appearing before any decision heading has been seen at
  // all, where `sectionDecision` is still `null` and the check must fall back
  // to the pre-`G98` behavior (any ID in the cell) rather than crash or silently
  // pass. Constructed because no live row currently exercises it — the backtest
  // proved the covered path correct; this proves the UNcovered path degrades
  // safely rather than being untested by omission.
  //
  // First attempt used the "Register" column, whose tier maps to `files: []` —
  // and `checked` only increments INSIDE the loop over `tier.files`, so that
  // column can never be counted at all regardless of the fallback. Caught by
  // this very fixture MISSing on its first run: `189` stayed `189`. Rebuilt
  // against "Build spec", a tier with a real target file, using `G00` —
  // confirmed absent from it — so the fallback path is provably REACHED and
  // EVALUATED: a finding proves that far more directly than a count would.
  await fixture(results, {
    name: "tier-sweep: a checkmarked row before any decision heading exists",
    modulePath: CHECK("tier-sweep.mjs"),
    mutate: () => {
      const table =
        "\n| Item | Build spec |\n|---|---|\n| pre-heading probe (`G00`) | ✅ nowhere real |\n";
      write(REGISTER, table + origReg);
    },
    restore: restoreReg,
    expect: "marked ✅ for",
  });
  // `D-479` item 6 routing of the twenty-one dated `V1-SM05.md` tier claims (Stop 3
  // prerequisite). Each fixture writes its own packet state and restores it, so the suite
  // proves the same behaviour on a commit before the move and on a commit after it.
  const SM05P = "docs/v1/work-packets/V1/V1-SM05.md";
  const SM07P = "docs/v1/work-packets/V1/V1-SM07.md";
  const SM06P = "docs/v1/work-packets/V1/V1-SM06.md";
  const H05_CORE = "# Work packet — `V1` / `V1-SM05` (`MMF-V1-CORE`)";
  const H05_PIPE = "# Work packet — `V1` / `V1-SM05` (`MMF-V1-PIPELINE`)";
  const H07_CORE = "# Work packet — `V1` / `V1-SM07` (`MMF-V1-CORE`)";
  const o05 = existsSync(SM05P) ? read(SM05P) : null;
  const o07 = existsSync(SM07P) ? read(SM07P) : null;
  const o06 = read(SM06P);
  // The FR-15 packet body, wherever it lives in this commit (without its heading line).
  const fr15 = o07 !== null && o07.startsWith(H07_CORE) ? o07 : o05;
  const fr15Body = fr15.slice(fr15.indexOf("\n"));
  const pre = { s05: H05_CORE + fr15Body, s07: null };
  const post = { s05: H05_PIPE + "\n\nFixture-only new packet.\n", s07: H07_CORE + fr15Body };
  const put = (p, v) => (v === null ? existsSync(p) && rmSync(p) : write(p, v));
  const probe = (id, label) =>
    `\n## 5.99v \`${id}\` — fixture-only probe\n\n| Tier | Disposition |\n|---|---|\n| **${label}** | ✅ fixture-only claim |\n`;
  const reslot = (name, { state, s06, table, expect, shouldPass = false }) =>
    fixture(results, {
      name,
      modulePath: CHECK("tier-sweep.mjs"),
      mutate: () => {
        put(SM05P, state.s05);
        put(SM07P, state.s07);
        if (s06 !== undefined) write(SM06P, s06);
        write(REGISTER, origReg + (table ?? ""));
      },
      restore: () => {
        put(SM05P, o05);
        put(SM07P, o07);
        write(SM06P, o06);
        restoreReg();
      },
      expect,
      shouldPass,
    });
  const SM05_LABEL = "`docs/v1/work-packets/V1/V1-SM05.md`";
  await reslot("tier-sweep re-slot: before the move, a routed claim is checked against the original V1-SM05.md", {
    state: pre, table: probe("D-253", SM05_LABEL), shouldPass: true,
  });
  await reslot("tier-sweep re-slot: after the move, a routed claim is checked against V1-SM07.md", {
    state: post, table: probe("D-253", SM05_LABEL), shouldPass: true,
  });
  await reslot("tier-sweep re-slot: after the move, a routed claim missing from V1-SM07.md fails", {
    state: { s05: post.s05, s07: post.s07.split("D-253").join("D-2X3") },
    expect: 'D-253 marked ✅ for "**`docs/v1/work-packets/V1/V1-SM05.md`**" but absent from docs/v1/work-packets/V1/V1-SM07.md',
  });
  await reslot("tier-sweep re-slot: new packet present but V1-SM07.md missing fails closed", {
    state: { s05: post.s05, s07: null },
    expect: "D-479 re-slot state inconsistent",
  });
  await reslot("tier-sweep re-slot: a current claim stays on the new V1-SM05.md", {
    state: post, table: probe("D-999", SM05_LABEL),
    expect: 'D-999 marked ✅ for "**`docs/v1/work-packets/V1/V1-SM05.md`**" but absent from docs/v1/work-packets/V1/V1-SM05.md',
  });
  await reslot("tier-sweep re-slot: a pre-D-479 claim outside the twenty-one is not routed", {
    state: post,
    table: probe("D-252", SM05_LABEL),
    expect: 'D-252 marked ✅ for "**`docs/v1/work-packets/V1/V1-SM05.md`**" but absent from docs/v1/work-packets/V1/V1-SM05.md',
  });
  // Masking: a current citation in the new packet must not satisfy a historical claim
  // whose evidence is missing from the moved packet.
  for (const id of ["D-255", "D-383"]) {
    await reslot(`tier-sweep re-slot: a ${id} citation in the new V1-SM05.md does not mask its absence from V1-SM07.md`, {
      state: { s05: H05_PIPE + `\n\nFixture-only new packet citing \`${id}\` for its current scope.\n`, s07: post.s07.split(id).join(id.replace(/\d$/, "X")) },
      table: probe(id, SM05_LABEL),
      expect: `${id} marked ✅ for "**\`docs/v1/work-packets/V1/V1-SM05.md\`**" but absent from docs/v1/work-packets/V1/V1-SM07.md`,
    });
  }
  await reslot("tier-sweep re-slot: a two-target routed row still checks its other target", {
    state: post, s06: o06.split("D-251").join("D-2X1"),
    expect: "but absent from docs/v1/work-packets/V1/V1-SM06.md",
  });
}

const RETENTION_CHK = "scripts/checks/retention-policy-coupling.mjs";
const ALPHA = "docs/governance/alpha-portfolio-business-continuity-implementation-plan.md";
const BUSINESS_CASE = "docs/source/business-case.md";
const BLUEPRINT = "docs/source/blueprint.md";
const MODULAR_PRD = "docs/Modular_PRD.md";

/** `D-134` — `RET-EDITORIAL` coupled across the four tiers that cite it. */
export async function retentionPolicyCoupling(results) {
  const bcOrig = read(BUSINESS_CASE);
  const alphaOrig = read(ALPHA);
  const blueprintOrig = read(BLUEPRINT);
  const prdOrig = read(MODULAR_PRD);
  const restoreAll = () => {
    write(BUSINESS_CASE, bcOrig);
    write(ALPHA, alphaOrig);
    write(BLUEPRINT, blueprintOrig);
    write(MODULAR_PRD, prdOrig);
  };

  await fixture(results, {
    name: "retention-policy-coupling: the live corpus, unmutated",
    modulePath: CHECK("retention-policy-coupling.mjs"),
    mutate: () => {},
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "retention-policy-coupling: version disagreement across tiers (2)",
    modulePath: CHECK("retention-policy-coupling.mjs"),
    mutate: () =>
      write(
        BUSINESS_CASE,
        bcOrig.replace("### RET-EDITORIAL 0.1-provisional", "### RET-EDITORIAL 0.2-final"),
      ),
    restore: restoreAll,
    expect: "version disagreement",
  });
  await fixture(results, {
    name: "retention-policy-coupling: archive directly defined as delete (4)",
    modulePath: CHECK("retention-policy-coupling.mjs"),
    mutate: () =>
      write(
        ALPHA,
        alphaOrig.replace(
          "### 6.5 Retention and archival governance",
          "Archival is deletion.\n\n### 6.5 Retention and archival governance",
        ),
      ),
    restore: restoreAll,
    expect: "directly defined as delete/dispose",
  });
  await fixture(results, {
    name: "retention-policy-coupling: a period copied into the Blueprint uncited (5)",
    modulePath: CHECK("retention-policy-coupling.mjs"),
    mutate: () =>
      write(
        BLUEPRINT,
        blueprintOrig.replace(
          "| A6 | Data retention |",
          "| A6 | Data retention | Rejected work is archived after 5 years. |\n| A6-old | Data retention |",
        ),
      ),
    restore: restoreAll,
    expect: "no RET-EDITORIAL citation on the same line",
  });
  // Deliberately mutates `V1-BUILD-SPEC.md` (Lane A's own surface), never the
  // `0002` migration itself (Lane B's, `D-56`) — check 7 fires on either, and
  // a fixture that briefly touched Lane B's real schema file would risk
  // looking like a lane crossing if `B-021`'s restore-failure class hit it.
  const buildSpecOrig = read("docs/v1/V1-BUILD-SPEC.md");
  await fixture(results, {
    name: "retention-policy-coupling: Build Spec gates S1 on C-32 as a dependency (7)",
    modulePath: CHECK("retention-policy-coupling.mjs"),
    mutate: () => write("docs/v1/V1-BUILD-SPEC.md", buildSpecOrig + "\nS1 blocks and gates on C-32.\n"),
    restore: () => write("docs/v1/V1-BUILD-SPEC.md", buildSpecOrig),
    expect: "dependency/gate on S1",
  });
  await fixture(results, {
    name: "retention-policy-coupling: AC-12a with no D-116 citation anywhere (8)",
    modulePath: CHECK("retention-policy-coupling.mjs"),
    mutate: () => write(MODULAR_PRD, prdOrig.replace(/D-116/g, "D-000")),
    restore: restoreAll,
    expect: "without any occurrence citing its creating decision",
  });
}

/**
 * `D-139` — `withRetry` tested directly, not through a check module.
 *
 * The failure this answers: a single-process write hit a millisecond-scale
 * Windows lock (`EBUSY`/`UNKNOWN`) with no concurrent process running, and
 * the fixture runner reported it as ten unrelated MISSes cascading from one
 * root cause. Three shapes must all hold, or the fix is worse than nothing:
 * a transient error that clears within the retry budget must succeed: a
 * persistent one must still fail rather than hang or loop forever; and a
 * non-transient error must fail on the FIRST attempt, never retried, so a
 * genuinely missing file reports immediately instead of stalling.
 */
function retryResilience(results) {
  {
    let calls = 0;
    const out = withRetry(() => {
      calls++;
      if (calls < 3) {
        const e = new Error("simulated transient lock");
        e.code = "EBUSY";
        throw e;
      }
      return "ok";
    });
    const ok = out === "ok" && calls === 3;
    results.push({
      name: "withRetry: a transient error clearing within budget succeeds",
      ok,
      detail: ok ? `succeeded on attempt ${calls}` : `got "${out}" after ${calls} call(s)`,
    });
  }
  {
    let calls = 0;
    let threw = null;
    try {
      withRetry(() => {
        calls++;
        const e = new Error("simulated persistent lock");
        e.code = "EBUSY";
        throw e;
      });
    } catch (e) {
      threw = e;
    }
    const ok = threw !== null && threw.code === "EBUSY" && calls === 4;
    results.push({
      name: "withRetry: a persistent transient error still fails, bounded",
      ok,
      detail: ok ? `threw after ${calls} attempt(s), not masked` : `calls=${calls} threw=${threw ? threw.code : "none"}`,
    });
  }
  {
    let calls = 0;
    let threw = null;
    try {
      withRetry(() => {
        calls++;
        const e = new Error("simulated missing file");
        e.code = "ENOENT";
        throw e;
      });
    } catch (e) {
      threw = e;
    }
    const ok = threw !== null && threw.code === "ENOENT" && calls === 1;
    results.push({
      name: "withRetry: a non-transient error fails on the first attempt, never retried",
      ok,
      detail: ok ? "failed immediately, no retry spent on a real error" : `calls=${calls} threw=${threw ? threw.code : "none"}`,
    });
  }
  {
    const ok = TRANSIENT_CODES.has("EBUSY") && TRANSIENT_CODES.has("UNKNOWN") && !TRANSIENT_CODES.has("ENOENT");
    results.push({
      name: "withRetry: the transient set names EBUSY/UNKNOWN, excludes ENOENT",
      ok,
      detail: ok ? "set is exactly the observed transient class" : `set=${[...TRANSIENT_CODES].join(",")}`,
    });
  }
}

/** `B-097` — the `## Return record` shape, validated by `handoff-response`. */
export async function returnRecordForm(results) {
  const orig = read(ENTRY);
  const restore = () => write(ENTRY, orig);

  // Builds a returned variant of the live scratch entry: Status forced to
  // `Open`, `Resolution` removed unless `keepResolution`, `Verified-By` set
  // to the raised-not-dispositioned form, and a `## Return record` appended
  // with all four facts filled — except whichever `fields` overrides supply,
  // where `null` OMITS the line entirely (missing) and `""` leaves it BLANK
  // (present but empty) — the same distinction `fieldPresent()` exists for.
  const returned = ({ status = "Open", keepResolution = false, fields = {} } = {}) => {
    let s = orig
      .replace(/^- \*\*Status:\*\*.*$/m, `- **Status:** ${status}`)
      .replace(/^- \*\*Verified-By:\*\*.*$/m, "- **Verified-By:** — not yet dispositioned; raised by Lane B");
    if (!keepResolution) s = s.replace(/^- \*\*Resolution:\*\*.*$\n?/m, "");
    const f = {
      "Previous-Resolution": "Verified",
      "Return-Trigger": "test condition satisfied",
      "Return-Act": "test act, Chief Editor/Judge, 2026-09-16",
      "Returned-At-Commit": "67706ca",
      ...fields,
    };
    const block = Object.entries(f)
      .filter(([, v]) => v !== null)
      .map(([k, v]) => `- **${k}:** ${v}`)
      .join("\n");
    return `${s}\n\n## Return record\n\n${block}\n`;
  };

  await fixture(results, {
    name: "return record: complete shape, terminal header cleared — passes",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned()),
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "return record: an illustrative fenced EXAMPLE is not a live return",
    modulePath: CHECK("handoff-response.mjs"),
    // Mirrors `B-097`'s own draft: a ```markdown fence showing the shape,
    // with no un-fenced return record anywhere. The header stays terminal,
    // which would fail on its own if this fixture's fence were read as live.
    mutate: () =>
      write(
        ENTRY,
        `${orig}\n\n### Draft fix\n\n\`\`\`markdown\n## Return record\n\n- **Previous-Resolution:** Deferred\n- **Return-Trigger:** <condition>\n- **Return-Act:** <act>\n- **Returned-At-Commit:** <commit>\n\`\`\`\n`,
      ),
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "return record: missing Return-Trigger (field absent, not merely blank)",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned({ fields: { "Return-Trigger": null } })),
    restore,
    expect: "no **Return-Trigger:**",
  });
  await fixture(results, {
    name: "return record: blank Return-Act",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned({ fields: { "Return-Act": "" } })),
    restore,
    expect: "**Return-Act:** is present but BLANK",
  });
  await fixture(results, {
    name: "return record: blank Previous-Resolution",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned({ fields: { "Previous-Resolution": "" } })),
    restore,
    expect: "**Previous-Resolution:** is present but BLANK",
  });
  await fixture(results, {
    name: "return record: Returned-At-Commit is not hexadecimal",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned({ fields: { "Returned-At-Commit": "not-a-commit" } })),
    restore,
    expect: "is not a hexadecimal commit SHA",
  });
  await fixture(results, {
    name: "return record: retained terminal Resolution beside an active return",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned({ keepResolution: true })),
    restore,
    expect: "still carries **Resolution:**",
  });
  await fixture(results, {
    name: "return record: invented `Returned` status instead of `Open`",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, returned({ status: "Returned" })),
    restore,
    expect: "is not `Open`",
  });
}

/** `B-113` — the Terminal annotation record's FORM, validated by
 * `handoff-response`. Unlike a Return record, this does NOT touch
 * Status/Resolution — an annotation preserves the terminal header. */
export async function terminalAnnotationForm(results) {
  const orig = read(ENTRY);
  const restore = () => write(ENTRY, orig);

  const annotated = (fields = {}) => {
    const f = {
      "Current-Resolution": "Verified",
      "Annotation-Type": "correction",
      "Annotation-Act": "test act, Chief Editor/Judge, 2026-09-16",
      "No-Scope-Reopened": "true",
      "Annotated-At-Commit": "67706ca",
      ...fields,
    };
    const block = Object.entries(f)
      .filter(([, v]) => v !== null)
      .map(([k, v]) => `- **${k}:** ${v}`)
      .join("\n");
    return `${orig}\n\n## Terminal annotation record\n\n${block}\n`;
  };

  await fixture(results, {
    name: "terminal annotation: complete shape, terminal header untouched — passes",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, annotated()),
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "terminal annotation: an illustrative fenced EXAMPLE is not a live annotation",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(
        ENTRY,
        `${orig}\n\n\`\`\`markdown\n## Terminal annotation record\n\n- **Current-Resolution:** Deferred\n- **Annotation-Type:** <type>\n- **Annotation-Act:** <act>\n- **No-Scope-Reopened:** true\n- **Annotated-At-Commit:** <commit>\n\`\`\`\n`,
      ),
    restore,
    shouldPass: true,
  });
  await fixture(results, {
    name: "terminal annotation: missing Annotation-Act (field absent, not merely blank)",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, annotated({ "Annotation-Act": null })),
    restore,
    expect: "no **Annotation-Act:**",
  });
  await fixture(results, {
    name: "terminal annotation: blank Current-Resolution",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, annotated({ "Current-Resolution": "" })),
    restore,
    expect: "**Current-Resolution:** is present but BLANK",
  });
  await fixture(results, {
    name: "terminal annotation: Annotation-Type outside the four governed values",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, annotated({ "Annotation-Type": "reopening" })),
    restore,
    expect: "is not one of metadata-normalization",
  });
  await fixture(results, {
    name: "terminal annotation: No-Scope-Reopened is false — belongs in a Return record instead",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, annotated({ "No-Scope-Reopened": "false" })),
    restore,
    expect: "is not `true`",
  });
  await fixture(results, {
    name: "terminal annotation: Annotated-At-Commit is not hexadecimal",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () => write(ENTRY, annotated({ "Annotated-At-Commit": "not-a-commit" })),
    restore,
    expect: "is not a hexadecimal commit SHA",
  });
  await fixture(results, {
    name: "terminal annotation: two records on one file are each validated independently",
    modulePath: CHECK("handoff-response.mjs"),
    mutate: () =>
      write(
        ENTRY,
        `${annotated()}\n\n## Terminal annotation record\n\n- **Current-Resolution:** Verified\n- **Annotation-Type:** cross-reference\n- **Annotation-Act:**\n- **No-Scope-Reopened:** true\n- **Annotated-At-Commit:** 58072b5\n`,
      ),
    restore,
    expect: "**Annotation-Act:** is present but BLANK",
  });
}

/**
 * `D-364` (P0a) — the Re-close record, its binding to exactly one return
 * episode, the header it permits, and the `Verified-By` header rule
 * (`U4-G8`). FORM cases run `handoff-response` against a mutated scratch
 * entry; the history half runs `recloseHistoryFindings` against a mocked
 * `exec`, so no fixture depends on which commits this clone happens to hold.
 */
export async function recloseRecordForm(results) {
  const orig = read(ENTRY);
  const restore = () => write(ENTRY, orig);
  const RET1 = "67706ca";
  const RET2 = "58072b5";

  const block = (heading, f) =>
    `## ${heading}\n\n${Object.entries(f)
      .filter(([, v]) => v !== null)
      .map(([k, v]) => `- **${k}:** ${v}`)
      .join("\n")}\n`;
  const ret = (at = RET1, act = "`D-264`, test act, Judge, 2026-09-30") =>
    block("Return record", {
      "Previous-Resolution": "Deferred",
      "Return-Trigger": "test condition satisfied",
      "Return-Act": act,
      "Returned-At-Commit": at,
    });
  const reclose = (fields = {}) =>
    block("Re-close record", {
      "Reclosed-Return": `\`D-264\`, Returned-At-Commit ${RET1}`,
      "Completion-Condition": "test obligation",
      "Completion-Evidence": "test accepted act and artifact",
      "Reclose-Act": "D-364; test disposition act, 2026-09-30",
      "Reclosed-At-Commit": "d455af6",
      ...fields,
    });
  // `resolution: null` removes the line; `verifiedBy: null` removes that line.
  const header = ({ status = "Answered", resolution = "Applied", verifiedBy = "— not independently verified; dispositioned by Lane A" } = {}) => {
    let s = orig.replace(/^- \*\*Status:\*\*.*$/m, `- **Status:** ${status}`);
    s = verifiedBy === null
      ? s.replace(/^- \*\*Verified-By:\*\*.*$\n?/m, "")
      : s.replace(/^- \*\*Verified-By:\*\*.*$/m, `- **Verified-By:** ${verifiedBy}`);
    s = resolution === null
      ? s.replace(/^- \*\*Resolution:\*\*.*$\n?/m, "")
      : s.replace(/^- \*\*Resolution:\*\*.*$/m, `- **Resolution:** ${resolution}`);
    return s;
  };
  const entry = (h, ...blocks) => `${h}\n\n${blocks.join("\n")}`;
  const openHeader = header({ status: "Open", resolution: null, verifiedBy: "— not yet dispositioned; raised by Lane B" });

  const cases = [
    { name: "re-close: return then complete re-close, Answered/Applied — passes", text: entry(header(), ret(), reclose()), shouldPass: true },
    {
      name: "re-close: two full cycles, each re-close citing its own return — passes",
      text: entry(header(), ret(), reclose(), ret(RET2, "`D-300`, second act"), reclose({ "Reclosed-Return": `\`D-300\`, Returned-At-Commit ${RET2}` })),
      shouldPass: true,
    },
    {
      name: "re-close: completed and independently Verified by Lane B — passes (B-152 item 1)",
      text: entry(header({ resolution: "Verified", verifiedBy: "Lane B (Codex), independent review 2026-09-30" }), ret(), reclose()),
      shouldPass: true,
    },
    {
      name: "re-close: date-only Return-Act (B-071's shape) cited by its date — passes",
      text: entry(header(), ret(RET1, "Chief Editor/Judge, 2026-09-14 — `Judge Approved: decision-\n  planning and handoff correction only"), reclose({ "Reclosed-Return": `Chief Editor/Judge ruling 2026-09-14, Returned-At-Commit ${RET1}` })),
      shouldPass: true,
    },
    {
      name: "re-close: act token on a wrapped continuation line of Reclosed-Return — passes",
      text: entry(header(), ret(), reclose({ "Reclosed-Return": `Returned-At-Commit ${RET1}, completing the return under\n  \`D-264\`` })),
      shouldPass: true,
    },
    { name: "re-close F1: completed episode with Status Withdrawn (B-152)", text: entry(header({ status: "Withdrawn" }), ret(), reclose()), expect: "a completed return reads `Answered`" },
    { name: "re-close F2: Reclosed-Return names only the SHA (B-152)", text: entry(header(), ret(), reclose({ "Reclosed-Return": `Returned-At-Commit ${RET1}` })), expect: "missing `D-264`" },
    { name: "re-close F2: right SHA beside a different act (B-152)", text: entry(header(), ret(), reclose({ "Reclosed-Return": `\`D-999\`, Returned-At-Commit ${RET1}` })), expect: "missing `D-264`" },
    { name: "re-close F2: right act, SHA missing (B-152)", text: entry(header(), ret(), reclose({ "Reclosed-Return": "`D-264` only" })), expect: "does not cite `67706ca`" },
    { name: "re-close F2: date-only act not cited by its date", text: entry(header(), ret(RET1, "Chief Editor/Judge, 2026-09-14"), reclose({ "Reclosed-Return": `Chief Editor ruling, Returned-At-Commit ${RET1}` })), expect: "missing `2026-09-14`" },
    { name: "re-close F2: Return-Act names no decision and no date", text: entry(header(), ret(RET1, "an act with no identifier"), reclose()), expect: "names no decision ID and no date" },
    { name: "re-close: open return, no re-close, Open header — still passes (B-130 today)", text: entry(openHeader, ret()), shouldPass: true },
    {
      name: "re-close: an illustrative fenced EXAMPLE is not a live re-close",
      text: `${orig}\n\n\`\`\`markdown\n## Re-close record\n\n- **Reclosed-Return:** <episode>\n- **Completion-Condition:** <c>\n- **Completion-Evidence:** <e>\n- **Reclose-Act:** <act>\n- **Reclosed-At-Commit:** <commit>\n\`\`\`\n`,
      shouldPass: true,
    },
    {
      name: "re-close: an old re-close does not cover a later reopening — Answered header fails",
      text: entry(header(), ret(), reclose(), ret(RET2)),
      expect: "is not `Open`",
    },
    { name: "re-close: no Return record before it", text: entry(header(), reclose()), expect: "no Return record before it" },
    { name: "re-close: two re-closes for one return episode", text: entry(header(), ret(), reclose(), reclose()), expect: "second Re-close record for the same return episode" },
    { name: "re-close: Reclosed-Return cites a different commit", text: entry(header(), ret(), reclose({ "Reclosed-Return": "`D-264`, Returned-At-Commit abcdef0" })), expect: "does not cite `67706ca`" },
    { name: "re-close: blank Completion-Evidence", text: entry(header(), ret(), reclose({ "Completion-Evidence": "" })), expect: "**Completion-Evidence:** is present but BLANK" },
    { name: "re-close: missing Reclose-Act (field absent, not merely blank)", text: entry(header(), ret(), reclose({ "Reclose-Act": null })), expect: "has no **Reclose-Act:**" },
    { name: "re-close: Reclosed-At-Commit is not hexadecimal", text: entry(header(), ret(), reclose({ "Reclosed-At-Commit": "not-a-commit" })), expect: "is not a hexadecimal commit SHA" },
    { name: "re-close: completed episode but Status still Open", text: entry(header({ status: "Open" }), ret(), reclose()), expect: "is still `Open`" },
    { name: "re-close: completed episode but no Resolution", text: entry(header({ resolution: null }), ret(), reclose()), expect: "no **Resolution:**" },
    { name: "header rule: an entry with no Verified-By line", text: header({ verifiedBy: null }), expect: "no **Verified-By:** field" },
    { name: "header rule: Answered beside the raised pre-disposition Verified-By (U4-G8)", text: header({ verifiedBy: "— not yet dispositioned; raised by Lane B" }), expect: "still reads the raised" },
  ];
  for (const c of cases) {
    await fixture(results, {
      name: c.name,
      modulePath: CHECK("handoff-response.mjs"),
      mutate: () => write(ENTRY, c.text),
      restore,
      shouldPass: c.shouldPass ?? false,
      expect: c.expect,
    });
  }

  // A re-close is the answering side's record. It opens no path to a
  // self-recorded `Verified`: `closure-readiness` still rejects it.
  await fixture(results, {
    name: "re-close: re-closed entry marked Verified by Lane A — closure-readiness rejects it",
    modulePath: CHECK("closure-readiness.mjs"),
    mutate: () => write(ENTRY, entry(header({ resolution: "Verified", verifiedBy: "Lane A" }), ret(), reclose())),
    restore,
    expect: "is the answering side",
  });

  // History half — mocked git. `graph` maps each commit to its ancestors.
  const FULL = { a1: "a".repeat(40), b2: "b".repeat(40), c3: "c".repeat(40), d4: "d".repeat(40) };
  const graph = { [FULL.a1]: [], [FULL.b2]: [FULL.a1], [FULL.c3]: [FULL.a1, FULL.b2], [FULL.d4]: [FULL.a1, FULL.b2, FULL.c3] };
  const exec = (_cmd, args) => {
    if (args[0] === "rev-parse") {
      const short = args[3].replace("^{commit}", "");
      const full = Object.values(FULL).find((f) => f.startsWith(short));
      if (!full) throw new Error("unknown revision");
      return `${full}\n`;
    }
    if (args[0] === "merge-base") {
      const [, , anc, desc] = args;
      if (anc === desc || graph[desc]?.includes(anc)) return "";
      throw new Error("not ancestor");
    }
    throw new Error(`unexpected git ${args[0]}`);
  };
  const hist = (...blocks) => blocks.join("\n");
  const r = (at) => block("Return record", { "Previous-Resolution": "Deferred", "Return-Trigger": "t", "Return-Act": "a", "Returned-At-Commit": at });
  const c = (at) => block("Re-close record", { "Reclosed-Return": "x", "Completion-Condition": "c", "Completion-Evidence": "e", "Reclose-Act": "D-364", "Reclosed-At-Commit": at });
  const A = "aaaaaaa";
  const B = "bbbbbbb";
  const C = "ccccccc";
  const D = "ddddddd";
  const history = [
    { name: "re-close history: completion read after its return — no finding", text: hist(r(A), c(B)), expect: null },
    { name: "re-close history: Reclosed-At-Commit is not a commit", text: hist(r(A), c("eeeeeee")), expect: "Reclosed-At-Commit:** `eeeeeee` is not a commit" },
    { name: "re-close history: Returned-At-Commit is not a commit", text: hist(r("eeeeeee")), expect: "Returned-At-Commit:** `eeeeeee` is not a commit" },
    { name: "re-close history: completion predates its return", text: hist(r(C), c(B)), expect: "does not come after" },
    { name: "re-close history: completion read at the return commit itself", text: hist(r(B), c(B)), expect: "does not come after" },
    { name: "re-close history: second episode binds to the LATEST return, not the first", text: hist(r(A), c(B), r(D), c(C)), expect: "does not come after" },
    { name: "re-close history: two ordered episodes — no finding", text: hist(r(A), c(B), r(C), c(D)), expect: null },
    { name: "re-close history: fenced example is not a live record", text: `\`\`\`markdown\n${hist(r("eeeeeee"), c("fffffff"))}\`\`\`\n`, expect: null },
  ];
  for (const h of history) {
    let got;
    try {
      got = recloseHistoryFindings(h.text, "X.md", exec).findings;
    } catch (e) {
      results.push({ name: h.name, ok: false, detail: `threw: ${e.message}` });
      continue;
    }
    const ok = h.expect === null ? got.length === 0 : got.some((f) => f.includes(h.expect));
    results.push({ name: h.name, ok, detail: ok ? (h.expect === null ? "no finding" : "fails as intended") : `got: ${got[0] ?? "no finding"}` });
  }
}

/**
 * `B-116` item 5 (`D-375`) — singleton cardinality. A lifecycle or audit field
 * appears at most once in the header; fenced examples and records below a
 * `## ` heading stay repeatable.
 */
export async function singletonCardinality(results) {
  const orig = read(ENTRY);
  const restore = () => write(ENTRY, orig);
  const firstHeading = orig.search(/^## /m);
  const head = orig.slice(0, firstHeading);
  const body = orig.slice(firstHeading);
  const vac = (/^- \*\*Verified-At-Commit:\*\*.*$/m.exec(orig) || [])[0];
  const status = (/^- \*\*Status:\*\*.*$/m.exec(orig) || [])[0];
  const cases = [
    { name: "cardinality: a second header Verified-At-Commit (the B-113 shape) FAILS", text: `${head.trimEnd()}\n- **Verified-At-Commit:** 33687530f36a0bd3fdd1b06f625404cb9efdf827\n\n${body}`, expect: "**Verified-At-Commit:** appears 2 times in the header" },
    { name: "cardinality: a second header Status FAILS", text: `${head.trimEnd()}\n${status}\n\n${body}`, expect: "**Status:** appears 2 times in the header" },
    { name: "cardinality: a stale Verified-By pair in the header (the B-071 shape) FAILS", text: `${head.trimEnd()}\n- **Verified-By:** — not independently verified; dispositioned by Lane A\n\n${body}`, expect: "**Verified-By:** appears 2 times in the header" },
    { name: "cardinality: a fenced example repeating header fields stays green", text: `${head.trimEnd()}\n\n\`\`\`markdown\n${vac}\n${status}\n\`\`\`\n\n${body}`, shouldPass: true },
    { name: "cardinality: the same field repeated BELOW a ## heading stays green", text: `${orig}\n\n## Example record\n\n${vac}\n`, shouldPass: true },
  ];
  // `D-378` (Lane B, `38c1cb4`): the reader is case-insensitive, so the rule must be. For each of the nine
  // singletons, a lower-case copy with a DIFFERENT value is placed BEFORE the canonical line (reversed order);
  // a name the scratch header lacks gets both copies, so every case is a real duplicate.
  const NINE = ["Kind", "Phase", "Receiver", "Status", "Resolution", "Verified-By", "Verified-At-Commit", "Follow-up-Tier", "Superseded-By"];
  const titleEnd = head.indexOf("\n") + 1;
  for (const name of NINE) {
    const present = new RegExp(`^- \\*\\*${name}:\\*\\*`, "m").test(head);
    const lower = `- **${name.toLowerCase()}:** mixed-case value that differs\n`;
    const added = present ? lower : `${lower}- **${name}:** canonical value\n`;
    cases.push({
      name: `cardinality: a mixed-case duplicate of ${name}, reversed order and differing value, FAILS (D-378)`,
      text: `${head.slice(0, titleEnd)}${added}${head.slice(titleEnd)}${body}`,
      expect: `**${name}:** appears 2 times in the header`,
    });
  }
  for (const c of cases) {
    await fixture(results, {
      name: c.name,
      modulePath: CHECK("handoff-response.mjs"),
      mutate: () => write(ENTRY, c.text),
      restore,
      shouldPass: c.shouldPass ?? false,
      expect: c.expect,
    });
  }
}

/**
 * `D-364` U2 — the Gate 2 mode: reports always, fails only under a claim,
 * and then fails on exactly item 7's conditions (`D-367` item 3).
 */
export async function gate2Mode(results) {
  const { parseTracker, parseChildMatrix, parsePrepLabels, sm05Blocked, gate2Claimed, gate2Evaluate, TRACKER_PATH, SM05_PATH } = await import(CHECK("closure-readiness.mjs"));
  const tOrig = read(TRACKER_PATH);
  const sOrig = read(SM05_PATH);
  const row = (entry, scope, clearance, order = "O1") => ({ key: entry, entry, order, scope, clearance });
  const tr = (rows) => ({ derivedAt: "aa21f55", claim: "no", rows });
  const live = (pairs) => new Map(pairs);
  const n = (r) => r.findings.length;
  // B-162 W06 helpers. The strings below are the exact reasons the checker returns.
  const CORE_REASON = "`V1-SM07` no longer reads BLOCKED";
  const TRACKER_REASON = '§2.3.1 reads "claimed: at `abc1234`"';
  const W06_VALID = "**Status:** **Current, a (`D-1`): `BLOCKED — x`** *Earlier, b (`D-2`): `BLOCKED — y`*\n\n";
  const W06_DATED_ONLY = "**Status:** Not started. *Earlier, b (`D-2`): `BLOCKED — y`*\n\n";
  const pr = (text, claim = "no") => {
    const b = sm05Blocked(text);
    return `${b} | ${gate2Claimed({ ...tr([]), claim }, b)}`;
  };
  // B-162 W06 (P2/c3) boundary pair. Identical dated text; only the current marker's closing backtick differs.
  // In the incomplete literal, the dated clause's backtick is followed by `**` and must not close the current span.
  const W06_PAIR_INCOMPLETE = "**Status:** **Current, a: `BLOCKED — x** *Earlier: `**archived status**`*";
  const W06_PAIR_WELLFORMED = "**Status:** **Current, a: `BLOCKED — x`** *Earlier: `**archived status**`*";
  const pairDated = (t) => Buffer.from(t.slice(t.indexOf(" *Earlier:")), "utf8");
  // B-162 W06 (P2/c4) label-boundary pairs (critic N1). Each incomplete marker has no colon or backtick of its own,
  // so its label must not run past its own `**` into the following clause. Each control has byte-identical dated text.
  const N1A_INCOMPLETE = "**Status:** **Current, a BLOCKED — x** **Earlier: `BLOCKED — y`**";
  const N1A_CONTROL = "**Status:** **Current, a: `BLOCKED — x`** **Earlier: `BLOCKED — y`**";
  const N1A_DATED = " **Earlier: `BLOCKED — y`**";
  const N1B_INCOMPLETE = "**Status:** **Current, a — x** *Earlier: `BLOCKED — y`**";
  const N1B_CONTROL = "**Status:** **Current, a: `BLOCKED — x`** *Earlier: `BLOCKED — y`**";
  const N1B_DATED = " *Earlier: `BLOCKED — y`**";
  // B-162 W06 (P2/c5): Lane B receipt B-162-W06-c4-LB-2026-11-27 supplemental input. A complete marker whose STATUS
  // holds one literal LF and no asterisk or backtick, so only the STATUS line-break exclusion can make it fail closed.
  const N3_LF_ONLY = "**Status:** **Current, a: `BLOCKED \u2014 x\ncontinues`**";
  const N3_LF_ONLY_SHA256 = "ea7539868505f2ce8e3ff5530920e6347e800f2db91dc6fdc8f1a0407905b085";
  const sameDated = (a, b, dated) => a.endsWith(dated) && b.endsWith(dated) && Buffer.from(a.slice(a.length - dated.length), "utf8").equals(Buffer.from(b.slice(b.length - dated.length), "utf8"));
  // The one complete current span of the CORE packet, captured as prefix, token and the rest of the span.
  // STATUS is bounded exactly as `sm05Blocked` bounds it: no backtick, asterisk or line break.
  const CURRENT_SPAN = /(\*\*Current,[^:*\n]*:[ \t]*`)(BLOCKED)( —[^`*\n]*`\*\*)/;
  const DATED_CLAUSE = "*Earlier, 2026-09-25 (`D-264`): `BLOCKED —";
  /** The raw bytes of the dated D-264 clause, from its opening `*` through its closing backtick and `*`. */
  const datedBytes = (t) => {
    const at = t.indexOf(DATED_CLAUSE);
    const close = at < 0 ? -1 : t.indexOf("`*", at + DATED_CLAUSE.length);
    if (at < 0 || close < 0 || t.indexOf(DATED_CLAUSE, at + 1) >= 0) throw new Error("CORE: dated D-264 clause not found exactly once with its closing `*");
    return Buffer.from(t.slice(at, close + 2), "utf8");
  };
  // The CORE `**Status:**` paragraph, bounded exactly as `sm05Blocked` bounds it (to the first blank line).
  const statusPara = (t) => {
    const label = /^\*\*Status:\*\*/m.exec(t);
    if (!label) throw new Error("CORE pre-image: no status paragraph");
    const from = label.index + label[0].length;
    const end = t.slice(from).search(/\n[ \t]*\n/);
    return { from, to: end < 0 ? t.length : from + end };
  };
  const coreMatch = (t) => {
    const { from, to } = statusPara(t);
    const para = t.slice(from, to);
    const all = para.match(/\*\*Current\b/g) ?? [];
    const m = CURRENT_SPAN.exec(para);
    if (all.length !== 1 || m === null) throw new Error("CORE pre-image: expected exactly one complete current BLOCKED span in the status paragraph");
    if (t.split(DATED_CLAUSE).length !== 2 || para.indexOf(DATED_CLAUSE) < m.index + m[0].length) throw new Error("CORE pre-image: dated D-264 clause not found once after the current span");
    return { index: from + m.index, 0: m[0], 1: m[1] };
  };
  /** Changes only the current token, BLOCKED to SELECTED. It proves that every other byte, including the dated clause, is identical. */
  const coreSelected = (t) => {
    const m = coreMatch(t);
    const i = m.index + m[1].length;
    const next = `${t.slice(0, i)}SELECTED${t.slice(i + "BLOCKED".length)}`;
    if (next.slice(0, i) !== t.slice(0, i) || next.slice(i + "SELECTED".length) !== t.slice(i + "BLOCKED".length)) throw new Error("CORE mutation touched more than the current token");
    if (!datedBytes(next).equals(datedBytes(t))) throw new Error("CORE mutation changed the dated D-264 clause bytes");
    return next;
  };
  /** Removes the whole current clause and the one space after it. It proves the dated clause and everything after it are byte-identical. */
  const coreDatedOnly = (t) => {
    const m = coreMatch(t);
    const end = m.index + m[0].length + (t[m.index + m[0].length] === " " ? 1 : 0);
    const next = t.slice(0, m.index) + t.slice(end);
    if (next.slice(m.index) !== t.slice(end) || !next.includes(DATED_CLAUSE)) throw new Error("CORE mutation touched the dated clause");
    if (!datedBytes(next).equals(datedBytes(t))) throw new Error("CORE mutation changed the dated D-264 clause bytes");
    return next;
  };
  // B-162 W06 controlled pipeline (P2/c3). Fixed inputs only: a controlled tracker with one row, fixed CORE texts,
  // a fixed live map and a current derivation. The checker's own exported chain runs end to end, and the complete
  // findings array and the complete Gate 2 report are compared by equality against full literals.
  const CTL_TRACKER = (claim) => `#### 2.3.1 Gate 2 tracker\n\n- **Derived at:** \`aa21f55\`\n- **Gate 2 clearance claimed:** ${claim}\n\n| Entry | Order | Scope | Clearance | Basis |\n|---|---|---|---|---|\n| \`B-901\` | O1 | non-SM05 | open | fixture |\n`;
  const ctl = (claim, coreText) => {
    const text = CTL_TRACKER(claim);
    const t = parseTracker(text);
    const blocked = sm05Blocked(coreText);
    const claimed = gate2Claimed(t, blocked);
    const r = gate2Evaluate({ tracker: t, live: live([["B-901", false]]), claimed, stale: false, children: parseChildMatrix(text), labels: parsePrepLabels(text) });
    return JSON.stringify({ blocked, claimed, findings: r.findings, report: r.report });
  };
  const CTL_UNCLAIMED = JSON.stringify({
    blocked: true,
    claimed: null,
    findings: [],
    report: "Gate 2 not claimed - reporting only: tracker at aa21f55 (current), 1 row(s), 1 non-SM05 unclosed, 0 SM05 not received, 0 live entries unlisted, 0 §3.3 child(ren) unreferenced, 0 row(s) invalid",
  });
  const CTL_TRACKER_CLAIM = (blocked) => JSON.stringify({
    blocked,
    claimed: "§2.3.1 reads \"claimed: at `abc1234`\"",
    findings: ["docs/v1/work-packets/SETUP-SPIKE-000/SV-002.md: Gate 2 clearance is claimed (§2.3.1 reads \"claimed: at `abc1234`\") but non-SM05 row `B-901` (O1) is not closed — close it by an independent `Verified-By` or the Judge's recorded acceptance with its reason (`D-364` items 4, 7)"],
    report: "Gate 2 CLAIMED (§2.3.1 reads \"claimed: at `abc1234`\"): tracker at aa21f55 (current), 1 row(s), 1 non-SM05 unclosed, 0 SM05 not received, 0 live entries unlisted, 0 §3.3 child(ren) unreferenced, 0 row(s) invalid",
  });
  const CTL_CORE_CLAIM = JSON.stringify({
    blocked: false,
    claimed: "`V1-SM07` no longer reads BLOCKED",
    findings: ["docs/v1/work-packets/SETUP-SPIKE-000/SV-002.md: Gate 2 clearance is claimed (`V1-SM07` no longer reads BLOCKED) but non-SM05 row `B-901` (O1) is not closed — close it by an independent `Verified-By` or the Judge's recorded acceptance with its reason (`D-364` items 4, 7)"],
    report: "Gate 2 CLAIMED (`V1-SM07` no longer reads BLOCKED): tracker at aa21f55 (current), 1 row(s), 1 non-SM05 unclosed, 0 SM05 not received, 0 live entries unlisted, 0 §3.3 child(ren) unreferenced, 0 row(s) invalid",
  });
  const pure = [
    { name: "gate2: the live tracker parses — rows, derivation commit, unclaimed", got: () => { const t = parseTracker(tOrig); return t && t.rows.length > 0 && /^[0-9a-f]{7}/.test(t.derivedAt) && t.claim === "no"; }, want: true },
    { name: "gate2: the live SM05 packet still reads BLOCKED", got: () => sm05Blocked(sOrig), want: true },
    { name: "gate2: unclaimed + BLOCKED is no claim", got: () => gate2Claimed(tr([]), true), want: null },
    { name: "gate2: a claim line is a claim", got: () => gate2Claimed({ ...tr([]), claim: "at `abc1234`" }, true), want: "§2.3.1 reads \"claimed: at `abc1234`\"" },
    // B-162 W06 (P2/c2): each case reports "<sm05Blocked> | <gate2Claimed>", where the second value is the claim reason or null.
    { name: "gate2 W06: one complete current marker with token BLOCKED", got: () => pr(W06_VALID), want: "true | null" },
    { name: "gate2 W06: live CORE current status changed, dated BLOCKED kept", got: () => pr(coreSelected(sOrig)), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: only a dated BLOCKED clause remains", got: () => pr(W06_DATED_ONLY), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: live CORE current marker removed, only the dated BLOCKED clause remains", got: () => pr(coreDatedOnly(sOrig)), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: status paragraph absent", got: () => pr("# Packet\n\nNo status line.\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: current marker lacks an opening backtick", got: () => pr("**Status:** **Current, a (`D-1`): BLOCKED — x** *Earlier, b (`D-2`): `BLOCKED — y`*\n\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: current marker lacks a closing backtick, later dated backtick present", got: () => pr("**Status:** **Current, a (`D-1`): `BLOCKED — x** *Earlier, b (`D-2`): `BLOCKED — y`*\n\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: current marker token is BLOCKED?", got: () => pr("**Status:** **Current, a (`D-1`): `BLOCKED? — x`** *Earlier, b (`D-2`): `BLOCKED — y`*\n\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: two valid current markers", got: () => pr("**Status:** **Current, a (`D-1`): `BLOCKED — x`** **Current, b (`D-3`): `BLOCKED — z`**\n\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: a valid current marker alongside a malformed one", got: () => pr("**Status:** **Current, a (`D-1`): `BLOCKED — x`** **Current, b (`D-3`): BLOCKED — z**\n\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: a second current marker on a later line of the same paragraph", got: () => pr("**Status:** **Current, a (`D-1`): `BLOCKED — x`**\n**Current, b (`D-3`): `BLOCKED — z`**\n\n"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06: explicit tracker claim with CORE blocked", got: () => pr(W06_VALID, "at `abc1234`"), want: `true | ${TRACKER_REASON}` },
    { name: "gate2 W06: explicit tracker claim when CORE would also give a reason", got: () => pr(coreSelected(sOrig), "at `abc1234`"), want: `false | ${TRACKER_REASON}` },
    { name: "gate2 W06: two no-marker status literals both read as not BLOCKED", got: () => [sm05Blocked("**Status:** `BLOCKED — x`\n\n"), sm05Blocked("**Status:** `SELECTED — x`\n\n")].join(), want: "false,false" },
    { name: "gate2 W06: dated-only status gives the exact CORE reason", got: () => gate2Claimed(tr([]), sm05Blocked(W06_DATED_ONLY)), want: CORE_REASON },
    // B-162 W06 (P2/c3): the current marker terminates within its own clause.
    { name: "gate2 W06 c3: boundary pair carries byte-identical dated text", got: () => pairDated(W06_PAIR_INCOMPLETE).equals(pairDated(W06_PAIR_WELLFORMED)) && pairDated(W06_PAIR_WELLFORMED).equals(Buffer.from(" *Earlier: `**archived status**`*", "utf8")), want: true },
    { name: "gate2 W06 c3: incomplete current marker, dated backtick then ** on the same line", got: () => pr(W06_PAIR_INCOMPLETE), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c3: well-formed current marker, same dated text, tracker unclaimed", got: () => pr(W06_PAIR_WELLFORMED), want: "true | null" },
    { name: "gate2 W06 c3: CORE mutations keep the dated D-264 clause byte-identical", got: () => [datedBytes(coreSelected(sOrig)).equals(datedBytes(sOrig)), datedBytes(coreDatedOnly(sOrig)).equals(datedBytes(sOrig))].join(), want: "true,true" },
    // B-162 W06 (P2/c4): the label ends within its own clause (critic N1), with byte-identical dated controls.
    { name: "gate2 W06 c4 N1-a: incomplete label, bold dated clause — dated text identical to its control", got: () => sameDated(N1A_INCOMPLETE, N1A_CONTROL, N1A_DATED), want: true },
    { name: "gate2 W06 c4 N1-a: incomplete label, bold dated clause on the same line", got: () => pr(N1A_INCOMPLETE), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c4 N1-a control: well-formed current marker, same bold dated clause, tracker unclaimed", got: () => pr(N1A_CONTROL), want: "true | null" },
    { name: "gate2 W06 c4 N1-b: incomplete label, italic dated clause closed by ** — dated text identical to its control", got: () => sameDated(N1B_INCOMPLETE, N1B_CONTROL, N1B_DATED), want: true },
    { name: "gate2 W06 c4 N1-b: incomplete label, italic dated clause closed by ** on the same line", got: () => pr(N1B_INCOMPLETE), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c4 N1-b control: well-formed current marker, same italic dated clause, tracker unclaimed", got: () => pr(N1B_CONTROL), want: "true | null" },
    // B-162 W06 (P2/c4): STATUS exclusions disclosed in c3 (critic N3).
    { name: "gate2 W06 c4 N3: asterisk pair inside current STATUS fails closed", got: () => pr("**Status:** **Current, a: `BLOCKED — x *y*`**"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c4 N3: single asterisk inside current STATUS fails closed", got: () => pr("**Status:** **Current, a: `BLOCKED — x*`**"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c4 N3: line break before the closing backtick fails closed", got: () => pr("**Status:** **Current, a: `BLOCKED — x**\n*Earlier: `**y**`*"), want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c5 N3: LF-only line break inside current STATUS fails closed", got: () => { const h = createHash("sha256").update(N3_LF_ONLY, "utf8").digest("hex"); return h === N3_LF_ONLY_SHA256 ? pr(N3_LF_ONLY) : `input sha256 ${h} != ${N3_LF_ONLY_SHA256}`; }, want: `false | ${CORE_REASON}` },
    { name: "gate2 W06 c3 controlled: unclaimed tracker row, well-formed CORE — complete detail", got: () => ctl("no", W06_PAIR_WELLFORMED), want: CTL_UNCLAIMED },
    { name: "gate2 W06 c3 controlled: tracker claim, well-formed CORE — complete finding and detail", got: () => ctl("at `abc1234`", W06_PAIR_WELLFORMED), want: CTL_TRACKER_CLAIM(true) },
    { name: "gate2 W06 c3 controlled: unclaimed tracker row, incomplete CORE marker — complete finding and detail", got: () => ctl("no", W06_PAIR_INCOMPLETE), want: CTL_CORE_CLAIM },
    { name: "gate2 W06 c3 controlled: tracker claim takes precedence over the incomplete CORE marker", got: () => ctl("at `abc1234`", W06_PAIR_INCOMPLETE), want: CTL_TRACKER_CLAIM(false) },
    { name: "gate2: CORE leaving BLOCKED is a claim", got: () => gate2Claimed(tr([]), false), want: "`V1-SM07` no longer reads BLOCKED" },
    { name: "gate2: NO claim, unclosed non-SM05 row — report only, no failure", got: () => n(gate2Evaluate({ tracker: tr([row("B-1", "non-SM05", "open")]), live: live([["B-1", false]]), claimed: null, stale: true })), want: 0 },
    { name: "gate2: claim + unclosed non-SM05 row FAILS", got: () => gate2Evaluate({ tracker: tr([row("B-1", "non-SM05", "open")]), live: live([["B-1", false]]), claimed: "x", stale: false }).findings.some((f) => f.includes("is not closed")), want: true },
    { name: "gate2: claim + stale derivation FAILS even when every row is closed", got: () => gate2Evaluate({ tracker: tr([row("B-1", "non-SM05", "closed")]), live: live([["B-1", false]]), claimed: "x", stale: true }).findings.some((f) => f.includes("older than the newest")), want: true },
    { name: "gate2: claim + all closed + current derivation passes", got: () => n(gate2Evaluate({ tracker: tr([row("B-1", "non-SM05", "closed"), row("B-2", "SM05", "received", "O2")]), live: live([["B-1", false], ["B-2", false]]), claimed: "x", stale: false })), want: 0 },
    { name: "gate2: claim + a live unverified entry missing from the tracker FAILS", got: () => gate2Evaluate({ tracker: tr([]), live: live([["B-9", false]]), claimed: "x", stale: false }).findings.some((f) => f.includes("has no tracker row")), want: true },
    { name: "gate2: claim + open row whose header is now independently Verified — closed, passes", got: () => n(gate2Evaluate({ tracker: tr([row("B-1", "non-SM05", "open")]), live: live([["B-1", true]]), claimed: "x", stale: false })), want: 0 },
    { name: "gate2: claim + SM05 row not received — reported, not failed (item 7's bound)", got: () => n(gate2Evaluate({ tracker: tr([row("B-2", "SM05", "open", "O2")]), live: live([["B-2", false]]), claimed: "x", stale: false })), want: 0 },
    { name: "gate2: claim + unprovable currency FAILS rather than passing silently", got: () => gate2Evaluate({ tracker: tr([]), live: live([]), claimed: "x", stale: null }).findings.some((f) => f.includes("cannot be proven")), want: true },
    // `D-370` — Lane B's U2-F2: malformed Scope must not read as cleared. Parser to evaluator.
    ...["nonSM05", ""].map((sc) => ({
      name: `gate2 U2-F2: parsed Scope ${JSON.stringify(sc)} under a claim FAILS as unclassifiable`,
      got: () => {
        const t = parseTracker(`#### 2.3.1 Gate 2 tracker\n\n- **Derived at:** \`aa21f55\`\n- **Gate 2 clearance claimed:** no\n\n| Entry | Order | Scope | Clearance | Basis |\n|---|---|---|---|---|\n| \`B-1\` | O1 | ${sc} | open | x |\n`);
        return gate2Evaluate({ tracker: t, live: live([["B-1", false]]), claimed: "x", stale: false }).findings.some((f) => f.includes("cannot be classified"));
      },
      want: true,
    })),
    { name: "gate2 U2-F2: an invalid row while UNCLAIMED is reported, not failed", got: () => { const r = gate2Evaluate({ tracker: tr([row("B-1", "nonSM05", "open")]), live: live([["B-1", false]]), claimed: null, stale: false }); return r.findings.length === 0 && r.report.includes("1 row(s) invalid"); }, want: true },
    { name: "gate2 U2-F2: `received` on a non-SM05 row is invalid under a claim", got: () => gate2Evaluate({ tracker: tr([row("B-1", "non-SM05", "received")]), live: live([["B-1", false]]), claimed: "x", stale: false }).findings.some((f) => f.includes("SM05 receipt")), want: true },
    // `D-370` — Lane B's U2-F1: a received SM05 child cannot hide an open non-SM05 sibling.
    {
      name: "gate2 U2-F1: SM05 child received, non-SM05 sibling open — the sibling FAILS under a claim",
      got: () => {
        const kids = [{ key: "B-9.O1", parent: "B-9", scope: "SM05" }, { key: "B-9.O2", parent: "B-9", scope: "non-SM05" }];
        const rows = [{ ...row("B-9", "SM05", "received", "O2"), key: "B-9" }, { key: "B-9 (B-9.O1)", entry: "B-9", child: "B-9.O1", order: "O2", scope: "SM05", clearance: "received" }, { key: "B-9 (B-9.O2)", entry: "B-9", child: "B-9.O2", order: "O4", scope: "non-SM05", clearance: "open" }];
        return gate2Evaluate({ tracker: tr(rows), live: live([["B-9", false]]), claimed: "x", stale: false, children: kids }).findings.some((f) => f.includes("B-9 (B-9.O2)") && f.includes("is not closed"));
      },
      want: true,
    },
    { name: "gate2 U2-F1: a §3.3 child with no tracker row FAILS under a claim", got: () => gate2Evaluate({ tracker: tr([row("B-9", "SM05", "received", "O2")]), live: live([["B-9", false]]), claimed: "x", stale: false, children: [{ key: "B-9.O2", parent: "B-9", scope: "non-SM05" }] }).findings.some((f) => f.includes("has no tracker row")), want: true },
    { name: "gate2 U2-F1: a child row whose Scope disagrees with §3.3 is invalid", got: () => gate2Evaluate({ tracker: tr([{ key: "B-9 (B-9.O2)", entry: "B-9", child: "B-9.O2", order: "O2", scope: "SM05", clearance: "received" }]), live: live([["B-9", false]]), claimed: "x", stale: false, children: [{ key: "B-9.O2", parent: "B-9", scope: "non-SM05" }] }).findings.some((f) => f.includes("disagrees with §3.3")), want: true },
    { name: "gate2 U2-F1: children of a Verified entry need no row", got: () => n(gate2Evaluate({ tracker: tr([]), live: live([["B-9", true]]), claimed: "x", stale: false, children: [{ key: "B-9.O2", parent: "B-9", scope: "non-SM05" }] })), want: 0 },
    // `D-371` — Lane B's U2-F3: a child is bound to its own parent. Parser to evaluator.
    ...[
      ["unrelated Verified owner", true],
      ["unverified owner", false],
    ].map(([label, ownerVerified]) => ({
      name: `gate2 U2-F3: \`B-130 (B-104.O2)\` with an ${label} FAILS under a claim and leaves B-104.O2 unreferenced`,
      got: () => {
        const t = parseTracker(`#### 2.3.1 Gate 2 tracker\n\n- **Derived at:** \`aa21f55\`\n- **Gate 2 clearance claimed:** no\n\n| Entry | Order | Scope | Clearance | Basis |\n|---|---|---|---|---|\n| \`B-104\` | O2 | SM05 | received | x |\n| \`B-130 (B-104.O2)\` | O4 | non-SM05 | open | x |\n`);
        const r = gate2Evaluate({ tracker: t, live: live([["B-104", false], ["B-130", ownerVerified]]), claimed: "x", stale: false, children: [{ key: "B-104.O2", parent: "B-104", scope: "non-SM05" }] });
        return r.findings.some((f) => f.includes("belongs to `B-104`, not `B-130`")) && r.findings.some((f) => f.includes("`B-104.O2`") && f.includes("has no tracker row"));
      },
      want: true,
    })),
    { name: "gate2 U2-F3: the valid parent/child row passes when closed", got: () => n(gate2Evaluate({ tracker: tr([{ key: "B-104 (B-104.O2)", entry: "B-104", child: "B-104.O2", order: "O4", scope: "non-SM05", clearance: "closed" }]), live: live([["B-104", false]]), claimed: "x", stale: false, children: [{ key: "B-104.O2", parent: "B-104", scope: "non-SM05" }] })), want: 0 },
    { name: "gate2 U2-F3: an unknown child key is invalid even under a Verified owner", got: () => gate2Evaluate({ tracker: tr([{ key: "B-130 (B-999.X1)", entry: "B-130", child: "B-999.X1", order: "O4", scope: "non-SM05", clearance: "open" }]), live: live([["B-130", true]]), claimed: "x", stale: false, children: [] }).findings.some((f) => f.includes("is not a §3.3 child")), want: true },
    { name: "gate2 U2-F3: an §2.2 preparation label such as `(P15)` is not a child identity error", got: () => n(gate2Evaluate({ tracker: tr([{ key: "B-136 (P15)", entry: "B-136", child: "P15", order: "O1", scope: "non-SM05", clearance: "closed" }]), live: live([["B-136", false]]), claimed: "x", stale: false, children: [], labels: new Set(["P15"]) })), want: 0 },
    // `D-372` — Lane B's label finding (`b6ac8f1`): a label must BE an §2.2 key. Parser to evaluator.
    ...[
      ["`B-130 (P999)` under an unrelated Verified owner", "B-130 (P999)", "B-130", "is not an §2.2 preparation label"],
      ["composite `B-130 (P14a/P999)` under an unrelated Verified owner", "B-130 (P14a/P999)", "B-130", "`P999` is not an §2.2 preparation label"],
    ].map(([label, key, owner, expectText]) => ({
      name: `gate2 D-372: ${label} FAILS under a claim`,
      got: () => {
        const t = parseTracker(`#### 2.3.1 Gate 2 tracker\n\n- **Derived at:** \`aa21f55\`\n- **Gate 2 clearance claimed:** no\n\n| Entry | Order | Scope | Clearance | Basis |\n|---|---|---|---|---|\n| \`${key}\` | O1 | non-SM05 | closed | x |\n`);
        return gate2Evaluate({ tracker: t, live: live([[owner, true]]), claimed: "x", stale: false, labels: parsePrepLabels(tOrig) }).findings.some((f) => f.includes(expectText));
      },
      want: true,
    })),
    { name: "gate2 D-372: the exact composite `B-136 (P14a/P14b)` passes", got: () => n(gate2Evaluate({ tracker: tr([{ key: "B-136 (P14a/P14b)", entry: "B-136", child: "P14a/P14b", order: "O3", scope: "SM05", clearance: "received" }]), live: live([["B-136", false]]), claimed: "x", stale: false, labels: parsePrepLabels(tOrig) })), want: 0 },
    { name: "gate2 D-372: the bare family name `(P14)` is not an §2.2 key", got: () => gate2Evaluate({ tracker: tr([{ key: "B-136 (P14)", entry: "B-136", child: "P14", order: "O3", scope: "SM05", clearance: "received" }]), live: live([["B-136", false]]), claimed: "x", stale: false, labels: parsePrepLabels(tOrig) }).findings.some((f) => f.includes("`P14` is not an §2.2 preparation label")), want: true },
    { name: "gate2 D-372: unknown label + malformed Scope — the identity error persists under a Verified owner", got: () => gate2Evaluate({ tracker: tr([{ key: "B-130 (P999)", entry: "B-130", child: "P999", order: "O1", scope: "nonSM05", clearance: "closed" }]), live: live([["B-130", true]]), claimed: "x", stale: false, labels: parsePrepLabels(tOrig) }).findings.some((f) => f.includes("`P999` is not an §2.2 preparation label") && f.includes("nonSM05")), want: true },
    { name: "gate2 D-372: an unknown label while UNCLAIMED is reported, not failed", got: () => { const r = gate2Evaluate({ tracker: tr([{ key: "B-130 (P999)", entry: "B-130", child: "P999", order: "O1", scope: "non-SM05", clearance: "closed" }]), live: live([["B-130", true]]), claimed: null, stale: false, labels: parsePrepLabels(tOrig) }); return r.findings.length === 0 && r.report.includes("1 row(s) invalid"); }, want: true },
    { name: "gate2 D-372: §2.2 labels are read from the live table (P14a, P11-G1, P16 known; P14 not)", got: () => { const l = parsePrepLabels(tOrig); return l.has("P14a") && l.has("P11-G1") && l.has("P16") && !l.has("P14"); }, want: true },
    { name: "gate2 U2-F3: a wrong-parent row while UNCLAIMED is reported, not failed", got: () => { const r = gate2Evaluate({ tracker: tr([{ key: "B-130 (B-104.O2)", entry: "B-130", child: "B-104.O2", order: "O4", scope: "non-SM05", clearance: "open" }]), live: live([["B-104", false], ["B-130", true]]), claimed: null, stale: false, children: [{ key: "B-104.O2", parent: "B-104", scope: "non-SM05" }] }); return r.findings.length === 0 && r.report.includes("1 row(s) invalid") && r.report.includes("1 §3.3 child(ren) unreferenced"); }, want: true },
    { name: "gate2: the live §3.3 matrix parses with parents and scopes", got: () => { const c = parseChildMatrix(tOrig); const f = (k) => c.find((x) => x.key === k); return c.length > 0 && f("B071-R204")?.parent === "B-071" && f("B071-R204")?.scope === "SM05" && f("B-104.O2")?.scope === "non-SM05"; }, want: true },
    { name: "gate2: the live tracker has no invalid row and no unreferenced child", got: () => { const t = parseTracker(tOrig); const r = gate2Evaluate({ tracker: t, live: new Map(t.rows.map((x) => [x.entry, false])), claimed: null, stale: false, children: parseChildMatrix(tOrig), labels: parsePrepLabels(tOrig) }); return r.report.includes("0 §3.3 child(ren) unreferenced, 0 row(s) invalid"); }, want: true },
  ];
  for (const c of pure) {
    let got;
    try {
      got = c.got();
    } catch (e) {
      results.push({ name: c.name, ok: false, detail: `threw: ${e.message}`, want: c.want });
      continue;
    }
    const ok = got === c.want;
    // `want` and `got` are carried separately (B-162 W06 c4, critic N2) so exported evidence can bind the
    // fixture's expectation apart from the observed value. The runner line is built from `detail` only.
    results.push({ name: c.name, ok, detail: ok ? `= ${JSON.stringify(got)}` : `expected ${JSON.stringify(c.want)}, got ${JSON.stringify(got)}`, want: c.want, got });
  }

  // B-162 W06 integration cases. Each case does the following:
  //   1. Reads the raw bytes of every path it may write, before any write.
  //   2. Builds and validates the whole mutation before writing.
  //   3. Runs the real check.
  //   4. Compares the Gate 2 clause of the detail by equality.
  //   5. In `finally`, restores the original raw bytes and verifies them byte for byte, including after a partial setup failure.
  // The live tracker stays unclaimed except in the two explicit tracker-claim cases.
  // These real runs are live-derived evidence: their finding rows and count follow the live tracker and handoffs,
  // so only the reason and finding prefix are bound here. Full equality is bound by the controlled pipeline cases.
  const UNCLAIMED = "Gate 2 not claimed - reporting only: tracker at ";
  const CLAIM_LINE = "- **Gate 2 clearance claimed:** no";
  const CLAIM_SET = "- **Gate 2 clearance claimed:** at `abc1234`";
  const PIPELINE_PATH = "docs/v1/work-packets/V1/V1-SM05.md";
  const PIPE_LINE = "**Status:** Not started; not selected; DoR not written.";
  const raw = (p) => withRetry(() => readFileSync(p));
  const trackerClaimed = (t) => {
    if (t.split(CLAIM_LINE).length !== 2) throw new Error("tracker pre-image: the unclaimed line is not present exactly once");
    return t.replace(CLAIM_LINE, CLAIM_SET);
  };
  const legacyState = () => {
    const b = sm05Blocked(read(SM05_PATH));
    return `${b} | ${gate2Claimed(parseTracker(read(TRACKER_PATH)), b)}`;
  };
  async function gate2Exact(name, { edits = [], claim, guard }) {
    const paths = edits.map(([p]) => p);
    const baseline = new Map(paths.map((p) => [p, raw(p)]));
    let ok = false;
    let detail = "";
    try {
      const planned = edits.map(([p, make]) => {
        const before = baseline.get(p).toString("utf8");
        if (!Buffer.from(before, "utf8").equals(baseline.get(p))) throw new Error(`${p}: pre-image is not valid UTF-8`);
        return [p, make(before)];
      });
      if (guard) guard.before();
      for (const [p, s] of planned) write(p, s);
      const out = await runCheck(CHECK("closure-readiness.mjs"));
      if (guard) guard.after();
      const g2 = out.findings.filter((f) => f.startsWith(`${TRACKER_PATH}: Gate 2 clearance is claimed (`));
      if (claim === null) {
        ok = (out.detail ?? "").includes(UNCLAIMED) && g2.length === 0;
        detail = ok ? `Gate 2 not claimed - reporting only; 0 Gate 2 findings` : `expected "${UNCLAIMED}" and 0 Gate 2 findings, got: ${out.detail} | ${g2[0] ?? "none"}`;
      } else {
        const head = `Gate 2 CLAIMED (${claim}): tracker at `;
        const prefix = `${TRACKER_PATH}: Gate 2 clearance is claimed (${claim}) but `;
        ok = (out.detail ?? "").includes(head) && g2.length > 0 && g2.every((f) => f.startsWith(prefix));
        detail = ok ? `Gate 2 CLAIMED (${claim}); every claim-mode finding names it` : `expected "${head}" and claim-mode findings naming it, got: ${out.detail} | ${g2[0] ?? "none"}`;
      }
    } catch (e) {
      ok = false;
      detail = `setup or scope check failed: ${e.message}`;
    } finally {
      for (const [p, b] of baseline) {
        try {
          withRetry(() => writeFileSync(p, b));
          if (!raw(p).equals(b)) results.push({ name: `${name} — RESTORE`, ok: false, detail: `${p} bytes differ after restore` });
        } catch (e) {
          results.push({ name: `${name} — RESTORE`, ok: false, detail: `restore threw for ${p}: ${e.message}` });
        }
      }
    }
    results.push({ name, ok, detail });
  }

  await gate2Exact("gate2 W06: live repository, unclaimed — reporting only", { claim: null });
  await gate2Exact("gate2 W06: explicit tracker claim with CORE blocked", { edits: [[TRACKER_PATH, trackerClaimed]], claim: TRACKER_REASON });
  await gate2Exact("gate2 W06: CORE current status changed, dated BLOCKED kept", { edits: [[SM05_PATH, coreSelected]], claim: CORE_REASON });
  await gate2Exact("gate2 W06: CORE current marker removed, only the dated BLOCKED clause remains", { edits: [[SM05_PATH, coreDatedOnly]], claim: CORE_REASON });
  await gate2Exact("gate2 W06: explicit tracker claim when CORE would also give a reason", { edits: [[TRACKER_PATH, trackerClaimed], [SM05_PATH, coreSelected]], claim: TRACKER_REASON });
  const coreBytes = raw(SM05_PATH);
  const trackerBytes = raw(TRACKER_PATH);
  await gate2Exact("gate2 W06: only pipeline `V1-SM05` status changes with CORE blocked", {
    edits: [[PIPELINE_PATH, (t) => {
      if (t.split(PIPE_LINE).length !== 2) throw new Error("pipeline pre-image: status line not present exactly once");
      return t.replace(PIPE_LINE, "**Status:** Selected (fixture).");
    }]],
    claim: null,
    guard: {
      before: () => {
        if (legacyState() !== "true | null") throw new Error(`legacy state before is ${legacyState()}, expected true | null`);
      },
      after: () => {
        if (!raw(SM05_PATH).equals(coreBytes) || !raw(TRACKER_PATH).equals(trackerBytes)) throw new Error("CORE or tracker bytes changed during the pipeline-only case");
        if (legacyState() !== "true | null") throw new Error(`legacy state after is ${legacyState()}, expected true | null`);
      },
    },
  });
}

/**
 * `D-368` — episode boundaries after a return, and the uncommitted preview
 * (Lane B's `B-150` finding, 2026-10-01). Pure: synthetic diffs and steps.
 */
export async function terminalEpisodeBoundaries(results) {
  const del = "diff --git a/x b/x\n--- a/x\n+++ b/x\n@@ -7,2 +7,1 @@\n-- **Resolution:** Deferred\n-- **Status:** Answered\n+- **Status:** Open\n";
  const noTouch = "diff --git a/x b/x\n--- a/x\n+++ b/x\n@@ -9 +9 @@\n-some prose\n+other prose\n";
  const s = (commit, resolutionAfter, isAuditOnly = false) => ({ commit, resolutionAfter, isAuditOnly });
  const cases = [
    { name: "resolutionAfterDiff: a diff deleting Resolution ends the disposition", got: () => resolutionAfterDiff(del, "Deferred"), want: null },
    { name: "resolutionAfterDiff: diff metadata `--- a/x` is not a removed Resolution", got: () => resolutionAfterDiff(noTouch, "Deferred"), want: "Deferred" },
    {
      name: "episode: Deferred -> returned (deleted) -> Verified starts a NEW episode at the verification",
      got: () => currentEpisodeStart([s("a", "Deferred"), s("b", resolutionAfterDiff(del, "Deferred")), s("c", "Verified")]),
      want: 2,
    },
    {
      name: "episode: the return and verification commits are not flagged as uncovered work",
      got: () => walkEpisodes([s("a", "Deferred"), s("b", null), s("c", "Verified")], new Set()).join(","),
      want: "",
    },
    {
      name: "episode: genuine substantive work after the terminal disposition is still flagged",
      got: () => walkEpisodes([s("a", "Deferred"), s("b", null), s("c", "Verified"), s("d", "Verified")], new Set()).join(","),
      want: "d",
    },
    {
      name: "preview: Open -> Applied -> pending Verified does not resurrect the old episode",
      got: () => walkEpisodes([s("a", "Deferred"), s("b", null), s("c", "Applied"), s(WORKTREE, "Verified")], new Set()).join(","),
      want: "",
    },
    {
      name: "preview: the committed verification agrees with its preview",
      got: () =>
        String(currentEpisodeStart([s("a", "Deferred"), s("b", null), s("c", "Applied"), s("e", "Verified")])) ===
        String(currentEpisodeStart([s("a", "Deferred"), s("b", null), s("c", "Applied"), s(WORKTREE, "Verified")])),
      want: true,
    },
    {
      name: "preview: an uncommitted substantive edit to a terminal entry is flagged as the WORKTREE step",
      got: () => walkEpisodes([s("a", "Verified"), s(WORKTREE, "Verified")], new Set()).join(","),
      want: WORKTREE,
    },
  ];
  for (const c of cases) {
    let got;
    try {
      got = c.got();
    } catch (e) {
      results.push({ name: c.name, ok: false, detail: `threw: ${e.message}` });
      continue;
    }
    const ok = got === c.want;
    results.push({ name: c.name, ok, detail: ok ? `= ${JSON.stringify(got)}` : `expected ${JSON.stringify(c.want)}, got ${JSON.stringify(got)}` });
  }
}

/**
 * `B-097`/`B-113` — `terminal-return`'s history-aware half, three kinds of case:
 *
 *   1. PURE decisions (`currentEpisodeStart`, `walkEpisodes`) against
 *      synthetic step sequences — no git, no file mutation, same separation
 *      `governed-intent.mjs`'s `classifyChangedPaths()` fixtures use.
 *   2. PURE classifiers (`isAuditOnlyDiff`, `resolutionAfterDiff`,
 *      `coveredCommits`) against synthetic diff/text — same reason.
 *   3. Git plumbing (`fileHistory`/`diffAt`) against a MOCKED exec — proves
 *      the argument shape is safe, the same way `docsDriftArgumentSafety`
 *      proves it for `getChangedPaths()`.
 */
export async function terminalReturnDecision(results) {
  // --- currentEpisodeStart: which transition counts as "current" ----------
  const episodeStartCases = [
    {
      name: "currentEpisodeStart: never terminal — -1",
      steps: [{ resolutionAfter: "Open" }, { resolutionAfter: "Answered" }],
      expect: -1,
    },
    {
      name: "currentEpisodeStart: one transition into terminal — finds it",
      steps: [{ resolutionAfter: "Open" }, { resolutionAfter: "Deferred" }],
      expect: 1,
    },
    {
      name: "currentEpisodeStart: terminal from the very first step (prior is null, not Open)",
      steps: [{ resolutionAfter: "Withdrawn" }],
      expect: 0,
    },
    {
      // `B-001`'s real shape: Verified -> Applied -> Verified. The CURRENT
      // episode starts at the LAST such transition (index 2), not the first
      // (index 0) — re-litigating the first would punish the 2026-08-21 dip
      // that happened weeks before `B-097` existed and was never touched again.
      name: "currentEpisodeStart: Verified -> Applied -> Verified — finds the MOST RECENT entry, not the first",
      steps: [{ resolutionAfter: "Verified" }, { resolutionAfter: "Applied" }, { resolutionAfter: "Verified" }],
      expect: 2,
    },
  ];
  for (const c of episodeStartCases) {
    const got = currentEpisodeStart(c.steps);
    const ok = got === c.expect;
    results.push({ name: c.name, ok, detail: ok ? `start=${got}` : `expected ${c.expect}, got ${got}` });
  }

  // --- walkEpisodes: violations within the CURRENT episode only -----------
  const walkCases = [
    {
      name: "walkEpisodes: already terminal, touched again, not covered — FLAGS that commit",
      steps: [
        { commit: "c1", resolutionAfter: "Deferred", isAuditOnly: false },
        { commit: "c2", resolutionAfter: "Deferred", isAuditOnly: false },
      ],
      covered: new Set(),
      expect: ["c2"],
    },
    {
      name: "walkEpisodes: the commit that MADE it terminal is not itself flagged",
      steps: [{ commit: "c1", resolutionAfter: "Deferred", isAuditOnly: false }],
      covered: new Set(),
      expect: [],
    },
    {
      name: "walkEpisodes: audit-only step — does not flag",
      steps: [
        { commit: "c1", resolutionAfter: "Deferred", isAuditOnly: false },
        { commit: "c2", resolutionAfter: "Deferred", isAuditOnly: true },
      ],
      covered: new Set(),
      expect: [],
    },
    {
      name: "walkEpisodes: covered by a matching citation — does not flag",
      steps: [
        { commit: "c1", resolutionAfter: "Deferred", isAuditOnly: false },
        { commit: "c2", resolutionAfter: "Deferred", isAuditOnly: false },
      ],
      covered: new Set(["c2"]),
      expect: [],
    },
    {
      // `B-113`'s actual Row 4 finding: a citation for the FIRST episode
      // (c2) must not protect an uncovered step in a SECOND, later episode
      // (c5) that starts after a genuine return (c3, non-terminal).
      name: "walkEpisodes: multi-cycle — an old episode's citation does not cover a later, separate episode",
      steps: [
        { commit: "c1", resolutionAfter: "Deferred", isAuditOnly: false }, // episode 1 starts
        { commit: "c2", resolutionAfter: "Deferred", isAuditOnly: false }, // covered — episode 1's own annotation
        { commit: "c3", resolutionAfter: "Open", isAuditOnly: false }, // returns — episode 1 ends
        { commit: "c4", resolutionAfter: "Deferred", isAuditOnly: false }, // episode 2 starts
        { commit: "c5", resolutionAfter: "Deferred", isAuditOnly: false }, // NOT covered — episode 2's own violation
      ],
      covered: new Set(["c2"]), // only episode 1's citation exists
      expect: ["c5"],
    },
  ];
  for (const c of walkCases) {
    const got = walkEpisodes(c.steps, c.covered);
    const ok = JSON.stringify(got) === JSON.stringify(c.expect);
    results.push({ name: c.name, ok, detail: ok ? `violations=${JSON.stringify(got)}` : `expected ${JSON.stringify(c.expect)}, got ${JSON.stringify(got)}` });
  }

  // --- isAuditOnlyDiff -----------------------------------------------------
  // `B-112`: nine live entries were flagged by a single `D-205` bulk commit
  // that touched ONLY `Verified-By`/`Verified-At-Commit`. `isAuditOnlyDiff`
  // is the pure classifier that must say so — synthetic diffs, no git.
  const auditCases = [
    {
      name: "isAuditOnlyDiff: a bare Verified-By line, nothing else — audit-only",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -9,0 +10 @@\n+- **Verified-By:** — not independently verified; dispositioned by Lane A\n",
      expect: true,
    },
    {
      name: "isAuditOnlyDiff: Verified-By AND Verified-At-Commit both changed — still audit-only",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -9,2 +9,2 @@\n-- **Verified-By:**\n-- **Verified-At-Commit:**\n+- **Verified-By:** — not independently verified; dispositioned by Lane A\n+- **Verified-At-Commit:** 9f6047a\n",
      expect: true,
    },
    {
      name: "isAuditOnlyDiff: a real prose line beside an audit line — NOT audit-only (B-017 shape)",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -80,0 +81,4 @@\n+## Post-verification fixture gap\n+\n+This does not reopen the parser repair.\n+- **Verified-By:** — not independently verified; dispositioned by Lane A\n",
      expect: false,
    },
    {
      name: "isAuditOnlyDiff: an empty diff is NOT trusted as audit-only (nothing to classify)",
      diff: "",
      expect: false,
    },
  ];
  for (const c of auditCases) {
    const got = isAuditOnlyDiff(c.diff);
    const ok = got === c.expect;
    results.push({ name: c.name, ok, detail: ok ? `isAuditOnlyDiff=${got}` : `expected ${c.expect}, got ${got}` });
  }

  // --- isRecordOnlyDiff ------------------------------------------------------
  // The infinite-regress bug, caught the first time this mechanism was used
  // for real: the commit that ADDS a Terminal annotation record is itself a
  // touch to an already-terminal file, so satisfying one violation created a
  // second — the annotating commit itself. `isRecordOnlyDiff` is what makes
  // a record-only addition self-exempting, the same way audit-only already is.
  const recordOnlyCases = [
    {
      name: "isRecordOnlyDiff: adding a complete Terminal annotation record, nothing else — record-only (the real B-004 shape)",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -54,3 +55,11 @@\n context\n \n ---\n+\n+## Terminal annotation record\n+\n+- **Current-Resolution:** Superseded\n+- **Annotation-Type:** metadata-normalization\n+- **Annotation-Act:** test act\n+- **No-Scope-Reopened:** true\n+- **Annotated-At-Commit:** d6d406ae1d4045a6c3db9d85856120e6c65a5fa6\n",
      expect: true,
    },
    {
      name: "isRecordOnlyDiff: adding a Return record, nothing else — also record-only",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -1,0 +2,5 @@\n+## Return record\n+\n+- **Previous-Resolution:** Deferred\n+- **Return-Trigger:** test\n+- **Returned-At-Commit:** abc1234\n",
      expect: true,
    },
    {
      name: "isRecordOnlyDiff: a field value wraps onto continuation lines (the real B-017 shape) — still record-only",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -1,0 +2,4 @@\n+## Terminal annotation record\n+\n+- **Annotation-Act:** a long citation that wraps\n+  onto a continuation line without its own field marker\n",
      expect: true,
    },
    {
      name: "isRecordOnlyDiff: content BEFORE any record heading — NOT record-only",
      diff: "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -1,0 +2,2 @@\n+Some unrelated line first.\n+## Terminal annotation record\n",
      expect: false,
    },
    {
      name: "isRecordOnlyDiff: a DIFFERENT heading after the record — scope creep, NOT record-only",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -1,0 +2,3 @@\n+## Terminal annotation record\n+\n+## Unrelated new section\n",
      expect: false,
    },
    {
      name: "isRecordOnlyDiff: an unrecognized bullet-field name inside the block — NOT record-only",
      diff:
        "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -1,0 +2,2 @@\n+## Terminal annotation record\n+- **New-Work-Item:** this is not one of the nine known fields\n",
      expect: false,
    },
    {
      name: "isRecordOnlyDiff: removes a line — a record-only commit adds, it does not remove",
      diff: "diff --git a/x b/x\nindex 1..2 100644\n--- a/x\n+++ b/x\n@@ -1,3 +1,0 @@\n-## Terminal annotation record\n-\n-- **Current-Resolution:** Superseded\n",
      expect: false,
    },
    {
      name: "isRecordOnlyDiff: an empty diff is NOT trusted as record-only (nothing to classify)",
      diff: "",
      expect: false,
    },
  ];
  for (const c of recordOnlyCases) {
    const got = isRecordOnlyDiff(c.diff);
    const ok = got === c.expect;
    results.push({ name: c.name, ok, detail: ok ? `isRecordOnlyDiff=${got}` : `expected ${c.expect}, got ${got}` });
  }

  // --- resolutionAfterDiff --------------------------------------------------
  const resolutionCases = [
    {
      name: "resolutionAfterDiff: an added Resolution line changes the value",
      diff: "@@ -9,0 +10 @@\n+- **Resolution:** Superseded\n",
      prior: "Deferred",
      expect: "Superseded",
    },
    {
      name: "resolutionAfterDiff: a diff that never touches Resolution carries the prior value forward",
      diff: "@@ -9,0 +10 @@\n+- **Phase:** 1\n",
      prior: "Deferred",
      expect: "Deferred",
    },
    {
      // Was a stated gap ("prior carries forward"); `D-368` closes it. A return
      // deletes Resolution (`B-097`), and carrying the old value kept the entry
      // inside its old terminal episode (Lane B's `B-150` finding).
      name: "resolutionAfterDiff: a removed-line-only diff ends the disposition — the former stated gap, closed by D-368",
      diff: "@@ -9 +9,0 @@\n-- **Resolution:** Deferred\n",
      prior: "Deferred",
      expect: null,
    },
  ];
  for (const c of resolutionCases) {
    const got = resolutionAfterDiff(c.diff, c.prior);
    const ok = got === c.expect;
    results.push({ name: c.name, ok, detail: ok ? `resolution=${got}` : `expected ${c.expect}, got ${got}` });
  }

  // --- coveredCommits --------------------------------------------------------
  const coveredCases = [
    {
      name: "coveredCommits: a Return record's Returned-At-Commit is covered",
      text: "## Return record\n\n- **Returned-At-Commit:** abc1234\n",
      expect: ["abc1234"],
    },
    {
      name: "coveredCommits: a Terminal annotation record's Annotated-At-Commit is covered",
      text: "## Terminal annotation record\n\n- **Annotated-At-Commit:** def5678\n",
      expect: ["def5678"],
    },
    {
      name: "coveredCommits: several Terminal annotation records each contribute their own citation",
      text:
        "## Terminal annotation record\n\n- **Annotated-At-Commit:** aaa1111\n\n## Terminal annotation record\n\n- **Annotated-At-Commit:** bbb2222\n",
      expect: ["aaa1111", "bbb2222"],
    },
    {
      name: "coveredCommits: a fenced illustrative example contributes nothing",
      text: "```markdown\n## Terminal annotation record\n\n- **Annotated-At-Commit:** <commit>\n```\n",
      expect: [],
    },
    {
      name: "coveredCommits: a placeholder value is not a citation",
      text: "## Terminal annotation record\n\n- **Annotated-At-Commit:** <existing commit>\n",
      expect: [],
    },
  ];
  for (const c of coveredCases) {
    const got = [...coveredCommits(c.text)].sort();
    const ok = JSON.stringify(got) === JSON.stringify([...c.expect].sort());
    results.push({ name: c.name, ok, detail: ok ? `covered=${JSON.stringify(got)}` : `expected ${JSON.stringify(c.expect)}, got ${JSON.stringify(got)}` });
  }

  // --- git plumbing argument safety ------------------------------------------
  {
    const calls = [];
    const mockExec = (cmd, args) => {
      calls.push({ cmd, args });
      return "";
    };
    diffAt("docs\\handoff\\B-999.md", "aaa", "bbb", mockExec);
    const ok =
      calls.length === 1 &&
      calls[0].args[0] === "diff" &&
      calls[0].args[1] === "aaa" &&
      calls[0].args[2] === "bbb" &&
      calls[0].args[calls[0].args.length - 1] === "docs/handoff/B-999.md";
    results.push({
      name: "terminal-return: diffAt passes shas and a forward-slash path as separate inert arguments",
      ok,
      detail: ok ? "argument array confirmed" : `calls=${JSON.stringify(calls)}`,
    });
  }
  {
    const calls = [];
    const mockExec = (cmd, args, opts) => {
      calls.push({ cmd, args, opts });
      return "abc1234\ndef5678\n";
    };
    const out = fileHistory("docs\\handoff\\B-999 (evil) & whoami.md", { reverse: true, exec: mockExec });
    const ok =
      calls.length === 1 &&
      calls[0].cmd === "git" &&
      Array.isArray(calls[0].args) &&
      calls[0].args.includes("--reverse") &&
      calls[0].args[calls[0].args.length - 1] === "docs/handoff/B-999 (evil) & whoami.md" &&
      JSON.stringify(out) === JSON.stringify(["abc1234", "def5678"]);
    results.push({
      name: "terminal-return: fileHistory normalizes backslashes, requests --reverse, and passes the path as ONE inert argument",
      ok,
      detail: ok ? "argument array confirmed, path normalized" : `calls=${JSON.stringify(calls)}`,
    });
  }

  // Not a positive control in the usual sense: the live corpus is NOT
  // expected to be clean right now — `B-097`'s whole reason to exist is that
  // it presently is not, and that count will keep changing as entries get
  // returned. Asserting `findings.length === 0` here would be exactly the
  // stale-literal mistake `G91`/`G93` already named; asserting a specific
  // count would be worse. What stays true regardless is the SHAPE of the
  // result and that it actually runs against real history rather than
  // silently skipping.
  {
    const out = await runCheck(CHECK("terminal-return.mjs"));
    const ok =
      out.name === "terminal-return" &&
      Array.isArray(out.findings) &&
      typeof out.detail === "string" &&
      !out.skipped &&
      /file\(s\) with at least one terminal episode|no file has ever entered/.test(out.detail);
    results.push({
      name: "terminal-return: the live repository, unmutated — runs against real history, does not skip",
      ok,
      detail: ok ? out.detail : `unexpected shape: ${JSON.stringify(out)}`,
    });
  }
}

/**
 * `D-246` — the coverage-only manifest and exact source-path evidence
 * (`B119-GRAPH-SCOPE` Choice A, amending `D-231`). Every function under test
 * is PURE, so these cases need no git commits, graph file, mutation or restore.
 *
 * They pin the six properties `docs/handoff/B-119` named, plus the reverse
 * reference, so a future edit that loosens any of them fails here by name.
 */
/**
 * `D-408`: fragments never store graphify-derived clustering fields. Pure, so no graph or mutation.
 */
export async function graphCoverageDerivedFields(results) {
  const { derivedFieldFindings } = await import("../checks/graph-coverage.mjs");
  const add = (name, ok, detail) => results.push({ name, ok, detail });
  const clean = ["fragA.json", { nodes: [{ id: "a", label: "A" }], edges: [] }];
  const both = ["fragB.json", { nodes: [{ id: "b", label: "B", community: 28, community_name: "X" }] }];
  const nameOnly = ["fragC.json", { nodes: [{ id: "c", community_name: "Community 58" }] }];
  const manifest = ["docs-fragment.json", { files: ["x.md"], total_files: 1 }];

  add("derived fields: a fragment without clustering fields passes", derivedFieldFindings([clean, manifest]).length === 0,
    JSON.stringify(derivedFieldFindings([clean, manifest])));
  const f = derivedFieldFindings([both]);
  add("derived fields: community and community_name are each refused, naming fragment and node",
    f.length === 2 && f.every((x) => x.startsWith('fragB.json: node "b"')), JSON.stringify(f));
  add("derived fields: community_name alone is refused", derivedFieldFindings([nameOnly]).length === 1,
    JSON.stringify(derivedFieldFindings([nameOnly])));
  add("derived fields: a detect manifest (no nodes array) is not a fragment and is ignored",
    derivedFieldFindings([manifest]).length === 0, "manifest must not be read as a fragment");
}

export async function graphCoverageManifest(results) {
  const {
    COVERAGE_ONLY_MANIFEST,
    HISTORICAL_JOURNAL_PATHS,
    isCoverageExcludedPath,
    isExcludedPath,
    manifestViolations,
    evaluateCoverage,
    normalizeSourcePath,
  } = await import("../checks/governed-intent.mjs");

  const storyboard = "docs/journal/2026-08-18-storyboard-business-and-digital-twin.md";
  const traceability = "docs/governance/requirements-traceability-map.md";
  const journal = HISTORICAL_JOURNAL_PATHS[0];
  const add = (name, ok, detail) => results.push({ name, ok, detail });

  // 1. every manifest path is excluded from graph coverage
  const notExcluded = COVERAGE_ONLY_MANIFEST.filter((p) => !isCoverageExcludedPath(p));
  add(
    "graph-coverage: every manifest path is excluded from coverage",
    COVERAGE_ONLY_MANIFEST.length > 0 && notExcluded.length === 0,
    `not excluded: ${JSON.stringify(notExcluded)}`,
  );

  // 2. the same paths stay visible to docs-drift — the base matcher does not exclude them
  const driftHidden = COVERAGE_ONLY_MANIFEST.filter(
    (p) => isExcludedPath(p) || classifyChangedPaths([p]).excludedOnly,
  );
  add(
    "graph-coverage: every manifest path remains visible to docs-drift",
    driftHidden.length === 0,
    `hidden from drift: ${JSON.stringify(driftHidden)}`,
  );

  // 3. no broad glob: exact entries only, canonical sources stay coverage-required
  const globby = COVERAGE_ONLY_MANIFEST.filter((p) => /[*?[\]{}]/.test(p));
  add(
    "graph-coverage: the manifest holds exact paths, never a glob",
    globby.length === 0,
    `glob characters in: ${JSON.stringify(globby)}`,
  );
  add(
    "graph-coverage: the canonical storyboard and the traceability map stay coverage-required",
    !isCoverageExcludedPath(storyboard) && !isCoverageExcludedPath(traceability),
    `storyboard excluded=${isCoverageExcludedPath(storyboard)}, traceability excluded=${isCoverageExcludedPath(traceability)}`,
  );
  add(
    "graph-coverage: a lookalike of a manifest journal is not excluded (no prefix or suffix matching)",
    !isCoverageExcludedPath(`${journal}.bak`) &&
      !isCoverageExcludedPath(journal.replace("2026-08-18", "2026-08-99")),
    "a path that only resembles a manifest entry must stay coverage-required",
  );

  // 4. a mixed governed/handoff advance still marks the graph stale, including a manifest path
  const mixed = classifyChangedPaths(["docs/handoff/B-999-example.md", journal]);
  add(
    "graph-coverage: a mixed handoff + manifest-journal advance still marks the graph stale",
    mixed.excludedOnly === false && mixed.governed.length === 1,
    `excludedOnly=${mixed.excludedOnly}, governed=${JSON.stringify(mixed.governed)}`,
  );

  // 5. reverse reference: a later live citation removes the exclusion by failing, and names it
  const cited = manifestViolations(
    new Map([["docs/Modular_PRD.md", `see ${journal.slice(journal.lastIndexOf("/") + 1)} for history`]]),
  );
  add(
    "graph-coverage: a live source citing a manifest journal fails closed and names both paths",
    cited.length === 1 && cited[0].path === journal && cited[0].citedBy === "docs/Modular_PRD.md",
    JSON.stringify(cited),
  );
  const notLive = manifestViolations(
    new Map([
      ["docs/journal/2026-08-20-other.md", journal.slice(journal.lastIndexOf("/") + 1)],
      ["docs/handoff/B-999-example.md", journal.slice(journal.lastIndexOf("/") + 1)],
    ]),
  );
  add(
    "graph-coverage: a citation from another journal or the handoff worklog is not a violation",
    notLive.length === 0,
    JSON.stringify(notLive),
  );

  // 6. every non-excluded missing path is reported; the test is EXACT source_file, not a basename
  const docPaths = ["docs/Modular_PRD.md", "docs/README.md", "docs/handoff/B-999-example.md", journal];
  const strong = evaluateCoverage({
    docPaths,
    nodes: [
      { source_file: "docs\\Modular_PRD.md" }, // backslash form still normalizes to a match
      // a node that merely MENTIONS README.md elsewhere must not cover docs/README.md
      { source_file: "docs/v1/README.md", label: "README.md" },
    ],
  });
  add(
    "graph-coverage: a document is covered only by a node whose source_file equals its path",
    JSON.stringify(strong.missing) === JSON.stringify(["docs/README.md"]),
    `missing=${JSON.stringify(strong.missing)}`,
  );
  add(
    "graph-coverage: excluded classes never appear as missing",
    !strong.missing.includes("docs/handoff/B-999-example.md") && !strong.missing.includes(journal),
    `missing=${JSON.stringify(strong.missing)}`,
  );
  add(
    "graph-coverage: source paths normalize to forward slashes",
    normalizeSourcePath(".\\docs\\a\\b.md") === "docs/a/b.md",
    normalizeSourcePath(".\\docs\\a\\b.md"),
  );
}

const DOCS_README = "docs/README.md";
const B140 = "docs/handoff/B-140-sv002-route-c-access-path-corruption.md";

/**
 * `D-297` — the `B-140` path corruption, which recurred after a manual repair.
 *
 * Built by `String.raw` and explicit `\r`, never through a shell, because a
 * shell layer is exactly how the defect was produced both times.
 */
export async function textIntegrity(results) {
  const readmeOrig = read(DOCS_README);
  const b140Orig = read(B140);
  const restoreAll = () => {
    write(DOCS_README, readmeOrig);
    write(B140, b140Orig);
  };
  const good = "`" + String.raw`C:\Users\example\kit\ `.trimEnd() + "`";

  await fixture(results, {
    name: "text-integrity: the live corpus, unmutated",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => {},
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "text-integrity: CRLF line endings are not a finding",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(DOCS_README, readmeOrig.replace(/\r?\n/g, "\r\n")),
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "text-integrity: an intact drive path is not a finding",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(DOCS_README, readmeOrig + `\nThe kit lives at ${good}.\n`),
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "text-integrity: a bare carriage return inside a path (the B-140 shape)",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(DOCS_README, readmeOrig + "\nThe kit lives at `C:Users\robertkit`.\n"),
    restore: restoreAll,
    expect: "a bare carriage return",
  });
  await fixture(results, {
    name: "text-integrity: another control character",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(DOCS_README, readmeOrig + "\nA form feed \f here.\n"),
    restore: restoreAll,
    expect: "control character U+000C",
  });
  await fixture(results, {
    name: "text-integrity: a drive path that lost its separators, no control character",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(DOCS_README, readmeOrig + "\nThe checkout is `C:gitmy-editorial-app`.\n"),
    restore: restoreAll,
    expect: "has no separator after the colon",
  });
  await fixture(results, {
    name: "text-integrity: a spliced undefined after a heading (the D-380 shape, rule 3 from D-381)",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(DOCS_README, readmeOrig + "\n# Attempt record (setup validation)undefined; a note |\n"),
    restore: restoreAll,
    expect: 'spliced "undefined"',
  });
  await fixture(results, {
    name: "text-integrity: prose that says undefined is not a finding",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () =>
      write(DOCS_README, readmeOrig + '\nThe domain is **undefined**, the fallback "undefined" is gone, and x is undefined.\n'),
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "text-integrity: docs/handoff/ may quote a spliced undefined as evidence",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(B140, b140Orig + "\nQuoted evidence: (setup validation)undefined; a note\n"),
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "text-integrity: docs/handoff/ may quote a lost-separator path as evidence",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(B140, b140Orig + "\nQuoted evidence: `C:gitmy-editorial-app`.\n"),
    restore: restoreAll,
    shouldPass: true,
  });
  await fixture(results, {
    name: "text-integrity: docs/handoff/ is NOT exempt from the control-character rule",
    modulePath: CHECK("text-integrity.mjs"),
    mutate: () => write(B140, b140Orig + "\nQuoted evidence: `C:\robertaoai`.\n"),
    restore: restoreAll,
    expect: "a bare carriage return",
  });
}

/**
 * `rule-budget` (`D-324`, applied by `D-337`) — replaces `shared-core-hash`. The one-core design fails
 * in ways parity never saw: an over-budget `AGENTS.md`, an import Claude Code drops SILENTLY
 * (`D-327`), a second copy of the core, a rule hidden in a stripped HTML comment.
 */
export async function ruleBudget(results) {
  const A = "AGENTS.md", C = "CLAUDE.md", G = "GEMINI.md";
  const a = read(A), c = read(C), g = read(G);
  const restoreAll = () => { write(A, a); write(C, c); write(G, g); };
  const core = a.split("\n").find((l) => l.trim().length >= 60);
  const cases = [
    ["the live rule files, unmutated", () => {}, null],
    ["AGENTS.md over the 5,400-character working ceiling", () => write(A, a + "x".repeat(3000) + "\n"), "over the 5400-character working ceiling"],
    ["CLAUDE.md without its @AGENTS.md line", () => write(C, c.replace(/^@AGENTS\.md\n/m, "")), "has no `@AGENTS.md` import line"],
    ["CLAUDE.md importing a file that does not exist (the silent D-327 drop)", () => write(C, "@docs/no-such-rules.md\n" + c), "drops it SILENTLY"],
    ["a copy of the shared core in GEMINI.md", () => write(G, g + "\n" + core + "\n"), "repeats 1 line(s) of the shared core"],
    ["a rule inside an HTML comment", () => write(C, c + "\n<!-- a rule nobody receives -->\n"), "contains an HTML comment"],
  ];
  for (const [label, mutate, expect] of cases) {
    await fixture(results, {
      name: `rule-budget: ${label}`,
      modulePath: CHECK("rule-budget.mjs"),
      mutate,
      restore: restoreAll,
      ...(expect ? { expect } : { shouldPass: true }),
    });
  }
}

/**
 * `D-396` (`GR-013`) — the restore puts each path back to its baseline and refuses
 * rather than delete what it did not create. G13-2/3/4 from `GR-012-013-SPEC.md`
 * §1.4, plus the two refusals. Works in an untracked probe folder it removes.
 */
export async function snapshotRestore(results) {
  const probe = ".fixture-snapshot-probe";
  const dir = `${probe}/skills/sync-docs`;
  const file = `${dir}/SKILL.md`;
  const tree = [probe, `${probe}/skills`, dir, file];
  const push = (name, ok, detail) => results.push({ name, ok, detail });
  // Probe cleanup removes only the names this suite creates — no recursive delete here either.
  const clear = () => {
    for (const f of [file, `${dir}/notes.md`, `${dir}/foreign.md`]) rmSync(f, { force: true });
    for (const d of [dir, `${probe}/skills`, probe]) if (existsSync(d) && readdirSync(d).length === 0) rmdirSync(d);
  };
  clear();
  try {
    // G13-2: absent at start → absent after.
    let undo = snapshot(tree);
    mkdirSync(dir, { recursive: true });
    write(file, "x");
    undo();
    push("restore: a directory absent at start is absent after (G13-2)", !existsSync(probe), existsSync(probe) ? "left behind" : "removed");

    // G13-3: already empty at start → still there and empty.
    mkdirSync(dir, { recursive: true });
    undo = snapshot(tree);
    write(file, "x");
    undo();
    const empty = existsSync(dir) && readdirSync(dir).length === 0;
    push("restore: a directory empty at start stays, empty (G13-3)", empty, empty ? "kept, empty" : "changed");
    clear();

    // G13-4: user content at start → untouched; a user's own file keeps its bytes.
    mkdirSync(dir, { recursive: true });
    write(`${dir}/notes.md`, "user");
    write(file, "user skill");
    undo = snapshot(tree);
    write(file, "# duplicate");
    undo();
    const kept = read(`${dir}/notes.md`) === "user" && read(file) === "user skill";
    push("restore: user content and a user's own file are untouched (G13-4)", kept, kept ? "bytes preserved" : "user content changed");
    clear();

    // Refusal: a created directory that gains foreign content is not deleted.
    undo = snapshot(tree);
    mkdirSync(dir, { recursive: true });
    write(`${dir}/foreign.md`, "not the fixture's");
    let threw = "";
    try { undo(); } catch (e) { threw = e.message; }
    const refused = threw.includes("not empty") && existsSync(`${dir}/foreign.md`);
    push("restore: a created directory holding foreign content is refused, not deleted", refused, refused ? "refused, content kept" : `threw="${threw}"`);
    clear();

    // Refusal: a path outside the target is never managed.
    let outside = "";
    try { snapshot(["../outside-the-target"]); } catch (e) { outside = e.message; }
    push("restore: a path outside the target is refused", outside.includes("outside"), outside || "accepted");
  } finally {
    clear();
  }
}

/**
 * `D-398` (`B-155` F1) — physical containment. Each case puts a sentinel
 * OUTSIDE the snapshot root, tries one escape route, and passes only if the
 * snapshot or restore refuses AND the sentinel's bytes are unchanged. A late
 * exception after an outside write fails the case. Junctions need no admin
 * rights on Windows. Cleanup removes only the exact names created here.
 */
export async function snapshotContainment(results) {
  const P = resolve(".fixture-containment-probe");
  const root = join(P, "root");
  const outside = join(P, "outside");
  const sentinel = join(outside, "file.txt");
  const SENT = "EXTERNAL USER DATA";
  const created = []; // exact paths to remove, in reverse order
  const mk = (d) => { mkdirSync(d); created.push(d); };
  const wf = (f, s) => { writeFileSync(f, s); if (!created.includes(f)) created.push(f); };
  const junction = (link, to) => { symlinkSync(to, link, "junction"); created.push(link); };
  const unlinkAny = (p) => {
    let st; try { st = lstatSync(p); } catch { return; }
    if (st.isSymbolicLink()) { try { unlinkSync(p); } catch { rmdirSync(p); } }
    else if (st.isDirectory()) { if (readdirSync(p).length === 0) rmdirSync(p); }
    else unlinkSync(p);
  };
  const tidy = () => { while (created.length) unlinkAny(created.pop()); };
  const fresh = () => {
    tidy();
    mk(P); mk(root); mk(outside); wf(sentinel, SENT);
  };
  const outsideIntact = () => readFileSync(sentinel, "utf8") === SENT && readdirSync(outside).length === 1;
  const caseOf = async (name, run) => {
    fresh();
    let refused = "";
    try { await run(); } catch (e) { refused = e.message; }
    const intact = outsideIntact();
    results.push({ name, ok: Boolean(refused) && intact, detail: !refused ? "NOT refused" : intact ? `refused, outside unchanged — ${refused.slice(0, 90)}` : "outside bytes CHANGED" });
  };

  try {
    // Positive control: an ordinary contained file, directory and absent descendant restore cleanly.
    fresh();
    mk(join(root, "parent")); wf(join(root, "parent", "file.txt"), "ORIGINAL");
    let undo = snapshot([join(root, "parent"), join(root, "parent", "file.txt"), join(root, "new"), join(root, "new", "x.txt")], { roots: [root] });
    writeFileSync(join(root, "parent", "file.txt"), "CHANGED");
    mkdirSync(join(root, "new")); writeFileSync(join(root, "new", "x.txt"), "x");
    undo();
    const ok = readFileSync(join(root, "parent", "file.txt"), "utf8") === "ORIGINAL" && !existsSync(join(root, "new")) && outsideIntact();
    results.push({ name: "containment: ordinary contained paths restore cleanly (positive control)", ok, detail: ok ? "restored" : "not restored" });
    // The root itself as a managed path.
    fresh();
    undo = snapshot([root], { roots: [root] });
    undo();
    results.push({ name: "containment: the root as a managed path restores cleanly", ok: existsSync(root), detail: "root kept" });

    await caseOf("containment: ancestor already a junction at capture is refused", () => {
      junction(join(root, "parent"), outside);
      snapshot([join(root, "parent", "file.txt")], { roots: [root] });
    });
    await caseOf("containment: ancestor replaced by a junction after capture is refused before any write (B-155 F1)", () => {
      mk(join(root, "parent")); wf(join(root, "parent", "file.txt"), "ORIGINAL");
      const u = snapshot([join(root, "parent"), join(root, "parent", "file.txt")], { roots: [root] });
      unlinkAny(join(root, "parent", "file.txt")); created.splice(created.indexOf(join(root, "parent", "file.txt")), 1);
      unlinkAny(join(root, "parent")); created.splice(created.indexOf(join(root, "parent")), 1);
      junction(join(root, "parent"), outside);
      u();
    });
    await caseOf("containment: a baseline file replaced by a junction is refused", () => {
      wf(join(root, "file.txt"), "ORIGINAL");
      const u = snapshot([join(root, "file.txt")], { roots: [root] });
      unlinkAny(join(root, "file.txt")); created.splice(created.indexOf(join(root, "file.txt")), 1);
      junction(join(root, "file.txt"), outside);
      u();
    });
    await caseOf("containment: an allowed root replaced by a junction is refused", () => {
      wf(join(root, "file.txt"), "ORIGINAL");
      const u = snapshot([join(root, "file.txt")], { roots: [root] });
      const moved = join(P, "root-moved");
      renameSync(root, moved); created[created.indexOf(root)] = moved;
      created.splice(created.indexOf(join(root, "file.txt")), 1, join(moved, "file.txt"));
      junction(root, outside);
      u();
    });
    await caseOf("containment: an allowed root replaced by a file is refused", () => {
      const u = snapshot([join(root, "a.txt")], { roots: [root] });
      rmdirSync(root); created.splice(created.indexOf(root), 1);
      wf(root, "now a file");
      u();
    });
    await caseOf("containment: an absent descendant under a later junction is refused before delete", () => {
      const u = snapshot([join(root, "parent"), join(root, "parent", "file.txt")], { roots: [root] });
      junction(join(root, "parent"), outside);
      u(); // would delete outside/file.txt through the junction
    });
    await caseOf("containment: an ordinary directory substituted under the same name is refused", () => {
      mk(join(root, "parent")); wf(join(root, "parent", "file.txt"), "ORIGINAL");
      const u = snapshot([join(root, "parent", "file.txt")], { roots: [root] });
      unlinkAny(join(root, "parent", "file.txt"));
      rmdirSync(join(root, "parent"));
      mkdirSync(join(root, "parent")); // same spelling, different object
      u();
    });
    // `D-399` (`B-155` F1 second repair) — hard links and regular-file identity.
    await caseOf("containment: a hard-linked file is refused at capture", () => {
      linkSync(sentinel, join(root, "file.txt")); created.push(join(root, "file.txt"));
      snapshot([join(root, "file.txt")], { roots: [root] });
    });
    await caseOf("containment: a file replaced by a hard link after capture is refused before any write", () => {
      wf(join(root, "file.txt"), "ORIGINAL");
      const u = snapshot([join(root, "file.txt")], { roots: [root] });
      unlinkSync(join(root, "file.txt"));
      linkSync(sentinel, join(root, "file.txt")); // same name, now another name of the outside object
      u();
    });
    await caseOf("containment: an ordinary file replaced under the same name is refused", () => {
      wf(join(root, "file.txt"), "ORIGINAL");
      const u = snapshot([join(root, "file.txt")], { roots: [root] });
      renameSync(join(root, "file.txt"), join(root, "kept.txt")); created.push(join(root, "kept.txt"));
      writeFileSync(join(root, "file.txt"), "REPLACEMENT"); // different object, same spelling
      u();
    });
    // Positive controls: a singly linked file edited in place, and a deleted one, both restore.
    fresh();
    wf(join(root, "file.txt"), "ORIGINAL");
    undo = snapshot([join(root, "file.txt")], { roots: [root] });
    writeFileSync(join(root, "file.txt"), "EDITED IN PLACE");
    undo();
    let back = readFileSync(join(root, "file.txt"), "utf8") === "ORIGINAL" && outsideIntact();
    results.push({ name: "containment: a singly linked file edited in place restores (positive control)", ok: back, detail: back ? "restored" : "not restored" });
    undo = snapshot([join(root, "file.txt")], { roots: [root] });
    unlinkSync(join(root, "file.txt"));
    undo();
    back = existsSync(join(root, "file.txt")) && readFileSync(join(root, "file.txt"), "utf8") === "ORIGINAL" && outsideIntact();
    results.push({ name: "containment: a deleted baseline file is recreated through unchanged parents (positive control)", ok: back, detail: back ? "recreated" : "not recreated" });

    await caseOf("containment: a path outside every root has no record and is refused", () => {
      snapshot([sentinel], { roots: [root] });
    });
  } finally {
    tidy();
  }
}

export const SUITES = [
  ["handoff metadata and closure fields (`D-102`)", handoffFields],
  ["return record form (`B-097`)", returnRecordForm],
  ["terminal annotation record form (`B-113`)", terminalAnnotationForm],
  ["re-close record and Verified-By header rule (`D-364` U1)", recloseRecordForm],
  ["singleton header cardinality (`B-116` item 5, `D-375`)", singletonCardinality],
  ["terminal-return history-aware detection (`B-097`)", terminalReturnDecision],
  ["terminal-return episode boundaries and preview (`D-368`)", terminalEpisodeBoundaries],
  ["Gate 2 mode: report always, fail only under a claim (`D-364` U2, `D-367`)", gate2Mode],
  ["tier sweep fallback (`G98`, raised as `B-054`)", tierSweep],
  ["retention policy coupling (`D-134`)", retentionPolicyCoupling],
  ["phase-scoped closure gating (`D-102`)", phaseScope],
  ["sync-docs uniqueness (`D-102`)", syncDocs],
  ["baseline-aware restore (`D-396`, `GR-013`)", snapshotRestore],
  ["physical containment of restore (`D-398`, `B-155` F1)", snapshotContainment],
  ["lane state (`D-103`)", laneState],
  ["channel documentation (`D-104`)", channelDocs],
  ["lane crossing declaration (`D-105`)", laneGate],
  ["lane-boundary tool-crossing retirement (`D-227`, applied by `D-228`)", laneBoundaryToolCrossing],
  ["governed-intent exclusion matcher (`D-231`)", governedIntentExclusion],
  ["graph-coverage manifest and exact source-path evidence (`D-246`)", graphCoverageManifest],
  ["graph-coverage fragment derived-field rule (`D-408`)", graphCoverageDerivedFields],
  ["docs-drift argument safety (`B-109`)", docsDriftArgumentSafety],
  ["config coupling (`C-17`, raised as `B-024`)", configCoupling],
  ["reopens-phase (`C-19`, raised as `B-025`)", reopensPhase],
  ["fixture retry resilience (`D-139`, raised against this session's own run)", retryResilience],
  ["text integrity (`D-297`, the `B-140` recurrence)", textIntegrity],
  ["rule budget and single core (`D-324`, applied by `D-337`)", ruleBudget],
];
