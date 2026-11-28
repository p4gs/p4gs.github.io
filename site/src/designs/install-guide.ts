import { ACTION_REPO_URL, REPO_URL } from "../config";

export const INSTALL_ID = "install";
export const CHECK_INSTALL = "brew install p4gs/p4gs/sscsb";

export function installGuide(theme: "atlas" | "fd" | "folio"): string {
  return `<section class="${theme}-install" id="${INSTALL_ID}" aria-labelledby="install-heading">
<header><h2 id="install-heading">Install SSCSB</h2>
<p>Try it in a disposable Git checkout before changing a project you maintain.</p></header>
<div>
<h3>Get the CLI</h3>
<p>Use Homebrew or choose a signed release archive for macOS (Apple silicon or Intel) or Linux (x86-64). The release does not include a native Windows binary.</p>
<pre><code>${CHECK_INSTALL}</code></pre>
<p><a href="${REPO_URL}/releases/latest">Release downloads</a> · <a href="${REPO_URL}#install">Verify a download</a></p>
<h3>Understand the changes</h3>
<p><code>sscsb status</code> lists controls and tool availability. <code>sscsb init</code> adds missing configuration, Git hooks, policies, and CI templates while keeping existing files. Review those changes before committing them.</p>
<p><a href="${REPO_URL}/blob/main/docs/example-walkthrough.md">See a full walkthrough</a> · <a href="${ACTION_REPO_URL}#quickstart">Set up the GitHub Action</a></p>
</div></section>`;
}
