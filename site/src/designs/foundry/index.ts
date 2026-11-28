import { INSTALL_ID, installGuide } from "../install-guide";
import { questionFor } from "../../checks";
import { ACTION_REPO_URL, METHODOLOGY_VERSION, REPO_URL } from "../../config";
import { anchorCaveat, coverageFacts, plural } from "../../coverage";
import { defineTerm } from "../../glossary";
import { lookupFacts } from "../../listing";
import { LOCAL_SECTION_ID, LOCAL_TITLE, localLaneBody } from "../../methodology-local";
import { CONTROL_CLASSES } from "../../reclassify";
import { COVERAGE_FLOOR_NA, COVERAGE_FLOOR_PROVISIONAL, PHASE_NAMES, PHASES } from "../../scoring";
import type { ScanRecord } from "../../schema";
import {
  LANE_TITLE, LOCAL_RECORD_PUBLISHED, LOCAL_SIGNATURE_NAMESPACE, LOCAL_SIGNATURE_PUBLISHED,
  localOverlayCount, lookupLocalTrust, lookupTrust, resolveTrustKind,
  type TrustInfo, type TrustKind,
} from "../../trust";
import { compareSection } from "../compare-shared";
import { directoryTermsNote, exemplarPanels, searchControl, threatStrip } from "../home-shared";
import { changelogItems, EVIDENCE_CLASS_RULES, scanProtocolIntro } from "../methodology-shared";
import { sharedComponentCss } from "../shared-css";
import { contradictionSentence, factSentences, selfReportSentence, staleSentence } from "../shared-facts";
import { listingShareUrl, LOCAL_METHODOLOGY_SHARE_URL, METHODOLOGY_SHARE_URL } from "../share-urls";
import { exposurePanel, threatsSection } from "../threats-shared";
import type { Design, DesignCtx } from "../types";
import { CSS } from "./styles";

const head = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&amp;family=IBM+Plex+Sans:wght@400;500;600;700&amp;display=swap">`;

function esc(s: unknown): string {
  return String(s ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

const mark = `<svg viewBox="0 0 30 30" fill="none" width="28" height="28" aria-hidden="true">
<path d="M3 18h7l3-8 4 13 3-5h7M3 4h24v22H3z" stroke="currentColor" stroke-width="1.5"/>
</svg>`;

function page(ctx: DesignCtx, title: string, body: string): string {
  const nav = (id: string, label: string, path: string) =>
    `<a href="${ctx.h(path)}"${ctx.active === id ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark"><title>${esc(title)} · SSCS Bootstrapper</title>
${ctx.canonical ? `<link rel="canonical" href="${esc(ctx.canonical)}">` : ""}${head}
<link rel="stylesheet" href="${ctx.h("style.css")}"></head>
<body class="fd-body">
<a class="fd-skip" href="#content">Skip to content</a>
<header class="fd-header"><div class="fd-frame fd-header-inner">
<a class="fd-brand" href="${ctx.h("")}">${mark}<span>SSCS Bootstrapper</span></a>
<nav aria-label="Main">${nav("directory", "Directory", "directory/")}${nav("methodology", "Methodology", "methodology/")}<a href="${REPO_URL}">Source</a></nav>
</div></header>
<main id="content" class="fd-frame">${body}</main>
<footer class="fd-footer"><div class="fd-frame"><a href="${ctx.h("")}">SSCS Bootstrapper</a><span>Open source · Apache-2.0</span><a href="#content">Back to top</a></div></footer>
${ctx.switcher}
</body></html>`;
}

const PHASE_LABELS = [
  "Changes and commits", "Dependencies", "Build receipts",
  "Code and build checks", "Ongoing checks", "Publishing",
] as const;

function renderHome(records: ScanRecord[], ctx: DesignCtx): string {
  const counts = PHASES.map(p => records.reduce((n, r) =>
    n + r.controls.filter(c => c.phase === p && c.in_scope).length, 0));
  const total = Math.max(1, ...counts);
  return page(ctx, "Open security scans", `
<section class="fd-home-hero">
<div class="fd-intro">
<h1>Put safeguards<br>to work.</h1>
<p>Install SSCSB to set up and verify supply-chain controls in a Git repository. Inspect a public scan to see how the results read.</p>
<a class="fd-install-cta" href="#${INSTALL_ID}">Install SSCSB</a>
${searchControl(ctx.h, records, { label: "Find a repository or request a scan", placeholder: "owner/repo", scanCopy: "Not listed yet. Ask for a scan. Every result is reviewed before it appears." })}
<a class="fd-text-link" href="${ctx.h("directory/")}">Browse the full directory <span aria-hidden="true">→</span></a>
</div>
<figure class="fd-instrument">
<div class="fd-instrument-title"><h2>Scan profile</h2><strong class="fd-readout">${records.length} <small>${records.length === 1 ? "repository" : "repositories"}</small></strong></div>
<ol class="fd-calibration">${PHASES.map((p, i) => {
  const n = counts[i] ?? 0;
  return `<li><span class="fd-pn">P${p}</span><span>${PHASE_LABELS[i]}</span><meter aria-hidden="true" min="0" max="${total}" value="${n}"></meter><data value="${n}">${n}</data></li>`;
}).join("")}</ol>
<figcaption>Checks in scope across the directory. Bars show volume, not how many passed.</figcaption>
</figure>
</section>
${installGuide("fd")}
<section class="fd-home-body" aria-label="What the directory measures">
<div class="fd-section-label"><h2>Read the records</h2><p>Scan results show the checks this tool can perform. They do not establish that a project is secure.</p></div>
<div class="hp-panels">${exemplarPanels(ctx.h, records, ctx.trust, ctx.localTrust)}</div>
${threatStrip(ctx.h)}
</section>`);
}

const slug = (r: ScanRecord) => `${r.repo.owner}/${r.repo.name}`;
const path = (r: ScanRecord) => `directory/${r.repo.owner.toLowerCase()}--${r.repo.name.toLowerCase()}/`;
const percent = (p: number | null) =>
  typeof p === "number" && Number.isFinite(p) ? `${p}%` : "No evidence";

function runLink(raw: unknown): string {
  if (typeof raw !== "string") return "";
  try {
    const u = new URL(raw);
    if (u.origin === "https://github.com" && !u.username && !u.password &&
        /^\/[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+\/actions\/runs\/\d+$/.test(u.pathname)) {
      return ` <a href="${esc(u.origin + u.pathname)}">Scan run</a>`;
    }
  } catch { /* A malformed link is not a scan receipt. */ }
  return "";
}
const lanes: Readonly<Record<TrustKind, string>> = {
  verified: "Verified CI", "unsigned-action": "Unsigned CI", local: "Signed local", external: "External",
};

function lane(kind: TrustKind): string {
  return `<span class="fd-lane" data-provenance="${kind}" title="${esc(LANE_TITLE[kind])}">${lanes[kind]}</span>`;
}

function issueLink(r: ScanRecord, title: string, lines: string[]): string {
  const target = `https://github.com/${encodeURIComponent(r.repo.owner)}/${encodeURIComponent(r.repo.name)}/issues/new`;
  return `${target}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function coverage(r: ScanRecord, lt?: TrustInfo, suggest = false): string {
  const f = coverageFacts(r, localOverlayCount(lt));
  if (!f.belowFloor) return "";
  const ids = r.controls.filter(c => c.in_scope && c.scan_outcome === "unverified").map(c => c.id);
  const names = ids.length
    ? `<details><summary>Which checks went unanswered?</summary><ul>${ids.map(id => `<li><code>${esc(id)}</code></li>`).join("")}</ul></details>`
    : "";
  const missing = `${plural(f.unverified)} could not be answered.`;
  const rule = f.belowNaFloor
    ? `Under ${COVERAGE_FLOOR_NA}%: not enough evidence for a grade.`
    : `Under ${COVERAGE_FLOOR_PROVISIONAL}%: the grade is provisional.`;
  const next = f.state === "fixable-by-local"
    ? `A local scan could clear the coverage floor by answering ${plural(f.localResolvable)}.`
    : f.state === "partly-fixable-by-local"
      ? `A local scan could answer ${plural(f.localResolvable)}, but would not clear the floor.`
      : f.state === "local-applied"
        ? `The signed local scan answered ${plural(f.resolvedByLocal)}. The other gaps in coverage need independent evidence.`
        : "A local scan cannot answer the remaining checks on its own. Publish evidence for the unanswered controls.";
  const caution = anchorCaveat(f);
  const request = issueLink(r, "Publish a signed local sscsb scan", [
    `This scan could not answer ${plural(f.localResolvable)} that a maintainer can check locally:`,
    listingShareUrl(r.repo.owner, r.repo.name), "", ...f.nudgeCommands, "",
    `Local methodology: ${LOCAL_METHODOLOGY_SHARE_URL}`,
  ]);
  return `<div class="fd-coverage"><p><strong>${percent(f.coverage)} coverage.</strong> ${rule} ${missing}</p>
${names}<p>${next}</p>${f.state === "fixable-by-local" || f.state === "partly-fixable-by-local"
  ? `${caution ? `<p>${esc(caution)}</p>` : ""}<pre><code>${esc(f.nudgeCommands.join("\n"))}</code></pre>${suggest ? `<p><a href="${esc(request)}">Suggest a local scan</a></p>` : ""}` : ""}</div>`;
}

const EMPTY = `<script>
(function(){
  var notes=document.getElementById("fd-empty");
  var body=document.querySelector("table.directory tbody");
  var input=document.getElementById("dir-filter");
  var only=document.getElementById("dir-incomplete");
  if(!body||!notes)return;
  function sync(){
    var any=Array.from(body.rows).some(function(row){return row.style.display!=="none";});
    notes.hidden=any;
  }
  new MutationObserver(sync).observe(body,{subtree:true,attributes:true,attributeFilter:["style"]});
  var reset=document.getElementById("fd-reset");
  reset.addEventListener("click",function(){
    input.value="";
    only.checked=false;
    input.dispatchEvent(new Event("input",{bubbles:true}));
    only.dispatchEvent(new Event("change",{bubbles:true}));
    input.focus();
  });
  sync();
})();
</script>`;

function renderDirectory(records: ScanRecord[], ctx: DesignCtx): string {
  const rows = records.map(r => {
    const lt = lookupLocalTrust(ctx.localTrust, r);
    const ts = lookupTrust(ctx.trust, r);
    const kind = resolveTrustKind(r, ts, lt);
    const facts = lookupFacts(ctx.facts, r);
    const contradiction = facts ? contradictionSentence(facts) : null;
    const stale = facts ? staleSentence(facts) : null;
    const selfReport = facts ? selfReportSentence(facts, r.score) : null;
    const note = coverage(r, lt);
    return `<tr role="row" data-name="${esc(slug(r).toLowerCase())}" data-grade="${r.score.grade}" data-lane="${kind}"
 data-coverage="${esc(r.score.evidence_coverage_percent)}" data-scanned="${esc(r.scanned_at.slice(0, 10))}"
 data-complete="${note === "" ? 1 : 0}" data-contradictions="${facts?.contradictions.length ?? 0}">
<th scope="row" role="rowheader"><a href="${ctx.h(path(r))}">${esc(slug(r))}</a><p>${esc(r.repo.description)}</p>
${contradiction ? `<p class="fd-alert">${esc(contradiction)}</p>` : ""}
${stale ? `<p>${esc(stale)}</p>` : ""}${selfReport ? `<p>${esc(selfReport)}</p>` : ""}${note}</th>
<td role="cell" data-label="Grade"><span class="fd-grade">${r.score.grade}</span>${r.score.provisional ? "<small>Provisional</small>" : ""}</td>
<td role="cell" data-label="Passed">${percent(r.score.overall_percent)}</td><td role="cell" data-label="Coverage">${percent(r.score.evidence_coverage_percent)}</td>
<td role="cell" data-label="Source">${lane(kind)}${lt && kind !== "local" ? "<small>Also has signed local evidence</small>" : ""}</td>
<td role="cell" data-label="Scan date"><time datetime="${esc(r.scanned_at.slice(0, 10))}">${esc(r.scanned_at.slice(0, 10))}</time></td>
</tr>`;
  }).join("");
  return page(ctx, "Scan directory", `
<div class="fd-pagehead"><h1>Scan directory</h1><p>Browse the public records. Every listing keeps the grade, coverage, and source separate.</p></div>
<div class="fd-workbench">
<aside class="fd-controls" aria-label="Directory filters">
${searchControl(ctx.h, records, { label: "Find a repository or request a scan", placeholder: "owner/repo", scanCopy: "Not listed yet. You can request an external scan." })}
<div class="fd-filter"><label for="dir-sort">Sort by</label><select id="dir-sort"><option value="grade">Grade</option><option value="coverage">Coverage</option><option value="name">Name</option><option value="scanned">Most recent</option></select></div>
<label class="fd-switch"><input id="dir-incomplete" type="checkbox"> Coverage under ${COVERAGE_FLOOR_PROVISIONAL}% only</label>
</aside>
<section class="fd-results" aria-label="Scan results">
<div class="fd-section-label"><h2>Repository records</h2><output id="dir-count" aria-live="polite">${records.length} of ${records.length} shown</output></div>
${records.length ? `<div class="fd-table"><table class="directory" role="table"><thead role="rowgroup"><tr role="row"><th scope="col">Repository</th><th scope="col">Grade</th><th scope="col">Passed</th><th scope="col">Coverage</th><th scope="col">Source</th><th scope="col">Date</th></tr></thead>
<tbody role="rowgroup">${rows}</tbody></table></div><div id="fd-empty" hidden><p>No repository records match these filters.</p><button id="fd-reset" type="button" class="btn-outline">Clear filters</button></div>` : "<p>No scans have been published yet.</p>"}
${directoryTermsNote(ctx.h)}
</section>
</div>${records.length ? EMPTY : ""}`);
}

function source(r: ScanRecord, ctx: DesignCtx, kind: TrustKind, t?: TrustInfo, lt?: TrustInfo): string {
  const h = (name: string) => ctx.h(path(r) + name);
  const request = issueLink(r, "Publish an authenticated sscsb supply-chain scan", [
    "This listing used an external scan:", listingShareUrl(r.repo.owner, r.repo.name), "",
    "Could you publish a signed record from the repository’s workflow?", `${ACTION_REPO_URL}#quickstart`,
    `Methodology: ${METHODOLOGY_SHARE_URL}`,
  ]);
  const local = lt ? `<h3>Local scan — signature verified</h3>
<p>The approved signer <code>${esc(lt.signer ?? "")}</code> supplied this record. It is weaker than verified CI: it proves who signed the claim, not which workflow ran.</p>
<p><a href="${h(LOCAL_RECORD_PUBLISHED)}">Signed local record</a> · <a href="${h(LOCAL_SIGNATURE_PUBLISHED)}">Detached signature</a></p>
<pre><code>ssh-keygen -Y verify -f allowed_signers -I "${esc(lt.signer ?? "")}" -n ${LOCAL_SIGNATURE_NAMESPACE} -s ${LOCAL_SIGNATURE_PUBLISHED} &lt; ${LOCAL_RECORD_PUBLISHED}</code></pre>` : "";
  const ci = kind === "verified" && t ? `<h3>Authenticated scan — signature verified</h3>
<p>The repository’s own workflow produced this record. The directory verified its identity <code>${esc(t.identity ?? "")}</code>${t.commit ? ` at commit <code>${esc(t.commit.slice(0, 12))}</code>` : ""}.</p>
<p><a href="${h("scan-record.json")}">Scan record</a> · <a href="${h("scan-record.json.sigstore.json")}">Signature bundle</a></p>`
    : kind === "unsigned-action" ? `<h3>Authenticated scan — unsigned</h3>
<p>The repository’s own CI submitted the record, but there is no verified signature. This is an unverified claim. <a href="${ACTION_REPO_URL}#signed-records">Learn how to sign the next scan</a>.</p>
<p><a href="${h("scan-record.json")}">Scan record</a></p>`
    : kind === "external" ? `<h3>Improve this score</h3><p>This is an external scan. The scanner ran from outside the project. It could see public repository evidence only. A maintainer can <a href="${ACTION_REPO_URL}">publish a scan from their own CI</a>.</p><p><a href="${h("scan-record.json")}">Scan record</a> · <a href="${esc(request)}">Suggest a CI scan</a></p>` : "";
  return `<section id="source" class="fd-sheet"><h2>Where this record came from</h2>${ci}${local}</section>`;
}

function renderRepoDetail(r: ScanRecord, ctx: DesignCtx): string {
  const t = lookupTrust(ctx.trust, r);
  const lt = lookupLocalTrust(ctx.localTrust, r);
  const kind = resolveTrustKind(r, t, lt);
  const f = lookupFacts(ctx.facts, r);
  const facts = f ? factSentences(f, r.score) : [];
  const controls = PHASES.map(p => {
    const rows = r.controls.filter(c => c.phase === p);
    return `<section class="fd-phase" id="phase-${p}"><h3><span>P${p}</span> ${esc(PHASE_NAMES[p] ?? "")}</h3>
${rows.length ? `<ul>${rows.map(c => `<li><div class="fd-control-title"><code>${esc(c.id)}</code><span class="fd-verdict" data-outcome="${esc(c.scan_outcome)}">${esc(c.scan_outcome)}${c.in_scope ? "" : " · out of scope"}</span></div>
<p>${esc(questionFor(c.id))}</p>
${c.reason ? `<p>${esc(c.reason)}</p>` : ""}
${c.reclassified || c.scan_outcome !== c.raw_outcome ? `<small>Raw result: ${esc(c.raw_outcome)}</small>` : ""}
${c.messages.length ? `<details><summary>Evidence (${c.messages.length})</summary><ul>${c.messages.map(m => `<li>${esc(m)}</li>`).join("")}</ul></details>` : ""}</li>`).join("")}</ul>` : "<p>No checks in this record.</p>"}</section>`;
  }).join("");
  return page(ctx, slug(r), `
<div class="fd-pagehead">
<a href="${ctx.h("directory/")}">← Scan directory</a><h1>${esc(slug(r))}</h1>
<p>${esc(r.repo.description)}</p><p class="fd-meta">${lane(kind)}<span>${esc(r.scanned_at.slice(0, 10))} · <code>${esc(r.repo.commit.slice(0, 12))}</code></span>
<a href="https://github.com/${esc(encodeURIComponent(r.repo.owner))}/${esc(encodeURIComponent(r.repo.name))}">Source repository</a>${runLink(r.scanner.workflow_run_url)}
<a href="${ctx.h("methodology/#changelog")}">Methodology v${esc(r.methodology_version)}</a></p>
</div>
<div class="fd-detail">
<aside class="fd-readings" aria-label="Record readings"><dl>
<div><dt>Grade</dt><dd aria-label="grade ${r.score.grade}">${r.score.grade}${r.score.provisional ? " <small>Provisional</small>" : ""}</dd></div>
<div><dt>Answered checks passed</dt><dd>${percent(r.score.overall_percent)}</dd></div>
<div><dt>Evidence coverage</dt><dd>${percent(r.score.evidence_coverage_percent)}</dd></div>
</dl><nav aria-label="On this page"><a href="#source">Record source</a><a href="#coverage">Coverage</a><a href="#checks">Checks by phase</a></nav></aside>
<div class="fd-report">
${source(r, ctx, kind, t, lt)}
${facts.length ? `<section class="fd-sheet"><h2>What the evidence merge found</h2>${facts.map(s => `<p>${esc(s)}</p>`).join("")}</section>` : ""}
<section class="fd-sheet" id="coverage"><h2>Evidence coverage</h2>${coverage(r, lt, true) || `<p>${percent(r.score.evidence_coverage_percent)} of checks could be answered. That clears the ${COVERAGE_FLOOR_PROVISIONAL}% floor for a full grade.</p>`}</section>
${exposurePanel(ctx.h, r)}
<section class="fd-sheet" id="checks"><h2>Checks by phase</h2>
<nav class="fd-phases" aria-label="Jump to a phase">${PHASES.map(p => `<a href="#phase-${p}" aria-label="Phase ${p}: ${esc(PHASE_NAMES[p] ?? "")}">P${p}</a>`).join("")}</nav>
${controls}</section>
</div>
</div>`);
}

function renderMethodology(ctx: DesignCtx): string {
  const topics = [
    ["trust", "Record sources"], ["protocol", "Scan protocol"], ["threats", "Threats and checks"],
    ["vs-scorecard", "Scorecard comparison"], ["evidence-classes", "Evidence classes"],
    ["formula", "Formula"], ["grades", "Grades"], [LOCAL_SECTION_ID, "Local records"], ["changelog", "Changelog"],
  ];
  const classes = Object.entries(EVIDENCE_CLASS_RULES).map(([key, d]) =>
    `<section><h3>${esc(d.name)}</h3><p>${d.rule}</p><p>${Object.entries(CONTROL_CLASSES)
      .filter(([, cls]) => cls === key).map(([id]) => `<code>${esc(id)}</code>`).join(" · ")}</p></section>`).join("");
  return page(ctx, "Scoring methodology", `
<div class="fd-pagehead"><h1>Scoring methodology</h1><p>Version ${METHODOLOGY_VERSION} of the published rules. The directory measures adoption of SSCS Bootstrapper controls, not the security of an entire project.</p></div>
<div class="fd-method">
<nav class="fd-method-nav" aria-label="Methodology sections">${topics.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("")}</nav>
<article class="fd-report">
<section class="fd-sheet" id="trust"><h2>Where the records come from</h2><p>A scan’s ${defineTerm("lane")} tells you what the scanner could see, not what grade it earned.</p>
<dl class="fd-def-list"><dt>External</dt><dd>The scanner sees public repository evidence.</dd><dt>Verified CI</dt><dd>The repository’s workflow produced a signed record. A signed claim about a build is an ${defineTerm("attestation")}. The signature can be ${defineTerm("keyless")}.</dd><dt>Unsigned CI</dt><dd>The repository submitted a record without a verified signature.</dd><dt>Local</dt><dd>An approved maintainer signed the record on their own machine. This is weaker evidence than verified CI.</dd></dl>
</section>
<section class="fd-sheet" id="protocol"><h2>The scan protocol</h2>${scanProtocolIntro(METHODOLOGY_VERSION)}
<ol><li>Clone the default branch without running code from the target repository.</li><li>Record which files the commit already contains.</li><li>Run <code>sscsb init</code>, then <code>sscsb verify --format json</code> and <code>sscsb report --format json</code>.</li><li>Do not allow scanner-created files to count as existing evidence.</li><li>Delete the clone and review the record before publishing.</li></ol>
</section>
${threatsSection(ctx.h)}${compareSection(ctx.h)}
<section class="fd-sheet" id="evidence-classes"><h2>Evidence classes</h2><div class="fd-classes">${classes}</div>
<p>A check is in scope when enabled by default or by the repository’s config. Disabling a default-on check counts as a gap; the number of checks in scope does not shrink.</p></section>
<section class="fd-sheet" id="formula"><h2>The formula</h2><p>Only a ${defineTerm("countable")} check earns a verdict. A missing defense is a ${defineTerm("gap")}; a check that could not run is ${defineTerm("unverified")}. The second is never a verdict.</p>
<pre><code>Answered = pass + fail + gap
Phase pass rate = phase passes / phase answered
Overall pass rate = total passes / total answered
Coverage = total answered / checks in scope</code></pre>
<p>If nothing was answered, the pass rate is unknown, not zero.</p></section>
<section class="fd-sheet" id="grades"><h2>Grades</h2><p>A+ is exactly 100%. A starts at 90%, B at 80%, C at 70%, and D at 60%. Below 60% is F.</p>
<p>With ${defineTerm("coverage")} under ${COVERAGE_FLOOR_NA}%, the listing receives NA. A letter with coverage under ${COVERAGE_FLOOR_PROVISIONAL}% is ${defineTerm("provisional")}.</p></section>
<section class="fd-sheet" id="${LOCAL_SECTION_ID}"><h2>${LOCAL_TITLE}</h2>${localLaneBody(ctx.h, "fd-command")}</section>
<section class="fd-sheet" id="changelog"><h2>Changelog</h2><ul>${changelogItems(ctx.h(`methodology/#${LOCAL_SECTION_ID}`))}</ul></section>
</article></div>`);
}

const shared = sharedComponentCss({
  surface: "var(--fd-panel)", ground: "var(--fd-bg)", ink: "var(--fd-ink)", dim: "var(--fd-dim)",
  muted: "var(--fd-muted)", line: "var(--fd-line)", lineStrong: "var(--fd-stroke)", accent: "var(--fd-accent)",
  pass: "var(--fd-pass)", fail: "var(--fd-fail)", warn: "var(--fd-warn)",
  hatch: "repeating-linear-gradient(45deg,#748694 0 1px,#1b252c 1px 4px)",
  mono: "var(--fd-mono)", display: "var(--fd-display)", radius: "12px", cardShadow: "none",
});

export const foundry: Design = {
  id: "foundry", label: "Foundry", head, css: shared + CSS,
  renderHome, renderDirectory, renderRepoDetail, renderMethodology,
};
