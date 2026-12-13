import { useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import study from "../study-results.json";
import rawCSV from "../coating-study.csv?raw";
import { download } from "./export";
import { fmt } from "./Plot";
import { defaults } from "./solver";
const colors = ["#136d64", "#925517", "#4b5796"];
const dValues = [...new Set(study.scenarios.map((s) => s.D))];
const widths = study.scenarios[0].rows.map((r) => r.L);
const chosen = widths
  .map((L) => ({
    L,
    count: study.scenarios.filter((s) => s.selected === L).length,
  }))
  .filter((c) => c.count);
export function GlucoseBenchmark() {
  const b = study.benchmark;
  const points = b.profile
    .filter((_, i) => i % 10 === 0 || i === b.profile.length - 1)
    .map((x) => ({
      depth: x.depth,
      paper: x.reference * 100,
      ours: x.computed * 100,
    }));
  return (
    <section className="prose benchmark">
      <h3>Published glucose study and reproduced profile</h3>
      <p>
        Rousset and colleagues studied glucose oxidase in a 5 µm hydrogel on
        platinum. Their estimated biosensor number, about 0.25, predicts that
        glucose reaches almost the entire film. We tested that steady-state
        prediction with the project solver.
      </p>
      <div className="chartarea studychart" style={{ height: 260 }}>
        <ResponsiveContainer>
          <LineChart data={points} margin={{ right: 20, top: 10, bottom: 26 }}>
            <CartesianGrid stroke="#dbe4df" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="depth"
              domain={[0, 5]}
              label={{ value: "Depth from solution (µm)", position: "bottom" }}
            />
            <YAxis
              domain={[96, 100]}
              ticks={[96, 97, 98, 99, 100]}
              width={48}
            />
            <Tooltip formatter={(v) => Number(v).toFixed(5) + "%"} />
            <Legend verticalAlign="top" />
            <Line
              dataKey="paper"
              name="Published solution (% of bulk glucose)"
              stroke={colors[1]}
              dot={false}
              strokeWidth={3}
              isAnimationActive={false}
            />
            <Line
              dataKey="ours"
              name="Solver (% of bulk glucose)"
              stroke={colors[0]}
              strokeDasharray="4 4"
              dot={{ r: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p>
        The curves overlap. The published equation gives{" "}
        {(100 * b.referenceEta).toFixed(5)}% enzyme utilization; our calculation
        gives {(100 * b.computedEta).toFixed(5)}%. The largest cell-centre
        concentration discrepancy is {(100 * b.error).toExponential(2)}{" "}
        percentage points of bulk.
      </p>
      <details>
        <summary>What was reproduced?</summary>
        <p>
          We matched H√(k/D) = 0.25 and approached first-order consumption using
          Cbulk/Km = 10⁻⁶. The reference is calculated from the paper’s model,
          with utilization tanh(B)/B. A chosen time scale cancels from this
          steady, normalized comparison. No experimental profile or current
          trace was fitted.
        </p>
        <p>
          The paper also reports about 6% deviation from current linearity at
          750 µM glucose. Its first-order limit predicts linear response. The
          benchmark therefore tests the transport calculation only; it cannot
          reproduce that curvature or validate GO-electrode sensitivity.
        </p>
      </details>
      <a href="https://doi.org/10.1038/s41378-021-00348-w">
        Rousset et al. (2022), biosensor model, equations 4–6 and 21
      </a>
    </section>
  );
}
export function ResearchStudy() {
  const [metric, setMetric] = useState<"t90" | "wall" | "qss">("t90");
  const titles = {
    t90: "Response time (s)",
    wall: "Electrode glucose at 0.1 s (% of bulk)",
    qss: "Steady reaction rate (µmol/m²/s)",
  };
  const points = widths.map((L) => {
    const p: Record<string, number | null> = { L };
    dValues.forEach((D, i) => {
      const run = study.scenarios
        .find((s) => s.D === D && s.v === defaults.v && s.km === defaults.km)!
        .rows.find((r) => r.L === L)!;
      p["d" + i] =
        metric === "wall"
          ? run.wall * 100
          : metric === "qss"
            ? run.qss === null
              ? null
              : run.qss * 1e6
            : run.t90;
    });
    return p;
  });
  return (
    <section className="prose benchmark">
      <h3>Independent coating study · 96 simulations</h3>
      <p>
        This fixed study crosses four thicknesses, three diffusivities, two
        apparent enzyme affinities and four maximum rates. Every run starts with
        an empty coating in {study.fixed.bulk} mM glucose and runs for{" "}
        {study.fixed.T} s. Its screening limit is {study.fixed.limit} s. These
        results remain available alongside your editable experiment.
      </p>
      <label>
        Compare{" "}
        <select
          value={metric}
          onChange={(e) => setMetric(e.target.value as typeof metric)}
        >
          {Object.entries(titles).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <p>
        {titles[metric]} at Km = {defaults.km} mM and Vmax = {defaults.v}{" "}
        mol/m³/s. Legend values give glucose diffusivity in m²/s.
      </p>
      <div className="chartarea studychart" style={{ height: 280 }}>
        <ResponsiveContainer>
          <LineChart data={points} margin={{ right: 18, bottom: 26, top: 10 }}>
            <CartesianGrid stroke="#dbe4df" strokeDasharray="3 3" />
            <XAxis
              dataKey="L"
              type="number"
              domain={[1, 20]}
              ticks={widths}
              label={{ value: "Coating thickness (µm)", position: "bottom" }}
            />
            <YAxis width={60} tickFormatter={fmt} />
            <Legend verticalAlign="top" />
            <Tooltip
              labelFormatter={(v) => v + " µm"}
              formatter={(v) => fmt(Number(v))}
            />
            {metric === "t90" && (
              <ReferenceLine
                y={study.fixed.limit}
                stroke="#687575"
                strokeDasharray="4 3"
                label="10 s limit"
              />
            )}
            {dValues.map((D, i) => (
              <Line
                key={D}
                dataKey={"d" + i}
                name={D.toExponential(1)}
                stroke={colors[i]}
                strokeWidth={2.5}
                dot={{ r: 4 - i }}
                strokeDasharray={i === 2 ? "4 3" : undefined}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p>
        {metric === "t90"
          ? "With slow diffusion the 20 µm coating crosses the time limit. The two faster transport cases have similar timings."
          : metric === "wall"
            ? "Compare the same physical time in every coating. A low electrode fraction means glucose has barely reached the deepest enzyme."
            : "At the nominal enzyme settings the steady rates are close across diffusivities, even when early penetration differs greatly. Endpoint rate alone misses the delay."}
      </p>
      <h4>Which coatings survived the timing test?</h4>
      <p>
        We selected the highest established rate within 10 s in each of the 24
        material settings.{" "}
        {chosen.map((c) => c.L + " µm was selected in " + c.count).join("; ")}.
        The counts describe this grid of assumptions; they are not
        probabilities.
      </p>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Coating</th>
              <th>Settings meeting 10 s</th>
              <th>Longest predicted response</th>
            </tr>
          </thead>
          <tbody>
            {widths.map((L) => {
              const times = study.scenarios
                .map((s) => s.rows.find((r) => r.L === L)!.t90)
                .filter((t): t is number => t !== null);
              return (
                <tr key={L}>
                  <td>{L} µm</td>
                  <td>
                    {times.filter((t) => t <= study.fixed.limit).length} of{" "}
                    {study.scenarios.length}
                  </td>
                  <td>{fmt(Math.max(...times))} s</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        Test 10 and 20 µm together and include 5 µm as the thinner reference. At
        slow diffusion all three can win, depending on enzyme kinetics. Measure
        hydrated-film diffusivity and active enzyme capacity alongside response
        time.
      </p>
      <button
        onClick={() =>
          download(
            "coating-study.csv",
            new Blob([rawCSV], { type: "text/csv;charset=utf-8" }),
          )
        }
      >
        Download all 96 runs (CSV)
      </button>
    </section>
  );
}
