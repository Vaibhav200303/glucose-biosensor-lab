# Which GO–GOx coating thicknesses merit fabrication?

## Research question and decision

How much additional glucose can a thicker coating consume per electrode area, and how much longer does it take to respond? We screened 1, 5, 10 and 20 µm coatings. For each material setting, we selected the coating with the greatest established steady rate among those reaching 90% of that rate within 10 s. The 10 s requirement is an illustrative design choice.

**Fabrication candidates:** investigate 10 and 20 µm as the main comparison, with 5 µm as the thinner timing reference. At nominal conditions, 20 µm has the highest eligible rate. At slow diffusion the choice depends on enzyme kinetics. If the time requirement must be satisfied across every scenario tested, 5 µm is the thickest eligible candidate.

## 1. Published research data

| Evidence | Published quantity | Role in this study |
| --- | --- | --- |
| Rousset et al., GOx hydrogel on platinum | 5 µm hydrogel and an estimated biosensor number B ≈ 0.25. Fig. 1, biosensor model, Eq. 21 and discussion of Fig. S8. | Glucose-specific dimensionless benchmark. The hydrogel differs from a GO coating. |
| Roberts et al., Table 1 | Untreated pHEMA, copolymer and pAM glucose diffusivities of 8.1 × 10⁻¹², 2.5 × 10⁻¹⁰ and 2.7 × 10⁻¹⁰ m²/s after conversion. | Three independent transport scenarios based on hydrated polymers. |
| Zhou et al., kinetic assay; Devida et al., Table 2 | Apparent Km of 45.67 mM for a biochemical GO–GOx assay and 1.7 mM for a mediated GO electrode fit. | Contrasting affinity scenarios. They are different readouts, not uncertainty limits on one assay. |
| Baronas et al., Fig. 2 | Four model capacities giving 0.001, 0.01, 0.1 and 1 mol/m³/s after conversion. | Comparable volumetric model cases. These are not experimental GO capacities. |

[Glucose hydrogel benchmark](https://doi.org/10.1038/s41378-021-00348-w) · [Diffusion measurements](https://doi.org/10.1177/193229681200600605) · [Biochemical Km](https://doi.org/10.1007/s12010-012-9884-4) · [Electrode Km](https://doi.org/10.1021/acsomega.3c03220) · [Membrane simulations](https://doi.org/10.3390/s30700248)

## 2. Reproduced benchmark results

**Glucose-specific transport.** Rousset et al. solve a first-order planar diffusion–consumption problem. Their normalized profile, using our coordinate z = x/H measured from solution toward electrode, is cosh[B(1−z)]/cosh(B). Eq. 5 gives the volume-average normalized rate tanh(B)/B. We evaluated the paper’s solution at the reported approximate B = 0.25 and ran the project finite-volume solver at the same B. This is a reproduction of the steady analytical component of the published study. We did not recover a set of independently measured cell-depth concentrations or fit a device time trace.

To preserve the existing Michaelis–Menten solver we used its first-order limit. B² = (H²/D)(Vmax/Km); for numerical convenience H²/D = 1 s, Km = 1 mol/m³, Vmax = 0.0625 mol/m³/s and Cbulk/Km = 10⁻⁶. These scale choices are computational only. They cancel out of the normalized steady solution and supply no measured response time. At 200 cells, the equation gives 97.96746% utilization and the solver gives 97.96744%. The maximum profile difference is 0.00001951 percentage points of bulk. The overlapping curves in Methodology plot the calculated reference and numerical reconstruction.

![Calculated and reference concentration profiles across the 5 µm hydrogel](glucose-check.png)

**Where the comparison stops.** The paper reports approximately 6% departure from current linearity at 750 µM. The dilute first-order benchmark is linear and cannot reproduce that curvature. Its excellent numerical agreement cannot be used as a claim of experimental accuracy in GO. Initial transport, peroxide accumulation, electrode current and the hanging-drop apparatus were not reproduced. [Rousset et al., biosensor model and Fig. S2d discussion](https://doi.org/10.1038/s41378-021-00348-w)

**Independent published numerical targets.** The existing Baronas benchmark gives 7.718 and 2.440 µA/cm² at two specified enzyme-membrane cases, compared with the authors’ reported 7.72 and 2.45 µA/cm². Differences are −0.023% and −0.396%. It includes the paper’s steady product-collection weighting under zero product concentration at both boundaries. It does not equate whole-layer glucose consumption with measured electrode current. See [Validation report](VALIDATION_REPORT.md).

## 3. Our independent computational experiment

We crossed all four thicknesses with all 3 × 2 × 4 material settings, giving **96 simulations grouped into 24 matched comparisons**. This extends the one-at-a-time sensitivity analysis by allowing slow diffusion and altered enzyme kinetics to occur together. Within each group, only thickness changes. We fixed bulk glucose at 5 mM, duration at 180 s, mesh at 100 cells and integration at 2,000 steps. All 96 runs passed the steady-state check. A numerical constraint on mass balance is enforced in the study script.

We recorded the deepest-cell concentration relative to bulk at 0.1 s, average and deepest-cell endpoint concentration, steady rate per electrode area, enzyme utilization and interpolated response time. More thickness adds enzyme per area because enzyme capacity is fixed per coating volume. The study has no random draws or fitted responses. [All 96 numerical rows](coating-study.csv)

| Coating | Nominal response time | Nominal rate (µmol/m²/s) | Settings meeting 10 s | Settings selected |
| ---: | ---: | ---: | ---: | ---: |
| 1 µm | 0.00326 s | 0.00987 | 24/24 | 0 |
| 5 µm | 0.08145 s | 0.04934 | 24/24 | 2 |
| 10 µm | 0.32559 s | 0.09865 | 22/24 | 5 |
| 20 µm | 1.30070 s | 0.19717 | 17/24 | 17 |

![Predicted response time in seconds versus thickness at three diffusivities in m²/s, nominal kinetics](coating-results.png)

**What changes when diffusion slows?** At nominal kinetics, moving the 20 µm coating from the copolymer proxy to the slow pHEMA proxy lengthens t90 from 1.30 s to 38.65 s. Its steady rate falls only from 0.1972 to 0.1918 µmol/m²/s. A final-rate measurement alone could therefore conceal a large timing penalty. At the slow proxy the 10 µm candidate responds in 9.95 s.

**What changes when kinetics vary as well?** Both faster-diffusion groups select 20 µm in all eight kinetic settings each. Within the slow group, 5 µm wins twice, 10 µm five times and 20 µm once. In the slow, high-capacity, low-Km case, the 20 µm coating reaches 90% of its own rate in about 4.38 s despite only about 44% endpoint utilization. A rapid integrated reaction can be dominated by enzyme near the solution surface. It does not imply full penetration to the electrode.

**Numerical sensitivity near the threshold.** Three 10 µm, slow-diffusion cases fell within 0.1 s of the cutoff. At Km = 45.67 mM and Vmax = 0.001, 0.01 or 0.1 mol/m³/s their t90 values were 10.043, 10.034 and 9.947 s. At 400 cells and 8,000 time steps the corresponding values were 10.023, 10.014 and 9.928 s. All three classifications persisted. The small margin is more important experimentally than the last reported digit.

## 4. Remaining assumptions and next-semester test

The sweep describes deliberately chosen conditions. Its counts are not probabilities or confidence intervals. The two faster proxy values are close, so the count of wins also depends on the choice of grid. A 20 µm selection is the best of four tested candidates under a particular objective. It does not locate a continuous optimum.

Wet GO diffusivity, interfacial partitioning, retained active enzyme per film volume and oxygen supply are unresolved. The film is treated as homogeneous, initially empty and in contact with a fixed reservoir. Fabrication may change porosity or enzyme density with thickness. Near-interface uptake and electrical current require distinct measurements.

Fabricate replicate 5, 10 and 20 µm coatings, measure their hydrated thicknesses, and use matched buffer, glucose step, temperature, oxygen conditions and enzyme loading per wet volume. Determine glucose transport and biochemical consumption first. Then measure electrical response separately and document its timing definition. If slow transport penalizes the thicker film, the 10 µm candidate should offer a speed–rate compromise. If transport is sufficiently fast, test whether the added enzyme at 20 µm increases measured response.

## How to present the contribution

“I used published measurements to define plausible inputs and checked the transport solver against a published glucose-biosensor model. For the independent part, I varied coating thickness while holding the material settings fixed. I repeated that comparison under 24 combinations of diffusion and enzyme properties, giving 96 simulations. The thickest coating had the highest eligible rate in the baseline case, but slower glucose transport could move the choice to 10 or 5 µm. That gives us three justified coatings to fabricate and test.”

## Reproduction

Extract the source archive, install dependencies with Node 24 and `npm ci`, then run `npm test`. `node study.mjs` independently recomputes the glucose benchmark, all 96 runs and near-cutoff refinements, and verifies the saved JSON and CSV. `node study.mjs --write` intentionally regenerates those files after a design change. The Results page distinguishes this fixed report from editable runs. The archive includes the input source ledger, calculation code and complete numerical outputs.


