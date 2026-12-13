import rows from "../benchmark-results.json";
export function Benchmark() {
  return (
    <section className="prose benchmark">
      <h3>Reproducing a published membrane simulation</h3>
      <p>
        We ran our glucose solver at two thicknesses reported by Baronas and
        colleagues. For this check, we also calculated how much reaction product
        reaches the electrode under their boundary conditions.
      </p>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Membrane</th>
              <th>Model glucose consumption</th>
              <th>Published current density</th>
              <th>Reproduced</th>
              <th>Difference</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.p.L}>
                <td>{x.p.L} µm</td>
                <td>{(1e6 * x.consumption!).toFixed(3)} µmol/m²/s</td>
                <td>{x.reference} µA/cm²</td>
                <td>{x.computed.toFixed(3)} µA/cm²</td>
                <td>{x.percent.toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Agreement checks the published idealized calculation. Electrical
        sensitivity and timing of the proposed GO coating still require
        experimental measurements.
      </p>
      <details>
        <summary>Benchmark conditions and conversion</summary>
        <p>
          Figure 2, at the two reported peak thicknesses. D = 3 × 10⁻¹⁰ m²/s, Km
          = 0.1 mM, bulk = 0.02 mM. Vmax is 1 mol/m³/s at 9 µm and 0.1 at 28 µm.
          The run uses 200 cells and 180 s. The paper reports rounded numerical
          results.
        </p>
        <p>
          At steady state with product concentration zero at both surfaces, the
          electrode collects fraction x/L from a source at depth x measured from
          the reservoir. Integrating (x/L)R across the film and multiplying by
          2F gives A/m². Multiplying by 100 gives µA/cm². This conversion
          applies only to the benchmark. The project’s thickness comparison
          integrates R directly.
        </p>
      </details>
      <a href="https://doi.org/10.3390/s30700248">
        Baronas, Ivanauskas &amp; Kulys (2003), equations 2–9 and Figure 2
      </a>
    </section>
  );
}
