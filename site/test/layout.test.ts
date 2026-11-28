/** Browser-driven layout regressions: picker clearance and narrow receipt. */
import { describe, expect, test } from "bun:test";
import { switcherFor } from "../src/build";
import { DESIGNS } from "../src/designs/registry";
import { THEME_PICKER_CSS } from "../src/designs/theme-picker";
import { renderHome } from "../src/designs/ledger/home";
import { RECORDS, ctxFor } from "./fixtures";
import { textOfEach } from "./html-text";

describe("the theme picker has one layout across all routes", () => {
  test("the collapsed trigger is fixed; the panel is independently bounded and scrollable", () => {
    expect(THEME_PICKER_CSS).toMatch(/#site-theme-picker\s*\{[^}]*position:\s*fixed/);
    expect(THEME_PICKER_CSS).toMatch(/> \.tp-panel\s*\{[^}]*max-block-size:[^}]*100dvh[^}]*overflow:\s*auto/s);
    expect(THEME_PICKER_CSS).toMatch(/summary\s*\{[^}]*min-block-size:\s*44px/);
  });

  test("footer clearance follows the actual trigger, including before JavaScript", () => {
    expect(THEME_PICKER_CSS).toMatch(/body\s*\{[^}]*padding-block-end:\s*var\(--theme-clearance, calc\(70px/);
    const html = switcherFor(DESIGNS[0]!, "");
    expect(html).toContain("--theme-clearance");
    expect(html).toContain("trigger.getBoundingClientRect");
    expect(html).toContain("orientationchange");
  });
});

const DEFAULT_CSS = await Bun.file(new URL("../public/style.css", import.meta.url).pathname).text();

describe("the hero receipt fits the narrowest phone", () => {
  /**
   * The budget. Chrome measured the receipt's content box at 315px wide at a
   * 390px viewport, with the mono face at ~0.6em per character; 40 characters
   * is what fits there and at 320px once the type steps down. The old copy ran
   * to 46 and was cut off.
   */
  const MAX_CHARS = 40;

  const html = renderHome(RECORDS, ctxFor("ledger", "home", ""));

  /**
   * One string per transcript row, read out of the parse rather than out of a
   * regex.
   *
   * WHAT WAS WRONG. The receipt was located with
   * `/<div class="receipt-body">([\s\S]*?)<\/div>\s*<\/div>/` — a lazy match
   * that stops at the FIRST `</div></div>`, so it ends at the first nested row
   * rather than at the receipt, and the whole measurement silently ran on a
   * fragment. What survived was then split on `/<div[^>]*>/` and stripped with
   * `/<[^>]+>/g`, which treats "`<`, anything, `>`" as a tag: `<a title="a>b">`
   * ends at the `>` inside the quoted value and leaks `b">` into the measured
   * line, and a `<` with no `>` after it — a truncated `<script`, say — is
   * copied into the output untouched. That last case is the reappearing
   * sequence CodeQL's js/incomplete-multi-character-sanitization names, and it
   * is also just a wrong character count on a test whose entire job is counting
   * characters.
   *
   * A parser gives the rows directly, entity-decoded, with no fragment to get
   * wrong: `&amp;` is one character on screen and is counted as one here.
   */
  const lines = textOfEach(html, "div.receipt-body > div")
    .map((l) => l.trim())
    .filter(Boolean);

  test("the receipt is on the page and is readable as lines", () => {
    expect(lines.length).toBeGreaterThan(0);
  });

  test("every transcript line is inside the width budget", () => {
    expect(lines.length).toBeGreaterThanOrEqual(7);
    const over = lines
      .filter((l) => l.length > MAX_CHARS)
      .map((l) => `${l.length}: ${l}`);
    expect(
      over,
      `these are cut off on a 390px screen with nothing saying so — shorten them, ` +
        `do not widen the scroller`,
    ).toEqual([]);
  });

  test("the transcript keeps its own scroller as a backstop", () => {
    // Fitting is the fix; the scroller stays for a font that loads wider than
    // the metric assumed here.
    expect(DEFAULT_CSS).toMatch(/\.receipt-body\s*\{[^}]*overflow-x:\s*auto/);
  });

  test("the type steps down on narrow viewports instead of clipping", () => {
    expect(DEFAULT_CSS).toMatch(/\.receipt-body\s*\{[^}]*font-size:\s*min\(/);
  });

  test("lines still say what they said — the shortening kept every verdict", () => {
    const joined = lines.join("\n");
    for (const id of [
      "secrets", "commit-signing", "branch-protection",
      "slsa-provenance", "harden-runner", "signing-model",
    ]) {
      expect(joined).toContain(id);
    }
    expect(joined).toContain("[FAIL]");
    expect(joined).toContain("[·····]"); // the unverified third state
    expect(joined).toContain("1 failed, 1 unanswered");
  });
});
