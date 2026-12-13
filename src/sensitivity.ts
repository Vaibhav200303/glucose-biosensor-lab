import dataset from "../literature-parameters.json" with { type: "json" };
import { solve, type Params, type Run } from "./solver.ts";
export type Factor = "D" | "km" | "v" | "L";
export function metrics(r: Run) {
  const t = dataset.design.penetrationTime;
  const i = r.frames.findIndex((f) => f.t >= t),
    a = r.frames[i - 1],
    b = r.frames[i];
  return {
    wall: (a.wall + ((b.wall - a.wall) * (t - a.t)) / (b.t - a.t)) / r.p.bulk,
    t90: r.t90,
    qss: r.qss,
    L: r.p.L,
  };
}
export function sensitivity(p: Params, widths: number[], existing: Run[] = []) {
  const cache = new Map<string, ReturnType<typeof metrics>>();
  const key = (v: Params) => JSON.stringify([v.L, v.D, v.km, v.v]);
  existing.forEach((r) => cache.set(key(r.p), metrics(r)));
  function read(v: Params) {
    const id = key(v);
    if (!cache.has(id)) cache.set(id, metrics(solve(v)));
    return cache.get(id)!;
  }
  return (["D", "km", "v", "L"] as Factor[]).flatMap((factor) => {
    const values = [
      ...new Set([
        ...(factor === "L" ? widths : dataset.sweeps[factor]),
        p[factor],
      ]),
    ].sort((a, b) => a - b);
    return values.map((value) => {
      const params = { ...p, [factor]: value };
      return {
        factor,
        value,
        ...read(params),
        candidates: widths.map((L) => read({ ...params, L })),
      };
    });
  });
}
export type Sweep = ReturnType<typeof sensitivity>;
export function winner(
  rows: ReturnType<typeof metrics>[],
  limit: number,
): number | null {
  return (
    rows
      .filter((x) => x.t90 !== null && x.t90 <= limit && x.qss !== null)
      .sort((a, b) => b.qss! - a.qss! || a.L - b.L)[0]?.L ?? null
  );
}
export function ranking(rows: Sweep, metric: "wall" | "qss" | "t90") {
  return (["D", "km", "v", "L"] as Factor[])
    .map((factor) => {
      const group = rows.filter((x) => x.factor === factor),
        vals = group
          .map((x) => x[metric])
          .filter((x): x is number => x !== null);
      return {
        factor,
        span:
          vals.length > 1 && vals.length === group.length
            ? Math.max(...vals) - Math.min(...vals)
            : null,
      };
    })
    .filter((x) => x.span !== null && x.span > 0)
    .sort((a, b) => b.span! - a.span!);
}
