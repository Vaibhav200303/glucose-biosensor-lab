import { useRef } from "react";
import {
  ResponsiveContainer,
  LineChart,
  ReferenceLine,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Camera, Download } from "lucide-react";
import { csv, describe, png } from "./export";
import type { Params } from "./solver";
export const fmt = (v: number | null) =>
  v === null
    ? "Not Reached"
    : v === 0
      ? "0"
      : Math.abs(v) < 0.001
        ? v.toExponential(2)
        : Number(v.toPrecision(4)).toString();
type Point = { x: number; y: number | null };
export function Plot({
  title,
  axisX,
  axisY,
  points,
  p,
  note,
  context = "",
  responseMarker,
  tint = "#128579",
}: {
  title: string;
  axisX: string;
  axisY: string;
  points: Point[];
  p: Params;
  note: string;
  responseMarker?: number | null;
  context?: string;
  tint?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  async function save() {
    const source = box.current!.querySelector("svg.recharts-surface")!,
      svg = source.cloneNode(true) as SVGElement;
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("font-family", "Arial");
    const img = new Image();
    img.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();
    png(
      img,
      source.clientWidth,
      source.clientHeight,
      title,
      describe(p) + " | " + context + " | " + axisX + " / " + axisY,
    );
  }
  return (
    <article className="panel chart">
      <div className="panelhead">
        <h3>{title}</h3>
        <div className="flex">
          <button
            className="icon"
            aria-label={title + " CSV"}
            onClick={() =>
              csv(
                title,
                p,
                [axisX, axisY],
                points.map((v) => [v.x, v.y]),
                context,
              )
            }
          >
            <Download />
          </button>
          <button className="icon" aria-label={title + " PNG"} onClick={save}>
            <Camera />
          </button>
        </div>
      </div>
      <div className="chartbody">
        <div className="plotkey">
          <i style={{ background: tint }} />
          {axisY}
        </div>
        <div className="chartarea" ref={box}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={points}
              margin={{ left: 0, right: 18, bottom: 22, top: 10 }}
            >
              <CartesianGrid stroke="#e0e7e9" strokeDasharray="3 4" />
              <XAxis
                dataKey="x"
                type="number"
                domain={["dataMin", "dataMax"]}
                tickFormatter={fmt}
                tick={{ fontSize: 13 }}
                label={{ value: axisX, position: "bottom", fontSize: 14 }}
              />
              <YAxis
                domain={[0, "auto"]}
                width={72}
                tickFormatter={fmt}
                tick={{ fontSize: 13 }}
              />
              <Tooltip
                labelFormatter={(x) => axisX + " · " + fmt(Number(x))}
                formatter={(v) => [fmt(Number(v)), axisY]}
              />
              {responseMarker != null && (
                <ReferenceLine
                  x={responseMarker}
                  stroke="#426460"
                  strokeDasharray="5 3"
                  label={{
                    value: "90% response",
                    position: "insideBottomRight",
                    fontSize: 13,
                    fill: "#213e3d",
                  }}
                />
              )}
              <Line
                isAnimationActive={false}
                type="linear"
                dataKey="y"
                stroke={tint}
                strokeWidth={2.5}
                dot={points.length <= 8}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p>{note}</p>
      </div>
    </article>
  );
}
