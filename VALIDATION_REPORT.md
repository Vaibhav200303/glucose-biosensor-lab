# Numerical verification and research findings

Run `npm ci` and `npm test` with Node 24. The nominal run uses 5 mM glucose, D = 2.5 × 10⁻¹⁰ m²/s, Km = 45.67 mM, Vmax = 0.1 mol/m³/s, 100 cells and 180 s. The illustrative design criterion is 10 s.

| Thickness (µm) | Final mean (mM) | t90 (s) | Steady Q (µmol/m²/s) | Endpoint utilization (%) |
|---:|---:|---:|---:|---:|
| 1 | 5 | 0.0032607 | 0.0098677 | 100 |
| 5 | 4.9997 | 0.081446 | 0.049336 | 99.994 |
| 10 | 4.9987 | 0.32559 | 0.098654 | 99.976 |
| 20 | 4.9947 | 1.3007 | 0.19717 | 99.905 |

The fastest tested coating is 1 µm. All four approach equilibrium, and 20 µm gives the largest areal rate within the limit. Early glucose penetration decreases strongly with thickness even though all final means approach bulk.

## One-at-a-time uncertainty

Each material row replaces one input at 5 µm. For the final column all four candidates are solved again under that material scenario.

| Factor | Value (D in m²/s, Km in mM, Vmax in mol/m³/s, L in µm) | Electrode fraction at 0.1 s | t90 (s) | Q∞ (µmol/m²/s) | Selected coating (µm) |
|---|---:|---:|---:|---:|---:|
| D | 8.1e-12 | 0.0001875 | 2.5057 | 0.049249 | 10 |
| D | 2.5e-10 | 0.89066 | 0.081446 | 0.049336 | 20 |
| D | 2.7e-10 | 0.9101 | 0.075415 | 0.049336 | 20 |
| km | 1.7 | 0.89011 | 0.042136 | 0.37309 | 20 |
| km | 45.67 | 0.89066 | 0.081446 | 0.049336 | 20 |
| v | 0.001 | 0.89073 | 0.081452 | 0.00049339 | 20 |
| v | 0.01 | 0.89072 | 0.081452 | 0.0049339 | 20 |
| v | 0.1 | 0.89066 | 0.081446 | 0.049336 | 20 |
| v | 1 | 0.89003 | 0.081389 | 0.4931 | 20 |
| L | 1 | 1 | 0.0032607 | 0.0098677 | Individual candidate |
| L | 5 | 0.89066 | 0.081446 | 0.049336 | Individual candidate |
| L | 10 | 0.31414 | 0.32559 | 0.098654 | Individual candidate |
| L | 20 | 0.0095394 | 1.3007 | 0.19717 | Individual candidate |

Across the tested ranges thickness causes the largest span in early penetration. Among material inputs diffusivity dominates early penetration and produces the largest response-time span overall. Volumetric capacity produces the largest steady-rate span. Only the diffusivity substitution changes the 10 s selection. These rankings depend on the ranges and the readout time.

## Discretization and conservation

- Meshes of 50, 100, 200 and 400 cells yield baseline Q∞ in mol/m²/s of 4.9335933406e-8, 4.9335933845e-8, 4.9335933955e-8, 4.9335933982e-8.
- With 2,000, 4,000 and 8,000 steps baseline t90 is 0.081446, 0.081292, 0.081215 s. At the slow proxy, the 10 µm coating gives 10.0250 s (500 steps), 9.9730 s (1,000), 9.9472 s (2,000) and 9.9343 s (4,000). The original 500-step decision changed on refinement. The finer grids place this coating just inside the criterion.
- The largest normalized one-step mass discrepancy among the four baseline runs is 3.802e-12. The check uses |Δt(Jin−Q) − L ΔCmean|/(L Cbulk).
- Numerical checks cover concentration bounds, zero consumption, uniform no-reaction equilibrium, reproducibility, diffusion and enzyme perturbations, steady-state gating, matched comparison inputs, refinement and sensitivity selection. These test the implementation of the specified equations.

## Comparison with experiments

The composite device response of 5.2 ± 0.9 s measures an electrical signal. The simulation times integrated glucose consumption after a step into an empty film. Differences in materials, threshold and electrochemical readout preclude computing a meaningful prediction error. Liu’s GO electrode also measures peroxide-derived current. Devida’s saturating substrate-dependent current qualitatively resembles a saturating biochemical rate, but its magnitude cannot establish volumetric capacity here. [Güler et al.](https://doi.org/10.1016/j.ab.2023.115091) · [Liu et al.](https://doi.org/10.1021/la100886x) · [Devida et al.](https://doi.org/10.1021/acsomega.3c03220)

## Next semester

Investigate **10 and 20 µm** as a paired test of the transport assumption. Include **5 µm** as a thinner reference with timing margin. Measure hydrated thickness and glucose transport independently, then estimate active capacity from biochemical rates normalized by wet film volume. Record buffer, temperature, oxygen and glucose-step history. Distinguish biochemical timing from electrode-current timing. These measurements will test whether the computed ranking survives fabrication.

## Reproduction of a published reaction–diffusion simulation

Baronas et al., Figure 2 and the accompanying Results paragraph, give rounded numerical steady current densities at two approximate peak thicknesses. We evaluated those specified thicknesses using the existing nonlinear glucose solver. The paper fixes product concentration at zero on both faces. With uniform product diffusivity, the steady electrode collection flux is ∫(x/L)R(C) dx, where x is measured from bulk toward the electrode. This is the steady product diffusion solution integrated against the linear collection weight. Using the paper’s two electrons per collected product gives i = 2F × collected flux. Convert A/m² to µA/cm² by multiplying by 100. Whole-layer glucose consumption Q includes product escaping to either face.

| Film | Vmax (mol/m³/s) | Published (µA/cm²) | Reproduced (µA/cm²) | Relative difference |
| --- | ---: | ---: | ---: | ---: |
| 9 µm | 1 | 7.72 | 7.7183 | −0.023% |
| 28 µm | 0.1 | 2.45 | 2.4403 | −0.396% |

Both cases use D = 3 × 10⁻¹⁰ m²/s, Km = 0.1 mM, bulk = 0.02 mM, 200 cells and 180 s. The source’s cm-based values are converted with 1 cm² = 10⁻⁴ m² and 1 mol/cm³ = 10⁶ mol/m³. The paper's high-rate and low-rate cases use different capacities; these two rows do not isolate thickness. Results compare rounded numerical values at published thicknesses; we did not fit parameters, locate a continuous optimum or reproduce their full transient current traces. The classroom experiment retains its original biochemical readout. Matching this benchmark establishes numerical agreement under the paper’s assumptions. Wet GO-film performance still requires measurement. [Original paper, equations 2–9 and Figure 2](https://doi.org/10.3390/s30700248)

Reproduction command: `node benchmark.mjs`. Its test reruns both cases, checks steady state and compares the results to the values bundled in benchmark-results.json.
The additional glucose-specific profile verification, full crossed material study and near-threshold refinement checks are documented in [Computational study](COMPUTATIONAL_STUDY.md).
