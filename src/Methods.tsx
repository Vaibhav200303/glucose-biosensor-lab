import { GlucoseBenchmark } from "./ResearchStudy";
import { Benchmark } from "./Benchmark";
import { Evidence } from "./Evidence";
import { Check, ArrowRight } from "lucide-react";
export function Methods() {
  return (
    <div className="methodsread">
      <p className="methodintro">
        The model predicts how glucose enters a coating and how quickly its
        enzyme consumes it. The strongest evidence is the measured glucose
        affinity of GO-bound enzyme. Transport through our own coating and its
        active enzyme capacity still need measurement.
      </p>
      <GlucoseBenchmark />
      <details className="fold">
        <summary>
          Additional numerical benchmark · amperometric membrane
        </summary>
        <Benchmark />
      </details>
      <details className="fold">
        <summary>Parameter audit and original research papers</summary>
        <Evidence />
      </details>
      <details className="fold">
        <summary>How the sensing layer works</summary>
        <div className="prose">
          <ol>
            <li>
              Glucose enters the coating from a constant-concentration solution.
            </li>
            <li>Glucose diffuses through the GO–GOx layer along its depth.</li>
            <li>Immobilized glucose oxidase catalyzes glucose oxidation.</li>
            <li>
              Reaction products may subsequently contribute to an
              electrochemical signal.
            </li>
          </ol>
          <div className="trade">
            <span>
              Thin coating
              <br />
              <b>Short diffusion path</b>
            </span>
            <ArrowRight />
            <span>
              Thick coating
              <br />
              <b>More enzyme per area</b>
            </span>
          </div>
          <p>
            Greater thickness can increase mass-transfer resistance and reduce
            access to enzyme near the electrode.
          </p>
        </div>
      </details>
      <details className="fold">
        <summary>Transport and reaction model</summary>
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
      <details className="fold">
        <summary>Numerical verification</summary>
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
    </div>
  );
}
