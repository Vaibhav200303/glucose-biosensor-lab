import { GlucoseBenchmark } from "./ResearchStudy";
import { Benchmark } from "./Benchmark";
import { Evidence } from "./Evidence";
import study from "../study-results.json";
import { Check } from "lucide-react";
export function Methods() {
  return (
    <article className="methodsread method-guide">
      <section>
        <h2>How does thickness change the response?</h2>
        <p>Glucose enters the coating from the solution. An enzyme called glucose oxidase consumes it. A thicker coating holds more enzyme at the same loading per volume, but glucose travels farther to reach the deepest enzyme.</p>
        <p>We compared four thicknesses at 5 mM glucose under 24 combinations of material properties. In each of the 96 runs we asked how much glucose the coating consumed per second, and how long it took to reach 90% of that steady rate.</p>
        <details className="fold">
        <summary>See the equations and boundary conditions</summary>
        <div className="prose">
          <div className="equation">
            J = −D ∂C/∂x
            <br />
            R(C) = Vmax C / (Km + C)
            <br />
            ∂C/∂t = D ∂²C/∂x² − R(C)
          </div>
          <p>
            The 2D schematic represents a 1D planar calculation. Initially the
            coating is glucose-free. The reservoir fixes C(0,t) = Cbulk and the
            electrode imposes ∂C/∂x = 0 at x = L.
          </p>
          <p>
            Q = ∫ R(C) dx gives the reaction rate per electrode area.
            Utilization η = Q / [L R(Cbulk)] compares that rate with complete
            glucose accessibility.
          </p>
        </div>
      </details>
      </section>
      <section>
        <h2>How did we check the calculation?</h2>
        <p>We used the equation from a published study of a 5 µm hydrogel. It predicts how much enzyme activity is available when glucose must diffuse into the layer. The equation and our simulation both gave <strong>{(study.benchmark.referenceEta * 100).toFixed(2)}% utilization</strong> to two decimal places.</p>
        <details className="fold"><summary>Compare the paper’s curve with ours</summary><GlucoseBenchmark /></details>
        <details className="fold"><summary>See the second published model comparison</summary><Benchmark /></details>
        <details className="fold">
        <summary>Check the solver accuracy</summary>
        <div className="prose">
          <p>
            Cell-centred finite volumes use backward Euler time integration,
            Newton iteration and tridiagonal elimination. The time grid resolves
            early penetration with smaller initial steps.
          </p>
          {[
            "Zero activity gives uniform equilibrium and zero reaction",
            "Concentration bounds and identical-run repeatability",
            "Diffusion, thickness and enzyme-loading perturbations",
            "Grid refinement from 50 to 400 cells",
            "Time refinement from 2,000 to 8,000 steps",
            "Per-step mass balance and matched comparison inputs",
          ].map((x) => (
            <div className="check" key={x}>
              <Check />
              {x}
            </div>
          ))}
          <p>
            Reference tests use the supplied verification script. Steady state
            requires every cell to lie within 0.1% of bulk concentration of its
            independently solved equilibrium value and Q within 0.1% of its
            equilibrium rate.
          </p>
        </div>
      </details>
      </section>
      <section>
        <h2>What still needs testing?</h2>
        <p>The hydrogel check tells us the calculation works for that published case. We still need to measure how quickly glucose moves through our own hydrated coating and how much enzyme stays active. Electrical current will be measured on the fabricated electrode.</p>
        <details className="fold">
        <summary>Assumptions and limitations</summary>
        <div className="prose">
          <p>
            The coating is homogeneous. Diffusivity uses a hydrogel proxy, Km
            uses an immobilized-GOx assay, and volumetric capacity uses a
            published modelling scenario. The synthesized material still
            requires characterization.
          </p>
          <p>
            Oxygen is assumed sufficient. Experiments should revisit oxygen
            availability. The model omits interfacial partitioning, hydrogen
            peroxide transport and electrode electron-transfer kinetics.
          </p>
          <p>
            Electrochemical current, sensitivity and detection limits require
            additional physics and experimental measurements. This computational
            design study has no clinical validation.
          </p>
        </div>
      </details>
        <details className="fold"><summary>Look up a parameter or its source</summary><Evidence /></details>
        <details className="fold">
        <summary>Scientific references</summary>
        <div className="prose">
          <p>
            These resources support the modelling approach. Material parameters
            for this project still require measurement.
          </p>
          <ol>
            <li>
              R. Baronas, F. Ivanauskas and J. Kulys (2003).{" "}
              <a href="https://www.mdpi.com/1424-8220/3/7/248">
                The Influence of the Enzyme Membrane Thickness on the Response
                of Amperometric Biosensors.
              </a>{" "}
              Sensors 3(7), 248–262.
            </li>
            <li>
              COMSOL Multiphysics.{" "}
              <a href="https://www.comsol.com/model/glucose-sensor-16269">
                Glucose Sensor
              </a>
              , Application ID 16269.
            </li>
            <li>
              A. Cambiaso et al. (1996).{" "}
              <a href="https://www.sciencedirect.com/science/article/abs/pii/0925400596800992">
                Modelling and simulation of a diffusion limited glucose
                biosensor.
              </a>{" "}
              Sensors and Actuators B: Chemical 33, 203–207.
            </li>
          </ol>
        </div>
      </details>
      </section>
    </article>
  );
}
