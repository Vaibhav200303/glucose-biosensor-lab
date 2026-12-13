import { ArrowRight } from "lucide-react";
import { Section } from "./Section";
import { fmt } from "./Plot";
import type { Frame, Run } from "./solver";
export function Overview({
  run,
  frame,
  best,
  slow,
  limit,
  go,
  openStudy,
}: {
  run?: Run;
  frame?: Frame;
  best?: Run;
  slow: number | null;
  limit: number;
  go: (tab: number) => void;
  openStudy: () => void;
}) {
  return (
    <section className="overview">
      <div className="intro">
        <div className="introcopy">
          <h1>How thick should the glucose-sensing coating be?</h1>
          <p>We prepared graphene oxide for a glucose sensor. Before making the electrode, we compare 5, 10 and 20 µm coatings to see how thickness changes glucose consumption and response time.</p>
          <div className="intro-actions">
            <button className="primary" onClick={() => go(1)}>Compare coatings <ArrowRight /></button>
            <button className="study-link" onClick={openStudy}>View the 96-run study</button>
          </div>
        </div>
        <figure className="herofigure">
          {run && frame ? (
            <>
              <Section r={run} f={frame} />
              <figcaption>
                Glucose enters from above. At {fmt(frame.t)} s, the deepest cell
                contains {fmt((100 * frame.wall) / run.p.bulk)}% of the solution
                concentration. Blue marks lower glucose; yellow marks higher
                glucose. Depth is schematic.
              </figcaption>
            </>
          ) : (
            <p>Calculating the coating profile…</p>
          )}
        </figure>
      </div>
      <div className="overviewresult">
        <h2>Which coatings should we fabricate?</h2>
        {!run ? (
          <p>Calculating the thickness comparison…</p>
        ) : (
          <p>
            {best ? (
              <>
                At the {limit} s limit, <strong>{best.p.L} µm</strong> gives the
                highest steady glucose consumption per area among the tested
                coatings. Its predicted response time is {fmt(best.t90)} s.
              </>
            ) : (
              "No tested coating meets the current timing criterion."
            )}{" "}
            {slow !== null ? (
              <>
                With the slowest tested diffusivity, the selection is{" "}
                <strong>{slow} µm</strong>.
              </>
            ) : (
              "At the slowest tested diffusivity, no coating qualifies."
            )}{" "}
            Measure glucose transport through the hydrated coating to test this
            ranking.
          </p>
        )}
        <button onClick={() => go(2)}>
          Inspect the results <ArrowRight />
        </button>
      </div>
    </section>
  );
}
