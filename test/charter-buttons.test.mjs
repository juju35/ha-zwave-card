// ha-* charter: no filled button. A button is an outline on a see-through face; the main action of a popup (start /
// stop a rebuild, open the device) has an accent outline and accent text; tiles have a 10 px radius.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

const rule = (sel) => source.match(new RegExp(`(?:^|\\n)\\s*${sel.replace(/[.()]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button, tiles with a 10 px radius", () => {
  assert.match(rule(".btn"), /background: transparent/);
  assert.match(rule(".btn"), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color, #212121\) 18%, transparent\)/);
  assert.match(rule(".btn"), /border-radius: 18px/);
  assert.doesNotMatch(rule(".btn.primary"), /background/);
  assert.match(rule(".btn.primary"), /border-color: color-mix\(in srgb, var\(--zw-accent\) 60%, transparent\)/);
  assert.match(rule(".tile"), /border-radius: 10px/);
  assert.match(source, /class="btn primary" data-action="confirm"/);
});
