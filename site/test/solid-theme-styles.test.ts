import { expect, test } from "bun:test";
import { DESIGNS } from "../src/designs/registry";

const ledgerCss = await Bun.file(new URL("../public/style.css", import.meta.url)).text();

for (const design of DESIGNS) {
  test(`${design.id}: no dashed or dotted borders or diagonal repeating fills`, () => {
    const css = ((design.id === "ledger" ? ledgerCss : "") + (design.css ?? ""))
      .replace(/\/\*[\s\S]*?\*\//g, "");
    expect(css).not.toMatch(/\bborder(?:-[\w-]+)?\s*:[^;{}]*\b(?:dashed|dotted)\b/i);
    expect(css).not.toMatch(/repeating-linear-gradient\(\s*(?:[+-]?\d+(?:\.\d+)?(?:deg|rad|turn)|to\s+\w+\s+\w+)\b/i);
  });
}
