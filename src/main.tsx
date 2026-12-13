import { ResearchStudy } from "./ResearchStudy";
import { Overview } from "./Overview";
import db from "../literature-parameters.json" with { type: "json" };
import { Source, Sensitivity } from "./Evidence";
import { winner, type Sweep } from "./sensitivity";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  Atom,
  BookOpen,
  ChartNoAxesCombined,
  ChevronDown,
  Columns3,
  Download,
  Hexagon,
  Info,
  Monitor,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Settings2,
  SlidersHorizontal,
  Timer,
  Droplets,
  Focus,
  ArrowRight,
  FileJson,
} from "lucide-react";
import Worker from "./worker?worker&inline";
import { defaults, type Params, type Run } from "./solver";
import { Section, color } from "./Section";
import { Plot, fmt } from "./Plot";
import { Methods } from "./Methods";
import { assumptions, csv, describe, download } from "./export";
import "./style.css";
type Bundle = {
  one: Run;
  sweeps: Sweep;
  widths: Run[];
  doses: { bulk: number; qss: number | null }[];
};
const tabs = ["Overview", "Simulation", "Results", "Methodology"];
const last = (r: Run) => r.frames.at(-1)!;
const response = (r: Run) => (r.p.v === 0 ? "N/A" : fmt(r.t90));
function Field({
  id,
  name,
  unit,
  value,
  min,
  max,
  step,
  help,
  onChange,
  slider = false,
}: {
  id: keyof Params;
  name: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  help?: string;
  onChange: (n: number) => void;
  slider?: boolean;
}) {
  return (
    <div className="field">
      <div className="between">
        <label>{name}</label>
        <div className="number">
          <input
            aria-label={name}
            type="number"
            min={min}
            max={max}
            step={step}
            value={Number.isFinite(value) ? value : ""}
            onChange={(e) => onChange(e.target.valueAsNumber)}
          />
          <span>{unit}</span>
        </div>
      </div>
      {help && <p>{help}</p>}
      <Source id={id} value={value} />
      {slider && (
        <>
          <input
            aria-label={name + " slider"}
            type="range"
            min={min}
            max={max}
            step={step}
            value={Number.isFinite(value) ? value : min}
            onChange={(e) => onChange(+e.target.value)}
          />
          <div className="between ends">
            <span>
              {min} {unit}
            </span>
            <span>
              {max} {unit}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
const fabricationTargets = [5, 10, 20];

function App() {
  const [tab, setTab] = useState(0),
    [p, setP] = useState({ ...defaults }),
    [data, setData] = useState<Bundle | null>(null),
    [busy, setBusy] = useState(true),
    [err, setErr] = useState(""),
    [advanced, setAdvanced] = useState(false),
    [present, setPresent] = useState(false),
    [idx, setIdx] = useState(0),
    [playing, play] = useState(false),
    [speed, setSpeed] = useState(1),
    [criterion, setCriterion] = useState(db.design.criterionSeconds);
  const worker = useRef<InstanceType<typeof Worker> | null>(null);
  function simulate(params: Params, showResults = false) {
    const bounds: Record<keyof Params, [number, number]> = {
      L: [5, 20],
      bulk: [0.01, 30],
      D: [1e-13, 1e-9],
      km: [1, 50],
      v: [0, 10],
      T: [1, 300],
      n: [50, 400],
    };
    if (
      Object.entries(bounds).some(([key, [lo, hi]]) => {
        const v = params[key as keyof Params];
        return !Number.isFinite(v) || v < lo || v > hi;
      }) ||
      !Number.isInteger(params.n) ||
      !fabricationTargets.includes(params.L)
    ) {
      setErr(
        "Enter values within the displayed ranges. Select a project coating target and enter a whole number of cells.",
      );
      return;
    }
    worker.current?.terminate();
    const w = new Worker();
    worker.current = w;
    setBusy(true);
    setErr("");
    play(false);
    w.onmessage = (e) => {
      setBusy(false);
      if (e.data.error) setErr(e.data.error);
      else {
        const d = e.data as Bundle;
        setData(d);
        if (showResults) {
          setTab(2);
          window.scrollTo(0, 0);
        }
        setIdx(
          d.one.frames.findIndex(
            (f) =>
              f.t >=
              Math.min(params.T, (0.13 * (params.L * 1e-6) ** 2) / params.D),
          ),
        );
      }
      w.terminate();
    };
    w.onerror = (e) => {
      setErr(e.message);
      setBusy(false);
      w.terminate();
    };
    w.postMessage({ p: params, widths: fabricationTargets });
  }
  useEffect(() => {
    simulate(defaults);
    return () => worker.current?.terminate();
  }, []);
  const r = data?.one,
    f = r?.frames[idx];
  useEffect(() => {
    if (!playing || !r) return;
    const start = performance.now(),
      t0 = r.frames[idx].t;
    let id = 0;
    function tick(now: number) {
      const t = t0 + ((now - start) / 1000) * speed;
      const i = r!.frames.findIndex((v) => v.t >= t);
      if (i < 0) {
        setIdx(r!.frames.length - 1);
        play(false);
        return;
      }
      setIdx(i);
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, speed, r]);
  const field = (
    key: keyof Params,
    name: string,
    unit: string,
    min: number,
    max: number,
    step: number,
    help?: string,
    slider = false,
  ) => (
    <Field
      id={key}
      {...{ name, unit, min, max, step, help, slider }}
      value={p[key]}
      onChange={(v) => setP({ ...p, [key]: v })}
    />
  );
  const sorted = data ? [...data.widths].sort((a, b) => a.p.L - b.p.L) : [];
  const by = (rs: Run[], key: "qss" | "t90" | "eta", sign: number) =>
    rs
      .filter((v) => v[key] !== null)
      .sort((a, b) => sign * (a[key]! - b[key]!))[0];
  const best = by(
      sorted.filter((v) => v.t90 !== null && v.t90 <= criterion),
      "qss",
      -1,
    ),
    fast = by(sorted, "t90", 1),
    high = by(sorted, "qss", -1);
  const printParams = r ? describe(r.p) : "",
    tested = sorted.map((x) => x.p.L).join(", ") + " µm";
  function tableExport() {
    if (r)
      csv(
        "Thickness comparison",
        r.p,
        [
          "L (µm)",
          "Mean (mM)",
          "t90 (s)",
          "Steady Q (mol/m²/s)",
          "Electrode (mM)",
          "Utilization (%)",
        ],
        sorted.map((x) => [
          x.p.L,
          last(x).avg,
          x.p.v ? x.t90 : "N/A",
          x.qss,
          last(x).wall,
          x.eta === null ? "N/A" : 100 * x.eta,
        ]),
        "L varies by row; endpoint at " + r.p.T + " s",
      );
  }
  function exportAll() {
    if (r)
      csv(
        "Simulation profiles",
        r.p,
        [
          "Time (s)",
          "Cell depth (µm)",
          "Glucose (mM)",
          "Mean (mM)",
          "Q (mol/m²/s)",
        ],
        r.frames.flatMap((f) =>
          f.c.map((v, i) => [f.t, ((i + 0.5) * r.p.L) / r.p.n, v, f.avg, f.q]),
        ),
      );
  }
  const changed = r && JSON.stringify(r.p) !== JSON.stringify(p);
  return (
    <div className={present ? "app presentation" : "app"}>
      <header>
        <div className="brand">Biosensor<span>Lab</span></div>
        <nav aria-label="Study sections">
        {tabs.map((name, i) => {
          return (
            <button
              key={name}
              aria-current={i === tab ? "page" : undefined}
              className={i === tab ? "active" : ""}
              onClick={() => {
                setTab(i);
                window.scrollTo(0, 0);
                play(false);
              }}
            >
              {name}
            </button>
          );
        })}
        </nav>
        <button className="presentation-toggle" aria-pressed={present} onClick={() => setPresent(!present)}>
          <Monitor />{present ? "Exit presentation" : "Present"}
        </button>
      </header>
      <main>
        {tab !== 0 && (
          <div className="workspace">
            <div>
              <h1>
                {
                  [
                    "",
                    "Compare coating thicknesses",
                    "Simulation results",
                    "How the predictions were made",
                  ][tab]
                }
              </h1>
              <p>
                {
                  [
                    "",
                    "Choose a coating to inspect. Each run compares all three at the same glucose concentration.",
                    "Predicted glucose consumption in the hydrated coating.",
                    "Follow glucose through the coating, then see how we checked the predictions.",
                  ][tab]
                }
              </p>
            </div>
          </div>
        )}
        <span className={busy ? "calculation" : "sr-only"} role="status">
          {busy ? "Computing" : data ? "Simulation Complete" : "Ready"}
        </span>
        {tab === 0 && (
          <Overview
            run={r}
            frame={f}
            best={best}
            slow={
              data
                ? winner(
                    data.sweeps.find((s) => s.factor === "D")!.candidates,
                    criterion,
                  )
                : null
            }
            limit={criterion}
            go={setTab}
            openStudy={() => {
              setTab(2);
              requestAnimationFrame(() => {
                const study = document.querySelector<HTMLDetailsElement>("#coating-study");
                if (study) {
                  study.open = true;
                  study.querySelector("summary")?.focus();
                  study.scrollIntoView({ block: "start" });
                }
              });
            }}
          />
        )}
        {err && (
          <div role="alert" className="notice">
            {err}
          </div>
        )}
        {tab === 1 && (
          <>
            <div className="dashboard">
              <aside className="panel controls">
                <div className="controlbody">
                  <fieldset className="coatings">
                    <legend>Coating thickness</legend>
                    <div>{fabricationTargets.map((L) => (
                      <label key={L}><input type="radio" name="coating" checked={p.L === L}
                        onChange={() => setP({ ...p, L })} /><span>{L} µm</span></label>
                    ))}</div>
                  </fieldset>
                  <p>Glucose in solution <strong>{p.bulk} mM</strong></p>
                  <details className="experiment-note"><summary>Why these settings?</summary>
                    <p>5 µm is a published hydrogel reference. We double it twice to test how thickness affects response time. All three coatings use the same glucose concentration for a fair comparison.</p>
                  </details>
                  <button className="primary" disabled={busy} onClick={() => simulate(p, true)}>
                    {busy ? "Computing…" : "Run simulation"} <ArrowRight />
                  </button>
                  {changed && <p className="pending-run" role="status">Settings changed. Run the simulation to update the diagram and results.</p>}
                  <button
                    className="adv"
                    aria-expanded={advanced}
                    onClick={() => setAdvanced(!advanced)}
                  >
                    <Settings2 />
                    Advanced settings
                    <ChevronDown />
                  </button>
                  {advanced && (
                    <div className="advanced">
                  {field(
                    "T",
                    "Simulation duration",
                    "s",
                    1,
                    300,
                    0.1,
                    "Total time modelled.",
                  )}

                  {field(
                    "bulk",
                    "Bulk glucose",
                    "mM",
                    0.01,
                    30,
                    0.01,
                    "Glucose concentration in the solution.",
                    true,
                  )}

                      {field(
                        "D",
                        "Diffusivity",
                        "m²/s",
                        1e-13,
                        1e-9,
                        1e-13,
                        "Effective transport coefficient (10⁻¹³–10⁻⁹).",
                      )}
                      {field(
                        "km",
                        "Michaelis constant",
                        "mM",
                        1,
                        50,
                        0.1,
                        "Half-saturation concentration (1–50).",
                      )}
                      {field(
                        "v",
                        "Maximum rate",
                        "mol/m³/s",
                        0,
                        10,
                        0.01,
                        "Enzyme capacity (0–10). Zero disables reaction.",
                      )}
                      {field(
                        "n",
                        "Resolution",
                        "cells",
                        50,
                        400,
                        1,
                        "Number of depth intervals (50–400).",
                      )}
                      <button onClick={() => setP({ ...defaults })}>
                        Restore Defaults
                      </button>
                    </div>
                  )}
                </div>
              </aside>
              <section className="panel viewer">
                {r && f ? (
                  <>
                    <h2 className="diagram-heading">Glucose inside the {r.p.L} µm coating</h2>
                    <Section r={r} f={f} />
                    <div className="playback">
                      <div className="between">
                        <strong>Simulation time</strong>
                        <b className="time">
                          {fmt(f.t)} <small>/ {r.p.T} s</small>
                        </b>
                      </div>
                      <input
                        aria-label="Simulation time"
                        type="range"
                        min={0}
                        max={r.frames.length - 1}
                        value={idx}
                        onChange={(e) => {
                          play(false);
                          setIdx(+e.target.value);
                        }}
                      />
                      <div className="between">
                        <button
                          onClick={() => {
                            if (idx === r.frames.length - 1) setIdx(0);
                            play(!playing);
                          }}
                        >
                          {playing ? <Pause /> : <Play />}
                          {playing
                            ? "Pause Visualization"
                            : "Play visualization"}
                        </button>
                        <select
                          aria-label="Playback speed"
                          value={speed}
                          onChange={(e) => setSpeed(+e.target.value)}
                        >
                          {[0.1, 0.5, 1, 2, 5].map((v) => (
                            <option value={v} key={v}>
                              {v}× speed
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="footnote">
                      <Info />
                      Blue shows less glucose and yellow shows more. At{" "}
                      {fmt(f.t)} s the deepest cell has{" "}
                      {fmt((100 * f.wall) / r.p.bulk)}% of bulk glucose. Depth
                      is schematic.
                    </div>
                  </>
                ) : (
                  <p className="prose">
                    Solving the reaction–diffusion equation…
                  </p>
                )}
              </section>
            </div>
            {r && f && (
              <>
                <details className="fold">
                  <summary>
                    Inspect the concentration profile and reaction over time
                  </summary>
                  <div className="plotgrid">
                    <Plot
                      title="How far has glucose penetrated?"
                      axisX="Depth (µm)"
                      axisY="Glucose concentration (mM)"
                      points={[
                        { x: 0, y: r.p.bulk },
                        ...f.c.map((y, i) => ({
                          x: ((i + 0.5) * r.p.L) / r.p.n,
                          y,
                        })),
                        { x: r.p.L, y: f.wall },
                      ]}
                      p={r.p}
                      context={"t = " + f.t + " s"}
                      note={
                        "At " +
                        fmt(f.t) +
                        " s, glucose ranges from " +
                        fmt(r.p.bulk) +
                        " mM at the solution to " +
                        fmt(f.wall) +
                        " mM near the electrode. A steep drop means less substrate reaches enzyme deep in the coating."
                      }
                    />
                    <Plot
                      title="How soon does the enzyme respond?"
                      axisX="Time (s)"
                      axisY="Glucose consumed (µmol/m²/s)"
                      responseMarker={r.t90}
                      context="Initial response window; full time series in Simulation data CSV"
                      points={r.frames
                        .filter((v) => r.t90 === null || v.t <= 3 * r.t90)
                        .map((v) => ({ x: v.t, y: 1e6 * v.q }))}
                      p={r.p}
                      note={
                        r.t90 !== null
                          ? "The coating reaches 90% of its steady reaction rate in " +
                            fmt(r.t90) +
                            " s. The dashed line marks that time during initial uptake. Compare it with the allowable delay before selecting a coating."
                          : r.p.v === 0
                            ? "With the enzyme disabled, glucose consumption stays zero."
                            : "Steady state was not established. Extend the duration before using this coating for a timing decision."
                      }
                    />
                  </div>
                <div className="actions">
                  <button onClick={exportAll}>
                    <Download />
                    Simulation data CSV
                  </button>
                  <button
                    onClick={() =>
                      download(
                        "Simulation parameters.json",
                        new Blob(
                          [
                            JSON.stringify(
                              {
                                parameters: r.p,
                                units: {
                                  L: "µm",
                                  bulk: "mol/m³",
                                  km: "mol/m³",
                                  v: "mol/m³/s",
                                  D: "m²/s",
                                  T: "s",
                                  n: "cells",
                                },
                                assumptions,
                                literature: db,
                              },
                              null,
                              2,
                            ),
                          ],
                          { type: "application/json" },
                        ),
                      )
                    }
                  >
                    <FileJson />
                    Parameters JSON
                  </button>
                </div>
                </details>
              </>
            )}
          </>
        )}
        {tab === 2 && r && (
          <div className="methodgrid">
            <section className="runsummary wide">
              <div>
                <h2>Your {r.p.L} µm coating</h2>
                <p>
                  At {r.p.bulk} mM bulk glucose,{" "}
                  {r.p.v === 0
                    ? "the enzyme is disabled, so glucose consumption is zero."
                    : r.t90 === null
                      ? "the run ended before a steady response could be established."
                      : "the coating reaches 90% of its steady reaction rate in " +
                        fmt(r.t90) +
                        " s."}{" "}
                  After {r.p.T} s, glucose near the electrode is{" "}
                  {fmt(last(r).wall)} mM.
                </p>
                <details>
                  <summary>Where do these numbers come from?</summary>
                  <p>
                    The solver calculates concentrations, rates and response
                    times. The default enzyme affinity comes from an assay of
                    GO-bound enzyme. Diffusion uses a hydrogel measurement as a
                    proxy, and maximum reaction rate uses a published modelling
                    assumption. Thickness choices and the time limit are project
                    design settings. Edited inputs are user-defined.
                  </p>
                  <button
                    onClick={() => {
                      setTab(3);
                      window.scrollTo(0, 0);
                    }}
                  >
                    View methodology and sources
                  </button>
                </details>
              </div>
              <button
                onClick={() => {
                  setTab(1);
                  window.scrollTo(0, 0);
                }}
              >
                Adjust simulation
              </button>
            </section>
            <section className="panel prose">
              <h3>How do the three coatings compare?</h3>
              <p>Response time measures how long glucose consumption takes to reach 90% of its final rate.</p>
              <table className="comparison-table">
                <thead><tr><th>Coating</th><th>Response time<br />(s)</th><th>Steady rate<br />(µmol/m²/s)</th></tr></thead>
                <tbody>{sorted.map(x => <tr key={x.p.L} className={x.p.L === r.p.L ? "selected-row" : ""}>
                  <th scope="row">{x.p.L} µm{x.p.L === r.p.L && <small className="selected-caption">Selected</small>}</th><td>{response(x)}</td><td>{fmt(x.qss === null ? null : x.qss * 1e6)}</td>
                </tr>)}</tbody>
              </table>
            </section>
            <section className="panel prose recommend">
              <h3>Coating to investigate</h3>
              <label>
                Maximum acceptable response time{" "}
                <input
                  className="sinput"
                  type="number"
                  min={0}
                  value={Number.isFinite(criterion) ? criterion : ""}
                  onChange={(e) => setCriterion(e.target.valueAsNumber)}
                />{" "}
                s
              </label>
              <details className="source">
                <summary>Design Variable</summary>
                <p>
                  The default 10 s limit is a project screening criterion.
                  Adjust it to test an alternative requirement.
                </p>
              </details>
              <h2>
                {!Number.isFinite(criterion) || criterion < 0
                  ? "Enter a non-negative time"
                  : best
                    ? best.p.L + " µm"
                    : "No qualifying thickness"}
              </h2>
              <p>
                {best
                  ? "Highest steady-state rate among the tested coatings meeting the time criterion."
                  : "No tested coating has an established response within this criterion."}
              </p>
              <p>
                Selection depends on the assumed material properties and design
                criterion. Experimental validation is required.
              </p>
            </section>
            <details className="wide fold"><summary>Run settings and print options</summary>
              <p>
                Material sensitivity at this criterion ·{" "}
                {Array.from(
                  new Set(
                    data!.sweeps
                      .filter((s) => s.factor !== "L")
                      .map((s) => winner(s.candidates, criterion)),
                  ),
                )
                  .map((x) =>
                    x === null ? "No qualifying coating" : x + " µm",
                  )
                  .join(" / ")}
                . Compare these candidates during fabrication. Measure wet
                thickness, glucose diffusivity and active enzyme loading before
                testing electrical response.
              </p>
              <p>Applied parameters · {printParams}</p>
              <button onClick={() => window.print()}>
                <Printer />
                Print findings
              </button>
            </details>
          </div>
        )}
        {tab === 2 && (
          <details id="coating-study" className="fold">
            <summary>
              Independent study · 96 coating and material combinations
            </summary>
            <ResearchStudy />
          </details>
        )}
        {tab === 2 && r && data && (
          <>
            <details className="fold">
              <summary>Endpoint heatmaps and numerical comparison</summary>
              <section className="panel prose">
                <div className="minigrid">
                  {sorted.map((x, i) => (
                    <div key={i}>
                      <b>{x.p.L} µm</b>
                      <div
                        className="mini"
                        style={{
                          background:
                            "linear-gradient(to bottom," +
                            last(x)
                              .c.map((c) => color(c / x.p.bulk))
                              .join(",") +
                            ")",
                        }}
                      />
                      <small>0 → {x.p.L} µm depth ↓</small>
                    </div>
                  ))}
                </div>
                <p>
                  Endpoint at {r.p.T} s · shared coating scale from 0 to{" "}
                  {r.p.bulk} mM (blue to yellow). At the electrode, the thinnest
                  and thickest cases reach {fmt(last(sorted[0]).wall)} and{" "}
                  {fmt(last(sorted.at(-1)!).wall)} mM. A lower value means less
                  glucose reaches the deepest enzyme.
                </p>
                <div className="tablewrap">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Thickness (µm)",
                          "Mean (mM)",
                          "t₉₀ (s)",
                          "Steady Q (mol/m²/s)",
                          "Near electrode (mM)",
                          "Utilization (%)",
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sorted.map((x, i) => (
                        <tr key={i}>
                          <td>{x.p.L}</td>
                          <td>{fmt(last(x).avg)}</td>
                          <td>{response(x)}</td>
                          <td>{fmt(x.qss)}</td>
                          <td>{fmt(last(x).wall)}</td>
                          <td>{x.eta === null ? "N/A" : fmt(100 * x.eta)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button onClick={tableExport}>
                  <Download />
                  Comparison CSV
                </button>
              </section>
            </details>
            <div className="plotgrid comparison">
              {(["t90", "qss"] as const).map((k, i) => (
                <Plot
                  key={k}
                  title={
                    i
                      ? "Which coating consumes the most glucose?"
                      : "Which coating responds fastest?"
                  }
                  axisX="Coating thickness (µm)"
                  axisY={
                    i ? "Glucose consumed (µmol/m²/s)" : "Response time (s)"
                  }
                  points={sorted.map((x) => ({
                    x: x.p.L,
                    y: i && x.qss !== null ? x.qss * 1e6 : x[k],
                  }))}
                  p={r.p}
                  context={"Thickness sweep: " + tested}
                  note={
                    i
                      ? high
                        ? high.p.L +
                          " µm gives the largest steady rate (" +
                          fmt(high.qss! * 1e6) +
                          " µmol/m²/s). More enzyme can raise production per area if glucose reaches it."
                        : "Extend the run to compare steady rates."
                      : fast
                        ? fast.p.L +
                          " µm reaches 90% of its steady rate first, in " +
                          fmt(fast.t90) +
                          " s. Compare each delay with the " +
                          criterion +
                          " s design limit."
                        : "No established positive reaction response is available."
                  }
                />
              ))}
            </div>
            <details className="fold">
              <summary>How does the glucose dose affect the reaction?</summary>
              <Plot
                title="Glucose dose–response"
                axisX="Bulk glucose (mM)"
                axisY="Steady Q (mol/m²/s)"
                points={data.doses.map((d) => ({ x: d.bulk, y: d.qss }))}
                p={r.p}
                context="Bulk glucose sweep: 0.1, 0.5, 1, 5 mM"
                note={
                  "Predicted biochemical dose–response at " +
                  r.p.L +
                  " µm. At " +
                  data.doses[0].bulk +
                  " and " +
                  data.doses.at(-1)!.bulk +
                  " mM, the steady rates (mol/m²/s) are " +
                  fmt(data.doses[0].qss) +
                  " and " +
                  fmt(data.doses.at(-1)!.qss) +
                  ". Use these doses to plan biochemical tests; gaps indicate unestablished steady state."
                }
              />
            </details>
          </>
        )}
        {tab === 2 && data && r && (
          <details className="fold">
            <summary>
              Does the choice change if material properties differ?
            </summary>
            <Sensitivity rows={data.sweeps} p={r.p} limit={criterion} />
          </details>
        )}
        {tab === 3 && <Methods />}
      </main>

    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
import "./research.css";
