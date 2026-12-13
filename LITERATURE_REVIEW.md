# Literature review for GO–GOx thickness selection

## Evidence selection

We sought through-film diffusivity, a biochemical rate curve, active volumetric capacity and wet thickness for the same GO coating. No inspected study established the complete set. The baseline combines a close enzyme/support match, a hydrated transport proxy and explicit design assumptions.

Searches covered GO and reduced graphene, GOx immobilization and kinetics, through-film glucose diffusion, coating thickness, device response definitions and amperometric models. Discovery included PubMed, ScienceDirect/Elsevier, Springer Nature, ACS, MDPI, IEEE Xplore, COMSOL and Scholar-targeted queries. Google Scholar did not provide a usable original text here. This is a targeted review. Extracted values come from original papers or the identified original abstract.

## What transfers

- **Enzyme kinetics.** Zhou’s biochemical assay measures initial rates for GOx adsorbed on modified-Hummers GO. This is the closest identified match to the modelled reaction. The preparation buffer and activity buffer differ. A fitted apparent Km can include local transport around the particles. [Zhou et al.](https://doi.org/10.1007/s12010-012-9884-4)
- **Surface chemistry and loading.** Devida distinguishes untreated, partially electroreduced and electroreduced GO. Only the untreated GO column supplies our alternative Km. Its mediated electrode readout, temperature and pH differ from the biochemical assay. SPR gives mass uptake per area. Active fraction, relevant turnover and wet volume loading are also needed for volumetric capacity. [Devida et al.](https://doi.org/10.1021/acsomega.3c03220)
- **Transport.** Roberts measured glucose transport through three untreated hydrogel materials under shared conditions. We transfer the copolymer measurement as a nominal hydrated case. Differences in swelling, sheet stacking and partitioning prevent a direct assignment to GO. The three polymers define stress cases, not statistical bounds on GO. [Roberts et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3570866/)
- **Volumetric capacity.** Baronas uses Michaelis–Menten consumption per membrane volume. Its model scenarios transfer dimensionally without inventing an active enzyme density. The paper also simulates product diffusion and electrode current. Its current optimum and current half-time differ from our consumption objective and t90. [Baronas et al.](https://www.mdpi.com/1424-8220/3/7/248)
- **Glucose challenges.** Liu’s GO/Pt experiment provides an electrode-specific glucose range and test buffer. We use the concentration axis and Fig. 2 caption. The area-normalized expression in the abstract cannot serve as a concentration. The AFM sheet height is likewise unsuitable as a wet coating thickness. [Liu et al.](https://doi.org/10.1021/la100886x)
- **Film geometry.** Rousset reports a 5 µm functionalized hydrogel on platinum and models glucose and peroxide separately. This supports including a 5 µm candidate. The material and transduction scheme differ from the proposed GO coating. [Rousset et al.](https://doi.org/10.1038/s41378-021-00348-w)
- **Experimental timing.** Güler reports a device response of 5.2 ± 0.9 s for a carboxylated GO composite containing metal nanoparticles, chitosan and immobilized GOx. The original abstract supplies time and glucose range. It lacks enough information to match oxygen, wet thickness, concentration step and threshold. [Güler et al.](https://pubmed.ncbi.nlm.nih.gov/36863551/)

## Modelling context

Cambiaso et al. modelled transient diffusion-limited glucose sensing. COMSOL's official example couples transport to electrochemistry. Both illustrate additional physics needed to predict current. An IEEE study reported slower device rise as polymer-based sensors aged, consistent qualitatively with a longer path to active enzyme. Our model holds enzyme capacity fixed during each run. [Cambiaso et al.](https://doi.org/10.1016/0925-4005(96)80099-2) · [COMSOL Application 16269](https://www.comsol.com/model/glucose-sensor-16269) · [IEEE Sensors Journal (2026)](https://ieeexplore.ieee.org/abstract/document/11476853)

## Compatibility and experimental priorities

The primary kinetic assay and the diffusivity measurements share a nominal temperature of 25 °C. Film structure, glucose challenge, buffer, enzyme environment and oxygen supply differ. We infer no temperature or pH correction. A glucose-only model assumes oxygen suffices everywhere. Air-equilibrated experiments may violate this assumption, particularly in thick, enzyme-rich films. Measure hydrated thickness, permeation, partitioning and active capacity under a common set of buffer, temperature and oxygen conditions.

[1] Liya Zhou, Yanjun Jiang, Jing Gao, Xinqiang Zhao, Li Ma. Graphene Oxide as a Matrix for the Immobilization of Glucose Oxidase. *Applied Biochemistry and Biotechnology* (2012). [DOI 10.1007/s12010-012-9884-4](https://doi.org/10.1007/s12010-012-9884-4) · [Original article or abstract](https://www.researchgate.net/publication/230829889_Graphene_Oxide_as_a_Matrix_for_the_Immobilization_of_Glucose_Oxidase)

[2] Jason R. Roberts, Jaebum Park, Kristen Helton, Natalie Wisniewski, Michael J. McShane. Biofouling of Polymer Hydrogel Materials and its Effect on Diffusion and Enzyme-Based Luminescent Glucose Sensor Functional Characteristics. *Journal of Diabetes Science and Technology* (2012). [DOI 10.1177/193229681200600605](https://doi.org/10.1177/193229681200600605) · [Original article or abstract](https://pmc.ncbi.nlm.nih.gov/articles/PMC3570866/)

[3] Romas Baronas, Feliksas Ivanauskas, Juozas Kulys. The Influence of the Enzyme Membrane Thickness on the Response of Amperometric Biosensors. *Sensors* (2003). [DOI 10.3390/s30700248](https://doi.org/10.3390/s30700248) · [Original article or abstract](https://www.mdpi.com/1424-8220/3/7/248)

[4] Yong Liu, Ding Shan Yu, Chao Zeng, Zongcheng Miao, Liming Dai. Biocompatible Graphene Oxide-Based Glucose Biosensors. *Langmuir* (2010). [DOI 10.1021/la100886x](https://doi.org/10.1021/la100886x) · [Original article or abstract](https://case.edu/cse/eche/daigroup/Journal%20Articles/2010/Liu-2010-Biocompatible%20Graphe.pdf)

[5] Nassim Rousset, Rubén López Sandoval, Mario Matteo Modena, Andreas Hierlemann, Patrick M. Misun. Modeling and measuring glucose diffusion and consumption by colorectal cancer spheroids in hanging drops using integrated biosensors. *Microsystems & Nanoengineering* (2022). [DOI 10.1038/s41378-021-00348-w](https://doi.org/10.1038/s41378-021-00348-w) · [Original article or abstract](https://www.research-collection.ethz.ch/server/api/core/bitstreams/292f5987-e4b0-4416-8f1f-cd2b9dc6164d/content)

[6] Juan M. Devida, Facundo Herrera, M. Antonieta Daza Millone, Félix G. Requejo, Diego Pallarola. Electrochemical Fine-Tuning of the Chemoresponsiveness of Langmuir–Blodgett Graphene Oxide Films. *ACS Omega* (2023). [DOI 10.1021/acsomega.3c03220](https://doi.org/10.1021/acsomega.3c03220) · [Original article or abstract](https://ri.conicet.gov.ar/bitstream/handle/11336/219929/CONICET_Digital_Nro.62fc05e1-79a9-4774-be0a-a5b19c21ea92_B.pdf)

[7] Muhammet Güler, Adem Zengin, Murat Alay. Fabrication of glucose bioelectrochemical sensor based on Au@Pd core-shell supported by carboxylated graphene oxide. *Analytical Biochemistry* (2023). [DOI 10.1016/j.ab.2023.115091](https://doi.org/10.1016/j.ab.2023.115091) · [Original article or abstract](https://www.sciencedirect.com/science/article/abs/pii/S0003269723000568)
