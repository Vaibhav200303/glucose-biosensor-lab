import { useEffect, useRef, useState } from "react";
import { Camera, Layers3 } from "lucide-react";
import type { Frame, Run } from "./solver";
import { describe, png } from "./export";
const stops = [
  [21, 44, 107],
  [16, 102, 177],
  [36, 197, 209],
  [101, 216, 149],
  [253, 221, 84],
];
export function color(v: number, light = 1) {
  const a = Math.max(0, Math.min(1, v)) * 4,
    i = Math.min(3, Math.floor(a));
  return (
    "rgb(" +
    stops[i]
      .map((x, k) => Math.round(light * (x + (stops[i + 1][k] - x) * (a - i))))
      .join(",") +
    ")"
  );
}
export function Section({ r, f }: { r: Run; f: Frame }) {
  const ref = useRef<HTMLCanvasElement>(null),
    [inspect, setInspect] = useState<number | null>(null);
  const h = 45 + Math.sqrt(r.p.L) * 11,
    top = 99,
    bottom = top + h;
  useEffect(() => {
    const canvas = ref.current!,
      g = canvas.getContext("2d")!;
    canvas.width = 1200;
    canvas.height = 540;
    g.scale(2, 2);
    g.fillStyle = "#102335";
    g.fillRect(0, 0, 600, 270);
    for (let x = 0; x < 600; x += 14)
      for (let y = 0; y < 270; y += 14) {
        g.fillStyle = "#294051";
        g.fillRect(x, y, 1, 1);
      }
    const a = 53,
      b = 312,
      offset = 52,
      rise = 28;
    function poly(points: number[][], fill: string, stroke?: string) {
      g.beginPath();
      points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fillStyle = fill;
      g.fill();
      if (stroke) {
        g.strokeStyle = stroke;
        g.stroke();
      }
    }
    function slab(
      y: number,
      thick: number,
      front: string,
      side: string,
      face: string,
    ) {
      poly(
        [
          [a, y],
          [a + offset, y - rise],
          [b + offset, y - rise],
          [b, y],
        ],
        face,
        "#7193a5",
      );
      poly(
        [
          [a, y],
          [b, y],
          [b, y + thick],
          [a, y + thick],
        ],
        front,
      );
      poly(
        [
          [b, y],
          [b + offset, y - rise],
          [b + offset, y + thick - rise],
          [b, y + thick],
        ],
        side,
      );
    }
    slab(bottom, 23, "#526376", "#394c60", "#798999");
    for (let i = 5; i < 23; i += 5) {
      g.fillStyle = "#65778a";
      g.fillRect(a, bottom + i, b - a, 1);
    }
    for (let i = 0; i < f.c.length; i++) {
      const v = f.c[i] / r.p.bulk,
        y = top + (h * i) / f.c.length,
        d = h / f.c.length + 0.4;
      g.fillStyle = color(v);
      g.fillRect(a, y, b - a, d);
      poly(
        [
          [b, y],
          [b + offset, y - rise],
          [b + offset, y - rise + d],
          [b, y + d],
        ],
        color(v, 0.8),
      );
    }
    slab(top - 35, 35, "#337389", "#28596d", "#5498aa");
    for (let i = 0; i < 6; i++) {
      g.strokeStyle = "#70afbb66";
      g.beginPath();
      g.moveTo(a + offset * (i / 5), top - 35 - (rise * i) / 5);
      g.lineTo(b + (offset * i) / 5, top - 35 - (rise * i) / 5);
      g.stroke();
    }
    for (let i = 0; i <= 12; i++) {
      const x = a + ((b - a) * i) / 12;
      g.beginPath();
      g.moveTo(x, top - 35);
      g.lineTo(x + offset, top - 35 - rise);
      g.stroke();
    }
    function label(y: number, t: string, s: string, col: string) {
      g.strokeStyle = col;
      g.beginPath();
      g.moveTo(b + offset + 4, y);
      g.lineTo(394, y);
      g.stroke();
      g.fillStyle = col;
      g.beginPath();
      g.arc(394, y, 2, 0, 7);
      g.fill();
      g.font = "bold 13px Arial";
      g.fillStyle = "#eef5f8";
      g.fillText(t, 404, y + 3);
      g.fillStyle = "#aec1cb";
      g.font = "12px Arial";
      g.fillText(s, 404, y + 18);
    }
    label(top - 48, "GLUCOSE SOLUTION", "Constant reservoir", "#8bcadb");
    label(
      top + h / 2 - rise,
      "GO–GOx SENSING LAYER",
      "Reactive coating",
      "#72d9bb",
    );
    label(bottom + 12 - rise, "ELECTRODE", "Impermeable support", "#9eafc1");
    g.font = "10px monospace";
    g.fillStyle = "#b2c8d1";
    g.fillText("0", 29, top + 3);
    g.fillText(String(r.p.L), 17, bottom + 3);
    g.fillText("µm", 16, bottom + 17);
    g.fillRect(44, top, 1, h);
    g.fillRect(40, top, 9, 1);
    g.fillRect(40, bottom, 9, 1);
    g.fillStyle = "#a4bcc9";
    g.font = "10px monospace";
    g.fillText("DEPTH ↓", 16, 22);
    g.fillText("2D SECTION  /  1D TRANSPORT", 16, 256);
  }, [r, f, h, bottom]);
  return (
    <>
      <div className="panelhead">
        <h3>
          <Layers3 />
          Biosensor cross-section
        </h3>
        <button
          className="icon"
          aria-label="Export visualization PNG"
          onClick={() =>
            png(
              ref.current!,
              1200,
              540,
              "Biosensor cross-section",
              describe(r.p) +
                " | t=" +
                f.t +
                " s | coating scale 0–" +
                r.p.bulk +
                " mM",
            )
          }
        >
          <Camera />
        </button>
      </div>
      <div className="canvaswrap">
        <canvas
          ref={ref}
          aria-label="Calculated coating concentration in a schematic cross-section"
          onMouseLeave={() => setInspect(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect(),
              x = ((e.clientX - rect.left) / rect.width) * 600,
              y = ((e.clientY - rect.top) / rect.height) * 270;
            setInspect(
              x >= 53 && x <= 312 && y >= top && y < bottom
                ? Math.floor(((y - top) / h) * f.c.length)
                : null,
            );
          }}
        />
        {inspect !== null && (
          <span className="inspect">
            {(((inspect + 0.5) * r.p.L) / r.p.n).toFixed(2)} µm ·{" "}
            {f.c[inspect].toPrecision(4)} mM
          </span>
        )}
      </div>
      <div className="legend">
        <div className="between">
          <strong>Coating glucose concentration</strong>
          <span>mM</span>
        </div>
        <div className="spectrum" />
        <div className="between mono">
          {[0, 0.25, 0.5, 0.75, 1].map((x) => (
            <span key={x}>{+(x * r.p.bulk).toPrecision(3)}</span>
          ))}
        </div>
      </div>
    </>
  );
}
