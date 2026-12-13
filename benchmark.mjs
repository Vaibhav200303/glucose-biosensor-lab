import assert from "node:assert/strict";
import { writeFileSync, readFileSync } from "node:fs";
import { solve } from "./src/solver.ts";
const cases = [
  { L: 9, v: 1, reference: 7.72 },
  { L: 28, v: 0.1, reference: 2.45 },
];
const rows = cases.map(({ L, v, reference }) => {
  const p = { L, v, D: 3e-10, km: 0.1, bulk: 0.02, T: 180, n: 200 };
  const r = solve(p);
  assert(r.steady);
  // The product vanishes at both surfaces in eq. 7. At steady state,
  // its electrode collection fraction for a local source is x/L
  // when x=0 denotes the bulk surface (opposite the paper's coordinate).
  const dx = (L * 1e-6) / p.n;
  const collected = r.frames
    .at(-1)
    .c.reduce(
      (sum, c, i) => sum + (((dx * (i + 0.5)) / p.n) * v * c) / (p.km + c),
      0,
    );
  const computed = 2 * 96485 * 100 * collected; // A/m² ×100 = µA/cm²
  const percent = 100 * (computed / reference - 1);
  assert(Math.abs(percent) < 2);
  return { p, reference, computed, percent, consumption: r.qss };
});
console.table(
  rows.map((r) => ({
    um: r.p.L,
    published: r.reference,
    reproduced: r.computed,
    error: r.percent,
  })),
);
const output = new URL("./benchmark-results.json", import.meta.url);
if (process.argv.includes("--write"))
  writeFileSync(output, JSON.stringify(rows, null, 2) + "\n");
else assert.deepEqual(rows, JSON.parse(readFileSync(output, "utf8")));
