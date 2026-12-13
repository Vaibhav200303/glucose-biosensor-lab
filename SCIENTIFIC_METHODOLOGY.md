# Scientific methodology

## Domain and units

The depth coordinate x spans the hydrated coating from reservoir to electrode. The schematic shows a section through a laterally uniform film. Concentrations use mol/m³, where 1 mM = 1 mol/m³. Thickness enters the solver in metres after conversion from µm. Time is measured in seconds.

The glucose flux is J = −D ∂C/∂x. The local volumetric sink is R = Vmax C/(Km+C). Conservation gives ∂C/∂t = D ∂²C/∂x² − R. The coating starts empty, with C(0,t)=Cbulk and zero electrode-face flux. The reservoir is well mixed with negligible external resistance. The model neglects oxygen limitation, partitioning, peroxide transport, electrode kinetics, aging and spatial variation in loading.

## Numerical verification

Equal-volume cells store centre concentrations. The reservoir is half a cell from the first centre. Internal face fluxes cancel in the global balance. Backward Euler treats both diffusion and consumption implicitly. Newton updates use a tridiagonal solve, stopping below 10⁻¹¹ Cbulk within 24 iterations. Concentrations are checked for finiteness and physical bounds. A separate stationary solve on the same mesh supplies Q∞.

The standard run uses 2,000 time steps concentrated near initial entry. The visualization retains 501 frames. Mass balance and response crossings are checked at every integration step. Every final cell must be within 0.001 Cbulk of its equilibrium concentration and positive integrated rate within 0.1% of equilibrium. t90 interpolates the crossing of 0.9 Q∞. Incomplete runs show Not Reached. Zero activity gives N/A for reaction timing.

## Outputs and selection

Q = Σ R(Cᵢ) Δx in mol m⁻² s⁻¹. Endpoint utilization is Q(T)/[L R(Cbulk)] if defined. Thickening at fixed volumetric capacity increases nominal enzyme inventory per area. Among tested coatings with established t90 at or below the criterion, the program selects the largest Q∞. Equal rates resolve to the smaller thickness.

## Sensitivity design

Each material substitution holds all other inputs constant and re-runs every comparison candidate through the same solver. It varies D across three measured polymer cases, apparent Km across two GO–GOx readouts, and Vmax across four published model scenarios. The thickness sweep uses the entered candidates. Edited nominal values are included. The deepest-cell concentration divided by bulk at a common 0.1 s measures early penetration, linearly interpolated between stored frames. The table and graph of selected thickness apply the same time criterion to every material scenario.

Factors are ranked separately for each output using max minus min over each tested range. Incomplete groups are omitted from that ranking. Range-dependent spans measure practical change over these scenarios. They do not estimate a probability distribution or global sensitivity under simultaneous changes.

See PARAMETER_SOURCES.md for the source audit and VALIDATION_REPORT.md for results and experimental limitations.
The independent fixed experiment additionally crosses every material setting with every candidate thickness. For its full design, reproducible code and conclusions see [Computational study](COMPUTATIONAL_STUDY.md).
