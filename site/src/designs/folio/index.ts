import { INSTALL_ID, installGuide } from "../install-guide";
import { ACTION_REPO_URL, METHODOLOGY_VERSION, REPO_URL } from "../../config";
import { anchorCaveat, coverageFacts, plural } from "../../coverage";
import { lookupFacts } from "../../listing";
import { COVERAGE_FLOOR_PROVISIONAL, PHASE_NAMES, PHASES } from "../../scoring";
import type { ScanRecord } from "../../schema";
import { LANE_TITLE, localOverlayCount, lookupLocalTrust, lookupTrust, resolveTrustKind } from "../../trust";
import { repoSlugPath, renderRepoDetail as renderArchiveRecord } from "../bulletin/directory";
import { renderMethodology as renderReference } from "../bulletin/methodology";
import { escapeHtml as esc } from "../bulletin/layout";
import { directoryTermsNote, exemplarPanels, searchControl, threatStrip } from "../home-shared";
import { factSentences } from "../shared-facts";
import { sharedComponentCss } from "../shared-css";
import type { Design, DesignCtx } from "../types";
import { CSS } from "./styles";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Public+Sans:wght@400;500;600;700&display=swap">`;
const SHARED = sharedComponentCss({
  surface: "var(--leaf)", ground: "var(--paper)", ink: "var(--ink)", dim: "var(--muted)",
  muted: "var(--muted)", line: "var(--rule)", lineStrong: "var(--rule-strong)",
  accent: "var(--link)", pass: "var(--pass)", fail: "var(--fail)", warn: "var(--warn)",
  hatch: "repeating-linear-gradient(130deg,#766b5d 0 1px,#ede6da 1px 5px)",
  mono: "var(--mono)", display: "var(--serif)", radius: "0", cardShadow: "none",
});

function page(ctx: DesignCtx, title: string, kind: string, body: string): string {
  const item = (key: string, name: string, path: string) => `<a href="${ctx.h(path)}"${ctx.active === key ? ' aria-current="page"' : ""}>${name}</a>`;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>${esc(title)}</title>
${ctx.canonical ? `<link rel="canonical" href="${esc(ctx.canonical)}">` : ""}
${FONTS}<link rel="stylesheet" href="${ctx.h("style.css")}"></head>
<body class="folio folio-${kind}">
<a class="folio-skip" href="#content">Skip to content</a>
<header class="folio-mast"><div class="folio-wrap folio-mast-inner">
<a class="folio-mark" href="${ctx.h("")}"><svg viewBox="0 0 34 34" width="34" height="34" fill="none" aria-hidden="true"><path d="M3.5 7.5h10L17 11h13.5v16h-27zM8 17h18M8 22h12" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg><span>SSCS Bootstrapper</span></a>
<nav aria-label="Main">${item("directory", "Directory", "directory/")}${item("methodology", "Methodology", "methodology/")}<a href="${REPO_URL}">GitHub</a></nav>
</div></header>
<main id="content" class="folio-wrap" tabindex="-1">${body}</main>
<footer class="folio-footer"><div class="folio-wrap"><a href="${ctx.h("")}">SSCS Bootstrapper</a><span>Open source · Apache-2.0</span><a href="#content">Back to top</a></div></footer>
${ctx.switcher}</body></html>`;
}

function renderHome(records: ScanRecord[], ctx: DesignCtx): string {
  const exhibit = records[0];
  const proof = exhibit ? `<p class="folio-case-name"><a href="${ctx.h(repoSlugPath(exhibit))}">${esc(exhibit.repo.owner + "/" + exhibit.repo.name)}</a></p>
<dl><div><dt>Checks answered</dt><dd>${exhibit.score.evidence_coverage_percent}%</dd></div><div><dt>Of those, passed</dt><dd>${exhibit.score.overall_percent === null ? "Not enough evidence" : exhibit.score.overall_percent + "%"}</dd></div></dl>
<p class="folio-small"><time datetime="${esc(exhibit.scanned_at.slice(0, 10))}">Scanned ${esc(exhibit.scanned_at.slice(0, 10))}</time></p>`
    : '<p>No scan records have been published yet.</p>';
  return page(ctx, "SSCS Bootstrapper", "home", `
<div class="folio-front">
  <section class="folio-lead">
    <h1>Supply-chain security <em>you can verify.</em></h1>
    <p class="folio-deck">Set up supply-chain controls in a Git repository, then check what they can prove. Start with the CLI or browse the public evidence.</p>
<a class="folio-install-cta" href="#${INSTALL_ID}">Install SSCSB</a>
    ${searchControl(ctx.h, records, { label: "Find or request a repository scan", placeholder: "owner/repo", scanCopy: "Not in the directory yet. Request a scan of the public repository. A maintainer reviews the result before it is listed." })}
  </section>
  <aside class="folio-exhibit" aria-labelledby="folio-exhibit-heading">
    <h2 id="folio-exhibit-heading">From the directory</h2>
    ${proof}
    <a class="folio-rule-link" href="${ctx.h("directory/")}">Browse all ${records.length} ${records.length === 1 ? "record" : "records"}</a>
  </aside>
</div>
${installGuide("folio")}
<section class="folio-chapter"><div class="folio-margin"><h2>Ways to scan</h2></div><div class="folio-text">
  <dl class="folio-ways"><div><dt>From outside</dt><dd>Ask for any public repository to be scanned. The scan can report only what is visible from outside the project.</dd></div>
  <div><dt>From your build</dt><dd>The repository’s own build can see more than an outside scan. <a href="${ACTION_REPO_URL}">Install the GitHub Action</a> to publish from that build.</dd></div>
  <div><dt>From your machine</dt><dd>Maintainers can sign a record of checks that can only run on their workstation. <a href="${ctx.h("methodology/#local")}">Read how that record is used</a>.</dd></div></dl>
</div></section>
<section class="folio-chapter"><div class="folio-margin"><h2>Reading room</h2></div><div class="folio-text"><div class="hp-panels">${exemplarPanels(ctx.h, records, ctx.trust, ctx.localTrust)}</div></div></section>
<section class="folio-chapter"><div class="folio-margin"><h2>What can go wrong</h2></div><div class="folio-text">${threatStrip(ctx.h)}</div></section>`);
}

const laneLabel = { verified: "Build · signature verified", "unsigned-action": "Build · unverified claim", local: "Workstation · signed", external: "External scan" } as const;
const gradeRank: Readonly<Record<ScanRecord["score"]["grade"], number>> = { "A+": 0, A: 1, B: 2, C: 3, D: 4, F: 5, NA: 6 };
function renderDirectory(records: ScanRecord[], ctx: DesignCtx): string {
  const rows = [...records].sort((a,b) => gradeRank[a.score.grade] - gradeRank[b.score.grade] || b.score.evidence_coverage_percent - a.score.evidence_coverage_percent).map(r => {
    const slug = r.repo.owner + "/" + r.repo.name;
    const local = lookupLocalTrust(ctx.localTrust, r);
    const coverage = coverageFacts(r, localOverlayCount(local));
    const merge = lookupFacts(ctx.facts, r);
    const lane = resolveTrustKind(r, lookupTrust(ctx.trust, r), local);
    const date = r.scanned_at.slice(0, 10);
    const grade = r.score.grade === "NA" ? "Not graded" : r.score.grade;
    const id = slug.toLowerCase();
    const notes = factSentences(merge, r.score).map(note => `<span class="folio-row-note">${esc(note)}</span>`).join("");
    const caveat = anchorCaveat(coverage);
    const localFix = coverage.localResolvable > 0
      ? `${plural(coverage.localResolvable)} may be answered locally. ${caveat ? esc(caveat) : `Run <code>${esc(coverage.nudgeCommands.join("; "))}</code>.`} `
      : "";
    const shortfall = coverage.belowFloor ? `<span class="folio-row-note">${plural(coverage.unverified)} unanswered. ${localFix}<a href="${ctx.h(repoSlugPath(r))}#coverage">Read the evidence and next steps</a>.</span>` : "";
    return `<tr data-name="${esc(id)}" data-grade="${esc(r.score.grade)}" data-lane="${lane}" data-coverage="${r.score.evidence_coverage_percent}" data-scanned="${esc(date)}" data-complete="${coverage.belowFloor ? "0" : "1"}" data-contradictions="${merge.contradictions.length}">
<th scope="row" data-label="Repository"><a class="folio-file-link" href="${ctx.h(repoSlugPath(r))}">${esc(slug)}</a><span class="folio-file-description">${esc(r.repo.description)}</span>${shortfall}${notes}</th>
<td data-label="Grade"><strong class="folio-grade">${esc(grade)}</strong>${r.score.provisional ? '<span class="folio-small">Provisional</span>' : ""}
<span class="folio-small">${r.score.evidence_coverage_percent}% answered</span></td>
<td data-label="Evidence source"><span title="${esc(LANE_TITLE[lane])}">${esc(laneLabel[lane])}</span>${local && lane !== "local" ? '<span class="folio-small">Includes a verified local record</span>' : ""}</td>
<td data-label="Scanned"><time datetime="${esc(date)}">${esc(date)}</time></td></tr>`;
  }).join("");
  return page(ctx, "Scan directory — SSCS Bootstrapper", "directory", `
<header class="folio-pagehead"><h1>Scan directory</h1><p class="folio-deck">A public catalogue of reviewed repository scans and the evidence behind them.</p></header>
<div class="folio-register">
  <aside class="folio-register-tools"><h2>Find a record</h2>
  ${searchControl(ctx.h, records, { label: "Search or request a scan", placeholder: "owner/repo", scanCopy: "No listing for this repository. Request a scan and a maintainer will review the result before listing." })}
  <label for="dir-sort">Sort records</label><select id="dir-sort"><option value="grade">Grade, then coverage</option><option value="coverage">Evidence coverage</option><option value="scanned">Most recently scanned</option><option value="name">Repository name</option></select>
  <label class="folio-check-row"><input type="checkbox" id="dir-incomplete"> Coverage under ${COVERAGE_FLOOR_PROVISIONAL}% only</label>
  </aside>
  <section class="folio-register-main" aria-label="Scan records"><p id="dir-count" class="folio-small" aria-live="polite">${records.length} listed</p>
  <div class="table-scroll folio-list"><table class="directory"><thead><tr><th scope="col">Repository</th><th scope="col">Grade</th><th scope="col">Evidence source</th><th scope="col">Scanned</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${records.length === 0 ? "<p>No scans have been published yet.</p>" : '<p class="folio-no-match">No records match these filters. Change your search or turn off the coverage filter.</p>'}
  ${directoryTermsNote(ctx.h)}
  </section>
</div>`);
}

/** Reuse the tested public evidence and reference blocks, never their chrome.
 * The marker is part of Bulletin's page shell, not user-controlled input.
 * Fail the build if it changes rather than publishing incomplete evidence. */
function extractArchiveBody(html: string): string {
  const open = '<main id="content">';
  const start = html.indexOf(open);
  const end = html.lastIndexOf("</main>");
  if (start < 0 || end <= start) throw new Error("Folio: archive body marker missing");
  return html.slice(start + open.length, end);
}

function rail(title: string, entries: readonly (readonly [string, string])[]): string {
  return `<aside class="folio-rail"><nav aria-label="${esc(title)}"><h2>${esc(title)}</h2><ol>${entries.map(([hash, label]) => `<li><a href="#${esc(hash)}">${esc(label)}</a></li>`).join("")}</ol></nav></aside>`;
}

function renderRepoDetail(r: ScanRecord, ctx: DesignCtx): string {
  const archive = extractArchiveBody(renderArchiveRecord(r, { ...ctx, switcher: "" }));
  // Preserve the complete proof and controls; move navigation out of its path.
  const exhibit = archive.replace(/<nav class="crumbs">[\s\S]*?<\/nav>/, "");
  return page(ctx, r.repo.owner + "/" + r.repo.name + " — Scan", "record", `
<header class="folio-filepath"><a href="${ctx.h("directory/")}">Directory</a><span aria-hidden="true">/</span><span>Scan record</span></header>
<div class="folio-reading">
${rail("Scan phases", PHASES.map(phase => [`phase-${phase}`, PHASE_NAMES[phase] ?? String(phase)] as const))}
<article class="folio-document">${exhibit}</article></div>`);
}

function renderMethodology(ctx: DesignCtx): string {
  const archive = extractArchiveBody(renderReference({ ...ctx, switcher: "" }));
  // The Folio rail is the sole table of contents; the reference body's
  // headings, exact anchors, rubric, examples and downloadable proof survive.
  const reference = archive.replace(/<nav class="sec-index"[^>]*>[\s\S]*?<\/nav>/, "").replace(/<script>\s*\(function \(\) \{\s*var nav = document\.querySelector\("nav\.sec-index"\);[\s\S]*?<\/script>/, "");
  return page(ctx, "Scoring methodology — SSCS Bootstrapper", "method", `
<div class="folio-reading">
${rail("Contents", [["trust","Evidence sources"],["protocol","Scan protocol"],["threats","Threats and checks"],["vs-scorecard","Scorecard comparison"],["evidence-classes","Evidence classes"],["formula","Scoring formula"],["grades","Grades"],["local","Local records"],["changelog","Changelog"]])}
<article class="folio-document">${reference}</article></div>`);
}

export const folio: Design = {
  id: "folio", label: "Folio", head: FONTS,
  css: SHARED + CSS, renderHome, renderDirectory, renderRepoDetail, renderMethodology,
};
