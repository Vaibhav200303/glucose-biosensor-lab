# Biosensor Lab

[Open the simulation](https://vaibhav200303.github.io/glucose-biosensor-lab/) or download `docs/index.html` and open it offline.

Compare 5, 10 and 20 µm hydrated coatings at the same glucose concentration. Choose **Run simulation** to compare predicted response times and steady glucose consumption. The **96-run study** and **Methodology** sections explain the material scenarios and published benchmark.

- [Computational study](COMPUTATIONAL_STUDY.md)
- [All 96 runs (CSV)](coating-study.csv)
- [Experimental validation plan](EXPERIMENTAL_VALIDATION_PLAN.md)

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm test
npm run dev
```

Run `npm run build` to create the offline application at `dist/index.html`. Copy that file to `docs/index.html` to update the GitHub Pages site.

## Scientific basis

The simulation uses a one-dimensional finite-volume solution of Fickian diffusion with Michaelis–Menten glucose consumption. At the solution interface glucose stays at the bulk concentration. At the impermeable electrode glucose flux vanishes. Backward Euler integrates 2,000 steps with a converged nonlinear solve at each step. The user interface retains 501 frames. A separate stationary solve and a transient endpoint check establish whether t90 can be reported.

The baseline combines apparent Km from GO-immobilized GOx, a hydrogel transport proxy and a published volumetric model case. Active enzyme loading, oxygen availability and hydrated GO transport require experimental characterization. The charts predict biochemical consumption and cannot establish electrode current, sensitivity, clinical performance or a detection limit.

## Research files

- [Literature review](LITERATURE_REVIEW.md)
- [Parameter sources, original units and conversions](PARAMETER_SOURCES.md)
- [Scientific methodology](SCIENTIFIC_METHODOLOGY.md)
- [Numerical verification, comparisons and fabrication candidates](VALIDATION_REPORT.md)
- [Machine-readable baseline and provenance](literature-parameters.json)

## Exports

Camera buttons export PNGs. Each graph exports CSV with sweep context. Simulation CSV contains every stored cell and time; comparison CSV contains endpoint values. Both include units and applied parameters. The JSON export includes baseline provenance and the applied settings. For sweeps, the independent variable overrides the reference value. The simulation card displays µmol/m²/s and the scientific plots use mol/m²/s; multiply by 10⁶ to convert.
For the independent semester study, open the 96-run comparison in Results. Methodology shows the glucose-specific benchmark. Read [Computational study](COMPUTATIONAL_STUDY.md) or inspect [all 96 runs](coating-study.csv). The source archive includes study.mjs and study-results.json.
