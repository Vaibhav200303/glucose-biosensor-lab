import dataSet from "../literature-parameters.json" with { type: "json" };
import { sensitivity } from "./sensitivity";
import { solve, type Params } from "./solver";
self.onmessage = ({ data }: { data: { p: Params; widths: number[] } }) => {
  try {
    const one = solve(data.p);
    const widths = data.widths.map((L) => solve({ ...data.p, L }));
    const doses = dataSet.design.doses.map((bulk) => {
      const { qss } = solve({ ...data.p, bulk });
      return { bulk, qss };
    });
    self.postMessage({
      one,
      widths,
      doses,
      sweeps: sensitivity(data.p, data.widths, [one, ...widths]),
    });
  } catch (e) {
    self.postMessage({ error: String(e) });
  }
};
