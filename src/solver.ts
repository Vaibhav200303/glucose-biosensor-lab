import data from "../literature-parameters.json" with { type: "json" };
const b = data.parameters;
export const defaults = {
  L: b.L.value,
  bulk: b.bulk.value,
  D: b.D.value,
  km: b.km.value,
  v: b.v.value,
  T: b.T.value,
  n: b.n.value,
};
export type Params = typeof defaults;
export type Frame = {
  t: number;
  c: number[];
  avg: number;
  q: number;
  wall: number;
};
export type Run = {
  p: Params;
  frames: Frame[];
  steady: boolean;
  qss: number | null;
  t90: number | null;
  eta: number | null;
  balance: number;
};
export function solve(p: Params, refinement = 1): Run {
  const { n, bulk, D, km, v, T } = p,
    L = p.L * 1e-6,
    dx = L / n,
    k = D / (dx * dx);
  const diag = new Float64Array(n),
    rhs = new Float64Array(n);
  const rate = (c: number) => (v * c) / (km + c);
  // Newton iteration on the fully implicit finite-volume residual.
  function advance(old: Float64Array, invDt: number) {
    const c = old.slice();
    for (let it = 0; it < 24; it++) {
      let change = 0;
      for (let i = 0; i < n; i++) {
        const left = i === 0 ? 2 * k : k,
          right = i === n - 1 ? 0 : k;
        diag[i] = invDt + left + right + (v * km) / (km + c[i]) ** 2;
        rhs[i] =
          left * ((i === 0 ? bulk : c[i - 1]) - c[i]) +
          right * ((i === n - 1 ? c[i] : c[i + 1]) - c[i]) -
          rate(c[i]) -
          invDt * (c[i] - old[i]);
        if (i) {
          const m = k / diag[i - 1];
          diag[i] -= m * k;
          rhs[i] += m * rhs[i - 1];
        }
      }
      for (let i = n - 1; i >= 0; i--) {
        rhs[i] = (rhs[i] + (i < n - 1 ? k * rhs[i + 1] : 0)) / diag[i];
        c[i] += rhs[i];
        change = Math.max(change, Math.abs(rhs[i]));
      }
      if (change < bulk * 1e-11) {
        if (
          c.some((x) => !Number.isFinite(x) || x < 0 || x > bulk * (1 + 1e-10))
        )
          throw Error("Concentration bound failure");
        return c;
      }
    }
    throw Error("Nonlinear solve failed to converge");
  }
  const frame = (t: number, c: Float64Array): Frame => ({
    t,
    c: Array.from(c),
    avg: c.reduce((a, b) => a + b, 0) / n,
    q: dx * c.reduce((a, b) => a + rate(b), 0),
    wall: c[n - 1],
  });
  let c = new Float64Array(n),
    t = 0,
    balance = 0,
    cross: number | null = null;
  const eq = advance(c, 0),
    target = frame(0, eq).q,
    frames = [frame(0, c)];
  const tau = (L * L) / D,
    start = Math.min(T, tau, km / (v || 1)) / 2000,
    count = 2000 * refinement;
  let last = frames[0];
  for (let j = 1; j <= count; j++) {
    const end =
        j === count
          ? T
          : start * Math.expm1((Math.log1p(T / start) * j) / count),
      dt = end - t;
    c = advance(c, 1 / dt);
    const f = frame(end, c);
    const inflow = (2 * D * (bulk - c[0])) / dx;
    balance = Math.max(
      balance,
      Math.abs(dt * (inflow - f.q) - (f.avg - last.avg) * L) / (bulk * L),
    );
    if (target > 0 && cross === null && f.q >= 0.9 * target)
      cross = t + (dt * (0.9 * target - last.q)) / (f.q - last.q);
    if (j % (4 * refinement) === 0 || j === count) frames.push(f);
    last = f;
    t = end;
  }
  const steady =
    c.every((x, i) => Math.abs(x - eq[i]) <= 1e-3 * bulk) &&
    (!target || Math.abs(frames.at(-1)!.q - target) <= 0.001 * target);
  return {
    p,
    frames,
    steady,
    qss: steady ? target : null,
    t90: steady ? cross : null,
    eta: rate(bulk) > 0 ? frames.at(-1)!.q / (L * rate(bulk)) : null,
    balance,
  };
}
