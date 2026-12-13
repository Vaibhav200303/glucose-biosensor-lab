# Parameter sources and unit audit

literature-parameters.json supplies the actual software defaults. Published Value identifies a reported observation or condition. Literature-Derived denotes a fitted or converted quantity. Literature Estimate denotes transfer across materials. Design Variable identifies an investigator setting. Model Assumption covers unmeasured capacity and numerical settings.

## Coating thickness

**5 µm · Design Variable.** Original value: 5 µm functionalized hydrogel. SI equivalent: 5 × 10⁻⁶ m.

GOx hydrogel deposited on a platinum microelectrode; film geometry reported by authors. Selected design anchor. Hydrated GO coating thickness needs independent measurement. The 1–80 µm exploration includes the 80 µm numerical case in [3], Fig. 4.

Extraction location: Fig. 1b and electrode design section. [Rousset et al. (2022)](https://doi.org/10.1038/s41378-021-00348-w)

## Bulk glucose

**5 mM · Design Variable.** Original value: 5 mM glucose challenge. SI equivalent: 5 mol/m³.

EDC/NHS-coupled GOx on GO/Pt; 0.4 M PBS, pH 7.4; +0.4 V vs Ag/AgCl. Selected reservoir challenge. The sweep extends to the published 30 mM challenge. Linear current response was reported only to 22 mM.

Extraction location: Fig. 2 and caption. [Liu et al. (2010)](https://doi.org/10.1021/la100886x)

## Effective glucose diffusivity

**2.5e-10 m²/s · Literature Estimate.** Original value: (2.5 ± 0.08) × 10⁻⁶ cm²/s. SI equivalent: 2.5 × 10⁻¹⁰ m²/s.

Untreated p(HEMA-co-AM), no enzyme in diffusion slab; 25 °C, PBS, 1 M donor. Fit to Fickian flux; uncertainty is 95% CI. Multiply cm²/s by 10⁻⁴. This open, hydrated copolymer is a transport proxy. GO stacking, hydration, partitioning and enzyme can change the effective value.

Extraction location: Table 1 and Diffusion methods. [Roberts et al. (2012)](https://doi.org/10.1177/193229681200600605)

## Michaelis constant

**45.67 mM · Literature-Derived.** Original value: 45.67 mM immobilized GOx. SI equivalent: 45.67 mol/m³.

Adsorbed GOx on modified-Hummers GO; 25 °C, colorimetric initial rates; activity protocol uses pH 7 phosphate buffer. Immobilization buffer pH 4.1. Lineweaver–Burk fit. Best material match found for a biochemical rate. An apparent constant may already include local transfer resistance; adding film diffusion may double-count part of it.

Extraction location: Catalytic kinetics; Fig. S5. [Zhou et al. (2012)](https://doi.org/10.1007/s12010-012-9884-4)

## Volumetric maximum rate

**0.1 mol/m³/s · Model Assumption.** Original value: 10⁻⁷ mol cm⁻³ s⁻¹. SI equivalent: 0.1 mol m⁻³ s⁻¹.

Numerical enzyme-membrane study; no measured active loading for our film. Multiply by 10⁶. A published modelling case in compatible units. Surface coverage, applied enzyme mass and peak current do not supply the retained active capacity per wet film volume.

Extraction location: Fig. 2, curve 3. [Baronas et al. (2003)](https://doi.org/10.3390/s30700248)

## Simulation duration

**180 s · Design Variable.** Original value: 180 s. SI equivalent: 180 s.

Common observation window for every member of a sweep. Extended to test slow transport scenarios. Equilibrium is checked independently.

Extraction location: Local numerical design. Project-defined.

## Spatial resolution

**100 cells · Model Assumption.** Original value: 100 finite volumes. SI equivalent: 100 (dimensionless).

Uniform one-dimensional depth mesh. Verified using 50, 100, 200 and 400 cells.

Extraction location: Local numerical design. Project-defined.

## Glucose diffusivity · slow

**8.1e-12 m²/s · Literature-Derived.** Original value: (8.1 ± 0.38) × 10⁻⁸ cm²/s. SI equivalent: 8.1 × 10⁻¹² m²/s.

Untreated pHEMA, no enzyme in diffusion slab; 25 °C, PBS, 1 M donor. Fit to Fickian flux; uncertainty is 95% CI. Multiply by 10⁻⁴. Lower transport stress case; different polymer.

Extraction location: Table 1, untreated pHEMA. [Roberts et al. (2012)](https://doi.org/10.1177/193229681200600605)

## Glucose diffusivity · fast

**2.7e-10 m²/s · Literature-Derived.** Original value: (2.7 ± 0.15) × 10⁻⁶ cm²/s. SI equivalent: 2.7 × 10⁻¹⁰ m²/s.

Untreated pAM, no enzyme in diffusion slab; 25 °C, PBS, 1 M donor. Fit to Fickian flux; uncertainty is 95% CI. Multiply by 10⁻⁴. Upper transport stress case; different polymer.

Extraction location: Table 1, untreated pAM. [Roberts et al. (2012)](https://doi.org/10.1177/193229681200600605)

## Apparent electrode Km

**1.7 mM · Literature-Derived.** Original value: 1.7 ± 0.1 mM. SI equivalent: 1.7 mol/m³.

Langmuir–Blodgett GO film; 22 °C, pH 7.4 PBS, ferrocenemethanol mediator. Current fit; lower stress case. The biochemical and electrode fits do not define a statistical confidence interval.

Extraction location: Fig. 5 and Table 2, GO column. [Devida et al. (2023)](https://doi.org/10.1021/acsomega.3c03220)

## GOx surface loading

**1.05e-12 mol/cm² · Literature-Derived.** Original value: 1.05 × 10⁻¹² mol/cm². SI equivalent: 1.05 × 10⁻⁸ mol/m².

SPR mass uptake for GOx binding to unreduced GO in PBS. Multiply by 10⁴. Lacks the active fraction, matched turnover and wet volume needed to establish film Vmax.

Extraction location: Fig. 4 and Table S2. [Devida et al. (2023)](https://doi.org/10.1021/acsomega.3c03220)

## Assay temperature

**25 °C · Published Value.** Original value: 25 °C. SI equivalent: 298.15 K.

Adsorbed GOx on modified-Hummers GO; 25 °C, colorimetric initial rates; activity protocol uses pH 7 phosphate buffer. Immobilization buffer pH 4.1. Reference condition only. No temperature dependence fitted.

Extraction location: Determination of activity and kinetic parameters. [Zhou et al. (2012)](https://doi.org/10.1007/s12010-012-9884-4)

## Activity buffer pH

**7 pH · Published Value.** Original value: pH 7 phosphate buffer. SI equivalent: 7 (dimensionless).

Adsorbed GOx on modified-Hummers GO; 25 °C, colorimetric initial rates; activity protocol uses pH 7 phosphate buffer. Immobilization buffer pH 4.1. Assay buffer and adsorption buffer differ. No pH dependence fitted.

Extraction location: Determination of activity and kinetic parameters. [Zhou et al. (2012)](https://doi.org/10.1007/s12010-012-9884-4)

## Device response time

**5.2 s · Published Value.** Original value: 5.2 ± 0.9 s. SI equivalent: 5.2 ± 0.9 s.

Au@Pd/carboxylated GO–chitosan/glutaraldehyde/GOx electrode, amperometry. Threshold, wet thickness and oxygen conditions unavailable in abstract. Qualitative device context only. Our t90 times integrated glucose consumption; a prediction error against this current response would be misleading.

Extraction location: Original abstract. [Güler et al. (2023)](https://doi.org/10.1016/j.ab.2023.115091)

## Composite glucose interval

**0.02–4.2 mM · Published Value.** Original value: 2.0 × 10⁻⁵–4.2 × 10⁻³ M. SI equivalent: 0.02–4.2 mol/m³.

Linear determination range in the composite amperometric experiment. Multiply M by 1000. Device-specific calibration interval.

Extraction location: Original abstract. [Güler et al. (2023)](https://doi.org/10.1016/j.ab.2023.115091)

## Vmax sweep

**0.001–1 mol/m³/s · Model Assumption.** Original value: 10⁻⁹, 10⁻⁸, 10⁻⁷, 10⁻⁶ mol cm⁻³ s⁻¹. SI equivalent: 0.001, 0.01, 0.1, 1 mol m⁻³ s⁻¹.

Published simulation cases. Multiply by 10⁶. This is a scenario envelope, with no probability assigned.

Extraction location: Fig. 2, curves 1–4. [Baronas et al. (2003)](https://doi.org/10.3390/s30700248)

## Upper thickness design anchor

**80 µm · Design Variable.** Original value: 0.008 cm. SI equivalent: 8 × 10⁻⁵ m.

Calculated enzyme membrane case. Numerical exploration bound, separate from the experimental hydrogel thickness.

Extraction location: Fig. 4. [Baronas et al. (2003)](https://doi.org/10.3390/s30700248)

## Experimental glucose challenges

**0–30 mM · Published Value.** Original value: 0, 5, 10, 15, 20, 25, 30 mM. SI equivalent: 0, 5, 10, 15, 20, 25, 30 mol/m³.

EDC/NHS-coupled GOx on GO/Pt; 0.4 M PBS, pH 7.4; +0.4 V vs Ag/AgCl. Positive range accessible through 30 mM; 0.01 mM lower control limit is an engineering choice.

Extraction location: Fig. 2 caption. [Liu et al. (2010)](https://doi.org/10.1021/la100886x)

## Other design settings

1, 5, 10 and 20 µm are candidate coatings. The 0.1, 0.5, 1 and 5 mM dose series samples dilute conditions and includes a published glucose challenge. The 0.1 s early-penetration readout and adjustable 10 s screening threshold are investigator choices. The input limits describe an exploration envelope. They do not establish confidence bounds for the unmeasured material. Values edited by the user supersede the baseline.

[1] Liya Zhou, Yanjun Jiang, Jing Gao, Xinqiang Zhao, Li Ma. Graphene Oxide as a Matrix for the Immobilization of Glucose Oxidase. *Applied Biochemistry and Biotechnology* (2012). [DOI 10.1007/s12010-012-9884-4](https://doi.org/10.1007/s12010-012-9884-4) · [Original article or abstract](https://www.researchgate.net/publication/230829889_Graphene_Oxide_as_a_Matrix_for_the_Immobilization_of_Glucose_Oxidase)

[2] Jason R. Roberts, Jaebum Park, Kristen Helton, Natalie Wisniewski, Michael J. McShane. Biofouling of Polymer Hydrogel Materials and its Effect on Diffusion and Enzyme-Based Luminescent Glucose Sensor Functional Characteristics. *Journal of Diabetes Science and Technology* (2012). [DOI 10.1177/193229681200600605](https://doi.org/10.1177/193229681200600605) · [Original article or abstract](https://pmc.ncbi.nlm.nih.gov/articles/PMC3570866/)

[3] Romas Baronas, Feliksas Ivanauskas, Juozas Kulys. The Influence of the Enzyme Membrane Thickness on the Response of Amperometric Biosensors. *Sensors* (2003). [DOI 10.3390/s30700248](https://doi.org/10.3390/s30700248) · [Original article or abstract](https://www.mdpi.com/1424-8220/3/7/248)

[4] Yong Liu, Ding Shan Yu, Chao Zeng, Zongcheng Miao, Liming Dai. Biocompatible Graphene Oxide-Based Glucose Biosensors. *Langmuir* (2010). [DOI 10.1021/la100886x](https://doi.org/10.1021/la100886x) · [Original article or abstract](https://case.edu/cse/eche/daigroup/Journal%20Articles/2010/Liu-2010-Biocompatible%20Graphe.pdf)

[5] Nassim Rousset, Rubén López Sandoval, Mario Matteo Modena, Andreas Hierlemann, Patrick M. Misun. Modeling and measuring glucose diffusion and consumption by colorectal cancer spheroids in hanging drops using integrated biosensors. *Microsystems & Nanoengineering* (2022). [DOI 10.1038/s41378-021-00348-w](https://doi.org/10.1038/s41378-021-00348-w) · [Original article or abstract](https://www.research-collection.ethz.ch/server/api/core/bitstreams/292f5987-e4b0-4416-8f1f-cd2b9dc6164d/content)

[6] Juan M. Devida, Facundo Herrera, M. Antonieta Daza Millone, Félix G. Requejo, Diego Pallarola. Electrochemical Fine-Tuning of the Chemoresponsiveness of Langmuir–Blodgett Graphene Oxide Films. *ACS Omega* (2023). [DOI 10.1021/acsomega.3c03220](https://doi.org/10.1021/acsomega.3c03220) · [Original article or abstract](https://ri.conicet.gov.ar/bitstream/handle/11336/219929/CONICET_Digital_Nro.62fc05e1-79a9-4774-be0a-a5b19c21ea92_B.pdf)

[7] Muhammet Güler, Adem Zengin, Murat Alay. Fabrication of glucose bioelectrochemical sensor based on Au@Pd core-shell supported by carboxylated graphene oxide. *Analytical Biochemistry* (2023). [DOI 10.1016/j.ab.2023.115091](https://doi.org/10.1016/j.ab.2023.115091) · [Original article or abstract](https://www.sciencedirect.com/science/article/abs/pii/S0003269723000568)

## Faculty presentation audit

The seven nominal solver inputs and contextual measurements were reviewed against the source locations above. The hierarchy remains strongest for apparent Km (GO-bound biochemical assay). The closest retained glucose diffusivity measurement is for hydrated sensor polymer; moving it into GO is a literature estimate. Published enzyme surface coverage lacks active fraction, matched catalytic turnover and measured wet reactive volume. Consequently the only retained volumetric Vmax is explicitly a published model case. No matched measurement in the inspected papers justifies replacing it with a device current. The 5 µm geometry and 5 mM reservoir are investigator selections anchored to experimental precedents. Duration, discretization, early readout time and selection threshold are design or numerical choices.

Additional benchmark inputs come exclusively from Baronas et al., equation 9, Figure 2 and the Results paragraph reporting the peaks. See VALIDATION_REPORT.md for the source values in SI, extraction locations, current units and differences. The benchmark uses its own inputs and never replaces the GO study defaults.
