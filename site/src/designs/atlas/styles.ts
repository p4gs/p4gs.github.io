export const CSS = `
:root{color-scheme:light;--paper:#f9f7ef;--field:#edf1e7;--ink:#1e342f;--dim:#4d6258;--hair:#bdc9b9;--route:#557663;--link:#235b4f;--focus:#963e25;--display:Alegreya,Georgia,serif;--body:"Public Sans",system-ui,sans-serif;--mono:ui-monospace,monospace}
*,*::before,*::after{box-sizing:border-box}
body.atlas-page{margin:0;background:var(--paper);color:var(--ink);font:400 1rem/1.6 var(--body)}
[hidden]{display:none!important}
::selection{background:#d6e6c8;color:var(--ink)}
a{color:var(--link);text-underline-offset:.2em;text-decoration-thickness:.07em}
a:hover{color:#753421}
:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
:where(h1,h2,h3){font-family:var(--display);line-height:1.08;margin:0 0 .6em;font-weight:650;letter-spacing:-.025em}
h1{text-wrap:balance}
h2{font-size:clamp(1.6rem,2.8vw,2.6rem)}
h3{font-size:1.35rem}
p{margin:0 0 1em}
pre{overflow:auto;padding:1rem;background:var(--field);border:1px solid var(--hair);border-radius:8px}
code{font-family:var(--mono);font-size:.88em;overflow-wrap:anywhere}
[data-defines]{color:var(--ink)}
.atlas-shell{width:min(100% - 3rem,78rem);margin-inline:auto}
.atlas-skip{position:absolute;left:1rem;top:1rem;padding:.65rem;background:var(--paper);z-index:20;transform:translateY(-160%)}
.atlas-skip:focus{transform:none}
.atlas-header{border-bottom:1px solid var(--hair)}
.atlas-mast{display:flex;min-height:5rem;align-items:center;justify-content:space-between;gap:2rem}
.atlas-brand{display:flex;align-items:center;gap:.75rem;color:var(--ink);text-decoration:none;font:650 clamp(1rem,2vw,1.4rem)/1.1 var(--display);white-space:nowrap}
.atlas-brand svg{flex:none}
.atlas-mast nav{display:flex;align-items:center;gap:clamp(.6rem,2.1vw,2rem)}
.atlas-mast nav a,.atlas-source{display:inline-flex;min-height:44px;align-items:center;font-size:.86rem;font-weight:600;white-space:nowrap}
.atlas-mast nav a:not([aria-current]){text-decoration:none}
.atlas-mast nav a[aria-current]{text-underline-offset:.45em;text-decoration-thickness:2px}
.atlas-arrow{vertical-align:middle;flex:none;margin-inline-start:.35rem}
.atlas-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(2rem,5vw,6rem);align-items:center;padding:clamp(2.8rem,8vw,7rem) 0}
.atlas-lead h1,.atlas-dochead h1{font-size:clamp(3.2rem,7vw,6rem);margin-bottom:.26em}
.atlas-lead>p{font-size:clamp(1.1rem,1.8vw,1.36rem);max-width:32ch;color:var(--dim)}
.atlas-lead .hp-search{margin:1.9rem 0 .6rem}
.atlas-lead .hp-chips{font-size:.82rem;margin-top:.6rem}
.atlas-browse{display:inline-flex;align-items:center;min-height:44px;font-weight:650}
.atlas-map{margin:0;background:var(--field);border:1px solid var(--hair);padding:1.1rem 1.25rem 1rem;border-radius:14px;overflow:hidden}
.atlas-map figcaption{font:650 clamp(1.3rem,2.5vw,2rem)/1.18 var(--display);padding:0 .25rem .85rem}
.atlas-map svg{display:block;width:100%;height:auto;aspect-ratio:1.42;background:#e3ebda;border-block:1px solid #cbd8c5}
.atlas-contours{stroke:#a9bea9;stroke-width:.34;fill:none}
.atlas-track{stroke:#336557;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;fill:none}
.atlas-waypoints circle{fill:#f9f7ef;stroke:#285b4e;stroke-width:.5}
.atlas-waypoints text{font:700 3.4px var(--body);text-anchor:middle;dominant-baseline:central;fill:#244c41}
.atlas-map ol{list-style:none;padding:0;margin:.85rem 0 .4rem;display:grid;grid-template-columns:1fr 1fr;gap:.3rem .7rem}
.atlas-map li{display:flex;gap:.42rem;align-items:flex-start;font-size:.86rem;line-height:1.3;min-width:0}
.atlas-map li b{font-variant-numeric:tabular-nums;color:var(--link);min-width:1ch}
.atlas-map>a{display:inline-flex;min-height:44px;align-items:center;gap:.4rem;font-size:.88rem}
.atlas-field{display:grid;grid-template-columns:1.6fr 1fr;gap:clamp(1.5rem,5vw,5rem);border-block:1px solid var(--hair);padding:clamp(2.4rem,5vw,4.6rem) 0}
.atlas-field>*{min-width:0}
.atlas-field>aside{padding-inline-start:clamp(1rem,3vw,2.5rem);border-inline-start:1px solid var(--hair)}
.atlas-field .hp-panel,.atlas-field .tx-strip{margin:0;padding:1.1rem 0;border:0;background:none;box-shadow:none}
.atlas-field .hp-panel+.hp-panel{border-top:1px solid var(--hair)}
.atlas-field .hp-panel-title{font-size:clamp(1.25rem,2vw,1.7rem)}
.atlas-field .hp-panel-eyebrow,.atlas-page .kicker,.atlas-page .sec-rail,.atlas-page .sec-num{display:none}
.atlas-lanes{padding:clamp(2.6rem,5vw,4.2rem) 0}
.atlas-lanes dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:0;border-block:1px solid var(--hair)}
.atlas-lanes dl>div{padding:1.1rem 1rem}
.atlas-lanes dl>div+div{border-inline-start:1px solid var(--hair)}
.atlas-lanes dt{font-weight:700}
.atlas-lanes dd{margin:.4rem 0 0;color:var(--dim);line-height:1.45}
.atlas-footer{border-top:1px solid var(--hair);background:var(--field);padding:1.2rem 0 max(1.2rem,var(--switcher-clearance,1.2rem))}
.atlas-footer .atlas-shell{display:flex;gap:1.15rem;align-items:center;flex-wrap:wrap;font-size:.85rem}
.atlas-dochead{padding:clamp(2.7rem,6vw,5.1rem) 0 1.7rem;border-bottom:1px solid var(--hair);margin-bottom:1.65rem}
.atlas-dochead h1{font-size:clamp(2.8rem,6vw,5.1rem)}
.atlas-dochead p{max-width:60ch;color:var(--dim);font-size:1.14rem;margin:0}
.atlas-path{padding:1.6rem 0;border-bottom:1px solid var(--hair);margin-bottom:1.65rem;display:flex;gap:.65rem;color:var(--dim);align-items:center}
.atlas-plate{display:grid;grid-template-columns:minmax(10rem,1fr) minmax(0,4fr);gap:clamp(1.4rem,4vw,4rem);align-items:start;padding-bottom:3rem}
.atlas-guide{position:sticky;top:1.5rem;min-width:0;border-top:3px solid var(--route);padding:.9rem 0;font-size:.9rem}
.atlas-guide h2{font-size:1.18rem}
.atlas-guide ol{padding:0;list-style:none;margin:0}
.atlas-guide li a{display:block;padding:.32rem 0}
.atlas-guide p{color:var(--dim)}
.atlas-sheet{min-width:0}
.atlas-sheet>section,.atlas-sheet>.key-row,.atlas-sheet>.key-note,.atlas-sheet>.key-phases,.atlas-sheet>.controls-title{margin:1.6rem 0}
.atlas-sheet>section:first-child{margin-top:0}
.atlas-sheet :where(h2,h3,[id]){scroll-margin-top:1rem}
.atlas-sheet p{max-width:75ch}
.atlas-sheet div{min-width:0}
.atlas-sheet .honesty{padding:1rem 1.3rem;background:var(--field);border:1px solid var(--hair);border-radius:12px}
.atlas-sheet .honesty-head{font-weight:700}
.atlas-sheet .method-section{padding-block:.7rem;border-top:1px solid var(--hair)}
.atlas-sheet table{width:100%;border-collapse:collapse;font-size:.91rem;text-align:left}
.atlas-sheet :where(th,td){padding:.7rem .6rem;vertical-align:top;border-bottom:1px solid var(--hair);overflow-wrap:anywhere}
.atlas-sheet thead th{background:var(--field);font-weight:700}
.atlas-sheet .dir-sortbar,.atlas-sheet .key-row,.atlas-sheet .ctl-bar,.atlas-sheet .repo-meta,.atlas-sheet .btn-row{display:flex;flex-wrap:wrap;gap:.45rem .95rem;align-items:center}
.atlas-sheet .dir-sortbar{margin:.7rem 0 1.1rem}
.atlas-sheet .dir-controls>label,.atlas-sheet .dir-controls>input{display:block}
.atlas-sheet input[type=search],.atlas-page .hp-search-input{width:100%;min-height:44px;border:1px solid var(--route);border-radius:8px;color:var(--ink);background:var(--paper);caret-color:var(--link);font:inherit;padding:.6rem .75rem}
.atlas-page input::placeholder{color:var(--dim)}
.atlas-sheet .dir-check{display:flex;align-items:center;gap:.4rem}
.atlas-sheet .dir-count{margin-inline-start:auto;color:var(--dim);font-variant-numeric:tabular-nums}
.atlas-sheet .grade-slab{display:inline-grid;place-items:center;inline-size:2.6rem;min-block-size:2.3rem;border:1px solid var(--route);border-radius:5px;background:var(--field);font:650 1.35rem/1 var(--display)}
.atlas-sheet .grade-slab.gs-xl{inline-size:4.5rem;min-block-size:4.25rem;font-size:2.75rem}
.atlas-sheet .prov-tag,.atlas-sheet .cov-tag,.atlas-sheet .raw-changed{color:#80551d;font-size:.78rem;font-weight:650}
.atlas-sheet .prov-tag{display:block;margin-top:.35rem}
.atlas-sheet .c-repo .repo-name{font-weight:700}
.atlas-sheet .c-repo :is(.desc,.meta-line){display:block;color:var(--dim);margin-top:.28rem}
.atlas-sheet .c-date{font-variant-numeric:tabular-nums}
.atlas-sheet .key-label{font-weight:700}
.atlas-sheet .key-swatch{inline-size:.9rem;block-size:.55rem;display:inline-block;margin-right:.28rem;border:1px solid var(--hair)}
.atlas-sheet .key-pass,.atlas-sheet .seg-pass{background:#386950}
.atlas-sheet .key-fail,.atlas-sheet .seg-fail{background:#994035}
.atlas-sheet .key-unv,.atlas-sheet .seg-unv{background:repeating-linear-gradient(135deg,#829887 0 2px,#edf1e7 2px 4px)}
.atlas-sheet .seg{min-block-size:.46rem;display:block}
.atlas-sheet :is(.cp-bar,.pr-bar){display:flex;border-radius:3px;overflow:hidden;min-inline-size:2.2rem;background:var(--field)}
.atlas-sheet :is(.cp-bar-none,.pr-bar-none){background:none;color:var(--dim)}
.atlas-sheet :is(.prule,.cprule){display:grid;align-items:center;gap:.35rem;font-variant-numeric:tabular-nums}
.atlas-sheet .prule{grid-template-columns:minmax(5rem,1.2fr) 2fr minmax(3.5rem,1fr);padding:.2rem 0;border-bottom:1px solid var(--hair)}
.atlas-sheet .cprule{grid-template-columns:1.2rem minmax(2rem,1fr) 2.45rem;font-size:.72rem;white-space:nowrap}
.atlas-sheet .bar-empty,.atlas-sheet .pct-none{font-size:.75em;color:var(--dim)}
.atlas-sheet .ph-head td{font-weight:700;background:var(--field)}
.atlas-sheet .ph-count,.atlas-sheet .oos{display:block;font-size:.82rem;color:var(--dim);font-weight:400}
.atlas-sheet .rc-no{margin-inline-end:.4rem;font-weight:700}
.atlas-sheet .ctl-bar{position:relative;border-block:1px solid var(--hair);padding:.28rem 0;margin:.5rem 0}
.atlas-sheet :is(.ctl-jump,.ctl-top){min-block-size:44px;display:inline-flex;align-items:center}
.atlas-sheet details summary{cursor:pointer}
.atlas-sheet .ctl-hide{min-block-size:44px;display:inline-flex;align-items:center}
.atlas-sheet .ctl-toggle{position:absolute;inline-size:1px;block-size:1px;opacity:0}
.atlas-sheet .ctl-box{inline-size:1rem;block-size:1rem;margin-inline-end:.45rem;border:1px solid var(--route);border-radius:3px}
.atlas-sheet .ctl-toggle:checked~.ctl-bar .ctl-box{background:var(--link);box-shadow:inset 0 0 0 2px var(--paper)}
.atlas-sheet .ctl-toggle:focus-visible~.ctl-bar .ctl-hide{outline:2px solid var(--focus);outline-offset:3px}
.atlas-sheet .table-scroll{overflow-x:auto}
.atlas-sheet .cov-note,.atlas-sheet .reason{display:block;color:var(--dim);margin-top:.4rem}
.atlas-sheet .lane,.atlas-sheet .oc-chip,.atlas-sheet .raw{display:inline-block;border:1px solid var(--hair);border-radius:.25rem;padding:.08rem .32rem;font-size:.82rem}
.atlas-sheet .oc-pass .oc-chip{color:#235a44;background:#e7efe4}
.atlas-sheet .oc-gap .oc-chip,.atlas-sheet .oc-fail .oc-chip{color:#8b342a;background:#faebe3}
.atlas-sheet .oc-unverified .oc-chip{background:#e9eee3;font-style:italic}
.atlas-sheet .nudge,.atlas-sheet .coverage-panel{background:var(--field);border:1px solid var(--hair);border-radius:12px;padding:1rem 1.3rem}
.atlas-sheet .repo-hero{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:flex-start;gap:.85rem}
.atlas-sheet .repo-title{font-size:clamp(1.8rem,4vw,3.65rem);overflow-wrap:anywhere}
.atlas-sheet .repo-meta,.atlas-sheet .repo-lane{margin:.7rem 0;color:var(--dim);font-size:.86rem}
.atlas-sheet .detail-figs{display:flex;gap:1.5rem;border-block:1px solid var(--hair);padding:1rem 0}
.atlas-sheet .fig-num{font:650 clamp(1.6rem,3vw,2.8rem)/1.1 var(--display);font-variant-numeric:tabular-nums}
.atlas-sheet .ctl-hide{cursor:pointer}
#ctl-hide-oos:checked~.table-scroll-controls tr.out-of-scope{display:none}
.atlas-sheet .ctl-label-short{display:none}
.atlas-sheet .dir-empty[data-reason=coverage] .dir-empty-match,.atlas-sheet .dir-empty:not([data-reason=coverage]) .dir-empty-coverage{display:none}
.atlas-sheet .dir-clear,.atlas-sheet .btn{cursor:pointer;background:var(--link);color:#fff;border:0;border-radius:6px;padding:.45rem .75rem;font:inherit;min-height:44px}
.atlas-sheet .phase-band,.atlas-sheet .phase-row{background:var(--field)}
@media(max-width:850px){
 .atlas-mast{gap:.7rem 1rem;flex-wrap:wrap;padding-block:.55rem .2rem}
 .atlas-mast nav{order:3;width:100%;gap:1rem}
 .atlas-mast nav a{min-height:40px}
 .atlas-hero{grid-template-columns:1fr;gap:2.1rem}
 .atlas-wide{display:none}
 .atlas-map svg{aspect-ratio:1.42}
 .atlas-plate{grid-template-columns:1fr;gap:1rem}
 .atlas-guide{position:static;border-top:1px solid var(--hair);border-bottom:1px solid var(--hair)}
 .atlas-guide ol{display:flex;flex-wrap:wrap;gap:0 1rem}
 .atlas-guide li a{min-height:40px}
}
@media(max-width:580px){
 .atlas-shell{width:calc(100% - 2rem)}
 .atlas-field{grid-template-columns:1fr}
 .atlas-field>aside{padding:1rem 0 0;border-inline-start:0;border-top:1px solid var(--hair)}
 .atlas-lanes dl{grid-template-columns:1fr}
 .atlas-lanes dl>div{padding:1rem 0}
 .atlas-lanes dl>div+div{border-inline-start:0;border-top:1px solid var(--hair)}
 .atlas-sheet .directory,.atlas-sheet .directory tbody,.atlas-sheet .directory tr,.atlas-sheet .directory td{display:block}
 .atlas-sheet .directory thead{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%)}
 .atlas-sheet .directory tr{border-block-start:1px solid var(--hair);padding:.7rem 0}
 .atlas-sheet .directory td{border:0;padding:.1rem 0}
 .atlas-sheet .directory td:before{content:attr(data-label) "";font-size:.73rem;font-weight:700;color:var(--dim);display:block}
 .atlas-sheet .repo-hero{display:flex;flex-wrap:wrap-reverse}
 .atlas-sheet .detail-figs{flex-wrap:wrap}
 .atlas-sheet .controls{min-inline-size:0}
 .atlas-sheet .controls td{padding:.55rem .3rem}
 .atlas-sheet .controls :is(.raw,.oc-chip){font-size:.72rem}
}

.atlas-install-cta{display:inline-flex;min-height:44px;align-items:center;padding:.55rem 1rem;background:var(--link);color:var(--paper);font-weight:700;text-decoration:none;border-radius:4px;margin-block:.5rem .8rem}
.atlas-install-cta:hover{color:var(--paper);text-decoration:underline}
.atlas-install{scroll-margin-top:1rem;display:grid;grid-template-columns:minmax(11rem,1fr) minmax(0,2fr);gap:clamp(1rem,5vw,4rem);border-top:1px solid var(--hair);padding:clamp(1.6rem,4vw,3.5rem) 0;margin-bottom:2.5rem}
.atlas-install h3{margin:.35rem 0 .55rem}
.atlas-install p{margin:0 0 1rem;max-width:65ch}
.atlas-install pre{background:var(--field);color:var(--ink);margin:.8rem 0;white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:640px){.atlas-install{grid-template-columns:1fr;gap:.5rem}}
`;
