/** Foundry is a bench instrument: warm markings on blue graphite, readable exactly at rest. */
export const CSS = `
:root {
  color-scheme: dark;
  --fd-bg: #10181d;
  --fd-panel: #18242a;
  --fd-inset: #0e171c;
  --fd-ink: #f1f5f2;
  --fd-dim: #c3d0d4;
  --fd-muted: #a6b6bd;
  --fd-accent: #f6bc77;
  --fd-line: #3b4c53;
  --fd-stroke: #60727b;
  --fd-pass: #9dd9b2;
  --fd-fail: #ffa8a3;
  --fd-warn: #ffcb8e;
  --fd-display: "Barlow Condensed", "Arial Narrow", sans-serif;
  --fd-body: "IBM Plex Sans", system-ui, sans-serif;
  --fd-mono: ui-monospace, "Menlo", monospace;
  --fd-edge: clamp(1rem, 5vw, 4.25rem);
}
*, *::before, *::after { box-sizing: border-box; }
html { background: var(--fd-bg); scroll-padding-top: 1.25rem; }
.fd-body { margin: 0; color: var(--fd-ink); font: 1rem/1.62 var(--fd-body); background: var(--fd-bg); }
[hidden] { display: none !important; }
::selection { color: #151a1d; background: var(--fd-accent); }
:focus-visible { outline: 2px solid var(--fd-accent); outline-offset: 4px; }
a { color: var(--fd-accent); text-underline-offset: .18em; }
a:hover { text-decoration-thickness: 2px; }
p, h1, h2, h3, figure, dl { margin: 0; }
p + p, p + dl { margin-block-start: .85rem; }
h1, h2, h3 { font-family: var(--fd-display); line-height: 1; font-weight: 600; overflow-wrap: anywhere; }
h1 { font-size: clamp(3.2rem, 8vw, 6rem); letter-spacing: -.025em; }
h2 { font-size: clamp(1.9rem, 3.7vw, 2.8rem); }
h3 { font-size: 1.5rem; }
code, data, time { font-family: var(--fd-mono); font-variant-numeric: tabular-nums; }
code { overflow-wrap: anywhere; }
pre { max-inline-size: 100%; background: var(--fd-inset); padding: 1rem; border-radius: .45rem; font: .875rem/1.7 var(--fd-mono); }
pre code { white-space: pre; overflow-wrap: normal; }
.fd-frame { width: min(100%, 92rem); margin-inline: auto; padding-inline: var(--fd-edge); }
.fd-skip { position: absolute; z-index: 20; inset: 1rem auto auto 1rem; transform: translateY(-200%); background: var(--fd-bg); padding: .65rem 1rem; }
.fd-skip:focus { transform: translateY(0); }
.fd-header { border-bottom: 1px solid var(--fd-line); }
.fd-header-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .35rem 1.5rem; min-height: 4.55rem; }
.fd-header nav { display: flex; flex-wrap: wrap; gap: .3rem clamp(.75rem, 2.8vw, 2.1rem); }
.fd-header nav a, .fd-brand { text-decoration: none; color: var(--fd-dim); }
.fd-header nav a:hover, .fd-header nav a[aria-current] { color: var(--fd-accent); text-decoration: underline; }
.fd-brand { min-height: 44px; display: inline-flex; gap: .65rem; align-items: center; color: var(--fd-ink); font: 600 1.45rem var(--fd-display); }
.fd-brand svg { color: var(--fd-accent); flex: none; }
.fd-home-hero { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: center; gap: clamp(2rem, 5vw, 5rem); padding-block: clamp(3.4rem, 8vw, 7.5rem); }
.fd-intro > p { max-width: 38ch; color: var(--fd-dim); font-size: clamp(1.05rem, 1.75vw, 1.26rem); margin-block: 1.2rem 1.8rem; }
.fd-intro .hp-search { margin-bottom: .5rem; }
.fd-text-link { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; }
.fd-instrument { border: 1px solid var(--fd-stroke); border-radius: 15px; padding: clamp(1rem, 2.8vw, 2rem); background: var(--fd-panel); min-width: 0; }
.fd-instrument-title { display: flex; gap: .7rem; justify-content: space-between; align-items: baseline; flex-wrap: wrap; border-bottom: 1px solid var(--fd-stroke); padding-block-end: .85rem; }
.fd-readout { color: var(--fd-accent); font: 600 1.18rem var(--fd-mono); }
.fd-readout small { font: 500 .875rem var(--fd-body); color: var(--fd-dim); }
.fd-calibration { padding: 0; margin: .9rem 0; list-style: none; }
.fd-calibration li { display: grid; grid-template-columns: 1.8rem minmax(8.5rem, 1.1fr) minmax(2rem, 1fr) 2rem; align-items: center; gap: .45rem; min-height: 49px; border-bottom: 1px solid var(--fd-line); }
.fd-calibration data { text-align: end; color: var(--fd-accent); }
.fd-pn { color: var(--fd-muted); font: .8rem var(--fd-mono); }
.fd-calibration meter { width: 100%; height: .72rem; accent-color: var(--fd-accent); }
.fd-calibration meter::-webkit-meter-bar { background: var(--fd-inset); border: 0; }
.fd-calibration meter::-webkit-meter-optimum-value { background: var(--fd-accent); }
.fd-calibration meter::-moz-meter-bar { background: var(--fd-accent); }
.fd-instrument figcaption { color: var(--fd-dim); font-size: .86rem; line-height: 1.45; }
.fd-section-label { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .4rem 1rem; }
.fd-section-label > p, .fd-section-label output { color: var(--fd-dim); }
.fd-home-body { border-top: 1px solid var(--fd-stroke); padding-block: 1.7rem 2.5rem; }
.fd-pagehead { padding-block: clamp(2.3rem, 6vw, 5.25rem) clamp(1.8rem, 4vw, 3rem); border-bottom: 1px solid var(--fd-stroke); }
.fd-pagehead p { color: var(--fd-dim); margin-top: .85rem; max-width: 68ch; }
.fd-pagehead > a { display: inline-flex; align-items: center; min-height: 44px; }
.fd-workbench, .fd-detail, .fd-method { display: grid; grid-template-columns: minmax(12rem, .35fr) minmax(0, 1fr); align-items: start; gap: clamp(1.4rem, 4vw, 4.2rem); padding-block: 2rem 4rem; }
.fd-controls, .fd-readings, .fd-method-nav { position: sticky; top: 1.25rem; }
.fd-controls .hp-search:first-child { margin-top: 0; }
.fd-controls .hp-chips { display: none; }
.fd-switch { display: flex; align-items: center; gap: .5rem; min-height: 44px; }
.fd-filter label { display: block; color: var(--fd-dim); margin-block: .45rem; }
.fd-filter select { border-radius: .45rem; width: 100%; padding-inline: .5rem; font: inherit; background: var(--fd-panel); color: var(--fd-ink); border: 1px solid var(--fd-stroke); }
.fd-results > .fd-section-label { margin-bottom: .95rem; }
.fd-table { max-width: 100%; overflow-x: auto; }
.fd-table table { width: 100%; border-collapse: collapse; text-align: left; }
.fd-table :is(td, th) { padding: .8rem .55rem; vertical-align: top; border-bottom: 1px solid var(--fd-line); }
.fd-table thead th { color: var(--fd-muted); font-size: .825rem; }
.fd-table th[scope=row] { min-width: 12ch; width: 46%; padding-left: 0; }
.fd-table td { font-variant-numeric: tabular-nums; }
.fd-table th p, .fd-table td small { margin-top: .3rem; display: block; font-size: .85rem; font-weight: 400; color: var(--fd-dim); }
.fd-table .key-note { margin-top: 1rem; }
.fd-grade { font: 600 1.55rem/1 var(--fd-display); }
.fd-lane { display: inline-block; padding: .12rem .35rem; border: 1px solid var(--fd-stroke); border-radius: .18rem; color: var(--fd-dim); font-size: .78rem; line-height: 1.3; }
.fd-lane[data-provenance=verified] { color: var(--fd-ink); }
.fd-lane[data-provenance=local] { border-style: dashed; }
.fd-table .fd-alert { color: var(--fd-warn); }
.fd-coverage { border-top: 1px solid var(--fd-line); padding-top: .55rem; margin-top: .65rem; font-weight: 400; }
.fd-coverage summary { cursor: pointer; color: var(--fd-accent); }
.fd-coverage ul { padding-left: 1.3rem; }
.fd-coverage pre { font-size: .78rem; }
.fd-meta { display: flex; align-items: center; gap: .35rem 1rem; flex-wrap: wrap; }
.fd-meta a { display: inline-flex; align-items: center; min-height: 44px; }
.fd-readings dl { border-top: 2px solid var(--fd-accent); }
.fd-readings dl > div { padding-block: .75rem; border-bottom: 1px solid var(--fd-line); }
.fd-readings dt { color: var(--fd-dim); font-size: .85rem; }
.fd-readings dd { margin: 0; font: 600 2.4rem/1.15 var(--fd-display); font-variant-numeric: tabular-nums; }
.fd-readings dd small { font: .82rem var(--fd-body); color: var(--fd-warn); }
.fd-readings nav, .fd-method-nav { display: flex; flex-direction: column; margin-top: .5rem; }
.fd-readings nav a, .fd-method-nav a { border-bottom: 1px solid var(--fd-line); }
.fd-sheet { margin-block-end: 1.8rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--fd-line); }
.fd-sheet h2 { margin-bottom: .8rem; }
.fd-sheet h3 { margin-block: 1.2rem .4rem; }
.fd-sheet p { max-width: 68ch; color: var(--fd-dim); }
.fd-phases { display: flex; gap: .45rem; flex-wrap: wrap; margin-bottom: .6rem; }
.fd-phases a { justify-content: center; min-width: 44px; border: 1px solid var(--fd-line); border-radius: .3rem; text-decoration: none; }
.fd-phase { border-top: 1px solid var(--fd-stroke); }
.fd-phase h3 span { color: var(--fd-accent); font: .9rem var(--fd-mono); }
.fd-phase > ul { margin: 0; padding: 0; list-style: none; }
.fd-phase > ul > li { padding-block: .75rem; border-bottom: 1px solid var(--fd-line); }
.fd-phase > p { margin-block: .5rem .85rem; }
.fd-phase > ul > li > :is(p, small) { margin-top: .35rem; }
.fd-phase details summary { cursor: pointer; color: var(--fd-accent); }
.fd-control-title { display: flex; align-items: start; justify-content: space-between; gap: .35rem .75rem; flex-wrap: wrap; }
.fd-verdict { border: 1px solid currentColor; padding: .05rem .35rem; border-radius: .18rem; text-transform: capitalize; color: var(--fd-dim); font: .76rem/1.5 var(--fd-body); }
.fd-verdict[data-outcome=pass] { color: var(--fd-pass); }
.fd-verdict[data-outcome=gap] { color: var(--fd-warn); }
.fd-verdict[data-outcome=fail] { color: var(--fd-fail); }
.fd-verdict[data-outcome=unverified] { border-style: dashed; }
.fd-def-list { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .7rem 1.25rem; }
.fd-def-list dt { font-weight: 700; }
.fd-def-list dd { margin: 0; color: var(--fd-dim); }
.fd-classes > section { padding-bottom: .85rem; margin-bottom: .85rem; border-bottom: 1px solid var(--fd-line); }
.fd-footer { border-top: 1px solid var(--fd-line); background: var(--fd-inset); color: var(--fd-muted); }
.fd-footer > div { display: flex; flex-wrap: wrap; gap: .6rem 1.2rem; justify-content: space-between; align-items: center; padding-block: 1.2rem; }
.fd-footer a { display: inline-flex; align-items: center; min-height: 44px; }
#fd-empty { padding: 1rem 0; border-top: 1px solid var(--fd-line); }
#fd-empty .btn-outline { margin-top: .45rem; }
.fd-body .hp-search-label { font-family: var(--fd-body); font-size: .92rem; letter-spacing: 0; text-transform: none; }
.fd-body .hp-search-input { font-family: var(--fd-body); border-width: 1px; }
.fd-body .hp-panel-eyebrow { display: none; }

@media (max-width: 76rem) {
  .fd-workbench { grid-template-columns: minmax(10.5rem, .3fr) minmax(0, 1fr); gap: 1.5rem; }
}
@media (max-width: 62rem) {
  .fd-workbench { grid-template-columns: minmax(0, 1fr); }
  .fd-controls { position: static; }
  .fd-controls .hp-search-input { max-width: none; }
}
@media (max-width: 46rem) {
  .fd-home-hero, .fd-detail, .fd-method { grid-template-columns: minmax(0, 1fr); }
  .fd-home-hero { padding-block-start: 2.8rem; }
  .fd-header-inner { padding-block: .45rem; }
  .fd-header nav { width: 100%; }
  .fd-readings, .fd-method-nav { position: static; }
  .fd-readings nav, .fd-method-nav { flex-direction: row; flex-wrap: wrap; column-gap: 1.1rem; }
  .fd-readings dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .3rem; }
  .fd-readings dd { font-size: 1.85rem; }
  .fd-readings dd small { display: block; }
  .fd-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .fd-table tr, .fd-table th[scope=row] { display: block; width: 100%; }
  .fd-table tbody tr { border-top: 1px solid var(--fd-stroke); padding-block: .5rem .65rem; }
  .fd-table th[scope=row], .fd-table td { border-bottom: 0; }
  .fd-table td { padding: .22rem 0; display: grid; grid-template-columns: minmax(6.5rem, .45fr) minmax(0, 1fr); align-items: baseline; gap: .4rem; }
  .fd-table td::before { content: attr(data-label); font-size: .84rem; color: var(--fd-muted); }
  .fd-table td small { grid-column: 2; }
}
@media (max-width: 22rem) {
  .fd-calibration li { grid-template-columns: 1.4rem minmax(6.7rem, 1fr) minmax(1.5rem, .6fr) 1.7rem; font-size: .84rem; gap: .35rem; }
  .fd-instrument-title { gap: .45rem; }
}

.fd-install-cta{display:inline-flex;min-height:44px;align-items:center;padding:.55rem 1rem;background:var(--fd-accent);color:var(--fd-bg);font-weight:700;text-decoration:none;border-radius:4px;margin-block:.5rem .8rem}
.fd-install-cta:hover{color:var(--fd-bg);text-decoration:underline}
.fd-install{scroll-margin-top:1rem;display:grid;grid-template-columns:minmax(11rem,1fr) minmax(0,2fr);gap:clamp(1rem,5vw,4rem);border-top:1px solid var(--fd-line);padding:clamp(1.6rem,4vw,3.5rem) 0;margin-bottom:2.5rem}
.fd-install h3{margin:.35rem 0 .55rem}
.fd-install p{margin:0 0 1rem;max-width:65ch}
.fd-install pre{background:var(--fd-panel);color:var(--fd-ink);margin:.8rem 0;white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:640px){.fd-install{grid-template-columns:1fr;gap:.5rem}}
`;
