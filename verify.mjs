import assert from "node:assert/strict";
import { solve, defaults as p } from "./src/solver.ts";
const run = (a = {}, r = 1) => solve({ ...p, ...a }, r);
const a = run(),
  inert = run({ v: 0 }),
  end = (r) => r.frames.at(-1),
  at = (r, t) => r.frames.find((f) => f.t >= t);
assert(
  inert.steady &&
    Math.abs(end(inert).wall / p.bulk - 1) < 1e-8 &&
    inert.t90 === null &&
    inert.eta === null,
);
assert(inert.frames.every((f) => f.q === 0));
const cases = [1, 5, 10, 20].map((L) => run({ L }));
for (const r of cases) {
  assert(
    r.steady &&
      r.frames.every((f) => f.c.every((c) => c >= 0 && c <= r.p.bulk + 1e-12)),
  );
  assert(r.balance < 1e-7);
  assert.deepEqual({ ...r.p, L: p.L }, p);
}
assert(at(run({ D: 1e-11 }), 0.2).avg < at(a, 0.2).avg);
assert(cases.every((r, i) => !i || r.t90 > cases[i - 1].t90));
assert(end(run({ v: 5 })).avg < end(a).avg);
assert.deepEqual(run(), a);
const spatial = [50, 100, 200, 400].map((n) => run({ n }).qss);
assert(
  Math.abs(spatial[3] - spatial[2]) < Math.abs(spatial[2] - spatial[1]) &&
    Math.abs(spatial[1] - spatial[3]) / spatial[3] < 1e-4,
);
const times = [a.t90, run({}, 2).t90, run({}, 4).t90];
assert(
  Math.abs(times[2] - times[1]) < Math.abs(times[1] - times[0]) &&
    Math.abs(times[0] - times[2]) / times[2] < 0.02,
);
assert(run({ D: 1e-13, L: 50, T: 1 }).qss === null);
console.table(
  cases.map((r) => ({
    um: r.p.L,
    avg: end(r).avg,
    t90: r.t90,
    q: r.qss,
    wall: end(r).wall,
    eta: r.eta,
    balance: r.balance,
  })),
);
console.log({ spatial, times });
import { sensitivity, winner, ranking } from "./src/sensitivity.ts";
import dataset from "./literature-parameters.json" with {type:"json"};
assert(a.frames[0].c.every(x=>x===0));
const scenarios=sensitivity(p,dataset.design.candidates,cases);
for(const row of scenarios){
 const expected=run({[row.factor]:row.value});
 assert.equal(row.qss,expected.qss);
 assert.equal(row.t90,expected.t90);
 assert(row.wall>=0 && row.wall<=1+1e-10);
 const reference=row.candidates.find(c=>c.L===expected.p.L);
 if(reference)assert.equal(reference.qss,expected.qss);
}
const slow=scenarios.find(r=>r.factor==="D" && r.value===8.1e-12);
assert.equal(winner(slow.candidates,10),10);
assert.equal(winner(slow.candidates,0),null);
assert.equal(winner(cases.map(r=>({L:r.p.L,t90:r.t90,qss:r.qss})),10),20);
assert.equal(ranking(scenarios,"t90")[0].factor,"D");
assert.equal(ranking(scenarios,"qss")[0].factor,"v");
console.log("Sensitivity and threshold selection checks passed.");
