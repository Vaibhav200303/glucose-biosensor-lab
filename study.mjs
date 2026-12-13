import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { solve, defaults } from "./src/solver.ts";
import { metrics, winner } from "./src/sensitivity.ts";
import db from "./literature-parameters.json" with { type: "json" };

// A dimensionless steady benchmark. The choices of clock and concentration
// scales cancel in C/Cbulk and eta; their transient has no experimental meaning.
const H = 5,
  B = 0.25,
  dxMetres = H * 1e-6;
const checkParams = {
  L: H,
  D: dxMetres ** 2,
  km: 1,
  v: B ** 2,
  bulk: 1e-6,
  T: 30,
  n: 200,
};
const check = solve(checkParams);
assert(check.steady);
const profile = check.frames.at(-1).c.map((c, i) => {
  const z = (i + 0.5) / checkParams.n;
  return {
    depth: z * H,
    reference: Math.cosh(B * (1 - z)) / Math.cosh(B),
    computed: c / checkParams.bulk,
  };
});
const error = Math.max(
  ...profile.map((point) => Math.abs(point.reference - point.computed)),
);
const referenceEta = Math.tanh(B) / B;
assert(error < 1e-5 && Math.abs(check.eta - referenceEta) < 1e-5);
const benchmark = {
  B,
  H,
  checkParams,
  referenceEta,
  computedEta: check.eta,
  error,
  profile,
};

// Full crossing, with no substitution or exclusion of unfavorable results.
const scenarios = [];
for (const D of db.sweeps.D)
  for (const km of db.sweeps.km)
    for (const v of db.sweeps.v) {
      const rows = db.design.candidates.map((L) => {
        const p = { ...defaults, L, D, km, v };
        const run = solve(p),
          end = run.frames.at(-1);
        assert(run.balance < 1e-7);
        return {
          ...metrics(run),
          mean: end.avg,
          wallEnd: end.wall,
          eta: run.eta,
          steady: run.steady,
          balance: run.balance,
        };
      });
      scenarios.push({
        D,
        km,
        v,
        selected: winner(rows, db.design.criterionSeconds),
        rows,
      });
    }
// Verify classifications nearest the screening cutoff on a finer mesh and time grid.
const refinements = [];
for (const scenario of scenarios) {
  for (const row of scenario.rows.filter(
    (r) => r.t90 !== null && Math.abs(r.t90 - db.design.criterionSeconds) < 0.1,
  )) {
    const p = {
      ...defaults,
      L: row.L,
      D: scenario.D,
      km: scenario.km,
      v: scenario.v,
      n: 400,
    };
    const refined = solve(p, 4);
    assert(refined.steady);
    refinements.push({
      L: p.L,
      D: p.D,
      km: p.km,
      v: p.v,
      standard: row.t90,
      refined: refined.t90,
    });
  }
}
const result = {
  refinements,
  fixed: {
    bulk: defaults.bulk,
    T: defaults.T,
    n: defaults.n,
    limit: db.design.criterionSeconds,
    early: db.design.penetrationTime,
  },
  benchmark,
  scenarios,
};
const csv =
  [
    [
      "D_m2_s",
      "Km_mol_m3",
      "Vmax_mol_m3_s",
      "L_um",
      "bulk_mol_m3",
      "duration_s",
      "cells",
      "early_time_s",
      "wall_fraction_early",
      "end_mean_mM",
      "end_wall_mM",
      "steady_established",
      "t90_s",
      "Qsteady_mol_m2_s",
      "end_utilization",
      "normalized_mass_discrepancy",
      "criterion_s",
      "selected_L_um",
    ],
    ...scenarios.flatMap((s) =>
      s.rows.map((r) => [
        s.D,
        s.km,
        s.v,
        r.L,
        defaults.bulk,
        defaults.T,
        defaults.n,
        db.design.penetrationTime,
        r.wall,
        r.mean,
        r.wallEnd,
        r.steady,
        r.t90,
        r.qss,
        r.eta,
        r.balance,
        db.design.criterionSeconds,
        s.selected,
      ]),
    ),
  ]
    .map((r) => r.map((v) => v ?? "unavailable").join(","))
    .join("\n") + "\n";
for (const [name, content] of [
  ["study-results.json", JSON.stringify(result, null, 2) + "\n"],
  ["coating-study.csv", csv],
]) {
  const url = new URL(name, import.meta.url);
  if (process.argv.includes("--write")) writeFileSync(url, content);
  else if (name.endsWith(".json"))
    assert.deepEqual(result, JSON.parse(readFileSync(url, "utf8")));
  else
    assert.equal(readFileSync(url, "utf8").replaceAll("\r\n", "\n"), content);
}
console.log({
  referenceEta,
  computedEta: check.eta,
  error,
  cases: scenarios.length * db.design.candidates.length,
});
console.table(
  db.sweeps.D.map((D) => ({
    D,
    ...Object.fromEntries(
      db.design.candidates.map((L) => [
        L + " um",
        scenarios.filter((s) => s.D === D && s.selected === L).length,
      ]),
    ),
  })),
);
