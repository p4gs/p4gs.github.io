import { INSTALL_ID, installGuide } from "../install-guide";
import { ACTION_REPO_URL, METHODOLOGY_VERSION, REPO_URL, SITE_HOST_LABEL } from "../../config";
import type { ScanRecord } from "../../schema";
import { PHASE_NAMES } from "../../scoring";
import { renderDirectory as catalog, renderRepoDetail as record } from "../bulletin/directory";
import { renderMethodology as methods } from "../bulletin/methodology";
import { exemplarPanels, searchControl, threatStrip } from "../home-shared";
import { sharedComponentCss } from "../shared-css";
import type { Design, DesignCtx } from "../types";
import { CSS } from "./styles";

const head = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya:wght@500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap">';
const arrow = '<svg class="atlas-arrow" aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M6 3h7v7"/></svg>';
const esc = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

function frame(ctx: DesignCtx, title: string, kind: string, content: string) {
  const nav = [["home", "", "Overview"], ["directory", "directory/", "Scan directory"], ["methodology", "methodology/", "Scoring method"]]
    .map(([id, url, name]) => `<a href="${ctx.h(url!)}"${ctx.active === id ? ' aria-current="page"' : ""}>${name}</a>`).join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>${esc(title)}</title>
${ctx.canonical ? `<link rel="canonical" href="${esc(ctx.canonical)}">` : ""}
${head}<link rel="stylesheet" href="${ctx.h("style.css")}"></head>
<body class="atlas-page atlas-${kind}">
<a class="atlas-skip" href="#content">Skip to content</a>
<header class="atlas-header"><div class="atlas-shell atlas-mast">
<a class="atlas-brand" href="${ctx.h("")}"><svg aria-hidden="true" viewBox="0 0 44 44" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="22" cy="22" r="19"/><path d="M22 4v36M4 22h36m-28 9L30 12l-3 15z"/><circle cx="22" cy="22" r="2" fill="currentColor"/></svg><span>SSCS Bootstrapper</span></a>
<nav aria-label="Main">${nav}</nav><a class="atlas-source" href="${REPO_URL}">GitHub ${arrow}</a>
</div></header>
<main id="content" class="atlas-shell">
${content}
</main>
<footer class="atlas-footer"><div class="atlas-shell"><span>${SITE_HOST_LABEL} · Open source</span><a href="${ctx.h("methodology/")}">Methodology v${METHODOLOGY_VERSION}</a><a href="https://www.apache.org/licenses/LICENSE-2.0">Apache-2.0</a></div></footer>
${ctx.switcher}
</body></html>`;
}

// Survey coordinates determine the flow; the authoritative phase taxonomy determines every waypoint label.
function lifecycle(ctx: DesignCtx) {
  const phases = Object.entries(PHASE_NAMES);
  const elevations = [52, 37, 57, 30, 43, 24];
  const points = phases.map((_, idx) => [13 + 73 * idx / Math.max(1, phases.length - 1), elevations[idx % elevations.length]!]);
  const lines = ["M-10 71Q31 2 82 9T135 4", "M-12 79Q35 8 82 15T143 11", "M-9 90Q41 21 87 23T144 18", "M-10 101Q42 35 95 33T151 25", "M-5 113Q49 49 97 43T148 37", "M11 118Q62 67 98 56T151 49"];
  const show = points.map(([x, y], idx) => `<circle cx="${x}" cy="${y}" r="4.2"/><text x="${x}" y="${y}">${esc(phases[idx]![0])}</text>`).join("");
  const labels = phases.map(([n, name]) => `<li><b>${n}</b><span>${esc(name)}</span></li>`).join("");
  return `<figure class="atlas-map" aria-labelledby="atlas-map-title"><figcaption id="atlas-map-title">From first commit to publication</figcaption>
    <svg aria-hidden="true" viewBox="0 0 100 70"><g class="atlas-contours">${lines.map(d => `<path d="${d}"/>`).join("")}</g><polyline class="atlas-track" points="${points.map(p => p.join(",")).join(" ")}"/><g class="atlas-waypoints">${show}</g></svg>
    <ol>${labels}</ol><a href="${ctx.h("methodology/#protocol")}">How a scan works ${arrow}</a>
  </figure>`;
}

function renderHome(records: ScanRecord[], ctx: DesignCtx) {
  return frame(ctx, "SSCS Bootstrapper", "home", `
    <section class="atlas-hero">
      <div class="atlas-lead"><h1>Harden the<br class="atlas-wide"> supply chain.</h1><p>Add supply-chain safeguards to a Git repository, then verify what works. Start with a local install or inspect a public scan.</p>
<a class="atlas-install-cta" href="#${INSTALL_ID}">Install SSCSB</a>
      ${searchControl(ctx.h, records, { label: "Find a repository or request a scan", placeholder: "owner/repo", scanCopy: "Not in the directory yet. Ask for a scan of this public repository; a person reviews the result before it appears." })}
      <a class="atlas-browse" href="${ctx.h("directory/")}">Browse the scan directory ${arrow}</a></div>
      ${lifecycle(ctx)}
    </section>
${installGuide("atlas")}
    <div class="atlas-field"><section aria-labelledby="atlas-field-heading"><h2 id="atlas-field-heading">What scans found</h2><p>A scan follows one commit. The directory shows the answers and the limits of each scan.</p>${exemplarPanels(ctx.h, records, ctx.trust, ctx.localTrust)}</section>
    <aside aria-label="Background information">${threatStrip(ctx.h)}</aside></div>
    <section class="atlas-lanes"><h2>Three ways to run a scan</h2><dl>
    <div><dt>From outside</dt><dd>Anyone can ask for a scan of a public repository. It sees what anyone can see and lists the checks it couldn’t answer.</dd></div>
    <div><dt>From your build</dt><dd>The <a href="${ACTION_REPO_URL}">GitHub Action</a> can see more of your settings and sign a record that shows where it came from.</dd></div>
    <div><dt>From your machine</dt><dd>A maintainer can <a href="${ctx.h("methodology/#local")}">run and sign a local scan</a> to answer checks only their machine can see.</dd></div>
    </dl></section>`);
}

/** Keep the existing accessible evidence tables, reasons, source badges, and
 * scoring prose as a shared functional component. Atlas owns their framing,
 * orientation, navigation, page layout, and presentation; no theme CSS or page
 * chrome is inherited. The source generates the HTML from typed scan data. */
function contents(html: string): string {
  const boundary = html.match(/<main id="content">([\s\S]*?)<\/main>/);
  if (!boundary?.[1]) throw new Error("Atlas could not locate the canonical evidence content");
  return boundary[1];
}

function renderDirectory(records: ScanRecord[], ctx: DesignCtx) {
  const content = contents(catalog(records, ctx)).replace(/<section class="pagehead">[\s\S]*?<\/section>/, "");
  return frame(ctx, "Scan Directory · Atlas", "directory", `
    <header class="atlas-dochead"><h1>Scan directory</h1><p>Explore the public records reviewed before publication. Separate what passed from how much the scan could see.</p></header>
    <div class="atlas-plate"><aside class="atlas-guide"><h2>Read the record</h2><p>Every entry belongs to one repository and one scan. Open it to see phase-by-phase evidence and its source.</p><a href="${ctx.h("methodology/#trust")}">How sources are checked ${arrow}</a></aside><section class="atlas-sheet" aria-label="Public scan records">${content}</section></div>`);
}

function renderRepoDetail(r: ScanRecord, ctx: DesignCtx) {
  const recordBody = contents(record(r, ctx)).replace(/<nav class="crumbs">[\s\S]*?<\/nav>/, "");
  const content = recordBody.includes('class="ctl-hide"') ? recordBody : recordBody.replace('<input type="checkbox" id="ctl-hide-oos" class="ctl-toggle">', "");
  return frame(ctx, `${r.repo.owner}/${r.repo.name} · Atlas scan record`, "detail", `
    <nav class="atlas-path" aria-label="Breadcrumb"><a href="${ctx.h("directory/")}">Scan directory</a> <span aria-hidden="true">›</span> Record</nav>
    <div class="atlas-plate"><aside class="atlas-guide"><h2>Control phases</h2><ol>${Object.entries(PHASE_NAMES).map(([n, name]) => `<li><a href="#phase-${n}">${esc(name)}</a></li>`).join("")}</ol></aside><div class="atlas-sheet">${content}</div></div>`);
}

function renderMethodology(ctx: DesignCtx) {
  const content = contents(methods(ctx))
    .replace(/<section class="pagehead">[\s\S]*?<\/section>/, "")
    .replace(/<nav class="sec-index"[\s\S]*?<\/nav>/, "");
  return frame(ctx, "Scoring Methodology · Atlas", "method", `
    <header class="atlas-dochead"><h1>Scoring method</h1><p>Version ${METHODOLOGY_VERSION} measures adoption of SSCSB controls. It does not replace a general security audit.</p></header>
    <div class="atlas-plate"><nav class="atlas-guide" aria-label="In this method"><h2>Find a rule</h2><ol>
      <li><a href="#trust">Evidence sources</a></li><li><a href="#protocol">Scan protocol</a></li><li><a href="#threats">Threats</a></li><li><a href="#vs-scorecard">Scorecard comparison</a></li><li><a href="#evidence-classes">Evidence classes</a></li><li><a href="#formula">Formula</a></li><li><a href="#grades">Grades</a></li><li><a href="#local">Local scans</a></li><li><a href="#changelog">Changes</a></li>
    </ol></nav><div class="atlas-sheet">${content}</div></div>`);
}

export const atlas: Design = {
  id: "atlas", label: "Atlas", head,
  css: sharedComponentCss({
    surface: "var(--field)", ground: "var(--paper)", ink: "var(--ink)", dim: "var(--dim)",
    muted: "var(--dim)", line: "var(--hair)", lineStrong: "var(--route)", accent: "var(--link)",
    pass: "#235a44", fail: "#994035", warn: "#80551d", hatch: "repeating-linear-gradient(45deg,#d0d7c9 0 2px,#f9f7ef 2px 5px)",
    mono: "ui-monospace,monospace", display: "Alegreya,Georgia,serif", radius: "12px", cardShadow: "none",
  }) + CSS,
  renderHome, renderDirectory, renderRepoDetail, renderMethodology,
};
