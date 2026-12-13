import type { Params } from "./solver";
export const assumptions = [
  "Homogeneous GO–GOx coating",
  "Constant reservoir and zero electrode flux",
  "Initially glucose-free coating",
  "Oxygen in excess",
  "Unit partition coefficient",
  "Literature-informed baseline v2.0; hydrogel D proxy, apparent GO–GOx Km, model-case volumetric Vmax; edits are user settings",
  "No peroxide transport or electron-transfer model",
];
export const describe = (p: Params) =>
  `L=${p.L} µm | bulk=${p.bulk} mM | D=${p.D} m²/s | Km=${p.km} mM | Vmax=${p.v} mol/m³/s | T=${p.T} s | N=${p.n}`;
export function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function csv(
  name: string,
  p: Params,
  header: string[],
  rows: (number | string | null)[][],
  extra = "",
) {
  const values = [
    ["Parameters", describe(p)],
    ["Context", extra],
    header,
    ...rows,
  ];
  download(
    name + ".csv",
    new Blob(
      [
        values
          .map((row) =>
            row
              .map(
                (v) =>
                  '"' + String(v ?? "Not Reached").replaceAll('"', '""') + '"',
              )
              .join(","),
          )
          .join("\r\n"),
      ],
      { type: "text/csv;charset=utf-8" },
    ),
  );
}
export function png(
  source: CanvasImageSource,
  w: number,
  h: number,
  name: string,
  caption: string,
) {
  const c = document.createElement("canvas");
  c.width = Math.max(1050, w);
  c.height = h + 76;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(source, 0, 0, w, h);
  g.fillStyle = "#152c43";
  g.font = "14px Arial";
  g.fillText(name, 14, h + 24);
  g.font = "12px Arial";
  g.fillText(caption, 14, h + 50, c.width - 28);
  c.toBlob((b) => b && download(name + ".png", b));
}
