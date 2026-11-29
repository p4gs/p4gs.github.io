export const CSS = `
:root{color-scheme:light;--paper:#f3eee4;--leaf:#fbf7ee;--ink:#242a23;--muted:#565b50;--link:#285846;--rule:#c6beae;--rule-strong:#7d897a;--pass:#286145;--fail:#8e3834;--warn:#745018;--serif:Newsreader,Georgia,serif;--sans:"Public Sans",system-ui,sans-serif;--mono:ui-monospace,SFMono-Regular,Consolas,monospace}
*{box-sizing:border-box}
html{scroll-padding-top:1rem}
body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.55 var(--sans)}
::selection{color:#fff;background:#34594a}
:focus-visible{outline:2px solid var(--link);outline-offset:4px}
[hidden]{display:none!important}
a{color:var(--link);text-underline-offset:.19em}
a:hover{text-decoration-thickness:2px}
p,dd,li{max-width:70ch}
h1,h2,h3{font-family:var(--serif);font-weight:500;letter-spacing:-.024em;line-height:1.06;text-wrap:balance}
h1{font-size:clamp(3.3rem,7.7vw,6rem);margin:0 0 1.1rem}
h2{font-size:clamp(1.7rem,3.1vw,2.5rem);margin:0 0 1rem}
h3{font-size:1.4rem}
code,pre,time,.folio-grade{font-family:var(--mono);font-variant-numeric:tabular-nums}
pre{padding:1rem;background:var(--leaf);border:1px solid var(--rule);max-width:100%;border-radius:4px}
button,input,select{font:inherit}
button,select,input[type=search]{min-height:44px}
input,select{accent-color:var(--link);color:var(--ink)}
button{cursor:pointer}
button:disabled{cursor:wait}
label{font-weight:600}
.folio-skip{position:absolute;z-index:5;top:.8rem;left:.8rem;transform:translateY(-180%);padding:.5rem;background:var(--leaf)}
.folio-skip:focus{transform:none}
.folio-wrap{width:min(74rem,calc(100% - clamp(2rem,8vw,8rem)));margin-inline:auto}
.folio-mast{border-bottom:1px solid var(--rule);background:var(--leaf)}
.folio-mast-inner,.folio-footer .folio-wrap{display:flex;justify-content:space-between;align-items:center;gap:1rem;min-height:76px}
.folio-mast nav{display:flex;gap:clamp(.55rem,3vw,1.6rem);flex-wrap:wrap}
.folio-mast a,.folio-footer a{text-decoration:none}
.folio-mast a:hover,.folio-footer a:hover{text-decoration:underline}
.folio-mast [aria-current=page]{text-decoration:underline;text-decoration-thickness:2px}
.folio-mark{display:inline-flex;align-items:center;gap:.45rem;color:var(--ink);font:500 1.35rem/1.12 var(--serif)}
.folio-mark svg{flex:none;color:var(--link)}
.folio-footer{border-top:1px solid var(--rule);margin-top:5rem;font-size:.83rem;color:var(--muted)}
.folio-front{padding-block:clamp(3rem,9vw,7.5rem) clamp(3rem,7vw,6rem);display:grid;grid-template-columns:minmax(0,1.9fr) minmax(16rem,1fr);gap:clamp(2rem,8vw,7.5rem);align-items:center}
.folio-lead h1{max-width:12ch}
.folio-lead h1 em{font-weight:400;color:var(--link)}
.folio-deck{font:400 clamp(1.35rem,2.5vw,1.75rem)/1.35 var(--serif);color:var(--muted);max-width:36ch;margin:0 0 2rem}
.folio-lead .hp-search{max-width:32rem;margin:1.75rem 0 0}
.folio-lead .hp-search-input,.folio-register-tools .hp-search-input{border-radius:4px;background:var(--leaf);box-shadow:none}
.folio-exhibit{position:relative;background:var(--leaf);border-top:2px solid var(--link);border-bottom:1px solid var(--rule);padding:2.2rem clamp(1rem,3vw,2.1rem) 1.6rem}
.folio-exhibit::before{content:"";position:absolute;inset-block-start:-.6rem;inset-inline-end:0;inline-size:4rem;block-size:.6rem;background:var(--link)}
.folio-exhibit h2{font-size:1.9rem}
.folio-case-name{font:500 1.4rem/1.2 var(--serif);overflow-wrap:anywhere}
.folio-exhibit dl{border-top:1px solid var(--rule);margin:0}
.folio-exhibit dl>div{display:flex;justify-content:space-between;gap:1rem;padding:.55rem 0;border-bottom:1px solid var(--rule)}
.folio-exhibit dd{margin:0;font-weight:700;text-align:end;font-variant-numeric:tabular-nums}
.folio-small{color:var(--muted);font-size:.86rem;display:block}
.folio-rule-link{display:inline-flex;align-items:center;min-height:44px;font-weight:600}
.folio-chapter{border-top:1px solid var(--rule);padding-block:2.4rem;display:grid;grid-template-columns:minmax(9rem,1fr) minmax(0,3fr);gap:clamp(1rem,6vw,5rem)}
.folio-margin h2{max-width:12ch}
.folio-text{min-width:0}
.folio-ways{margin:0}.folio-ways div{display:grid;grid-template-columns:minmax(7.6rem,1fr) minmax(0,3fr);gap:1.5rem;border-bottom:1px solid var(--rule);padding:.8rem 0}
.folio-ways div:first-child{padding-top:0}
.folio-ways div:last-child{border:0;padding-bottom:0}
.folio-ways dt{font-weight:700}.folio-ways dd{margin:0}
.folio .hp-panels{display:block;padding:0;margin:0}
.folio .hp-panel{margin:0 0 1.4rem;border:0;border-bottom:1px solid var(--rule);background:transparent;padding:0 0 1.25rem}
.folio .hp-panel-eyebrow,.folio .tx-eyebrow{display:none}
.folio .hp-cards{display:block}
.folio .hp-card{display:block;background:transparent;border:0;border-bottom:1px solid var(--rule);padding:.7rem 0}
.folio .hp-card-head{display:flex;gap:1rem}
.folio .hp-card-name{font-size:1.16rem}
.folio .hp-waiting{border:0;background:var(--leaf);padding:1rem}
.folio .hp-chip{border-radius:4px;overflow-wrap:anywhere}
.folio-pagehead{padding-block:clamp(2.5rem,7vw,5rem) 1.4rem;border-bottom:1px solid var(--rule)}
.folio-register,.folio-reading{display:grid;grid-template-columns:minmax(12rem,1fr) minmax(0,3.15fr);gap:clamp(1.6rem,5vw,4rem);align-items:start;margin-top:2rem}
.folio-register-tools label:not(.folio-check-row){display:block}
.folio-register-tools .hp-chips{display:none}
.folio-register-tools .hp-search{margin:.8rem 0 1.2rem}
.folio-register-tools select{max-width:100%;display:block;padding:.5rem;background:var(--leaf);border:1px solid var(--rule-strong);border-radius:4px}
.folio-check-row{display:flex;align-items:center;gap:.5rem;margin-top:.65rem;min-height:44px;font-weight:500}
.folio-register-main{min-width:0}
.folio-register-main .key-note{color:var(--muted);max-width:66ch}
.folio table{border-collapse:collapse;width:100%;text-align:start}
.folio th,.folio td{padding:.75rem .6rem;vertical-align:top;text-align:start;border-bottom:1px solid var(--rule)}
.folio thead th{border-bottom:2px solid var(--rule-strong);font-size:.82rem}
.folio .directory th[scope=row]{font-weight:400}
.folio-file-link{font-weight:700;overflow-wrap:anywhere}
.folio-file-description,.folio-row-note{display:block;color:var(--muted);font-size:.9rem;margin:.3rem 0}
.folio-row-note{border-inline-start:1px solid var(--rule-strong);padding-inline-start:.55rem}
.folio-grade{font-size:1.4rem;font-weight:600}
.folio-filepath{display:flex;gap:.6rem;padding-top:1.2rem;color:var(--muted)}
.folio-rail{position:sticky;top:1.1rem;border-inline-end:1px solid var(--rule);padding-inline-end:.75rem}
.folio-rail h2{font-size:1.5rem}
.folio-rail ol{list-style:none;padding:0;margin:0}
.folio-rail a{min-height:44px;line-height:1.2}
.folio-document{min-width:0}
.folio-document .banner{font-size:clamp(2.8rem,6vw,4.9rem)}
.folio-document .pagehead{margin-bottom:2rem}
.folio-document .kicker,.folio-document .sec-no,.folio-document .sec-permalink{display:none}
.folio-document .standfirst{font:1.4rem/1.35 var(--serif);color:var(--muted)}
.folio-document .method-section,.folio-document .honesty,.folio-document .provenance,.folio-document .nudge,.folio-document .key-row{border-top:1px solid var(--rule);margin-top:2rem;padding-top:1.2rem}
.folio-document .honesty{background:var(--leaf);padding:1.25rem}
.folio-document .honesty-head{font:500 1.65rem/1.1 var(--serif);margin:0}
.folio-document .repo-hero{display:flex;flex-direction:column-reverse;border-bottom:1px solid var(--rule);padding-bottom:1rem}
.folio-document .repo-title{font-size:clamp(2.5rem,5.5vw,4.45rem);overflow-wrap:anywhere}
.folio-document .repo-meta{display:flex;flex-wrap:wrap;gap:.5rem 1rem;color:var(--muted)}
.folio-document .rm-url{overflow-wrap:anywhere}
.folio-document .detail-figs{display:flex;flex-wrap:wrap;gap:1rem 3rem;padding:1.1rem 0;border-bottom:1px solid var(--rule)}
.folio-document .fig-num{font:500 2.1rem/1.1 var(--serif)}
.folio-document .detail-rules{padding:1rem 0}
.folio-document .prule{display:grid;grid-template-columns:minmax(7rem,2fr) minmax(3rem,3fr) minmax(4rem,1fr);gap:.75rem;align-items:center;margin:.4rem 0;font-size:.85rem}
.folio-document .pr-bar{display:flex;min-height:6px;background:var(--rule)}
.folio-document .pr-bar-none{background:none;color:var(--muted)}
.folio-document .seg-pass{background:var(--pass)}
.folio-document .seg-fail{background:var(--fail)}
.folio-document .seg-unv{background:var(--hp-unverified-fill)}
.folio-document .grade-slab{display:inline-grid;place-items:center;min-width:2.2em;padding:.35em;border:1px solid var(--rule);font:500 1.15rem/1 var(--mono);background:var(--leaf)}
.folio-document .prov-tag{font-size:.85rem;color:var(--warn);margin-inline:.6rem}
.folio-no-match{display:none;padding:.8rem;background:var(--leaf)}
.folio-list:not(:has(tbody tr:not([style*="none"]))) + .folio-no-match{display:block}
.folio-document .ctl-bar{display:flex;gap:.7rem;align-items:center;flex-wrap:wrap;margin-block:1rem}
.folio-document .ctl-label-short,.folio-document .ctl-toggle:not(:has(+ .ctl-bar .ctl-hide)){display:none}
.folio-document .ctl-toggle{float:inline-start;margin:.7rem .45rem .7rem 0}
.folio-document .ctl-toggle:checked~.table-scroll .out-of-scope{display:none}
.folio-document .ph-head td{background:var(--leaf);font-weight:700}
.folio-document .ph-count{display:block;font-weight:400;color:var(--muted)}
.folio-document .oos,.folio-document .raw,.folio-document .reason{display:block;color:var(--muted);font-size:.86rem}
.folio-document .oc-chip{text-transform:capitalize;font-weight:700;white-space:normal}
.folio-document .oc-pass .oc-chip{color:var(--pass)}
.folio-document .oc-fail .oc-chip,.folio-document .oc-gap .oc-chip{color:var(--fail)}
.folio-document .oc-unverified .oc-chip{color:var(--warn)}
.folio-document .key-row,.folio-document .btn-row,.folio-document .grade-row{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}
.folio-document .contract-table{table-layout:fixed}
.folio-document .contract-table :is(td,th,code){overflow-wrap:anywhere}
.folio-document .grade-row{padding:.5rem 0}
.folio-document .contract-table{table-layout:fixed}
.folio-document .contract-table :is(td,th,code){overflow-wrap:anywhere}
.folio-document .key-swatch{inline-size:.9rem;block-size:.65rem;display:inline-block;margin-right:.2rem}
.folio-document .key-pass{background:var(--pass)}
.folio-document .key-fail{background:var(--fail)}
.folio-document .key-unv{background:var(--hp-unverified-fill)}
.folio-document .btn,.folio-document .btn-outline{padding:.45rem .8rem;border-radius:4px;border:1px solid var(--link)}
.folio-document .btn{color:var(--leaf);background:var(--link)}
.folio-document .btn-outline{color:var(--link);background:var(--leaf)}
.folio-document summary{cursor:pointer;color:var(--link);font-weight:600;min-height:44px;display:list-item;padding:.45rem 0}
.folio-document [id]{scroll-margin-block-start:1rem}
@media(max-width:800px){.folio-front{grid-template-columns:minmax(0,1.5fr) minmax(12rem,1fr);gap:1.65rem}.folio-register,.folio-reading{grid-template-columns:minmax(9rem,1fr) minmax(0,3fr);gap:1.2rem}.folio th,.folio td{padding-inline:.4rem}}
@media(max-width:640px){.folio-mast-inner{align-items:flex-start;flex-direction:column;gap:0;padding:.55rem 0 .15rem}.folio-mark{min-height:44px}.folio-front,.folio-chapter,.folio-register,.folio-reading{grid-template-columns:minmax(0,1fr)}.folio-front{padding-block:2.7rem 2rem}.folio-chapter{gap:.2rem;padding-block:1.6rem}.folio-margin h2{max-width:none}.folio-ways div{grid-template-columns:minmax(6rem,1fr) minmax(0,2fr);gap:.75rem}.folio-rail{position:static;border-inline-end:0;border-block-end:1px solid var(--rule);padding:0 0 .5rem}.folio-rail ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.2rem .7rem}.folio-rail h2{margin-bottom:.2rem}.folio-register-main .directory,.folio-register-main .directory tbody,.folio-register-main .directory tr,.folio-register-main .directory th,.folio-register-main .directory td{display:block}.folio-register-main .directory thead{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}.folio-register-main .directory tr{padding:.55rem 0;border-bottom:1px solid var(--rule)}.folio-register-main .directory tr[style*="display: none"]{display:none}.folio-register-main .directory th,.folio-register-main .directory td{border:0;padding:.18rem 0}.folio-register-main .directory td::before{content:attr(data-label) ": ";color:var(--muted);font-weight:600}.folio-register-main .directory td .folio-small{display:inline;margin-inline-start:.35rem}.folio-document .controls{min-width:28rem}.folio-footer .folio-wrap{justify-content:flex-start;flex-wrap:wrap;gap:.55rem 1rem;padding-block:1rem}}

.folio-install-cta{display:inline-flex;min-height:44px;align-items:center;padding:.55rem 1rem;background:var(--link);color:var(--leaf);font-weight:700;text-decoration:none;border-radius:4px;margin-block:.5rem .8rem}
.folio-install-cta:hover{color:var(--leaf);text-decoration:underline}
.folio-install{scroll-margin-top:1rem;display:grid;grid-template-columns:minmax(11rem,1fr) minmax(0,2fr);gap:clamp(1rem,5vw,4rem);border-top:1px solid var(--rule);padding:clamp(1.6rem,4vw,3.5rem) 0;margin-bottom:2.5rem}
.folio-install h3{margin:.35rem 0 .55rem}
.folio-install p{margin:0 0 1rem;max-width:65ch}
.folio-install pre{background:var(--leaf);color:var(--ink);margin:.8rem 0;white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:640px){.folio-install{grid-template-columns:1fr;gap:.5rem}}
`;
