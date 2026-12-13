import { useState } from "react";
import db from "../literature-parameters.json" with { type: "json" };
import type { Params } from "./solver";
import { Plot, fmt } from "./Plot";
import { winner, ranking, type Sweep, type Factor } from "./sensitivity";
const names = {
  D: "Diffusivity",
  v: "Maximum rate",
  km: "Michaelis constant",
  L: "Thickness",
};
type Row = (typeof db.parameters)[keyof Params] | (typeof db.context)[number];
function detail(item: Row) {
  const s = db.sources.find((s) => s.id === item.source);
  return (
    <div className="sourcebody">
      <strong>
        {item.name} · {item.value} {item.unit}
      </strong>
      <p>
        {item.original} → {item.si}.
      </p>
      <p>{item.conditions}</p>
      <p>{item.interpretation}</p>
      {s ? (
        <p>
          [{s.id}] {s.title} ({s.year}). {item.loc}.{" "}
          <a href={s.url} target="_blank" rel="noreferrer">
            Paper
          </a>{" "}
          ·{" "}
          <a href={"https://doi.org/" + s.doi} target="_blank" rel="noreferrer">
            {s.doi}
          </a>
        </p>
      ) : (
        <p>Project-defined setting · {item.loc}.</p>
      )}
    </div>
  );
}
export function Source({ id, value }: { id: keyof Params; value: number }) {
  const d = db.parameters[id];
  return (
    <details className="source">
      <summary>
        {value !== d.value ? "Custom value · baseline source" : d.kind}
      </summary>
      {detail(d)}
    </details>
  );
}
export function Evidence() {
  return (
    <section className="panel prose wide">
      <h3>Literature and Data Sources</h3>
      <p>
        The baseline combines a GO–GOx biochemical assay, a hydrated-polymer
        transport proxy and a volumetric rate scenario. Select a parameter to
        inspect its extraction and conversion.
      </p>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              {[
                "Parameter",
                "Value",
                "Unit",
                "Source",
                "Evidence type",
                "Applicability",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...Object.values(db.parameters), ...db.context].map((row) => (
              <tr key={row.name}>
                <td>
                  <details>
                    <summary>{row.name}</summary>
                    {detail(row)}
                  </details>
                </td>
                <td>{row.value}</td>
                <td>{row.unit}</td>
                <td>
                  {row.source ? (
                    <a href={db.sources[row.source - 1].url}>
                      [{row.source}] {db.sources[row.source - 1].short}
                    </a>
                  ) : (
                    "Project"
                  )}
                </td>
                <td>{row.kind}</td>
                <td>{row.interpretation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h4>Numbered references</h4>
      <ol>
        {db.sources.map((s) => (
          <li key={s.id}>
            {s.authors}. {s.title}. <i>{s.journal}</i> ({s.year}). {s.reason}{" "}
            <a href={"https://doi.org/" + s.doi}>{s.doi}</a>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Sensitivity({
  rows,
  p,
  limit,
}: {
  rows: Sweep;
  p: Params;
  limit: number;
}) {
  const [factor, setFactor] = useState<Factor>("D");
  const [measure, setMeasure] = useState<"wall" | "t90" | "qss">("t90");
  const group = rows.filter((x) => x.factor === factor),
    param = db.parameters[factor],
    axis = names[factor] + " (" + param.unit + ")";
  const measures = [
    ["wall", "Near-electrode glucose at 0.1 s", "Fraction of bulk"],
    ["t90", "Predicted response time", "Response time (s)"],
    ["qss", "Steady enzymatic rate", "Steady Q (mol/m²/s)"],
  ] as const;
  const choices = [
    ...new Set(
      rows
        .filter((x) => x.factor !== "L")
        .map((x) => winner(x.candidates, limit) ?? "none"),
    ),
  ];
  return (
    <section className="wide">
      <div className="panel prose">
        <h3>One-at-a-time sensitivity analysis</h3>
        <p>
          Each run varies one input at the applied settings. Penetration is the
          deepest-cell concentration divided by bulk at 0.1 s. Scenario
          endpoints describe different materials or design choices. They carry
          no probability weights.
        </p>
        <div className="actions">
          <label>
            Vary parameter{" "}
            <select
              value={factor}
              onChange={(e) => setFactor(e.target.value as Factor)}
            >
              {Object.entries(names).map(([id, label]) => (
                <option value={id} key={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p>{param.interpretation}</p>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                {[
                  axis,
                  "Penetration (%)",
                  "t₉₀ (s)",
                  "Q (mol/m²/s)",
                  "Selected coating at " + limit + " s (µm)",
                ].map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {group.map((x) => (
                <tr key={x.value}>
                  <td>{fmt(x.value)}</td>
                  <td>{fmt(x.wall * 100)}</td>
                  <td>
                    {(p.v === 0 && factor !== "v") ||
                    (factor === "v" && x.value === 0)
                      ? "N/A"
                      : fmt(x.t90)}
                  </td>
                  <td>{fmt(x.qss)}</td>
                  <td>
                    {factor === "L"
                      ? "Candidate under test"
                      : (winner(x.candidates, limit) ?? "None")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          At the {limit} s criterion the material scenarios select{" "}
          {choices
            .map((c) => (c === "none" ? "no qualifying coating" : c + " µm"))
            .join(" or ")}
          . Change the criterion in Results. The thickness sweep compares
          candidates directly.
        </p>
        <p>
          Largest output span over the tested ranges, using factors with
          complete results:{" "}
          {measures
            .map(
              ([m, t]) =>
                t +
                " — " +
                (ranking(rows, m)[0]
                  ? names[ranking(rows, m)[0].factor]
                  : "undetermined"),
            )
            .join(" · ")}
          . Rankings depend on the chosen ranges.
        </p>
      </div>
      <div className="sweepplot">
        <label>
          Plot outcome{" "}
          <select
            value={measure}
            onChange={(e) => setMeasure(e.target.value as typeof measure)}
          >
            {measures.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {measures
          .filter(([m]) => m === measure)
          .map(([m, t, y]) => {
            const finite = group
              .map((row) => row[m])
              .filter((v): v is number => v !== null);
            const reason =
              m === "wall"
                ? "A low fraction identifies enzyme that glucose has barely reached."
                : m === "t90"
                  ? "Check these times against the fabrication target."
                  : "Use the range to judge how much coating performance depends on this input.";
            return (
              <Plot
                key={m}
                title={
                  t + " across " + names[factor].toLowerCase() + " settings"
                }
                axisX={axis}
                axisY={y}
                points={group.map((x) => ({ x: x.value, y: x[m] }))}
                p={p}
                context={"One-at-a-time sweep of " + axis}
                note={
                  (finite.length
                    ? "Across the tested settings, values range from " +
                      fmt(Math.min(...finite)) +
                      " to " +
                      fmt(Math.max(...finite)) +
                      " (" +
                      y +
                      "). "
                    : "No established values in these runs. ") + reason
                }
              />
            );
          })}
      </div>
    </section>
  );
}
