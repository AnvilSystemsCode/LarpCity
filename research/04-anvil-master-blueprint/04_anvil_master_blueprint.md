# 04 — ANVIL OS Master Blueprint

**Swarm Omega · Controller audit and signed-off production blueprint**

| Field | Value |
|---|---|
| Issue | [ANV-38](/ANV/issues/ANV-38) — Swarm Omega, Controller audit and final blueprint |
| Parent | [ANV-34](/ANV/issues/ANV-34) — Design ANVIL OS and prototype its contractor command center |
| Controller | Agent `38f59ec0-0c32-4b82-be12-75e3055b52ee` |
| Date | 2026-12-20 (UTC) |
| Status | **SIGNED OFF for design and prototype with conditions.** Not approved for live SMS, live Fortnox writes, or live outreach. |
| Audit method | 16 DeepSwarm review workers (R01–R16) over Stages 1–3 + Controller reconciliation + live spot re-verification |
| Audit cost | $0.031 observed OpenRouter usage across 16 workers; 16/16 returned in under 3 minutes |
| This document | `04_anvil_master_blueprint.md`, issue document key `04_anvil_master_blueprint` |

**Inputs audited (latest revisions at audit time):**

| Stage | Source | Revision | Status |
|---|---|---|---|
| 1 | [01 Deep-Tech Intelligence Vault](/ANV/issues/ANV-35#document-artifact-review-b0ccf562-3203-4901-a11b-aca8bc886cad) (ANV-35) | `f7e58bfa` (rev 1) | 16/16 workers completed; 276 entries; 265 citations |
| 2 | [02 OSS Stack Manifest](/ANV/issues/ANV-36#document-artifact-review-2b27d2a6-7dcd-452a-bcd4-129044b69165) (ANV-36) | `ef79f76e` (rev 1) | 16/16 workers completed; 35 core repos; 52 expanded repos |
| 3 | [03 Visual Engine Spec](/ANV/issues/ANV-37#document-03_visual_engine_spec) (ANV-37) | `ed75b550` (rev 1) | **0/16 workers completed**; primary-source verified only — disclosed gap |
| 4 | [ANV-39 Interaction Spec](/ANV/issues/ANV-39#document-interaction-spec) | `ee3cfc6a` (rev 4, v0.4) | Signed off with conditions in §6 |
| 5 | [ANV-40 Researcher Evidence](/ANV/issues/ANV-40#document-final-cited-comparison) | `6f14e2a3` (rev 2, Final + addendum) | Accepted as design signal in §6 |

---

## 0. Controller verdict

**The ANVIL OS thesis survives audit. The sci-fi does not.** The defensible company is a five-agent, approval-gated, event-sourced field-operations control plane built on real electrical math, real open geodata, real licensed repos, and an honest verified-win ledger. Everything that sounds like a Nobel-prize word salad was purged or demoted to a labelled metaphor.

**What is signed off**

1. **The blueprint in this document** — Purge Log (§2), pitch narrative (§3), 5-agent verified architecture (§4), and build order (§5).
2. **ANV-39 interaction spec v0.4 `ee3cfc6a` for design/prototype with conditions** — D1, D5, D7, D8/D8a approved; D2 approved only for interim pilot policy; **D3 Fortnox, D4 SMS consent/retention, and D6 transcripts remain unresolved with named owners and hard interim guardrails** (§6).
3. **Phase 0 demo scope** with real ElevenLabs + MapLibre/deck.gl + OSM/OpenInfraMap data + bounded gosom MCP sample, and **clearly labelled synthetic contacts, synthetic grid-stress, simulated bookings, and held sends**.

**What is not signed off**

- Any live SMS or marketing send (D4).
- Any live Fortnox tenant write or credential use (D3; fixtures only).
- Any decision on transcript retention/residency (D6).
- Any production pricing, plan-name or overage launch (D2; Finance).
- Any claim of "sub-millisecond Rust", "quantum sensing", "world model", or "16-agent verified Stage 3". Stage 3 worker coverage is not met and is recorded as such.

**Controller bottom line:** build the honest version. The demo can be the loudest thing on GitHub for a day. The product has to survive the first contractor who checks a number.

---

## 1. Audit basis, source verification, and 16-review coverage

### 1.1 What the 16 review workers audited

Each worker received only its slice plus the same 3-bucket rubric (KEEP & WEAPONIZE / REFRAME AS METAPHOR / KILL ON SIGHT) and returned one disposition per item with a one-line justification and an owning agent in the final 5-agent DAG. All raw worker outputs are preserved in the supplemental artifact `16_review_worker_outputs.json` attached to [ANV-38](/ANV/issues/ANV-38).

| Worker | Scope | Items in | Items out | Verdicts | Observed cost |
|---|---|---:|---:|---|---:|
| R01 | D1 entries 1-20 (orbital compute, world models, physical AI, buzzwords) | 20 | 20 | REFRAME: 13, KEEP: 3, KILL: 4 | $0.0009 |
| R02 | D1 entries 21-40 + 238-247 (buzzwords, OISL/DTN/RAD750/orbits/PUE/LMP/PPA/immersion) | 30 | 30 | REFRAME: 10, KILL: 16, KEEP: 4 | $0.0030 |
| R03 | D2 entries 41-56 (electromagnetism, power systems, load flow) | 16 | 16 | KILL: 1, KEEP: 7, REFRAME: 8 | $0.0008 |
| R04 | D2 entries 57-72 (classical mechanics, thermodynamics, entropy, information physics) | 16 | 16 | REFRAME: 6, KILL: 8, KEEP: 2 | $0.0008 |
| R05 | D2 entries 73-87 (fluid dynamics, viscosity, turbulence, Darcy-Weisbach) | 15 | 15 | KILL: 5, REFRAME: 10 | $0.0021 |
| R06 | D3 entries 88-101 (Riemannian geometry, Riemann hypothesis, spectral graph theory, random matrix laws) | 14 | 14 | KILL: 3, REFRAME: 7, KEEP: 4 | $0.0019 |
| R07 | D3 entries 102-121 (MILP, DAG/CPM, MDP/Bellman, Lyapunov, Gittins, network calculus) | 20 | 20 | KEEP: 7, REFRAME: 12, KILL: 1 | $0.0018 |
| R08 | D3 entries 212-221 + 258-266 (optimal transport; bandits and off-policy evaluation) | 19 | 19 | KILL: 1, REFRAME: 10, KEEP: 8 | $0.0035 |
| R09 | D4 entries 122-140 (rkyv, zero-copy, lock-free, allocators, mmap, Rust, SIMD, io_uring, eBPF/XDP/DPDK, NUMA) | 19 | 19 | REFRAME: 10, KILL: 5, KEEP: 4 | $0.0009 |
| R10 | D4 entries 141-157 + 194-201 + 232-237 (kernel bypass, perf, databases, MVCC/HNSW/WASM/MCP/CRDT/WAL/LSM/security/ANN/SSI | 31 | 31 | REFRAME: 20, KILL: 1, KEEP: 10 | $0.0048 |
| R11 | D5 entries 158-172 + 202-211 + 222-231 (JEPA/world models, GNN/PINN, temporal KGs, evolution, DSPy/OPRO, TComplEx, MAP-E | 35 | 35 | REFRAME: 24, KEEP: 10, KILL: 1 | $0.0005 |
| R12 | D6 entries 173-193 + 248-257 + 267-276 (OSM/Overpass, Black Marble/VIIRS, permits, parcels, registries, copper/degree da | 41 | 41 | KEEP: 28, REFRAME: 12, KILL: 1 | $0.0039 |
| R13 | Stage 2 core stack manifest: 35 verified repos (5 per category) | 35 | 35 | REFRAME: 18, KILL: 2, KEEP: 15 | $0.0014 |
| R14 | Stage 2 expanded discovery: additional verified repos + HF models + npm/crates packages | 63 | 63 | REFRAME: 37, KEEP: 23, KILL: 3 | $0.0007 |
| R15 | Stage 3 visual engine spec (ANV-37, full document). Its research ledger admits the 16-worker run did NOT complete (10 of | 16 | 16 | KEEP: 8, REFRAME: 7, KILL: 1 | $0.0004 |
| R16 | ANV-39 interaction spec §19 D1-D8 + ANV-40 evidence (latest revisions ANV-39 rev ee3cfc6a, ANV-40 rev 6f14e2a3) | 9 | 9 | APPROVE_WITH_CONDITIONS: 3, DEFER: 4, APPROVE: 2 | $0.0028 |

**Coverage result:** 16/16 review workers returned. For the vault, all **276/276** entries were classified exactly once (Controller overrides only for four duplicate entries and a few repo consistency calls, listed in §2.5). For the stack manifest, **35/35** core repos and **63** expanded/registry items were dispositioned. For the visual spec, **16** concepts/claims were dispositioned. For the interaction spec, all **D1–D8 (incl. D8a)** were reviewed.

### 1.2 Stage-by-stage verification findings

| Stage | Finding | Severity | Controller disposition |
|---|---|---|---|
| Stage 1 (ANV-35) | 16/16 workers completed; 276 entries; 265 unique citations; 254 verified + 22 reachable (page or access-gated check, **not** a fact-check of every claim) | Low | Accepted as a vault. Citation verification means the page existed; it does not validate the claimed mapping to ANVIL. |
| Stage 1 | Duplicate entries: MDP (#110/#172), LinUCB (#206/#260), CQL (#207/#265), COMEX HG (#180/#268) | Low | Deduplicated in the Purge Log and architecture. |
| Stage 1 | Overreach clusters: orbital compute, quantum magnetometry, VC name-drops, literal Lagrangian/Hamiltonian/Noether/exergy/Landauer, Riemann Hypothesis, fluid-dynamics-as-cashflow, city-scale MDP/HJB, satellite job-level sensing | High | KILL or REFRAME. The Purge Log records the exact call for every entry. |
| Stage 2 (ANV-36) | 16/16 workers completed (59 calls, 14 recovered errors, 0 failed); 35/35 core repos verified live; 350 repos screened; 46 GitHub queries | Low | Accepted. Manifest has HONEST interface, licence, maturity, and latency flags. |
| Stage 2 | Live Controller spot check: 9 core repos + 4 visual stack repos re-queried on 2026-12-20; stars, licences, languages and last-push timestamps matched the manifest | None | Confirmed (§1.4). |
| Stage 2 | Gaps: no 811 ticket API, no permit-rule/NEC engine, no mature ads autopilot, no copper/switchgear vendor-price feed, no PSTN/SIP or sub-200ms benchmark, `Oh-my-Grid` redirect, `duckdb-spatial` WIP, AGPL/licence caveats | Medium | Carried into the architecture as named gaps/bets; no fabricated substitutes. |
| **Stage 3 (ANV-37)** | **16-worker DeepSwarm did NOT run to completion.** Research ledger: 10 of 16 spawns failed on thread limit; 6 accepted workers did not return. Spec is primary-source verified only. | **High (disclosed)** | **Coverage NOT MET**; spec accepted as a primary-source-verified design artifact with conditions (R15). Do not claim "verified by 16 agents". |
| Stage 3 | "Rust Goes Brrr"/sub-ms framing, default WebGPU, cosmos.gl overkill, fabricated ticker figures, photo-mode placeholder risk | Medium | KILL/REFRAME per R15; fixes listed in §2.4 and §5. |
| Stage 4 (ANV-39) | v0.4 `ee3cfc6a` is internally consistent with ANV-40 `6f14e2a3`; §20.1 reconciliation complete | Low | Signed off with conditions (§6). |
| Stage 4 (ANV-40) | Evidence accepted; limits: xQc is press + vendor blog; METR is OSS developers; reward/SMS studies are cross-domain; pricing is date-bound | Medium | Accepted as design signal only; 20% claim stays a hypothesis; no pricing copy without re-fetch (§6). |

### 1.3 The Stage-3 coverage gap — what it means

The visual engine spec is a good implementation document with a real fallback ladder, real links to primary docs, and a performance contract. It is **not** a completed 16-agent swarm output. Controller's ruling:

- Treat `03_visual_engine_spec.md` as **primary-source verified design**, not swarm-verified fact.
- Use only the stack its own sources support: **MapLibre + deck.gl with WebGL2 default**; WebGPU behind a feature flag; Three.js WebGL2/WebGPURenderer optional for canvas effects; **React Flow for the 5-node DAG**; uPlot for telemetry; **delete cosmos.gl, ECharts and Cesium from Phase 0**, keep Cesium as an explicit optional adapter with no dead UI. No `Rust Goes Brrr` claim and no sub-ms claim exists because no Rust measurement exists.
- Every demo contact is **synthetic**; every demo number is labelled **SIMULATION**. This satisfies the handoff requirement to preserve synthetic contacts and held sends.

### 1.4 Live spot re-verification (Controller, 2026-12-20)

| Repo | Live stars | Licence | Language | Last push | Match manifest? |
|---|---:|---|---|---|---|
| `openinframap/openinframap` | 721 | BSD-3-Clause | TypeScript | 2026-12-17 | Yes |
| `gosom/google-maps-scraper` | 8,853 | MIT | Go | 2026-12-04 | Yes |
| `GrafeoDB/grafeo` | 896 | Apache-2.0 | Rust | 2026-12-19 | Yes |
| `bhensley5/overgraph` | 67 | Apache-2.0 | Rust | 2026-12-03 | Yes |
| `reinterpretcat/vrp` | 516 | Apache-2.0 | Rust | 2026-12-16 | Yes |
| `PyPSA/PyPSA` | 2,295 | MIT | Python | 2026-12-18 | Yes |
| `paperclipai/paperclip` | 123,138 | MIT | TypeScript | 2026-12-20 | Yes |
| `NousResearch/hermes-agent` | 274,619 | NOASSERTION (LICENSE: MIT) | Python | 2026-12-20 | Yes |
| `twentyhq/twenty` | 62,454 | NOASSERTION (AGPL + commercial files) | TypeScript | 2026-12-20 | Yes |
| `maplibre/maplibre-gl-js` | 12,369 | see repo (BSD-derived) | TypeScript | 2026-12-19 | Visual spec stack live |
| `visgl/deck.gl` | 14,908 | MIT | TypeScript | 2026-12-20 | Visual spec stack live |
| `leeoniya/uPlot` | 10,730 | MIT | JavaScript | 2026-12-20 | Visual spec stack live |
| `cosmograph-org/cosmos` | — | — | — | — | GitHub API 301 redirect; not a Phase-0 dependency |

Fortnox docs check (Controller, 2026-12-20): the developer docs paths for authentication, scopes and rate limits returned HTTP 200. The guessed sandbox path redirected to Fortnox's marketing homepage and returned **no sandbox documentation**. Therefore **Fortnox sandbox/test-tenant availability remains unconfirmed (D3)** and Controller did not rely on it.

---

## 2. The Purge Log

### 2.1 Summary of dispositions

**Stage 1 — Deep-Tech Vault (276 entries):**

| Domain | KEEP | REFRAME | KILL | Total |
|---|---:|---:|---:|---:|
| 1 — Frontier VC & deep-tech buzzwords | 7 | 23 | 20 | 50 |
| 2 — Real physics & electromagnetism | 9 | 24 | 14 | 47 |
| 3 — Pure math & optimization | 14 | 25 | 5 | 44 |
| 4 — Systems engineering & Rust | 14 | 30 | 6 | 50 |
| 5 — World models & multi-agent ML | 15 | 28 | 1 | 44 |
| 6 — External telemetry signals | 28 | 12 | 1 | 41 |
| **Total** | **87** | **142** | **47** | **276** |

**Stage 2 — Stack manifest:** core 35 repos: **15 KEEP, 18 REFRAME, 2 KILL**. Expanded/registry 63 items: **23 KEEP, 37 REFRAME, 3 KILL**.
**Stage 3 — Visual spec:** **8 KEEP, 7 REFRAME, 1 KILL**.

**Reading the verdicts:** KEEP means defensible and usable somewhere in ANVIL. It does not mean "build in Phase 0". §4 assigns each surviving module to a phase. REFRAME means metaphor/UX/later-phase/research/reference-only. KILL means do not put it in a pitch, ticket, schema, or line of code.

### 2.2 Stage 1 — Full vault disposition (276/276)

Each row preserves the worker's rubric call with Controller's duplicate overrides. Column "Owner" is the final 5-agent DAG owner (GRID, NERVE, SUPPLY, MEDIA, TALENT; NONE = killed/unowned).


#### Domain 1 — Frontier VC & deep-tech buzzwords

| # | Item | Verdict | Owner | One-line technical justification |
|---:|---|---|---|---|
| 1 | Orbital data center (ODC) | **REFRAME** | GRID | Real orbital-compute concept, but no Phase 0 contractor path; later-phase GRID research bet. |
| 2 | Starcloud | **REFRAME** | GRID | Real space startup; orbital capacity is not dispatchable grid load—later research only. |
| 3 | Thermal radiator area (Stefan–Boltzmann law) | **KEEP** | SUPPLY | Real Stefan–Boltzmann constraint; useful for data-center cooling retrofit scoping and pricing. |
| 4 | Waste heat rejection (spacecraft thermal control) | **KEEP** | SUPPLY | Real thermal-control work; terrestrial data-center cooling packages are mappable, orbital part later. |
| 5 | Space-based solar power (SBSP) | **REFRAME** | GRID | Real concept, no deployed SBSP; map as future grid-interconnection research bet only. |
| 6 | Beamed power (Friis transmission equation) | **REFRAME** | GRID | Valid Friis link budget; only relevant to speculative beamed-power rectenna siting, not Phase 0. |
| 7 | Launch cost per kg | **REFRAME** | GRID | Real launch economics; orbital-compute underwriting is a later-phase research variable, not field ops. |
| 8 | Radiation hardening | **REFRAME** | TALENT | Real niche qualification; nuclear/space scopes too narrow for core electrical ops—tag as premium specialty. |
| 9 | Spatial World Model | **KILL** | NONE | World-model counterfactual trenching is unsupported; field-capture map is just GIS, not a spatial world model. |
| 10 | Physical AI | **KILL** | NONE | Electricians are not model actuators; 'physical-AI runtime' is buzzword theatre with no kernel. |
| 11 | Cyber-Physical System | **REFRAME** | GRID | Useful metaphor for integrated ops state; not a literal CPS control loop over crews and invoices. |
| 12 | Embodied Foundation Model | **REFRAME** | NERVE | Reframe as multimodal scoping assistant; no embodied foundation model or action head exists. |
| 13 | Digital Twin | **REFRAME** | GRID | Reframe as truck-roll-updated asset registry; true live digital twin needs telemetry not present. |
| 14 | Sim-to-Real Transfer | **KILL** | NONE | Sim-to-real is for robot policies, not human crew dispatch; scenario planning is not transfer. |
| 15 | Autonomous Infrastructure | **KEEP** | GRID | Plausible execution layer translating feeder reconfiguration setpoints into permitted, materialized field jobs. |
| 16 | World Model | **REFRAME** | NERVE | Reframe as standard forecasting for overruns, permits, collections; not a learned world model. |
| 17 | Neural Radiance Field (NeRF) | **REFRAME** | GRID | NeRF capture is real; phone sweeps are not survey-grade for conduit/clearance measurement—use as visual capture. |
| 18 | 3D Gaussian Splatting | **REFRAME** | GRID | Real real-time reconstruction; phone is not survey-grade and every-site streaming is overreach—visual map layer. |
| 19 | Vision-Language-Action Model | **REFRAME** | NERVE | Reframe as multimodal work-order/checklist generator; VLA action head for human electricians is overreach. |
| 20 | Differentiable Physics Simulation | **KILL** | NONE | Differentiable physics does not optimize human crew motion; cable-pull/trenching gradients are fabricated. |
| 21 | OpenUSD / Isaac Sim Robotics Stack | **REFRAME** | GRID | Real robotics sim, but heavy later-phase research; not Phase 0-1 contractor workflow. |
| 22 | Koopman Operator | **KILL** | NONE | Koopman lifting for crew throughput/pricing is unsupported overreach; no data or proof. |
| 23 | Common Information Model (IEC 61970) | **KEEP** | GRID | Real IEC ontology; CIM-compliant asset export is a credible utility integration wedge. |
| 24 | Physics-Informed Neural Network | **REFRAME** | GRID | PINNs are research-grade; useful later for derating, not underwriting-grade day one. |
| 25 | Sovereign compute | **REFRAME** | GRID | Positioning metaphor; local edge nodes real, 'sovereign' overclaims jurisdiction. Later-phase infra narrative. |
| 26 | Deterministic agent swarm | **KEEP** | NERVE | Deterministic, replayable dispatch is real audit value; drop 'swarm' framing. |
| 27 | Quantum magnetometry | **KILL** | NONE | No quantum magnetometer feed exists; fabricated sensing and unsupported inspection service. |
| 28 | Optically pumped magnetometer (OPM) | **KILL** | NONE | OPM is real lab sensor, but truck-mounted buried-feeder hotspot sweeps are fabricated. |
| 29 | American Dynamism | **REFRAME** | MEDIA | Investor narrative only; useful for positioning, not a system capability. |
| 30 | Founders Fund | **KILL** | NONE | VC name-drop; no technical mechanism or contractor workflow. |
| 31 | Lux Capital | **KILL** | NONE | VC name-drop; no technical mechanism or contractor workflow. |
| 32 | Deep tech | **KILL** | NONE | Buzzword stacking; quantum sensing and 'cannot clone' defensibility unsupported. |
| 33 | AI energy grid | **REFRAME** | GRID | Market thesis, not mechanism; useful positioning for grid-demand workflows. |
| 34 | Defense tech | **KILL** | NONE | No defense product or authority; dual-use fantasy overreach. |
| 35 | Grid sensing (phasor measurement unit) | **REFRAME** | GRID | Real PMU data, but utility-gated; later integration, not contractor-owned sensing. |
| 36 | Anduril Lattice | **REFRAME** | GRID | Reference architecture pattern; 'every truck as sensor' overreach, no sensor hardware. |
| 37 | Palantir Foundry | **REFRAME** | NERVE | Useful ontology reference pattern for dispatch/permit/cashflow; 'compete with Foundry' is overreach. |
| 38 | Virtual power plant (VPP) | **REFRAME** | GRID | Real VPP model, but utility/market enrollment and hardware make it later-phase. |
| 39 | Replicator Initiative | **KILL** | NONE | DoD initiative name-drop; no defense authority, mass-autonomy claim unsupported. |
| 40 | Deterministic replay (event sourcing) | **KEEP** | NERVE | Event sourcing is real, auditable, and shippable for dispatch/permit/invoice replay. |
| 238 | Optical inter-satellite link (OISL) | **KILL** | NONE | Orbital OISL edge POPs are fantasy; no orbital assets or need. |
| 239 | Delay-Tolerant Networking (DTN) / Bundle Protocol Version 7 | **REFRAME** | NERVE | DTN is real but terrestrial field ops don't need it; custody-ack pattern only metaphor. |
| 240 | RAD750 radiation-hardened processor | **KILL** | NONE | Rad-hard CPU as contractor SKU is absurd; no market or mechanism. |
| 241 | Sun-synchronous orbit nodal precession | **KILL** | NONE | Orbital asset indexing for contractor dispatch is irrelevant fantasy. |
| 242 | Solar constant (extraterrestrial solar irradiance) | **KILL** | NONE | Solar constant misapplied to city compute sites; irrelevant to contractor pricing. |
| 243 | Power Usage Effectiveness (PUE) | **KILL** | NONE | PUE is data-center metric; applying to contractor jobs is category error. |
| 244 | Interconnection queue (generation and large-load) | **KEEP** | GRID | Real queue data forecasts interconnection/transformer demand; directly useful for crew pre-positioning. |
| 245 | Locational marginal price (LMP) | **KILL** | NONE | LMP prices wholesale electricity, not contractor labor/jobs; category error. |
| 246 | Power purchase agreement (PPA) | **KILL** | NONE | PPA obligations don't constrain contractor dispatch; misapplied finance metaphor. |
| 247 | Two-phase immersion cooling | **KILL** | NONE | Immersion vs orbital radiative cooling arbitrage is irrelevant fantasy for contractors. |

#### Domain 2 — Real physics & electromagnetism

| # | Item | Verdict | Owner | One-line technical justification |
|---:|---|---|---|---|
| 41 | Maxwell's equations (macroscopic differential form) | **KILL** | NONE | Field-level PDEs irrelevant to contractor scheduling; ampacity/EMF claims are overreach and unusable in Phase 0-1. |
| 42 | Kirchhoff's Current Law (KCL) | **KEEP** | SUPPLY | Exact nodal current balance is real panel/feeder load-allocation math; shippable design legality check. |
| 43 | Kirchhoff's Voltage Law (KVL) | **KEEP** | SUPPLY | Loop voltage-drop math is standard, auditable feeder sizing; directly usable in quote validation. |
| 44 | Joule heating | **KEEP** | SUPPLY | I²R loss and derating are real ampacity math; supports feeder sizing and thermal work orders. |
| 45 | Complex power | **KEEP** | SUPPLY | kVA/P/Q sizing is genuine transformer and service spec math; maps to BOM generation. |
| 46 | Three-phase power | **KEEP** | SUPPLY | sqrt(3)·V_LL·I_L is correct and needed for 480V commercial service and motor sizing. |
| 47 | Reactive power and power factor | **KEEP** | SUPPLY | PF and Q are real capacity and demand-charge drivers; capacitor-bank work orders are legitimate. |
| 48 | Per-unit system | **REFRAME** | GRID | Valid normalization but only needed once a real multi-voltage solver exists; later-phase, not Phase 0. |
| 49 | Bus admittance matrix (Y-bus) | **REFRAME** | GRID | Real power-systems construct, but requires utility topology data contractors rarely hold; research bet. |
| 50 | Newton-Raphson load flow | **REFRAME** | GRID | Genuine solver, but full AC load flow is utility-grade; later-phase grid-impact product, not Phase 0. |
| 51 | DC power flow and power transfer distribution factors | **REFRAME** | GRID | Legitimate linearization, but needs utility network model and ISO data; later-phase estimate only. |
| 52 | Symmetrical components (Fortescue transform) | **REFRAME** | GRID | Real fault-analysis math, but meter-data diagnosis claim is unverified; later-phase diagnostic, not Phase 0. |
| 53 | Ferranti effect | **REFRAME** | GRID | Real cable overvoltage physics but rare at 60Hz distribution lengths; niche advisory flag, not core. |
| 54 | Skin effect and skin depth | **KEEP** | SUPPLY | Correct 60Hz and harmonic conductor sizing; usable in busbar and parallel-conductor specs. |
| 55 | Thevenin equivalent circuit | **REFRAME** | GRID | Valid reduction, but utility feeder equivalents aren't contractor-available; instant-answer claim overreaches. |
| 56 | Distributed generation hosting capacity and voltage rise | **REFRAME** | GRID | Real IEEE 1547 gate, but requires feeder models and utility data; later-phase pre-qualification bet. |
| 57 | Newton's third law of motion (actio et reactio) | **REFRAME** | TALENT | Force-pair physics is decorative; keep the real invariant: crew capacity conservation prevents double-booking. |
| 58 | Lagrangian mechanics (Euler-Lagrange equation) | **KILL** | NONE | OPF and VRP are not action-functionals; Euler-Lagrange framing is pure physics cosplay. |
| 59 | Hamiltonian mechanics (Hamilton's canonical equations) | **KILL** | NONE | Crew location and inventory are not canonical conjugates; symplectic state estimation is fabricated. |
| 60 | Noether's theorem (symmetry-conservation correspondence) | **KILL** | NONE | Tariffs are not symmetry-breaking terms; cashflow is not a Noether charge. Textbook misuse. |
| 61 | First law of thermodynamics (energy conservation) | **KEEP** | GRID | Real energy balance across meters, transformers, PV, batteries, EVSE; flags CT mis-set and theft. |
| 62 | Second law of thermodynamics (Clausius inequality) | **REFRAME** | TALENT | Entropy production is metaphor; minimizing idle time, reactive miles, curtailment is a real dispatch objective. |
| 63 | Boltzmann entropy formula | **REFRAME** | TALENT | Log count of feasible assignments is a legitimate uncertainty estimate, but exact counting is intractable; label estimate. |
| 64 | Helmholtz free energy | **KILL** | NONE | Microgrids and batteries are not constant-T,V equilibrium systems; F is the wrong objective. |
| 65 | Gibbs free energy | **REFRAME** | TALENT | Gibbs framing is metaphor; the real decision is option value of holding a crew for higher-value work. |
| 66 | Exergy (availability) | **KILL** | NONE | Comparing feeders, batteries, DR sheds and truck rolls in exergy currency is unsupported overreach. |
| 67 | Carnot efficiency bound | **KEEP** | GRID | Real hard ceiling on heat pumps, CHP, turbines; catches fraudulent COP/efficiency claims in bids. |
| 68 | Onsager reciprocal relations | **KILL** | NONE | Feeder-loss/crew-dispatch reciprocity is fabricated; no physical basis for shared Jacobian. |
| 69 | Jarzynski equality (nonequilibrium work relation) | **KILL** | NONE | Crew staging is not a thermodynamic protocol between equilibrium states; equality misapplied. |
| 70 | Fluctuation-dissipation theorem | **REFRAME** | GRID | Ambient-noise grid modal ID is a real research bet; fleet elasticity from GPS jitter is not. |
| 71 | Landau theory of continuous phase transitions | **REFRAME** | GRID | Voltage collapse is not a continuous phase transition; keep only as analogy for fitted early-warning. |
| 72 | Landauer's principle (thermodynamic cost of bit erasure) | **KILL** | NONE | k_B T ln2 per bit is ~1e-21 J; irrelevant to data-center load, cannot justify edge-first architecture. |
| 73 | Navier-Stokes equations (incompressible) | **KILL** | NONE | NS does not model feeders or cashflow; physics-kernel claim is theatre. |
| 74 | Newtonian fluid | **KILL** | NONE | Crew-throughput shear-rate claim is nonsense; thermal-fluid co-sim unsupported. |
| 75 | Non-Newtonian fluid | **REFRAME** | NERVE | Queue congestion metaphor only; no rheology; label heuristic. |
| 76 | Shear-thinning | **KILL** | NONE | Superlinear throughput claim unsupported; coordination does not shear-thin. |
| 77 | Reynolds number | **REFRAME** | NERVE | Dimensionless congestion heuristic only; no real viscosity; label metaphor. |
| 78 | Power-law fluid | **REFRAME** | NERVE | Empirical power-law fit is heuristic, not fluid rheology; label estimate. |
| 79 | Bingham plastic | **REFRAME** | NERVE | Yield-threshold metaphor fits mobilization triggers; label heuristic, not physics. |
| 80 | Viscosity | **KILL** | NONE | No measurable coordination viscosity; fabricated metric and units. |
| 81 | Turbulence | **REFRAME** | GRID | Surge-variability metaphor; eddy-viscosity cashflow chaos is narrative. |
| 82 | Boundary layer | **REFRAME** | GRID | Boundary-effect metaphor for interconnection/permit edges; label heuristic. |
| 83 | Herschel-Bulkley fluid | **REFRAME** | NERVE | Two-parameter empirical fit only; not fluid law; label estimate. |
| 84 | Navier-Stokes existence and smoothness | **REFRAME** | GRID | Useful caution against overclaiming simulation validity; not a physics kernel. |
| 85 | Reynolds-averaged Navier-Stokes equations | **REFRAME** | NERVE | Mean-field forecasting analogy only; learned closure is not RANS. |
| 86 | Large eddy simulation (Smagorinsky model) | **KILL** | NONE | LES/Smagorinsky for crew eddies is buzzword theatre; no resolved turbulence. |
| 87 | Darcy-Weisbach equation | **REFRAME** | GRID | Pipe head-loss real only for airflow; cashflow mapping is metaphor. |

#### Domain 3 — Pure math & optimization

| # | Item | Verdict | Owner | One-line technical justification |
|---:|---|---|---|---|
| 88 | Riemannian manifold | **KILL** | NONE | Routing is time-dependent graph shortest path; smooth Riemannian manifold is decorative overreach. |
| 89 | Metric tensor g_ij | **REFRAME** | GRID | Reframe as learned edge-cost matrix; literal metric tensor from GPS logs is unjustified. |
| 90 | Geodesic equation | **REFRAME** | GRID | Use time-dependent graph shortest path; geodesic BVP is misapplied continuous metaphor. |
| 91 | Laplace–Beltrami operator | **REFRAME** | GRID | Reframe as graph-Laplacian demand smoothing; continuous Laplace–Beltrami is unnecessary nomenclature. |
| 92 | Ricci curvature | **REFRAME** | GRID | Discrete Ricci curvature is real but speculative here; reframe as graph bottleneck heuristic. |
| 93 | Riemann zeta function | **KILL** | NONE | Euler product is not a ledger-key design; zeta spectral tests are fabricated audit theatre. |
| 94 | Riemann Hypothesis | **KILL** | NONE | RH/GUE is not a scheduling prior; spectral-gap pathology claim is unsupported. |
| 95 | Spectral graph theory | **KEEP** | GRID | Real spectral partitioning/centrality on contractor-job-geography graph; shippable for territory analysis. |
| 96 | Graph Laplacian | **KEEP** | SUPPLY | Correct graph-Laplacian regularization for geographic smoothing; usable in forecasting pipeline. |
| 97 | Cheeger inequality | **REFRAME** | GRID | Cheeger sweep is real sparse-cut heuristic; 'exact/provable' cut overclaims guarantee. |
| 98 | Algebraic connectivity (Fiedler value) | **KEEP** | GRID | Fiedler-vector spectral bisection is standard, shippable for dynamic territory zoning. |
| 99 | Wigner semicircle law | **REFRAME** | NERVE | Random-matrix outlier detection is real; cartel inference is speculative, reframe as anomaly hypothesis. |
| 100 | Marchenko–Pastur law | **KEEP** | TALENT | MP-edge denoising is legitimate for sample covariance; usable for crew performance signals. |
| 101 | Tracy–Widom distribution | **REFRAME** | GRID | TW tail is real for random-matrix edge; calibrated dispatch alerts need validation, later-phase. |
| 102 | Mixed-Integer Linear Programming (MILP) | **KEEP** | NERVE | Real exact optimization for crew dispatch and procurement; shippable with solver limits. |
| 103 | Branch and Bound | **REFRAME** | NERVE | B&B is real, but microsecond city-scale re-dispatch is overclaim; qualify as solver internals. |
| 104 | Linear Programming Duality (Strong Duality Theorem) | **KEEP** | NERVE | Dual shadow prices are real and usable for surge/emergency pricing; keep with LP model. |
| 105 | Complementary Slackness | **KEEP** | NERVE | Complementary slackness correctly identifies binding bottlenecks; usable for pre-booking scarce crews. |
| 106 | Directed Acyclic Graph (DAG) | **KEEP** | NERVE | DAG prerequisite guardrail is sound and directly shippable for work-order sequencing. |
| 107 | Topological Sort (Kahn's Algorithm) | **KEEP** | NERVE | Kahn topological frontier is a real executable worklist; incremental implementation is practical. |
| 108 | Critical Path Method (CPM) | **KEEP** | GRID | CPM critical path is real; map to interconnection/energization scheduling, not whole-city magic. |
| 109 | DAG Shortest Path by Topological Relaxation | **KEEP** | NERVE | Topological shortest path is valid on DAGs; time-dependent routing needs FIFO qualification. |
| 110 | Markov Decision Process (MDP) | **REFRAME** | NERVE | Full-fleet MDP is a research bet; state space and transition model are not shippable. |
| 111 | Bellman Optimality Equation | **REFRAME** | GRID | Bellman equation is real, but city grid-constraint value function is a later-phase research bet. |
| 112 | Bellman–Ford Algorithm | **REFRAME** | NERVE | Bellman-Ford is real; cashflow negative-cycle arbitrage is metaphor, not literal accounting. |
| 113 | Lyapunov Stability (Direct Method) | **REFRAME** | GRID | Lyapunov certification over cyber-physical grid state is research-grade, not Phase-1 shippable. |
| 114 | Contraction Mapping (Banach Fixed-Point Theorem) | **REFRAME** | NERVE | Contraction guarantee is mathematically sound but city-scale MDP convergence remains a research bet. |
| 115 | Value Iteration | **REFRAME** | NERVE | Nightly city-scale value iteration and O(1) table are intractable; treat as research hypothesis. |
| 116 | Policy Iteration | **REFRAME** | NERVE | Policy iteration is real for small MDPs; standing doctrine synthesis needs heavy qualification. |
| 117 | Semi-Markov Decision Process (SMDP) | **REFRAME** | NERVE | SMDP heavy-tailed duration modeling is plausible but research-grade; not a shipping scheduler. |
| 118 | Partially Observable Markov Decision Process (POMDP) | **REFRAME** | GRID | POMDP belief over hidden panel/fault state is a research bet, not deployable sensing. |
| 119 | Hamilton–Jacobi–Bellman (HJB) Equation | **REFRAME** | GRID | HJB control for batteries/EVs is real but later-phase research, not contractor core. |
| 120 | Gittins Index | **KILL** | NONE | Gittins optimality requires independent rested arms; leads/bids violate assumptions—provably optimal claim is false. |
| 121 | Network Calculus (Min-Plus Convolution Service Bound) | **REFRAME** | GRID | Network calculus gives deterministic bounds only with modeled service curves; field-network certificate is research-grade. |
| 212 | Monge-Kantorovich optimal transport problem | **KILL** | NONE | OT couplings split mass; not exact one-to-one dispatch; city-wide global optimality ignores online constraints. |
| 213 | Kantorovich-Rubinstein duality | **REFRAME** | NERVE | W1 dual is valid diagnostic, but real-time single-potential KPI overclaimed; solve offline. |
| 214 | Sinkhorn algorithm (matrix scaling) | **REFRAME** | NERVE | Sinkhorn gives soft couplings; useful batch prior, not exact live dispatch; GPU latency unverified. |
| 215 | Entropic regularization of optimal transport | **REFRAME** | NERVE | Entropic bias is real; temperature controls softness, not a literal fallback-pool generator. |
| 216 | Linear sum assignment problem (Hungarian algorithm) | **KEEP** | NERVE | Exact batch assignment is real and shippable; O(n^3) fine for small batches; constraints need explicit modeling. |
| 217 | Minimum-cost flow problem | **KEEP** | TALENT | Min-cost flow is exact for network-structured crew scheduling; integrality holds; keep model network-scoped. |
| 218 | Wasserstein barycenter | **REFRAME** | GRID | Barycenter can smooth distributions, but not a demand forecast; later-phase aggregation experiment. |
| 219 | Gromov-Wasserstein distance | **REFRAME** | GRID | GW graph alignment is a research bet; no evidence dispatch patterns transfer across cities. |
| 220 | Benamou-Brenier dynamic optimal transport | **REFRAME** | GRID | Fluid-flow demand metaphor; no evidence for pre-positioning; label as visualization, not control. |
| 221 | Unbalanced optimal transport | **KEEP** | NERVE | Unbalanced OT legitimately models unmatched supply/demand; useful overflow diagnostic, not exact dispatch. |

#### Domain 4 — Systems engineering & Rust

| # | Item | Verdict | Owner | One-line technical justification |
|---:|---|---|---|---|
| 122 | rkyv (zero-copy deserialization framework) | **REFRAME** | GRID | Real zero-copy Rust pattern; nanosecond city-map and shared-memory-everything claims need qualification. |
| 123 | Zero-copy deserialization | **KILL** | NONE | 2 GB topology shared in same cache lines to tablet is physically false; zero-copy needs fixed layout. |
| 124 | Lock-free queue (bounded MPMC) | **REFRAME** | GRID | Valid bounded MPMC pattern; 1 ms grid-stability jitter budget and 'never block' are unsupported. |
| 125 | Ring buffer (circular buffer) | **REFRAME** | NERVE | Ring buffer is sound for offline crew buffering; L1 residency and 'exact grid state' replay are overstated. |
| 126 | LMAX Disruptor | **REFRAME** | NERVE | Disruptor is a real event-pipeline pattern; city-scale 100k ticks/sec and zero-GC claims need benchmarking. |
| 127 | Arena allocator (region-based memory management) | **REFRAME** | NERVE | Arena-per-epoch is a sound pattern; 'freed in one instruction' and city-scale graph claims are rhetorical. |
| 128 | Bump allocator | **KEEP** | NERVE | Bump arena for per-tick routing scratch is real, shippable, and avoids malloc contention. |
| 129 | Memory-mapped file (mmap) | **KILL** | NONE | Field tablet cannot share MAP_SHARED physical pages; crash-consistent recovery is not automatic. |
| 130 | Rust ownership and borrowing | **KILL** | NONE | Rust memory safety is not a 480 V switchgear safety case; hardware/standards required. |
| 131 | False sharing | **KEEP** | NERVE | Cache-line padding is correct; 2M-to-40M dispatch claim is an unbenchmarked estimate. |
| 132 | Cache line | **KEEP** | NERVE | Hot-field cache-line packing is valid; 'entire latency budget' is rhetorical overclaim. |
| 133 | Seqlock (sequence lock) | **REFRAME** | GRID | Seqlock is valid for small snapshots; 'never block' fails under writer contention. |
| 134 | Epoch-based reclamation (crossbeam-epoch) | **REFRAME** | NERVE | Epoch reclamation is real; it does not by itself eliminate ABA, and quiescence can delay reclamation. |
| 135 | Hazard pointer | **REFRAME** | NERVE | Hazard pointers are valid reclamation; real-time 64-core job-board claim is unbenchmarked. |
| 136 | io_uring | **REFRAME** | GRID | io_uring is real for batched Linux I/O; 500k grid events/sec and inverter CAN claims are unsupported. |
| 137 | ABA problem | **KEEP** | NERVE | Generation-tagged slots are correct ABA mitigation; 16-bit wrap means 'never' is overstated. |
| 138 | AVX-512 (Advanced Vector Extensions 512-bit SIMD) | **REFRAME** | GRID | AVX-512 is real but 16-lane load-flow and sub-ms bid pricing are unbenchmarked; later optimization. |
| 139 | ARM SVE / NEON (Scalable Vector Extension and Advanced SIMD) | **KILL** | NONE | SVE binary cannot run on NEON-only field SoCs; 128/256-bit claim conflates ISAs. |
| 140 | eBPF (extended Berkeley Packet Filter) | **KILL** | NONE | eBPF cannot sense GPS drift, CAN traffic, or diesel burn without kernel drivers; fabricated telemetry. |
| 141 | XDP (eXpress Data Path) | **REFRAME** | GRID | Real line-rate filtering, but utility telemetry flood defense is later-phase GRID, not Phase 0-1. |
| 142 | DPDK (Data Plane Development Kit) | **REFRAME** | GRID | Real high-throughput dataplane, but depot aggregator ingestion is later-phase utility infrastructure, not Phase 0-1. |
| 143 | VFIO / IOMMU-mediated device passthrough (kernel bypass) | **KILL** | NONE | Real passthrough tech, but grid-edge actuation certification is unsupported overreach for a contractor OS. |
| 144 | NUMA (Non-Uniform Memory Access) | **REFRAME** | TALENT | Real perf tuning, but NUMA pinning is later-phase deployment detail, not Phase 0-1. |
| 145 | Transparent Huge Pages / hugetlbfs | **REFRAME** | TALENT | Real TLB optimization, but 1GiB hugepages are later-phase tuning, not Phase 0-1. |
| 146 | Hardware performance counters via perf_event_open(2) | **REFRAME** | TALENT | Real PMU telemetry, but continuous microarchitectural sampling is later-phase observability, not Phase 0-1. |
| 147 | Roofline model | **REFRAME** | GRID | Valid performance model, but city-scale forecast kernels are later-phase; not contractor Phase 0-1. |
| 148 | simdjson (SIMD-accelerated JSON parsing) | **REFRAME** | GRID | Real SIMD parser, but utility AMI ingestion is later-phase GRID work, not Phase 0-1. |
| 149 | Multi-Version Concurrency Control (MVCC) / Snapshot Isolation | **KEEP** | NERVE | Directly usable for consistent multi-party job, permit, timecard, invoice reads; ship in Phase 0-1. |
| 150 | Hierarchical Navigable Small World (HNSW) graph index | **REFRAME** | TALENT | Real ANN index, but microsecond semantic matching across all objects is later-phase; label as estimate. |
| 151 | WebAssembly (Wasm) linear-memory sandbox invariant | **KEEP** | NERVE | Wasm sandbox is real for portable pricing/NEC rule modules; drop 'no re-certification' overclaim. |
| 152 | Model Context Protocol (MCP) capability-negotiated tool calling | **KEEP** | NERVE | MCP typed tool calling is real and directly usable for permit/contractor/utility integrations; ship as orchestration layer. |
| 153 | Conflict-free Replicated Data Type (CRDT) join-semilattice merge | **KEEP** | NERVE | CRDT merge is real and directly solves offline field sync for job status, markup, materials, photos. |
| 154 | Write-Ahead Log (WAL) and the ARIES recovery protocol | **KEEP** | NERVE | WAL/fsync durability is real and directly supports auditable dispatch, timecard, change-order, invoice records. |
| 155 | Log-Structured Merge-tree (LSM-tree) write amplification | **REFRAME** | GRID | Real LSM ingest, but utility telemetry/demand-response is later-phase GRID, not Phase 0-1. |
| 156 | Capability-based security with monotonic attenuation | **KEEP** | NERVE | Capability attenuation is real and directly usable for scoped subcontractor/invoice access and agent permissions. |
| 157 | Approximate nearest-neighbor vector index and recall@k | **REFRAME** | NERVE | Real ANN/recall tradeoff, but photo-to-exact-code/rebate retrieval is later-phase; label as hypothesis. |
| 194 | Serializable Snapshot Isolation (SSI) dangerous-structure detection | **KEEP** | NERVE | SSI is real and directly prevents write-skew double-booking between dispatch and cashflow transactions. |
| 195 | Epoch-Based Reclamation (EBR) | **REFRAME** | GRID | Real lock-free reclamation, but crossbeam-epoch graph internals are later-phase implementation detail. |
| 196 | DiskANN / Vamana single-layer disk-resident graph index | **REFRAME** | TALENT | Real disk ANN, but 10M-vector per-city dispatch is later-phase scale; not Phase 0-1. |
| 197 | ACORN predicate-agnostic filtered ANN search | **REFRAME** | TALENT | Real filtered ANN, but predicate-aware vector search is later-phase; not needed for Phase 0-1 dispatch. |
| 198 | Product Quantization (PQ) with asymmetric distance computation | **REFRAME** | TALENT | Real quantization tradeoff, but 1536-dim embedding compression is later-phase; label as estimate. |
| 199 | WebAssembly Component Model with WIT interface types and the Canonical ABI | **KEEP** | NERVE | WIT-typed Wasm components are real and directly usable for capability-scoped contractor integrations. |
| 200 | Per-request isolate multi-tenancy at the edge (V8 isolate execution model) | **KEEP** | NERVE | V8 isolates are real for tenant isolation; qualify cold-start claim, but usable for webhook/edge functions. |
| 201 | MCP Streamable HTTP transport with session resumability | **KEEP** | NERVE | Streamable HTTP MCP is real and directly usable for resumable agent tool calls to dispatch/cashflow. |
| 232 | io_uring registered buffers (fixed buffers) | **REFRAME** | NERVE | Real zero-copy I/O optimization, but io_uring fixed buffers are later-phase perf tuning. |
| 233 | AF_XDP (XDP socket, zero-copy) | **REFRAME** | TALENT | Real zero-copy packet path, but userspace GPS telemetry termination is later-phase overkill. |
| 234 | sched_ext (BPF extensible scheduler class, SCX) | **REFRAME** | NERVE | Real BPF scheduler, but custom sched_ext policy is later-phase latency tuning, not Phase 0-1. |
| 235 | BPF CO-RE (Compile Once – Run Everywhere) with BTF | **REFRAME** | NERVE | Real CO-RE portability, but kernel telemetry probes are later-phase observability, not Phase 0-1. |
| 236 | Intel AMX (Advanced Matrix Extensions, TMUL) | **REFRAME** | SUPPLY | Real AMX tile math, but on-CPU demand/elasticity scoring is later-phase and hardware-specific. |
| 237 | RISC-V Vector Extension (RVV 1.0) | **REFRAME** | GRID | Real RVV portability, but RISC-V edge appliance support is later-phase hardware bet. |

#### Domain 5 — World models & multi-agent ML

| # | Item | Verdict | Owner | One-line technical justification |
|---:|---|---|---|---|
| 158 | Joint Embedding Predictive Architecture (JEPA) | **REFRAME** | GRID | Real SSL idea, but cross-domain latent prediction of feeder stress and cashflow is an unproven research bet. |
| 159 | Image Joint Embedding Predictive Architecture (I-JEPA) | **REFRAME** | GRID | Masked-latent imputation of grid topology is a research bet; no evidence it beats simpler imputation. |
| 160 | Video Joint Embedding Predictive Architecture (V-JEPA) | **REFRAME** | GRID | Treating SCADA/GPS streams as video is a metaphor; anticipatory dispatch needs validated forecasting, not V-JEPA. |
| 161 | Energy-Based Model (EBM) | **REFRAME** | NERVE | Partition function intractable; only usable via NCE contrastive scoring, later-phase research. |
| 162 | Graph Neural Network (GNN) | **KEEP** | GRID | City-as-graph of buses, feeders, crews is real and shippable for topology-aware risk propagation. |
| 163 | Message Passing Neural Network (MPNN) | **KEEP** | GRID | MPNN is the correct formal substrate for relational dispatch feasibility over grid and work-order graphs. |
| 164 | Graph Attention Network (GAT) | **KEEP** | GRID | Learned anisotropic neighbor weights are a legitimate, shippable prioritization mechanism over grid topology. |
| 165 | Physics-Informed Neural Network (PINN) | **REFRAME** | GRID | PINNs for power flow are slow and research-grade; keep physics constraints, drop the PINN framing. |
| 166 | Power Grid AC Power Flow | **KEEP** | GRID | Genuine physics; directly usable to gate EV charger and feeder-upgrade job feasibility per block. |
| 167 | Temporal Knowledge Graph Completion (RE-NET autoregressive event inference) | **REFRAME** | GRID | Time-stamped fact store is sound; RE-NET autoregressive completion is a research bet, not production. |
| 168 | Temporal Graph Network (TGN) node memory and message passing | **REFRAME** | GRID | Live per-node memory is a later-phase research bet; streaming state can ship without TGN machinery. |
| 169 | Regularized Evolution (aging evolutionary algorithm) | **REFRAME** | NERVE | Oldest-first eviction is a real search trick, but 'genomes die automatically' overstates live-data fitness. |
| 170 | DSPy declarative prompt compilation | **KEEP** | NERVE | Declarative signatures compiled against win-rate and margin metrics are shippable and auditable. |
| 171 | OPRO — Large Language Models as Optimizers | **REFRAME** | NERVE | Real method, but margin-per-truck-hour reward is sparse and noisy; offline prompt search only. |
| 172 | Markov Decision Process and Bellman optimality equation | **REFRAME** | NERVE | Duplicate of #110; keep one MDP framing as a Phase-2 research bet only. |
| 202 | TComplEx — Temporal Knowledge Graph Completion via Complex Tensor Decomposition | **REFRAME** | NERVE | Complex tensor factorization is research-grade; time-indexed fact store is the usable part. |
| 203 | MAP-Elites — Multi-dimensional Archive of Phenotypic Elites (Quality-Diversity) | **REFRAME** | NERVE | Quality-diversity archive over city/urgency/season regimes is a plausible later-phase research bet. |
| 204 | APE — Automatic Prompt Engineer | **KEEP** | NERVE | Propose-score-promote prompt search against logged win/loss is real and shippable now. |
| 205 | GRPO — Group Relative Policy Optimization | **REFRAME** | NERVE | Needs many samples per prompt; live cashflow reward too sparse for production policy updates. |
| 206 | LinUCB — Linear Upper Confidence Bound Contextual Bandit | **KEEP** | NERVE | Closed-form contextual bandit is the production workhorse for dispatch and lead routing. |
| 207 | CQL — Conservative Q-Learning for Offline RL | **REFRAME** | NERVE | Offline RL is a research bet; 'guaranteed floor' claim is unsupported by the cited method. |
| 208 | Reward Hacking — Hackability of a Proxy Reward | **KEEP** | NERVE | Formal hackability audit before promoting learned policies is a genuine, shippable guardrail. |
| 209 | PUCT — Predictor + Upper Confidence bounds applied to Trees (AlphaZero MCTS) | **REFRAME** | NERVE | Requires learned policy plus reliable simulator; single-job dispatch tree is overkill for Phase 1. |
| 210 | VCG Mechanism — Vickrey–Clarke–Groves Payment Rule | **REFRAME** | NERVE | Real mechanism design, but 'audit-proof' overstates; truthful bidding assumptions fail in contractor markets. |
| 211 | Expert Choice Routing — Top-k Token Selection per Expert | **REFRAME** | NERVE | Real MoE technique, but 'specialist models claim jobs' is metaphor, not literal token routing. |
| 222 | Masked Autoencoder (MAE) | **REFRAME** | GRID | Asymmetric visible-only encoder is a reference pattern; '3-4x FLOPs' and full-city reconstruction unsupported. |
| 223 | Bootstrap Your Own Latent (BYOL) | **REFRAME** | NERVE | Stop-gradient EMA is real, but single-GPU contractor embeddings from unsorted tickets is a research bet. |
| 224 | Barlow Twins redundancy-reduction objective | **REFRAME** | NERVE | Anti-collapse term is a legitimate reference pattern; not a Phase-1 dispatch requirement. |
| 225 | VICReg (Variance-Invariance-Covariance Regularization) | **REFRAME** | NERVE | Batch-size-agnostic regularization is real; edge-hardware per-truck-roll training claim is speculative. |
| 226 | Predictive coding (hierarchical prediction-error minimization) | **REFRAME** | NERVE | Neuroscience metaphor for top-down prediction; bandwidth-reduction claim is unsupported narrative. |
| 227 | Noise-Contrastive Estimation (NCE) | **REFRAME** | NERVE | Legitimate escape from partition function, but learned energy over dispatch tuples is a research bet. |
| 228 | Denoising score matching | **REFRAME** | GRID | Generative prior over demand fields is a later-phase research bet; no shippable Phase-1 use. |
| 229 | GraphSAGE inductive neighborhood-sampling aggregation | **KEEP** | GRID | Inductive fixed-size neighbor sampling lets new feeders and territories score without retraining. |
| 230 | Physics-informed neural network for the swing equation | **KILL** | NONE | Swing equation is transmission rotor dynamics; irrelevant to contractor dispatch, literal physics misuse. |
| 231 | PowerModels.jl AC optimal power flow formulation | **KEEP** | GRID | Real open-source AC OPF oracle; usable to validate feeder congestion and job feasibility. |
| 258 | Doubly Robust Off-Policy Estimator (Contextual Bandit) | **KEEP** | SUPPLY | Standard DR off-policy evaluation is valid with logged propensities; requires overlap and reward model. |
| 259 | Inverse Propensity Scoring (IPS) Estimator | **KEEP** | SUPPLY | IPS is valid baseline but high variance; only with logged propensities and overlap. |
| 260 | LinUCB Contextual Bandit Action Rule | **KEEP** | SUPPLY | Merge duplicate of #206 (LinUCB) into one bandit module; log propensities and guardrails. |
| 261 | Thompson Sampling (Posterior Sampling Bandit) | **KEEP** | SUPPLY | Thompson sampling is valid Bayesian exploration for pricing; requires calibrated priors and guardrails. |
| 262 | UCB1 Upper Confidence Bound Rule | **REFRAME** | SUPPLY | UCB1 is a simple stationary baseline; nonstationary market limits use; keep as fallback. |
| 263 | Counterfactual Risk Minimization (CRML) | **KEEP** | SUPPLY | CRML is a valid IPS variance-penalized objective; needs propensity logging and overlap checks. |
| 264 | Doubly Robust Off-Policy Value Evaluation for MDPs | **REFRAME** | SUPPLY | Multi-step DR needs sequential propensities and Markov assumptions; later-phase evaluation, not Stage-1. |
| 265 | Conservative Q-Learning (CQL) | **REFRAME** | SUPPLY | Duplicate of #207; one CQL entry, later-phase research only, no live pricing. |
| 266 | EXP3 Exponential-Weight Adversarial Bandit | **REFRAME** | SUPPLY | EXP3 handles adversarial/nonstationary arms but high variance; use as fallback, not primary. |

#### Domain 6 — External telemetry signals

| # | Item | Verdict | Owner | One-line technical justification |
|---:|---|---|---|---|
| 173 | OpenStreetMap power=* tagging schema (power=line, power=substation, power=transformer, power=tower, power=pole, power=plant, power=cable) | **KEEP** | GRID | OSM power tags give real feeder/substation geometry; usable as zero-cost grid asset layer, not authoritative. |
| 174 | Overpass API (Overpass QL) | **KEEP** | GRID | Overpass QL is real spatial query engine; ship as ingestion primitive, but OSM completeness varies. |
| 175 | NASA Black Marble VNP46A2 (BRDF-corrected daily nighttime lights) | **REFRAME** | GRID | Real daily nighttime-lights product; use as coarse activity proxy, not load/outage/BTM sensing. |
| 176 | VIIRS Day/Night Band (DNB) in-band radiance | **KILL** | NONE | DNB cannot verify individual installed lighting or restoration; 500m daily pixels, not job-level sensing. |
| 177 | Municipal building permit open-data feed (Socrata/ArcGIS Open Data permit API) | **KEEP** | NERVE | Permit feeds are real structured leads with address/valuation; ship as lead ingestion. |
| 178 | Cadastral parcel fabric (ArcGIS Parcel Fabric / FGDC cadastral data) | **KEEP** | GRID | Parcel fabric is authoritative land geometry; usable as address/parcel key for dispatch and siting. |
| 179 | County property registry / assessor-recorder data (Regrid nationwide parcel normalization) | **KEEP** | NERVE | Ownership and sale-date data are real outreach triggers; use for CRM timing, not title/financing claims. |
| 180 | COMEX Copper Futures (ticker HG, 25,000 lb Grade 1 electrolytic copper cathode) | **KEEP** | SUPPLY | HG=F is real live copper benchmark; use for material repricing and bid escalation. |
| 181 | CME Daily Degree Days (HDD/CDD) Futures — exchange-listed weather derivatives | **REFRAME** | SUPPLY | Real weather-derivative prices; use as optional risk signal, not load forecast or contractor hedge. |
| 182 | Heating Degree Day (HDD) | **KEEP** | GRID | HDD is standard heating-load proxy; usable for seasonal demand forecasting and crew pre-positioning. |
| 183 | Cooling Degree Day (CDD) | **KEEP** | GRID | CDD is standard cooling-load proxy; usable for summer peak/crew pre-positioning, not per-transformer thermal history. |
| 184 | National Weather Service API (api.weather.gov) — gridpoint forecast and observation service | **KEEP** | GRID | NWS API is keyless real forecast/alerts; ship for weather-triggered work orders and surge rules. |
| 185 | EIA-930 Hourly Electric Grid Monitor — balancing-authority load curve | **REFRAME** | GRID | Real BA load data; use as regional context, not proof of contractor-attributed BTM electrification. |
| 186 | gridstatus — unified Python client for ISO/RTO and balancing-authority grid data | **KEEP** | GRID | gridstatus is real normalized ISO/RTO client; usable for LMP/load telemetry, not contractor scheduling magic. |
| 187 | NREL National Solar Radiation Database (NSRDB) and Typical Meteorological Year (TMY3/EPW) weather files | **KEEP** | GRID | NSRDB/TMY3 are real irradiance/weather datasets; usable for PV/storage sizing and cashflow modeling. |
| 188 | Registered Apprenticeship Partners Information Database System (RAPIDS) — DOL apprenticeship registry | **KEEP** | TALENT | RAPIDS is authoritative apprenticeship registry; usable for compliance and ratio enforcement. |
| 189 | Inflation Reduction Act prevailing wage and registered apprenticeship requirement (26 U.S.C. §45(b)(7) / §48(b)) | **KEEP** | TALENT | IRA 12%/15% apprentice-hour and prevailing-wage rules are real; encode as compliance constraints. |
| 190 | Integrated Postsecondary Education Data System (IPEDS) — NCES trade school and program registry | **KEEP** | TALENT | IPEDS CIP 46.0302 completions are real supply data; usable for metro journeyman pipeline forecasting. |
| 191 | BLS Occupational Employment and Wage Statistics (OEWS) — SOC 47-2111 Electricians | **KEEP** | TALENT | OEWS wage bands are real federal baseline; usable for loaded labor rates and prevailing-wage defense. |
| 192 | BLS Public Data API v2 and JOLTS (Job Openings and Labor Turnover Survey) | **KEEP** | TALENT | JOLTS NAICS 23821 data are real; usable as labor-tightness indicator for retention, not automatic lock-up. |
| 193 | Distribution and large power transformer lead time (Little's Law queue formulation) | **KEEP** | SUPPLY | Transformer lead times are real constraints; track orders against milestones, but Little's Law is only a queue model. |
| 248 | Overture Maps Foundation open geospatial data (buildings, places, transportation themes in GeoParquet) | **KEEP** | GRID | Overture GeoParquet buildings/places are real open base map; usable for geocoding and rooftop resolution. |
| 249 | Microsoft Building Footprints (USBuildingFootprints) — computer-generated national footprint polygons | **KEEP** | NERVE | Real footprint polygons; usable for rooftop sizing and new-construction lead detection, with ODbL attribution. |
| 250 | OpenInfraMap — rendered open infrastructure map derived from OpenStreetMap power, telecom and petroleum layers | **REFRAME** | GRID | Real OSM-derived renderer; use as visualization/UX layer, not authoritative topology. |
| 251 | ohsome API — OpenStreetMap history analytics and feature-evolution queries | **KEEP** | GRID | ohsome is real OSM history API; usable for change detection and coverage freshness, not parcel-vendor replacement. |
| 252 | VIIRS Nightfire (VNF) — satellite pyrometry for combustion sources and gas flares | **REFRAME** | GRID | Real flare/combustion detection; use as coarse industrial-activity proxy, not reliable dispatch demand model. |
| 253 | New World Atlas of Artificial Night Sky Brightness (Falchi et al. 2016) — global skyglow model | **REFRAME** | MEDIA | Real skyglow model; use as coarse urban-intensity proxy for marketing, not liability measurement. |
| 254 | U.S. Census Bureau Building Permits Survey (BPS) — place-level monthly permit counts and valuation | **KEEP** | NERVE | Census BPS is real monthly permit/valuation data; usable for jurisdiction permit-volume forecasting. |
| 255 | HM Land Registry INSPIRE Index Polygons — open freehold/leasehold title extent polygons | **REFRAME** | GRID | Real UK parcel polygons; relevant only for UK expansion, not US Phase-1. |
| 256 | National Zoning Atlas — harmonized municipal zoning district digitization | **KEEP** | NERVE | Real harmonized zoning data; usable as permit/legality filter where coverage exists, not universal. |
| 257 | SpatioTemporal Asset Catalog (STAC) specification — STAC Item, Collection and API | **REFRAME** | GRID | STAC is real metadata standard; use for imagery discovery, but Sentinel-2 cannot verify roof-level damage. |
| 267 | LME Copper 3-Month Official Settlement Price | **KEEP** | SUPPLY | LME 3-month settlement is real global copper benchmark; usable for BOM repricing. |
| 268 | COMEX HG Copper Futures Contract (25,000 lb) | **KEEP** | SUPPLY | Merge duplicate of #180 (COMEX HG) into one copper feed. |
| 269 | LME Cash-to-3-Month Spread (Backwardation) | **KEEP** | SUPPLY | LME backwardation is real physical-tightness signal; usable for procurement timing, not guaranteed squeeze prediction. |
| 270 | Cost-of-Carry Futures Pricing Equation | **REFRAME** | SUPPLY | Cost-of-carry is real futures math; use as analytical model, convenience yield is unobservable estimate. |
| 271 | Treatment and Refining Charges (TC/RC) Benchmark | **REFRAME** | SUPPLY | Real smelter fee benchmark; use as copper-supply signal, not direct transformer lead-time predictor. |
| 272 | Copper Cathode Premium (CIF Shanghai / Bonded) | **KEEP** | SUPPLY | Real regional cathode premium; usable for landed-cost checks on imported copper/transformer BOM. |
| 273 | Minimum-Variance Hedge Ratio | **REFRAME** | SUPPLY | Real minimum-variance hedge math; useful only if contractors actually hedge, otherwise analytical estimate. |
| 274 | CME Clearing Variation Margin | **REFRAME** | SUPPLY | Real variation-margin mechanics; relevant only to hedged positions, not core dispatch. |
| 275 | LME Warrant and Cancelled Warrant Ratio | **KEEP** | SUPPLY | LME cancelled-warrant ratio is real inventory-drain signal; usable for buy-ahead timing. |
| 276 | Transformer Copper Intensity (kg Cu / MVA) | **KEEP** | SUPPLY | Copper intensity is real BOM parameter; use as estimate with design-specific ranges, not exact quote. |

### 2.3 Stage 2 — Core stack manifest disposition (35/35)

| Repo | Verdict | Owner | One-line justification |
|---|---|---|---|
| `openinframap/openinframap` | **REFRAME** | GRID | Data comes from OSM extract/Overpass; self-host map style only, no live API claim. |
| `open-energy-transition/MapYourGrid` | **KILL** | NONE | Campaign website linking OSM tools, not a solver or data service. |
| `PyPSA/PyPSA` | **KEEP** | GRID | MIT power-system optimization; Phase-1 feeder/microgrid capacity planning. |
| `e2nIEE/pandapower` | **KEEP** | GRID | BSD-3 load-flow and short-circuit engine for distribution feeder checks. |
| `CesiumGS/cesium` | **REFRAME** | GRID | Optional photoreal 3D adapter only; token/terms gated, no Phase-0 placeholder UI. |
| `gosom/google-maps-scraper` | **KEEP** | NERVE | MIT MCP/REST lead sourcing; public-data-only policy and ToS review required. |
| `firecrawl/firecrawl-mcp-server` | **REFRAME** | NERVE | MIT server but AGPL core and paid cloud key; self-host parity unverified. |
| `spider-rs/spider` | **KEEP** | NERVE | MIT Rust crawler with MCP server; self-hosted permit and directory scraping. |
| `speedyapply/JobSpy` | **KEEP** | TALENT | MIT aggregator for public job boards with MCP wrapper; only TALENT supply source. |
| `gocolly/colly` | **REFRAME** | NERVE | Solid Go crawler library but no MCP and duplicates spider; fallback only. |
| `GrafeoDB/grafeo` | **REFRAME** | NERVE | Promising graph+vector engine but young (896 stars); servers separate; revisit after Phase 1. |
| `bhensley5/overgraph` | **KILL** | NONE | Unbenchmarked sub-microsecond claim, 67 stars, no server; use SQLite/Postgres, petgraph, LanceDB. |
| `petgraph/petgraph` | **KEEP** | GRID | Battle-tested Rust graph library for dispatch and dependency logic; no vector needed. |
| `lancedb/lancedb` | **KEEP** | NERVE | Phase-1 embedded vector retrieval; sqlite-vec is acceptable for lighter Phase-0-1 use. |
| `duckdb/duckdb-spatial` | **REFRAME** | GRID | README marks work-in-progress; C not Rust; local analytics only when stable. |
| `paperclipai/paperclip` | **KEEP** | NERVE | MIT self-hosted control plane: durable tasks, approvals, budget authority, audit. |
| `NousResearch/hermes-agent` | **REFRAME** | NERVE | Not the Phase 0-1 runtime (D1): Hermes is a thin voice gateway on LiveKit/ElevenLabs. |
| `agentgateway/agentgateway` | **KEEP** | NERVE | Apache-2.0 Rust MCP/A2A proxy governs agent-to-tool traffic; no published benchmarks yet. |
| `windmill-labs/windmill` | **REFRAME** | NERVE | Mixed Apache/AGPL/proprietary stack and unbenchmarked; legal review before any use. |
| `microsoft/playwright-mcp` | **KEEP** | NERVE | Apache-2.0 MCP browser runner for vendor portals and permit sites; sandboxing must be configured. |
| `livekit/agents` | **KEEP** | NERVE | Apache-2.0 Python voice pipeline with native MCP tools; sub-200ms target still unverified. |
| `pipecat-ai/pipecat` | **REFRAME** | NERVE | Strong BSD voice framework but duplicates livekit/agents and MCP support unevidenced. |
| `livekit/livekit` | **KEEP** | NERVE | Apache-2.0 Go WebRTC SFU with REST/WebSocket APIs; self-hosted media backbone for calls. |
| `webrtc-rs/webrtc` | **REFRAME** | NERVE | Library only, no SIP/PSTN or MCP; duplicates LiveKit and demands Rust signaling work. |
| `elevenlabs/elevenlabs-python` | **KEEP** | NERVE | Controller override: Phase-0 TTS via hosted API with hard budget cap; Kokoro is the fallback. |
| `gitroomhq/postiz-app` | **REFRAME** | MEDIA | AGPL network copyleft; legal sign-off required before hosted use. |
| `ethanplusai/sellbird` | **REFRAME** | MEDIA | AGPL, no REST/MCP; human-approval send flow only after deliverability/legal review. |
| `twentyhq/twenty` | **REFRAME** | NERVE | AGPL plus commercial-license files; legal review and API verification required. |
| `mautic/mautic` | **REFRAME** | MEDIA | GPL-3.0 PHP/MySQL overhead; no MCP or deliverability tooling; later option. |
| `reacherhq/check-if-email-exists` | **KEEP** | NERVE | MIT Rust HTTP backend verifies leads without sending mail; port 25 egress required. |
| `reinterpretcat/vrp` | **KEEP** | NERVE | Rust rich-VRP solver for crew routing; needs a thin wrapper service. |
| `Project-OSRM/osrm-backend` | **KEEP** | NERVE | Self-hosted OSM routing REST; replaces paid ETA APIs for crew travel-time. |
| `chromedp/chromedp` | **REFRAME** | SUPPLY | Go CDP library only, no MCP; duplicates playwright-mcp for supplier portal price checks. |
| `iamvishnusankar/next-sitemap` | **REFRAME** | MEDIA | Build-time sitemap only, Next.js-specific, slow cadence; minor SEO plumbing. |
| `bigcapitalhq/bigcapital` | **REFRAME** | SUPPLY | AGPL app with no documented API; invoicing/margin integration unverified. |

**Controller core picks for Phase 0–1 (not the same as all KEEPs):**
`paperclipai/paperclip`, `livekit/livekit`, `livekit/agents`, `elevenlabs/elevenlabs-python` (override KEEP, Phase 0), `fast` local fallback `hexgrad/kokoro` + `SYSTRAN/faster-whisper`, `PyPSA/PyPSA`, `e2nIEE/pandapower`, `gridstatus/gridstatus`, `OvertureMaps/overturemaps-py`, `microsoft/GlobalMLBuildingFootprints`, `openinframap/openinframap` (OSM extract/style only), `gosom/google-maps-scraper`, `spider-rs/spider`, `microsoft/playwright-mcp`, `reinterpretcat/vrp`, `Project-OSRM/osrm-backend`, `petgraph/petgraph`, `lancedb/lancedb` (or `sqlite-vec`), `reacherhq/check-if-email-exists`, `agentgateway/agentgateway`, `tbxark/mcp-proxy`.

**Explicit non-runtime / rejected:** `NousResearch/hermes-agent` is not the Phase 0–1 runtime; `bhensley5/overgraph` is KILL as core (unbenchmarked sub-µs claim); `open-energy-transition/MapYourGrid` is KILL (campaign site); AGPL-heavy apps (`twenty`, `postiz`, `sellbird`, `windmill`) are REFRAME pending legal review.

### 2.3.1 Stage 2 — Expanded discovery and registry items (63)

| Item | Verdict | Owner | One-line justification |
|---|---|---|---|
| `drolbr/Overpass-API` | **REFRAME** | GRID | AGPL self-hosted OSM query engine; use public Overpass API first, self-host later. |
| `PowerGridModel/power-grid-model` | **KEEP** | GRID | Real MPL-2.0 load-flow, short-circuit and state-estimation engine for distribution grids. |
| `gridstatus/gridstatus` | **KEEP** | GRID | BSD-3 ISO/RTO load, price and outage client with documented MCP server. |
| `microsoft/GlobalMLBuildingFootprints` | **KEEP** | GRID | Open CDLA building footprints; direct site/rooftop asset mapping input. |
| `3dcitydb/3dcitydb` | **REFRAME** | GRID | Heavy CityGML 3D store; unnecessary for Phase 0-1 asset mapping. |
| `OvertureMaps/overturemaps-py` | **KEEP** | GRID | MIT DuckDB CLI over Overture buildings, roads and places on S3. |
| `osm2pgsql-dev/osm2pgsql` | **REFRAME** | GRID | GPL-2.0 offline OSM loader; Overture/Overpass covers Phase 0-1 needs. |
| `electricitymaps/electricitymaps-contrib` | **REFRAME** | GRID | AGPL parser collection; reference pattern for grid feeds, not core dependency. |
| `apify/apify-mcp-server` | **REFRAME** | NERVE | Hosted MCP but compute runs on paid Apify cloud; cost unverified. |
| `tavily-ai/tavily-mcp` | **REFRAME** | NERVE | Requires paid Tavily key; free tier unverified, not zero-cost. |
| `PuerkitoBio/goquery` | **KEEP** | NERVE | Mature BSD-3 Go HTML parser for contact and listing extraction. |
| `cheeriojs/cheerio` | **KEEP** | NERVE | MIT TypeScript HTML parser; reliable email/phone/address extraction after fetch. |
| `apify/crawlee` | **REFRAME** | NERVE | Crawler library; README markets bot evasion; public-data-only policy required. |
| `qdrant/qdrant` | **REFRAME** | NERVE | Server/cloud-oriented vector DB; sqlite-vec simpler for Phase 0-1. |
| `asg017/sqlite-vec` | **KEEP** | NERVE | Embedded SQLite vector search, Apache-2.0; pre-v1 API churn is the caveat. |
| `oxigraph/oxigraph` | **REFRAME** | GRID | Embedded SPARQL/RDF store; niche versus property-graph for grid topology. |
| `geoarrow/geoarrow-rs` | **REFRAME** | GRID | Geometry kernel library only; needs wrapper, no direct product surface. |
| `unum-cloud/USearch` | **REFRAME** | NERVE | Broad performance claims unverified; benchmark before adopting over sqlite-vec. |
| `temporalio/temporal` | **REFRAME** | NERVE | Durable Go workflow service, no native MCP; heavier than trigger.dev for Phase 0-1. |
| `triggerdotdev/trigger.dev` | **REFRAME** | NERVE | Duplicates Paperclip durable orchestration; revisit only if Paperclip lacks durable retries. |
| `ChromeDevTools/chrome-devtools-mcp` | **REFRAME** | NERVE | Dev debugging tool over CDP; useful for QA, not core ops. |
| `superradcompany/microsandbox` | **REFRAME** | NERVE | MicroVM sandbox for untrusted agent code; later-phase hardening bet. |
| `tbxark/mcp-proxy` | **KEEP** | NERVE | Tiny MIT local MCP aggregator; agentgateway is the production proxy later. |
| `browser-use/browser-use` | **KILL** | NONE | README markets stealth/bot-wall evasion; do not adopt for ANVIL. |
| `browserbase/stagehand` | **REFRAME** | NERVE | Browser-agent SDK with optional paid Browserbase cloud; evaluate against Playwright MCP. |
| `elevenlabs/elevenlabs-mcp` | **REFRAME** | NERVE | README marks server deprecated in favor of hosted MCP; avoid new dependency. |
| `elevenlabs/elevenlabs-js` | **KEEP** | NERVE | Official MIT JS SDK for ElevenLabs TTS in the Phase-0 demo; hosted usage is metered. |
| `hexgrad/kokoro` | **KEEP** | NERVE | Apache-2.0 local 82M TTS engine; no per-call cloud cost. |
| `SYSTRAN/faster-whisper` | **KEEP** | NERVE | MIT self-hosted CTranslate2 ASR; 4x speedup claim is hardware-dependent. |
| `ggml-org/whisper.cpp` | **REFRAME** | NERVE | Edge/offline Whisper; duplicate of faster-whisper for server-side use. |
| `huggingface/speech-to-speech` | **REFRAME** | NERVE | Open speech-to-speech pipeline; low-latency claim unquantified, needs benchmarking. |
| `kyutai-labs/moshi` | **REFRAME** | NERVE | Full-duplex speech research stack; promising but not production-proven. |
| `drachtio/drachtio-server` | **REFRAME** | NERVE | SIP server infra; only needed if owning telephony stack later. |
| `streamcoreai/streamcore-server` | **REFRAME** | NERVE | Sub-200ms claim unverified; benchmark before any latency-dependent commitment. |
| `knadh/listmonk` | **KEEP** | MEDIA | Single-binary newsletter manager with REST API; AGPL fine for internal self-hosting. |
| `postalserver/postal` | **REFRAME** | MEDIA | Ruby SMTP delivery platform; extra stack burden versus managed sending. |
| `useplunk/plunk` | **REFRAME** | MEDIA | AGPL email platform; cloud pricing cited, self-host value unclear. |
| `TryGhost/Ghost` | **REFRAME** | MEDIA | Full publishing platform; heavier than needed for contractor content funnel. |
| `payloadcms/payload` | **KEEP** | MEDIA | MIT headless CMS with REST/GraphQL/local API; approval flows need custom roles. |
| `reviewdog/reviewdog` | **KILL** | NONE | Code-review comment automation, not editorial or reputation workflow. |
| `attainmentlabs/meta-ads-cli` | **REFRAME** | MEDIA | Early-stage 39-star wrapper; only verified ads automation, watch maturity. |
| `AfterShip/email-verifier` | **KEEP** | MEDIA | MIT Go email verification without sending; protects outbound deliverability. |
| `valhalla/valhalla` | **KEEP** | GRID | MIT OSM routing engine with HTTP API and Docker; crew travel-time base. |
| `VROOM-Project/vroom` | **KEEP** | GRID | BSD-2 VRP solver; milliseconds claim unbenchmarked, HTTP API is separate. |
| `PyVRP/PyVRP` | **KEEP** | GRID | MIT Python VRP with time windows and multi-depot; library-only but solid. |
| `gorilla/feeds` | **KILL** | NONE | RSS/Atom library stale since 2024; trivial to replace. |
| `ranaroussi/yfinance` | **REFRAME** | SUPPLY | Unofficial Yahoo client, no SLA; copper quotes as rough estimate only. |
| `invoiceninja/invoiceninja` | **REFRAME** | SUPPLY | Elastic License 2.0, not OSI; quoting API useful only after legal review. |
| `firefly-iii/firefly-iii` | **KILL** | NONE | Personal finance manager, not contractor job costing; AGPL adds no value. |
| `googleapis/google-api-nodejs-client` | **KEEP** | NERVE | Official Apache-2.0 Gmail/Calendar/Sheets client; core CRM and scheduling glue. |
| `exceljs/exceljs` | **KEEP** | SUPPLY | MIT XLSX library for vendor price sheets and margin workbooks. |
| `scrapy/scrapy` | **REFRAME** | SUPPLY | General scraping base for price pages; cheerio/crawlee cover lighter needs. |
| `hexgrad/Kokoro-82M` | **KEEP** | NERVE | Apache-2.0 82M TTS, top HF TTS by downloads; local voice layer. |
| `ResembleAI/chatterbox` | **REFRAME** | NERVE | MIT TTS with 4.3M downloads; evaluate as alternate voice, not default. |
| `openai/whisper-large-v3-turbo` | **KEEP** | NERVE | MIT ASR model; pairs with faster-whisper for self-hosted transcription. |
| `next-sitemap` | **REFRAME** | MEDIA | Sitemap generator stale since 2023; trivial utility, low risk. |
| `@playwright/mcp` | **KEEP** | NERVE | Apache-2.0 Playwright MCP server; controlled browser automation for public data. |
| `firecrawl-mcp` | **REFRAME** | NERVE | Firecrawl MCP likely needs paid API key; verify cost before adoption. |
| `@postiz/node` | **REFRAME** | MEDIA | Social scheduling SDK; useful later for content distribution, not Phase 0-1. |
| `grafeo` | **REFRAME** | GRID | Young graph DB crate (0.6.3); petgraph covers Phase 0-1 topology needs. |
| `overgraph` | **REFRAME** | GRID | Low downloads, immature graph crate; insufficient adoption evidence. |
| `petgraph` | **KEEP** | GRID | Mature MIT/Apache graph algorithms crate; 697M downloads, grid topology base. |
| `lancedb` | **REFRAME** | NERVE | Embedded vector DB alternative; sqlite-vec simpler for Phase 0-1 retrieval. |

**Additional registry packages from the manifest (Controller disposition):**

| Registry item | Verdict | Owner | Note |
|---|---|---|---|
| HF `hexgrad/Kokoro-82M` | KEEP | NERVE | Apache-2.0 local TTS fallback; zero per-call cost. |
| HF `ResembleAI/chatterbox` | REFRAME | NERVE | MIT TTS alternative; not default. |
| HF `openai/whisper-large-v3-turbo` | KEEP | NERVE | MIT ASR; pairs with faster-whisper. |
| HF `Systran/faster-whisper-small` | KEEP | NERVE | CTranslate2 checkpoint for local ASR. |
| HF `pyannote/speaker-diarization-3.1` | REFRAME | NERVE | Gated; only with consent and call-recording policy (D6). |
| HF `ibm-esa-geospatial/TerraMind-1.0-base` | REFRAME | GRID | Phase-2 geospatial research only. |
| HF `ibm-nasa-geospatial/Prithvi-EO-2.0-300M` | REFRAME | GRID | Phase-2 EO research only; no job-level claims. |
| HF `lerobot/smolvla_base` | REFRAME | NONE | Robotics VLA; no Phase-0-1 use. |
| HF `sentence-transformers/all-MiniLM-L6-v2` | KEEP | NERVE | Apache-2.0 local embedding model for retrieval. |
| HF `kyutai/moshiko-pytorch-bf16` | REFRAME | NERVE | Speech-to-speech research; benchmark before use. |
| npm `next-sitemap` | REFRAME | MEDIA | Stale cadence; trivial utility. |
| npm `@playwright/mcp` | KEEP | NERVE | Controlled browser automation for public data. |
| npm `firecrawl-mcp` | REFRAME | NERVE | Likely paid key; verify cost. |
| npm `@postiz/node` | REFRAME | MEDIA | Later content distribution. |
| npm `@elevenlabs/elevenlabs-js` | KEEP | NERVE | Official JS SDK for Phase-0 TTS. |
| npm `@spider-rs/spider-rs` | KEEP | NERVE | Node bindings for the MIT crawler. |
| npm `@lancedb/lancedb` | KEEP | NERVE | Node bindings for embedded vector retrieval. |
| npm `sqlite-vec` | KEEP | NERVE | Lightweight embedded vector search. |
| npm `exceljs` | KEEP | SUPPLY | Vendor price sheets and margin workbooks. |
| npm `googleapis` | KEEP | NERVE | Gmail/Calendar/Sheets integration. |
| npm `@modelcontextprotocol/sdk` | KEEP | NERVE | Official MCP TypeScript SDK. |
| npm `duckdb` | KEEP | GRID | Local GeoParquet/Overture analytics. |
| crates.io `grafeo` | REFRAME | NERVE | Young graph engine; not core. |
| crates.io `overgraph` | KILL | NONE | Immature, unbenchmarked sub-µs claim; not adopted. |
| crates.io `petgraph` | KEEP | GRID | Mature graph algorithms crate. |
| crates.io `lancedb` | REFRAME | NERVE | Use in Phase 1 if embedded retrieval grows. |
| crates.io `spider` | KEEP | NERVE | MIT crawler crate. |
| crates.io `vrp-core` | KEEP | NERVE | Rust VRP solver core. |
| crates.io `vrp-cli` | REFRAME | NERVE | Thin CLI around vrp-core; not a service. |
| crates.io `check-if-email-exists` | KEEP | NERVE | Email verification without sending. |
| crates.io `webrtc` | REFRAME | NERVE | Library only; duplicates LiveKit. |

### 2.4 Stage 3 — Visual engine spec disposition (16 items)

| Concept / claim | Verdict | Owner | One-line justification |
|---|---|---|---|
| MapLibre GL JS + deck.gl v9.4 as default city renderer | **KEEP** | GRID | Open, proven city map plus tactical overlay stack; ships without metered provider lock-in. |
| Three.js WebGPURenderer for non-map canvas effects | **REFRAME** | MEDIA | Experimental; keep as optional orb renderer with WebGL2 default, not core dependency. |
| deck.gl WebGPU default vs WebGL2 default | **KEEP** | GRID | Docs state WebGPU experimental; WebGL2 default with feature flag is correct call. |
| CesiumJS photorealistic 3D Tiles reference path | **REFRAME** | GRID | Valid optional adapter for 3D Tiles; gate behind token/terms, no placeholder UI. |
| cosmos.gl vs React Flow for 5-agent DAG | **REFRAME** | NONE | Five-node DAG needs React Flow; cosmos.gl overkill until dense graph mode exists. |
| uPlot for telemetry rail sparklines | **KEEP** | MEDIA | Lightweight, benchmarked telemetry sparklines; fits hot telemetry rail. |
| Apache ECharts for slower analytical panels | **REFRAME** | MEDIA | Vendor 10M-point claim unverified; restrict to slow analytical panels only. |
| Motion for React HUD transitions and tickers | **KEEP** | MEDIA | HUD transitions and tickers only; keep out of per-frame render loops. |
| God's Eye View provenance and attribution | **REFRAME** | GRID | Creator-authored attribution only; reference pattern, not verified Google employment claim. |
| Radar shockwave ring shader | **KEEP** | GRID | Plausible visual effect; specify world-unit decay constant and projection space. |
| booked(t)=18400*(1-exp(-5.7t)) ticker curve | **REFRAME** | NERVE | Demo easing curve, not revenue model; label as simulation in UI. |
| $1.42 compute burn to $18,400 booked figures | **REFRAME** | NERVE | Fabricated demo numbers; must be labeled synthetic, never presented as forecast. |
| 60/120fps performance contract with reproducible workload | **KEEP** | GRID | Reproducible workload and budgets; measurable, enforceable, auto-fallback trigger. |
| 'Rust Goes Brrr' / sub-ms claims | **KILL** | NONE | No Rust in stack, no sub-ms evidence; pure buzzword theatre. |
| Synthetic contacts and seeded demo data | **KEEP** | NERVE | Acceptable if clearly marked synthetic; no real PII or live contact scraping. |
| Five-tier renderer fallback ladder | **KEEP** | GRID | Concrete degradation tiers tied to frame budget; ship as runtime mode switch. |

**Required Stage-3 fixes (Controller adopts all 8):**


- Default deck.gl to WebGL2; gate WebGPU behind explicit feature flag.
- Label all synthetic contacts, demo figures, and booked(t) as simulation, not forecast.
- Remove 'Rust Goes Brrr' and sub-ms claims; no Rust exists in the stack.
- Specify radar shader units (world meters vs pixels) and decay constant meaning.
- Gate Cesium photoreal mode behind token/terms; ship no dead placeholder UI.
- Use React Flow for the 5-node DAG; drop cosmos.gl unless dense mode is built.
- Add perf harness measuring p50/p95/p99 on stated workload; auto-fallback at p95>16.7ms.
- Mark God's Eye View attribution as creator-authored, not independently verified.

### 2.5 Controller reconciliations and overrides

| Conflict / duplicate | Ruling |
|---|---|
| Vault duplicate MDP (#110, #172) | Keep one MDP framing; REFRAME as Phase-2 research. |
| Vault duplicate LinUCB (#206, #260) | Keep one bandit module (KEEP, SUPPLY pricing / NERVE routing). |
| Vault duplicate CQL (#207, #265) | One entry; later-phase offline RL only. |
| Vault duplicate COMEX HG (#180, #268) | One copper feed (KEEP, SUPPLY). |
| R13 REFRAME vs R14 KEEP on `lancedb` | KEEP, Phase 1; `sqlite-vec` acceptable for lighter Phase 0–1 retrieval. |
| R13 REFRAME vs brief on `elevenlabs/elevenlabs-python` | KEEP for Phase 0 voice via hosted API, with hard budget cap; Kokoro fallback. |
| R14 KEEP on `trigger.dev` vs D1 single control plane | REFRAME: Paperclip is the durable control plane; add trigger.dev only if Paperclip's durable retry/scheduling proves insufficient. |
| R14 KEEP on `NousResearch/hermes-agent` (manifest) vs D1 | REFRAME and not adopted as runtime: "Hermes" is a thin voice gateway on LiveKit/ElevenLabs. |
| R13 KILL vs R14 REFRAME on `overgraph` | KILL as core. Do not repeat "sub-millisecond CRM" claims; no benchmark exists. |
| R14 REFRAME on `browser-use` | KILL: README markets bot-wall evasion; do not adopt for ANVIL. |
| Stage-3 "Rust Goes Brrr"/sub-ms label | KILL. No Rust kernel is in the Phase 0–1 stack and no sub-ms benchmark exists. |
| Stage-3 demo ticker `$1.42 → $18,400` | REFRAME: allowed only as a visibly labelled **SIMULATION** in the demo; never shown as forecast, revenue, or "booked" fact. |

---

## 3. The Un-Dunkable ANVIL OS Pitch Narrative

### 3.1 The thesis in one sentence

**AI's binding constraint is no longer chips or models. It is watts, copper, transformers, permits, and the licensed electricians who install them. ANVIL OS is the operating system that turns that bottleneck into dispatched, cost-capped, verifiable work.**

### 3.2 The macro bet (thesis, not a product measurement)

Space data centres do not escape the problem. Compute in orbit is radiator-limited: waste heat has to be rejected by area, and area in space is expensive. On the ground, feeders, substations and transformers face thermal limits and interconnection queues. Both paths end in the same place: behind a licensed electrician, a permit desk, a panel schedule and a transformer lead time. **The bottleneck of the AI century wears a hard hat.** That is the macro narrative — never sold as a measurement ANVIL makes.

### 3.3 Why legacy SaaS is a 2014 CRUD fossil

ServiceTitan and GoHighLevel are form engines with a database behind them: contact records, pipelines, message blasts, a calendar. They remember what the contractor typed. That is the ceiling.

- They **do not know electrical math.** No KCL/KVL, voltage drop, $I^2R$ ampacity, three-phase sizing or power factor enters the quote.
- They **do not know the physical graph.** Permits, feeder upgrades, transformer lead times and prerequisite work orders are not a schedulable DAG; they are notes.
- They **cannot route.** No VRP/MILP solver, no self-hosted travel-time graph, no crew skills, no capacity constraints.
- They **cannot prove a win.** "Messages sent" is treated as success. A signed job, a paid invoice, a released quote with a source and timestamp is not a first-class object.
- They **have no auditable agent control plane.** No event-sourced replay, no capability-scoped tools, no server-enforced spend cap, no held-send approval gate.
- Their **"AI" is a chat box bolted onto a form.** No tool contracts, no MCP, no budget authority, no cost meter.

Legacy SaaS is a system of record for a clipboard. ANVIL is a system of execution for the physical grid.

### 3.4 What ANVIL OS is

A cyber-physical operating system: **territory graph + work-order DAG + five specialist agents + an event-sourced verified-win ledger + an approval-gated, cost-capped control plane with a face.**

- **GROK-GRID** sees the territory: feeders, substations, transformers, building footprints, interconnection queues and electrical feasibility.
- **GROK-NERVE** runs the contractor's nervous system: leads, customers, work-order DAG, permits, dispatch routing, follow-through and the audit log.
- **GROK-SUPPLY** owns margin: BOM sizing, copper and vendor costs, transformer lead times, procurement timing and quote validation.
- **GROK-MEDIA** captures demand: website, offers, content, reviews and lifecycle follow-up — with live sends held for approval.
- **GROK-TALENT** secures the crews: hiring supply, apprenticeship compliance, wage bands and crew availability.

Under them: a durable agent control plane (Paperclip), a thin real-time voice gateway (LiveKit + ElevenLabs), a city cockpit (MapLibre + deck.gl, WebGL2), and an honest ledger where every number is either **verified to a source with a timestamp** or visibly labelled **Estimate**.

**Not:** a chatbot with a skin. Not a form-heavy CRM clone. Not a casino. Not an autonomous spam cannon. Not a "lights-out world model" that pretends to measure a house from orbit.

### 3.5 The 60-second shock (and exactly what is real)

A black screen. A translucent blue face wakes and says: **"ANVIL OS online. State your territory."** The owner says: *"Stockholm, panel upgrades."* The city materialises from real open map and grid data. A radar pulse sweeps outward and finds a cluster of aging-service buildings and permit heat. Five agents ignite in a DAG. A queue starts moving: assessed feeders, generated scopes, held outreach drafts, dispatched routes. A verified-win counter moves **only** when a source-backed event lands — and during the demo those events are clearly stamped **SIMULATION**. Compute burn stays visible. The hard cap stays visible. The close:

> **Legacy software remembers what you typed. ANVIL moves what the grid needs.**

No fake countdowns. No "someone is taking your slot." No fabricated wins. The demo is spectacular because the machinery is real, not because the numbers are.

### 3.6 The un-dunkable contract (six promises we must never break)

1. **Verified or labelled.** Every number is verified to a named source with a timestamp, or visibly labelled **Estimate**. No exceptions.
2. **No hidden spend.** Every cost-bearing action shows a pre-action estimate, the applicable cap, and confirmation above threshold. The system stops at the server-side hard cap.
3. **Every action is a replayable event.** Dispatch, permit, timecard, change order and invoice are event-sourced. No silent state.
4. **Consent before contact.** Demo contacts are synthetic; live sends are held and human-approved; SMS is in-app only until counsel approves consent copy and retention (D4). No bot-wall evasion, no purchased numbers.
5. **No fake wins and no casino mechanics.** No losses disguised as wins, no near-miss animation, no loss-framed streak, no pay-to-keep-winning, no tangible reward for compliance.
6. **Repo claims must be true.** Every "we use X" names a real, licensed, verified repo and a real integration surface. No "custom Rust kernel" unless a benchmarked Rust component ships.

### 3.7 What we will never say

- "Quantum magnetometry routes cold emails." **KILLED.**
- "Air oxygen levels tell you to replace a breaker." **KILLED.**
- "The Riemann Hypothesis scores leads." **KILLED.**
- "Newton's third law dispatches crews." Only as a metaphor, if at all. **REFRAMED.**
- "Sub-millisecond CRM in Rust." No Rust kernel exists in this stack and `overgraph`'s sub-µs claim is unbenchmarked. **KILLED.**
- "Our 16-agent swarm verified the visual engine." Stage 3 workers did not complete; it is primary-source verified only. **DISCLOSED.**
- "ANVIL users are 20% faster." A pre-registered hypothesis with a CI rule; not copy until `EXP-02` clears it. **HYPOTHESIS.**
- "We measure every home from satellite." No job-level satellite sensing; nightlights and EO are proxies. **KILLED/REFRAMED.**

---

## 4. The Final Verified Architecture Blueprint

### 4.1 Runtime topology

| Layer | Component | Verified repo / tech | Phase | Non-negotiable rule |
|---|---|---|---|---|
| Durable control plane | **Paperclip** | `paperclipai/paperclip` (MIT, TypeScript, self-host) | 0 | Authoritative for tasks, approvals, budget authority, schedule, audit. No agent bypasses it for writes. |
| Real-time voice gateway ("Hermes") | Voice session, barge-in, tool routing | `livekit/livekit` (Apache-2.0, Go SFU) + `livekit/agents` (Apache-2.0, Python) + `elevenlabs/elevenlabs-python` (MIT SDK; hosted, metered) + `SYSTRAN/faster-whisper` (MIT) / `hexgrad/Kokoro` (Apache-2.0) fallback | 0 | Estimates only; never authoritative for spend, approvals, or external writes. No raw credentials reach the model. |
| Tool gateway | MCP tools and A2A | `agentgateway/agentgateway` (Apache-2.0, Rust) + `tbxark/mcp-proxy` (MIT, local) + `@modelcontextprotocol/sdk` | 0–1 | Capability-scoped tools; read-only allowlist; write tools preview + confirm. |
| City cockpit | Map + HUD | MapLibre GL JS (`maplibre/maplibre-gl-js`) + deck.gl (`visgl/deck.gl`) **WebGL2 default**, WebGPU behind flag; Three.js WebGL2/WebGPURenderer optional; uPlot; React Flow (5 nodes); Motion | 0 | No per-frame React state; no Overpass in hot path; per-frame labels capped; fallback ladder runs. |
| Grid/geometry data | Local analytics | OSM extract, Overpass API, OpenInfraMap style, Overture GeoParquet (`overturemaps-py`), `duckdb`; `microsoft/GlobalMLBuildingFootprints` | 0–1 | Pre-extract; OSM completeness varies; never claim utility-authoritative. |
| Operational stores | Event log, graph, vectors | Paperclip/Postgres event store; `petgraph/petgraph`; `lancedb/lancedb` (or `sqlite-vec`); `exceljs` | 1 | WAL/fsync; MVCC/SSI for double-booking; CRDT for offline field sync. |
| Broker/queue | Durable retries | Paperclip scheduler first; `triggerdotdev/trigger.dev` only if a real gap appears | 1–2 | No second control plane in Phase 0. |

**Answer to ANV-39 §6.6 (Controller, binding):**

1. **Runtime:** "Hermes" is the label for a thin voice gateway built on Paperclip runs and LiveKit/ElevenLabs — **not** a second agent framework and not `NousResearch/hermes-agent` in Phase 0–1.
2. **Transcript location/retention:** **unresolved (D6)** — proposed owner Privacy/DPO; interim default 30 days, user-deletable, no raw credentials, no model training.
3. **Credentials to the voice model:** **never.** Connector tools are mediated by the gateway; tokens live in the control plane's secret store only.
4. **Cost meter authority:** **Paperclip is authoritative**; Hermes shows estimates and pre-action ranges, reconciled with the control-plane meter before confirmation.
5. **Turn latency target (mid-range phone, LTE):** p50 ≤ 700 ms, p95 ≤ 1.2 s; barge-in speech stop ≤ 150 ms; if exceeded, switch to text-first mode. Targets are budgets to measure, not vendor claims.

### 4.2 The 5-agent DAG — mission, repos, math, data

| Agent | Mission | Verified repos (real, licensed) | Defensible math / CS modules (KEEP) | Data feeds | Must not own |
|---|---|---|---|---|---|
| **GROK-GRID** | Territory/grid truth; feasibility of service upgrades; city layers; interconnection demand | `PyPSA/PyPSA` (MIT), `e2nIEE/pandapower` (BSD-3), `PowerGridModel/power-grid-model` (MPL-2.0, Phase 1), `gridstatus/gridstatus` (BSD-3), `OvertureMaps/overturemaps-py` (MIT), `microsoft/GlobalMLBuildingFootprints` (CDLA-P 2.0), `openinframap/openinframap` (BSD-3 style/OSM), `petgraph/petgraph` (MIT/Apache), `PowerModels.jl` (Phase 2 AC OPF oracle; re-verify repo/licence before adoption) | KCL, KVL, Joule $I^2R$ heating, complex power (kVA/P/Q), three-phase, power factor, skin effect; first law energy balance; Carnot bound; spectral graph partitioning/Laplacian/Fiedler; CPM; AC power flow; GNN/MPNN/GAT/GraphSAGE (Phase 2+ research); Newton-Raphson/Y-bus/DC PTDF/hosting capacity (Phase 1–2, data-gated) | OSM `power=*` + Overpass; Overture buildings/places; MS footprints; parcel fabric; interconnection queues; gridstatus/EIA-930; NWS; HDD/CDD; NSRDB/TMY3 | Customer outreach; spend approval; claims of literal Maxwell field solving, satellite job-level verification, or orbital compute. |
| **GROK-NERVE** | Contractor CRM + work-order DAG + dispatch + audit + verified-win ledger | `paperclipai/paperclip` (MIT), `gosom/google-maps-scraper` (MIT, public data policy), `spider-rs/spider` (MIT), `microsoft/playwright-mcp` (Apache-2.0), `Project-OSRM/osrm-backend` (BSD-2), `reinterpretcat/vrp` (Apache-2.0), `PyVRP/PyVRP` (MIT), `lancedb/lancedb` (Apache-2.0), `sqlite-vec` (Apache-2.0), `reacherhq/check-if-email-exists` (MIT), `AfterShip/email-verifier` (MIT), `googleapis/google-api-nodejs-client` (Apache-2.0) | MILP; LP duality + complementary slackness; DAG/topological sort/CPM/shortest path; Hungarian assignment; min-cost flow; unbalanced OT (overflow diagnostic, Phase 2); event sourcing/WAL; MVCC/SSI; CRDT; capability security; MCP Streamable HTTP; Wasm/WIT sandbox; V8 isolates; MDP/Bellman/POMDP/HJB/Lyapunov (Phase 2 research) | Municipal permit feeds (Socrata/ArcGIS), county assessor/Regrid, Census BPS, zoning atlas (coverage-limited), OSM/Overture | Grid load-flow physics (GRID); pricing/packaging (Finance); autonomous live sends. |
| **GROK-SUPPLY** | BOM, materials, vendor/copper prices, transformer lead time, procurement, quote/margin truth | `exceljs/exceljs` (MIT), `chromedp/chromedp` (MIT, REFRAME; Playwright MCP preferred), copper feeds (COMEX HG, LME 3M, cash-3M, cathode premium, warrants), `ranaroussi/yfinance` (REFRAME, no SLA), `bigcapitalhq/bigcapital` / `invoiceninja/invoiceninja` (REFRAME, legal), `Little's Law` queue model | Shared electrical sizing math (KCL/KVL/Joule/complex power/three-phase/PF/skin depth); transformer copper intensity; Little's Law lead-time model; cost-of-carry; minimum-variance hedge ratio (REFRAME); DR/IPS/CRML off-policy evaluation (Phase 2, needs propensities); LinUCB/Thompson (Phase 2, guarded); reward-hacking audit | COMEX HG=F; LME settlement/backwardation/cancelled warrants; cathode premium; vendor price sheets; transformer lead times; HDD/CDD | Grid topology ownership; customer messaging; unbenchmarked "AI pricing". |
| **GROK-MEDIA** | Demand capture: website, offers, ads, content, reviews, follow-up funnel | `payloadcms/payload` (MIT), `AfterShip/email-verifier` (MIT), `knadh/listmonk` (AGPL, internal), `gitroomhq/postiz-app` (AGPL, legal before hosted), `ethanplusai/sellbird` (AGPL, human-approval only), `mautic/mautic` (GPL, REFRAME), `iamvishnusankar/next-sitemap` (MIT, REFRAME), `attainmentlabs/meta-ads-cli` (REFRAME, early) | Verified-win attribution; pre-registered experiments with power/CI rules; no casino loops; honest celebration; funnel event ledger | Lead source and campaign results; website analytics; review events; CRM reply state; consent and STOP registries | Live sends without approval; SMS before D4; buying numbers; fake scarcity/social proof; compulsion mechanics. |
| **GROK-TALENT** | Crew supply: recruiting, apprenticeship compliance, wage bands, availability | `speedyapply/JobSpy` (MIT, MCP wrapper), `gosom/google-maps-scraper` + `spider-rs/spider` (public pages only), BLS/RAPIDS/IPEDS public data | Min-cost flow (crew scheduling); Marchenko-Pastur denoising (Phase 2); BLS OEWS wage bands; IRA 12%/15% apprentice-hour + prevailing-wage constraints; RAPIDS program checks | JobSpy public boards; DOL RAPIDS; NCES IPEDS CIP 46.0302; BLS OEWS SOC 47-2111; BLS API/JOLTS | Candidate outreach without consent; wage/legal determinations; crew dispatch execution (NERVE). |

### 4.3 DAG edges and control flow

```
                         ┌──────────────────────────────┐
                         │  PAPERCLIP CONTROL PLANE     │
                         │ tasks · approvals · budget   │
                         │ audit · schedule · cost meter │
                         └──────────────┬───────────────┘
                                        │ events, gates
        ┌───────────────┬───────────────┼───────────────┬───────────────┐
        ▼               ▼               ▼               ▼               ▼
  ┌───────────┐   ┌───────────┐   ┌───────────┐   ┌───────────┐   ┌───────────┐
  │ GROK-GRID │   │ GROK-NERVE│   │GROK-SUPPLY│   │ GROK-MEDIA│   │GROK-TALENT│
  └─────┬─────┘   └─────┬─────┘   └─────┬─────┘   └─────┬─────┘   └─────┬─────┘
        │ feasible     │ work-order    │ BOM/margin    │ qualified     │ crew supply
        │ scopes       │ DAG + routes  │ quote truth   │ demand        │ availability
        └──────► NERVE◄┼───────────────┼──────► SUPPLY │               │
                       │               │               │               │
                       ├───────────────┴──────────────►│               │
                       │◄──────────────────────────────┤               │
                       └───────────────────────────────┴──────────────►│
                                                                       │
  Voice face (LiveKit + ElevenLabs) ── thin gateway ── Paperclip tasks/approvals
  City cockpit (MapLibre + deck.gl WebGL2) ── reads event bus / writes only via API
```

**Control-flow rules**

1. **Voice never writes.** The voice gateway turns speech into a queued intent with a transcript preview. Paperclip creates a task, agent, and budget reservation.
2. **Any external write is a gated action.** Fortnox creates (draft-only), email sends, SMS, ad spend, website publish: preview → human approval → execute → event log.
3. **Live sends are held.** During pilot, every outbound message is drafted and held for approval. Demo contacts are synthetic.
4. **Verified-win ledger.** `WinEvent {id, type, source_ref, timestamp, amount, verified_by}` is the only thing that increments the goal meter. Messages sent, tokens burned, and plans drafted are not wins.
5. **Cost meter.** Paperclip reserves budget before a batch; Hermes shows the estimate; server-side 80%/100% caps enforce; Turbo/Hyper require per-batch opt-in.

### 4.4 Data source register (from Stage 1/2, with honest status)

| Source | What it is | Status | Caveat / policy |
|---|---|---|---|
| OSM `power=*` + Overpass API | Feeder/substation/pole/line geometry | KEEP | Crowd-sourced; completeness varies; pre-extract for hot path; respect ODbL/attribution. |
| OpenInfraMap | Render/style layer of OSM infrastructure | REFRAME | Not an API; use as map style/reference, not live service. |
| Overture Maps GeoParquet | Buildings, places, roads | KEEP | Open data; use DuckDB locally. |
| Microsoft GlobalMLBuildingFootprints | Building footprint polygons | KEEP | CDLA Permissive 2.0; attribution. |
| Municipal permit feeds (Socrata/ArcGIS) | Permits with address/valuation | KEEP | Coverage varies; public data only. |
| County assessor / Regrid | Ownership and sale-date triggers | KEEP | Licensing/terms; no title/finance claims. |
| COMEX HG, LME 3M, cash-3M, cathode premium, warrants | Copper and materials signals | KEEP | Market data with terms; use for estimates/repricing, not demand prediction. |
| HDD/CDD, NWS API, NSRDB/TMY3 | Weather and solar data | KEEP | Standard proxies; no per-transformer thermal claims. |
| gridstatus / EIA-930 | ISO/RTO load, price, outage | KEEP | BA-level data; not contractor scheduling magic. |
| RAPIDS, IPEDS, BLS OEWS/JOLTS, IRA rules | Apprenticeship, school, wage, labor tightness, compliance | KEEP | Authoritative baseline; compliance constraints not legal advice. |
| Satellite nightlights (Black Marble/VIIRS), Nightfire, skyglow, STAC | Coarse activity/change proxies | REFRAME | Region/block-level proxies only; **no job-level sensing**; 10 m imagery cannot detect roof damage. |
| Google Maps scraper (`gosom`) | Public business listings via MCP/REST | KEEP with policy | Public-data-only; ToS/anti-block legal review before scale; demo contacts synthetic. |
| Job boards (`JobSpy`) | Public job postings | KEEP | Public data only; no candidate auto-contact. |
| SMS/carrier, 811 tickets, NEC/permit rules, vendor price feeds, PSTN/SIP | Needed operational inputs | **GAPS** | No verified repo/API in manifest; build/buy later with legal and data agreements. |

### 4.5 Non-negotiable safety, privacy, and cost invariants (from ANV-39 §0.3, signed off)

1. **Verified or labelled.** No estimate presented as fact.
2. **No hidden spend.** Pre-action estimate + cap + confirmation; server-side hard cap; fail closed if metering fails; no auto-reload; no automatic cap raise; cooling-off for raising a hard cap.
3. **No fake wins.** Verified-only celebration; no LDWs, near-misses, pay-to-restore streaks, or tangible rewards for compliance.
4. **Consent before contact.** Opt-in per channel and purpose; double opt-in for SMS; STOP honored immediately; quiet hours 21:00–08:00; **SMS off until D4**.
5. **Least privilege.** Read-only default; Fortnox scopes are read+write so read-only is enforced by the tool allowlist; write tools draft-only; per-action confirmation.
6. **Approval gates stay.** Connecting accounts, spending above threshold, changing production, and live outreach each require separate human approval. Turbo never bypasses a gate.
7. **Interrupt means stop.** Speech stops ≤ 150 ms; pause/cancel; irreversible writes previewed and confirmed.
8. **Credentials never reach the voice model.** Mediated tools only.
9. **Synthetic contacts and held sends preserved.** Phase 0 demo uses synthetic contacts (`synthetic: true`, no real phone/email), simulated grid stress and booked values, and no live outbound sends.
10. **Transcripts:** interim 30-day user-deletable default, no raw credentials, no model training; **final retention/residency unresolved (D6, Privacy/DPO)**.

---

## 5. The Master Build Order (Phase 0 Demo → Phase 1 Real Utility)

### 5.1 Phase 0 — the 60-second shock demo

**Phase 0 objective:** a browser cockpit that makes a technical viewer stop scrolling, while every fabricated element is labelled and every real element is genuinely wired. No live outreach, no SMS, no Fortnox tenant writes, no real personal data.

**Real vs simulated matrix**

| Layer | Phase 0 status | Exact rule |
|---|---|---|
| Map + 3D city (MapLibre + deck.gl) | **REAL** | Open map tiles/OSM extract; WebGL2 default; WebGPU behind flag. |
| OSM/OpenInfraMap grid assets | **REAL public data** | Pre-extracted OSM `power=*` for the demo city; attribution shown. |
| gosom Google Maps MCP sample | **REAL, bounded** | Small public listing sample (business name/category/address only); **contacts masked and synthetic**; no outreach; ToS/public-data policy. |
| Grid stress / BRF age / transformer risk | **SIMULATED** | Seeded overlay; visible `DEMO` watermark; no municipal authority claimed. |
| Buyer intent scores / crews / availability | **SIMULATED** | Seeded synthetic records; explicit `synthetic: true` provenance; clearly fake names/numbers. |
| `$1.42 → $18,400` ticker / `booked(t)` curve | **SIMULATED** | Label "SIMULATION" at all times; never "booked" as a fact; no revenue claim. |
| Compute burn | **MIXED** | Show real capped TTS/model cost where available; label any seeded portions. |
| ElevenLabs voice line | **REAL** | One or two scripted lines through ElevenLabs SDK; hard spend cap; caption always displayed; text fallback. |
| Agent DAG & event stream | **SIMULATED replay** | Deterministic 60-second script with the real event schema; label "simulated run"; no fake completion claims. |
| Sends / SMS / Fortnox | **OFF** | Held; no connectors live; no credentials, no phone numbers, no tenant data. |

**Step-by-step Phase 0 order**

1. **Freeze the schema and labels.** `CityEntity`, `WorkOrder`, `WinEvent`, `TelemetryEvent` include `synthetic` and `provenance` fields. Add a global `DEMO` badge component. Write the label rules into the README: no "Rust Goes Brrr", no sub-ms claim, no "booked" fact.
2. **Scaffold the frontend.** React + Vite + Tailwind; full-screen `#05070A`; zero border radius; operational palette `#00FF94`, `#FFB800`, `#00F0FF`, `#FF3B3B`; monospace telemetry; no landing page, no SaaS cards.
3. **Map + layers.** MapLibre dark style with OSM extract; deck.gl `GeoJsonLayer`/`ScatterplotLayer`/`ArcLayer`; building extrusion animation; radar ring shader with explicit world-metre units; layer toggles for buyer/grid/talent. Cap labels; LOD aggregation at low zoom.
4. **Voice ignition.** Audio-reactive orb (Web Audio `AnalyserNode`), ElevenLabs TTS line "ANVIL OS online. State your territory.", caption, 420 ms boot, orb spring, text input fallback. Log real TTS spend.
5. **60-second choreography.** Build a deterministic timeline script: 0:00 ignition → 0:05 territory accepted → city expansion → 0:12 radar pulse/target lock → 0:20 5-agent DAG + ticker (SIMULATION) → 0:45 verified-win label appears with "source-backed in production" → 0:60 end card. Every stage fires typed events.
6. **5-agent HUD.** React Flow with 5 nodes (`GROK-GRID`, `GROK-NERVE`, `GROK-SUPPLY`, `GROK-MEDIA`, `GROK-TALENT`), custom nodes, Bezier packet pulses, telemetry rail (uPlot), bottom ticker (labelled SIMULATION), controls for Calm/Hyper/Turbo with **Calm default** and Turbo opt-in.
7. **Demo data pack.** Generate a committed `demo-fixtures` JSON: synthetic contacts with fake numbers/domains (`example.com`), seeded grid stress with provenance `demo-seed`, provenance on every record, no real PII. Include a manifest that a reviewer can grep for `synthetic: true`.
8. **Performance harness and fallback ladder.** Measure p50/p95/p99 frame time on the stated workload; auto-fallback to warm/cool/minimal when p95 > 16.7 ms for 3 consecutive seconds; display the numbers in a small HUD readout. Kill effects that miss budget.
9. **Record/publish.** 60-second screen recording; upload or deploy; link the live demo and repo; include the "real vs simulated" disclosure below the video. Collect gate-1 feedback.
10. **Exit gate (Phase 0 → Phase 1).** Demo runs end-to-end on two machines; p95 within 16.7 ms or fallback engages; zero real contacts; zero live sends; labels pass review; cost cap respected; README lists every repo/licence.

**Phase 0 explicit kills:** WebGPU as default; cosmos.gl; ECharts analytical panels; Cesium photoreal mode; "Rust Goes Brrr"; sub-millisecond claims; satellite job-level sensing; orbital data-centre features; any Fortnox/SMS/real outreach.

### 5.2 Phase 1 — real utility (what to wire first)

Order is dependency-driven, not aspirational.

| Step | Ship | Real wiring (first choice) | Data/math | Exit criterion |
|---|---|---|---|---|
| 1 | **Paperclip spine + event log + approvals + cost meter** | `paperclipai/paperclip` self-host; Postgres event store/WAL; budget reservation before tasks; 80%/100% server caps; >$5 or >20% confirm; >$25 or >50% second confirm; cooling-off for cap raise; no auto-reload | Event sourcing, capability tokens, approval gates | Every agent action and spend is attributable and replayable; hard cap stops a batch. |
| 2 | **Grid data ingestion** | OSM extract + Overpass; OpenInfraMap style; Overture GeoParquet via DuckDB; MS Building Footprints; permit feeds; NWS; gridstatus; copper feeds | Provenance + timestamp per record; freshness checks | One city can be rebuilt from pinned data sources; source status visible. |
| 3 | **GROK-GRID electrical feasibility** | `pandapower` + `PyPSA`; `PowerGridModel` later | KCL/KVL/Joule/complex power/three-phase/PF/skin depth on panel/feeder examples; first law balance; transformer lead time | A quote request returns a feasible/infeasible scope with voltage-drop/ampacity checks and assumptions. |
| 4 | **GROK-NERVE work-order DAG + dispatch** | Paperclip tasks + `petgraph`; `OSRM` travel-time; `vrp`/`PyVRP`; `Playwright MCP` + `spider` for public pages; `AfterShip`/`check-if-email-exists`; `LanceDB` retrieval | DAG/toposort/CPM; MILP/VRP routing; Hungarian/min-cost flow for small batches; SSI for double-booking | Work order cannot advance past unmet prerequisites; routes respect skills/time windows; duplicate bookings blocked. |
| 5 | **GROK-SUPPLY margin and materials** | Copper feeds (COMEX/LME), `exceljs` vendor sheets, capped public-portal checks via Playwright MCP | BOM sizing math; copper intensity; Little's Law lead time; cost-of-carry | Margin per job shown with assumptions; copper move re-prices open BOMs. |
| 6 | **GROK-MEDIA demand capture** | `payloadcms/payload` site/CMS; offer page; review ask; email verification; `listmonk` internal; `postiz` only after AGPL legal review | Verified-win attribution; experiment framework; no dark patterns | Every outbound draft is held for approval; every "win" has a source reference. |
| 7 | **GROK-TALENT crew supply** | `JobSpy` MCP on public boards; RAPIDS; IPEDS; BLS OEWS/JOLTS; IRA constraints; `PyVRP` for crew schedules | Min-cost flow; apprentice-hour compliance checks; wage bands | Hiring supply map for a metro; compliance checks with clearly labelled legal caveat. |
| 8 | **Voice-first face + queue** | LiveKit + livekit/agents + ElevenLabs SDK (or Kokoro/faster-whisper fallback); transcript preview/edit; barge-in; text peer | Turn-latency budgets p50 ≤ 700 ms / p95 ≤ 1.2 s; cost meter; Calm default; Turbo opt-in per batch | Voice creates a queued task with estimate; interrupt stops speech; no credentials reach the model. |
| 9 | **Connector Factory (Fortnox first)** | Fixtures/synthetic tenant until D3 clears; then Fortnox OAuth with tool-layer read-only allowlist, per-tenant limiter (25 req/5 s; 300/min), proactive refresh, draft-only writes, idempotency keys; GHL as second connector | Connector state machine `CON-*`; write previews; 429 backoff | `CON-01`–`CON-08` pass with fixtures; live writes remain gated by D3. |
| 10 | **SMS and re-engagement** | **OFF until D4.** Design is ready: double opt-in, STOP, quiet hours 21:00–08:00, caps, no marketing in transactional stream | Consent registry; dedupe; frequency caps (hypotheses) | Written counsel approval for launch countries + retention; otherwise in-app only. |
| 11 | **Transcripts and privacy** | **D6 owner decision.** Interim: 30-day user-deletable, no credentials, no training; call-party consent review | Retention job, redaction, access control | Privacy/DPO sign-off on storage location and retention. |
| 12 | **Verified-win ledger, goal meter, experiments** | `WinEvent` with source refs; goal meter; pre-registered `EXP-01`–`EXP-09`; 20% claim only with CI lower bound | Power/sample-size rules; DR/IPS with propensities; reward-hacking audit | Ledger reconciles to source; experiments have stop rules; no fabricated win can increment the meter. |
| 13 | **Pilot release gates** | ANV-39 §17 criteria: CRM reply handling, opt-out, dedup, call handoff, approval matrix, rollback, operator checklist | Security/privacy review; legal review; incident drill | Go/no-go signed by Controller; no pilot release with D3/D4/D6 unresolved for the enabled feature. |

**Phase 1 exit criteria**

- A real contractor's city can be loaded from pinned public data; a real quote gets a defensible electrical feasibility check; a real work order is routed and scheduled with prerequisites.
- One end-to-end verified win (e.g. invoice paid or job booked) is traced from source event to goal meter with no manual editing.
- Cost meter matches provider invoices within a documented tolerance; hard cap holds; no surprise-bill path found in testing.
- Zero unapproved outbound messages; zero live Fortnox writes; SMS off; synthetic fixtures used for all demo contacts.
- Any remaining legal/privacy decision (D3, D4, D6) is either signed off or the dependent feature stays off.

### 5.3 Phase 2+ — research bets (only after Phase 1 data exists)

Label everything here **research**: GNN/MPNN/GAT/GraphSAGE on the grid graph; PowerModels.jl AC OPF oracle; Newton-Raphson/Y-bus/DC PTDF/hosting capacity; MDP/SMDP/POMDP/Bellman/HJB/Lyapunov dispatch policies; offline RL and contextual bandits for pricing (only with propensity logging, overlap checks, reward-hacking audit, and a hard cap); spectral/Marchenko–Pastur denoising; JEPA/world-model forecasting; DC fast-path/OT-heavy scheduling; Grafeo/overgraph evaluation if maturity/benchmarks appear; robotics/VLA (not ANVIL).

### 5.4 What never enters the build

Orbital data-centre product features; quantum/OPM sensing; literal Lagrangian/Hamiltonian/Noether/exergy/Landauer/Riemann-Hypothesis modules; fluid-dynamics-as-cashflow measured claims; satellite job-level verification; city-scale MDP/HJB in Phase 0; custom "Rust kernel" marketing without a shipped, benchmarked Rust component; live outreach cannons; casino mechanics; auto-reload; surprise overage; any claim of a completed 16-agent Stage 3 run.

---

## 6. Interaction Spec Sign-off — ANV-39 §19, D1–D8

### 6.1 Sign-off basis (revisions checked)

- **ANV-39 `interaction-spec` rev 4** (`ee3cfc6a-8276-484c-afb2-ef706eb980fe`, v0.4, updated 2026-12-20T02:48:42Z): includes §19 D1–D8, §20.1 E6 reconciliation, Calm default, Turbo/Hyper opt-in, second confirmation, no auto-reload, honesty adaptation.
- **ANV-40 `final-cited-comparison` rev 2** (`6f14e2a3-04be-426a-bbaa-df714ede6437`, updated 2026-12-20T02:46:21Z): Final report + addendum answering §20.1's open question (Turbo default = opt-in). ANV-40 is `done`.
- **ANV-40 latest comments:** final evidence (`8e71b3fc`) and addendum (`189b8532`) are reflected in §20.1 and in v0.4.

**Evidence accepted (D8):** YES, as **design signal**, not measured effect. Conditions: (1) the 20% productivity lift remains a pre-registered hypothesis (`EXP-02`), and copy is removed unless the CI lower bound clears +20%; (2) xQc evidence is press/vendor-blog-grade, secondhand; (3) METR studies are OSS-developer data, not contractors; (4) reward/SMS findings are cross-domain and must not be sold as contractor effect sizes; (5) pricing pages are date/currency-bound — re-fetch before any pricing UI ships; (6) burn rates stay labelled hypotheses, never fixed "$/min" marketing.

**Sign-off statement:** ANV-39 interaction spec v0.4 is **accepted for design/prototype with conditions**. It is **not** approved for live SMS, live Fortnox writes, live outreach, or production pricing. The honesty adaptation and anti-compulsion invariants are non-negotiable.

### 6.2 D1–D8 Controller decisions

| # | Decision | Controller ruling | Conditions / interim | Owner / next step |
|---|---|---|---|---|
| **D1** | Paperclip/Hermes split or real runtime | **APPROVED WITH CONDITIONS.** Paperclip is the durable control plane (tasks, approvals, budget authority, audit, schedule). "Hermes" is a **thin real-time voice gateway** built on Paperclip runs + LiveKit/agents + ElevenLabs SDK (+ local ASR/TTS fallback). `NousResearch/hermes-agent` is **not** the Phase 0–1 runtime. | Voice gateway never authoritative for spend/writes; no raw credentials to the model; §6.6 answers below are binding; revisit only if a real need for a second agent runtime is demonstrated. | Controller + Systems Builder; update §6/§19 wording. |
| **D2** | Plan names, credit units, overage, boost policy | **PARTIALLY APPROVED (pilot policy); pricing deferred to Finance.** Approve: Calm default; Hyper/Turbo opt-in per batch; no overage; no auto-reload; no auto-boost; hard stop at allowance. Defer: plan names, price points, credit units, paid boost packaging. | No pricing/packaging UI in pilot; burn rates labelled hypotheses; Finance must sign off before any paid plan launches. | **Finance** (pricing/packaging) + Controller; interim guardrail = no overage, hard stop. |
| **D3** | Fortnox sandbox/test-tenant availability | **UNRESOLVED — DEFER.** Controller's 2026-12-20 check confirmed auth/scopes/rate-limit docs live, but the sandbox path redirected to the marketing site; no sandbox evidence. | **Recorded fixtures/synthetic tenant data only.** No live Fortnox credential use, no live writes. Read-only is enforced at the tool layer (Fortnox scopes are read+write); write tools draft-only; per-tenant limiter 25 req/5 s / 300 req/min; proactive refresh; idempotency keys. | **Proposed owner: Fortnox Integration Owner** (human/ops owner of the Fortnox developer account and test tenant; Systems Builder executes). Verify sandbox/test tenant before connector build. |
| **D4** | SMS consent copy and retention for launch countries | **UNRESOLVED — DEFER.** Legal sufficiency is counsel's call; not self-approved. | **In-app only. No SMS.** Preserve double opt-in, STOP, 21:00–08:00 quiet hours, frequency caps, no marketing in transactional stream, no loss-framed nudges. Synthetic contacts only in demo. | **Proposed owner: Counsel / Privacy (legal)** with Controller as product approver. Written consent copy + retention + 10DLC/carrier registration (US) and Sweden/EU marketing-consent review before any SMS. |
| **D5** | Confirmation thresholds ($5 / 20% / 80% cap) | **APPROVED WITH CONDITIONS.** Confirm at >$5 or >20% of remaining; second confirmation at >$25 or >50% remaining; 80% soft alert; 100% server-side hard cap; fail closed if metering fails; >30% estimate error shows one-line reason; no auto-reload; no automatic cap raise; ~10-minute cooling-off for raising a hard cap; Calm default; Turbo/Hyper opt-in per batch and not persisted without explicit "remember" after a confirmed paid use; Turbo cancel reclaims workers. | Server-side enforcement only; burn rates and worker caps (Calm 1–2, Hyper 4, Turbo 8) labelled hypotheses until measured; cheapest safe alternative shown before boost. | Controller + Systems Builder (enforce in Paperclip meter); Finance informed. |
| **D6** | Whether voice transcripts are stored and for how long | **UNRESOLVED — DEFER.** Privacy/data-residency decision cannot be self-approved. | Interim technical default: **30 days, user-deletable**, encrypted, no raw credentials, no model training; transcript preview/edit before commit; retention job + redaction; recording/transcription of call parties requires legal review. | **Proposed owner: Privacy / DPO (data protection)** with Controller. Decide storage location (EU for Sweden pilot), retention period, and call-party consent. |
| **D7** | Honesty adaptation (no fabricated wins, no compulsion loops) | **APPROVED.** Non-negotiable. No fabricated wins; celebration only on source-backed `WinEvent`; no LDWs/near-misses/paid random rewards/loss-framed streaks/fake scarcity; effort/process praise; no casino language in user copy. | Keep §0.3, §13.5 and ANV-40 §7 do-not-ship list as release blockers. | Systems Builder + Controller. |
| **D8 / D8a** | Researcher evidence acceptance | **ACCEPTED WITH CONDITIONS.** ANV-40 rev `6f14e2a3` (rev 2) + addendum reconciled in ANV-39 §20.1; ANV-40 `done`. Evidence accepted as design signal. | Conditions in §6.1: 20% lift hypothesis + CI rule; xQc press-grade; METR OSS-developer; pricing date-bound; no new product-copy claims. | Controller (accepted); Researcher (available for tighter cites before final copy). |

### 6.3 Unresolved decisions ledger (names + owners + guardrails)

| Open item | Why it is unresolved | Proposed owner | Interim guardrail (binding now) | Needed before |
|---|---|---|---|---|
| **Fortnox sandbox/test tenant (D3)** | No verified sandbox availability; provider docs do not confirm it; sandbox URL redirected to marketing page | **Fortnox Integration Owner** (natural person owning the Fortnox developer account; Systems Builder executes) | Recorded fixtures + synthetic tenant only; no live Fortnox credentials or writes; read-only tool allowlist; draft-only writes; rate limiter ready | Any Fortnox connector build against a real tenant |
| **SMS consent copy + retention (D4)** | Legal sufficiency differs by country; not legal advice; counsel must approve | **Counsel/Privacy (legal)** + Controller as product approver | **In-app only; SMS OFF**; synthetic contacts only; double opt-in/STOP/quiet-hours design preserved | Any SMS feature or launch-country pilot |
| **Transcript storage/retention/residency (D6)** | Privacy/DPO decision; call-party consent and data residency not yet determined | **Privacy/DPO** + Controller | 30-day user-deletable default; no credentials; no training; preview/edit; encrypted at rest; redaction job | Any persistent transcript storage beyond the interim default |
| **Pricing/packaging, credit units, overage/boost (D2 remainder)** | Finance/commercial decision; pricing pages are date-bound | **Finance** + Controller | No pricing UI; no overage; no auto-reload; hard stop at allowance | Any paid plan or pricing UI |

**No unreviewed production gate is opened by this sign-off.** The systems remain design/prototype-only for these four areas.

### 6.4 Safeguards preserved (Controller-attested)

- **Synthetic contacts:** all demo contacts are generated, marked `synthetic: true`, use fake numbers/domains; no real personal data in fixtures or demo recordings.
- **Held sends:** live outreach is drafted and held for human approval during pilot; no autonomous send cannon; SMS off until D4.
- **Honesty:** verified wins only; estimates labelled; no fabricated scarcity or social proof; no compulsion loops; no loss-framed nudges; no tangible reward for compliance.
- **Spend:** pre-action estimates; 80% soft / 100% hard server cap; confirmations at >$5 or >20% and >$25 or >50%; no auto-reload; cooling-off on cap raise; Calm default; Hyper/Turbo opt-in per batch.
- **Credentials:** voice model never sees raw credentials; read-only enforced at the tool layer even where provider scopes are read+write; draft-only writes.
- **Auditability:** every tool call and write is an event; every `WinEvent` carries a source reference; every experiment is pre-registered with stop rules.
- **Coverage honesty:** Stage 3 worker coverage is not met and disclosed; no "16-agent verified visual spec" claim.

### 6.5 What Systems Builder should do next

1. Update ANV-39 §19 D1–D8 with the rulings above (D1/D5/D7/D8 decided; D2 pilot policy only; D3/D4/D6 unresolved with named proposed owners and guardrails).
2. Keep the interaction spec in design/prototype posture; do not enable SMS, live Fortnox writes, live sends, or pricing UI.
3. Use §4 and §5 of this blueprint as the architecture and build-order reference; the visual spec edits in §2.4 are mandatory.
4. When the blocker finalizes, publish the final sign-off card bound to the updated spec revision and link it on ANV-34, consistent with the existing notification path.

---

## 7. Do-not-ship list and open items

### 7.1 Do not ship (blockers)

- Losses disguised as wins, "you won/earned" on a paid boost or net-negative spend, near-miss animations/sounds, win-style celebration on unverified events.
- Paid random rewards, loot boxes, spins, gacha, random discounts tied to spend, pity timers.
- Loss-framed streaks, pay-to-restore streaks, countdown timers on spend/opportunity, fake scarcity, fake social proof, fabricated dollar wins.
- Auto-reload default, hidden overage, non-refundable expiring credits presented as normal, hard-to-cancel subscriptions, negative-option tricks.
- "Just one more boost" prompts, escalating workers to stimulate spend, targeting users in financial distress, charging for background retries the user did not authorize.
- Purchased/bought phone numbers, pre-checked or bundled consent, marketing outside consent scope, texts during quiet hours, ignoring STOP.
- "20% faster/smarter" claims before `EXP-02` CI lower bound clears; any "the more you use it, the more successful you are" claim.
- Live sends, SMS, Fortnox writes, real contact data in demo, or auto-outreach in Phase 0/pilot.
- "Rust Goes Brrr", sub-millisecond claims, quantum/OPM sensing, satellite job-level verification, literal world-model/MDP/HJB claims.
- Any claim that Stage 3 was verified by 16 workers (it was not).

### 7.2 Open items carried forward

| Item | Owner | Status |
|---|---|---|
| Fortnox sandbox/test tenant (D3) | Fortnox Integration Owner | Unresolved; fixtures only |
| SMS consent copy + retention (D4) | Counsel/Privacy | Unresolved; SMS off |
| Transcript storage/retention/residency (D6) | Privacy/DPO | Unresolved; 30-day interim default |
| Pricing/packaging/credits/overage (D2 remainder) | Finance | Deferred; no pricing UI |
| 811 ticket API, NEC/permit-rule engine, PSTN/SIP benchmark, copper/vendor price feed | Controller / Phase-1 owners | Named gaps; no fake substitutes |
| Stage-3 visual stack follow-ups | Systems Builder / frontend | Apply 8 required fixes; WebGL2 default; React Flow; synthetic labels |
| Pilot release gates (CRM reply, opt-out, dedup, call handoff) | Controller + Systems Builder | Must pass before pilot; no exceptions |

---

## Appendix A — 16-review worker summaries and flags

Each worker returned its own `summary` and `flags`. Controller accepted the verdicts into §2 with the overrides listed in §2.5. Raw JSON is attached as `16_review_worker_outputs.json`.


### R01 — D1 entries 1-20 (orbital compute, world models, physical AI, buzzwords)
- **Summary:** R01: 3 KEEP (thermal radiator, waste-heat work packages, autonomous-infrastructure execution), 13 REFRAME (orbital/SBSP research bets, digital-twin/NeRF/splat visual layers, multimodal/forecasting assistants), 4 KILL (world-model, physical-AI, sim-to-real, differentiable-physics overreach). No duplicate IDs; all 20 returned.
- **Flags:**
  - Items 1-2,5-7 are orbital/SBSP research bets with no Phase 0 contractor revenue path.
  - Items 9,10,14,20 misuse ML/robotics terms for human crew ops; kill.
  - Items 12,16,19 are usable only as multimodal/forecasting assistants, not foundation/world/VLA models.
  - Items 17-18 phone capture is not survey-grade; label as visual capture, not measurement.
  - Only items 3-4 and 15 are KEEP-worthy; map thermal work to SUPPLY, execution layer to GRID.

### R02 — D1 entries 21-40 + 238-247 (buzzwords, OISL/DTN/RAD750/orbits/PUE/LMP/PPA/immersion)
- **Summary:** 30 items audited: 4 KEEP (CIM, deterministic dispatch, event sourcing, interconnection queue), 10 REFRAME, 16 KILL. Orbital-compute, quantum/OPM sensing, VC name-drops, and PUE/LMP/PPA misapplications are killed. Strongest shippable wedge is auditable event-sourced dispatch plus utility CIM/queue integration.
- **Flags:**
  - No duplicate IDs; all 30 scope IDs returned.
  - Orbital-compute cluster (238-243,247) is unsupported fantasy; kill.
  - Quantum/OPM sensing (27-28) cites no hardware or data feed.
  - VC name-drops (29-31) are narrative, not technical mechanisms.
  - Strongest KEEP candidates: 23 CIM, 26/40 deterministic audit, 244 interconnection queue.

### R03 — D2 entries 41-56 (electromagnetism, power systems, load flow)
- **Summary:** Core circuit and power math (KCL, KVL, Joule, complex/three-phase power, PF, skin depth) is accurate and shippable for feeder sizing and BOM generation under SUPPLY. Network-level items (per-unit, Y-bus, load flow, PTDF, symmetrical components, Ferranti, Thevenin, hosting capacity) are real but gated on utility data—reframe as later-phase GRID bets. Maxwell PDEs killed as theatre.
- **Flags:**
  - Items 41-47,54 are textbook-correct but 'ground-truth field-level' and 'provably compliant' claims overstate what a SaaS can certify.
  - Items 48-52,55-56 all depend on utility network models contractors do not possess; treat as later-phase GRID research, not Phase 0.
  - Item 52 meter-data fault diagnosis is unsupported by cited text; no sensing pipeline specified.
  - Item 41 Maxwell PDEs are pure physics theatre for a scheduling OS; ampacity/EMF claims are not field-level.
  - Strong KEEP cluster (42-47,54) maps cleanly to SUPPLY; consider GRID ownership for 48-56 once data exists.

### R04 — D2 entries 57-72 (classical mechanics, thermodynamics, entropy, information physics)
- **Summary:** Two KEEPs: first-law energy balance (#61) and Carnot bound (#67), both GRID. Six REFRAMEs are metaphors for real scheduling, uncertainty, or option-value features. Eight KILLs are literal misuse of Lagrangian, Hamiltonian, Noether, Helmholtz, exergy, Onsager, Jarzynski, and Landauer physics.
- **Flags:**
  - Eight KILLs (58,59,60,64,66,68,69,72) are literal physics misapplication with no cited repo support
  - #61 and #67 are the only shippable KEEPs; both map cleanly to GRID
  - #70 mixes a defensible research bet (grid ambient noise) with nonsense (GPS-jitter fleet elasticity)
  - #57/#62/#65 all reduce to real scheduling/option-value features; label as metaphor, not physics
  - No duplicate IDs; all 16 returned once

### R05 — D2 entries 73-87 (fluid dynamics, viscosity, turbulence, Darcy-Weisbach)
- **Summary:** R05 audited 15 fluid-dynamics entries: 0 KEEP, 10 REFRAME, 5 KILL. Most are metaphors for congestion, thresholds, or surge; literal physics claims for cashflow, crew throughput, and measurable viscosity are unsupported. No item ships as a physics kernel.
- **Flags:**
  - No KEEP items; all fluid-dynamics claims are metaphor or overreach.
  - Several entries claim measurable viscosity/eddy terms without sensing or units.
  - RANS/LES/NS claims lack repo/API or validation citations.
  - Cross-domain items 75 and 87 need split ownership; current agent mapping approximate.
  - 84 is a useful epistemic guardrail but not a physics kernel.

### R06 — D3 entries 88-101 (Riemannian geometry, Riemann hypothesis, spectral graph theory, random matrix laws)
- **Summary:** Most continuous-geometry and zeta/RH claims are metaphor or theatre; keep spectral graph partitioning, Laplacian smoothing, and MP denoising. Reframe routing, Ricci, Cheeger, and TW as validated graph/statistical methods.
- **Flags:**
  - 88-90 literal continuous-geometry overreach on graph routing; reframe as edge-cost/shortest-path
  - 93-94 zeta/RH claims are buzzword theatre; kill
  - 97 Cheeger guarantee overstated as exact/provable cut
  - 99 bipartite semicircle/cartel inference weak; reframe as anomaly hypothesis
  - 100-101 random-matrix methods strongest; map 100 to TALENT, 101 to GRID

### R07 — D3 entries 102-121 (MILP, DAG/CPM, MDP/Bellman, Lyapunov, Gittins, network calculus)
- **Summary:** Most MILP/DAG/CPM/LP-duality items are real and shippable for dispatch, routing, bottleneck pricing, and prerequisite scheduling. MDP/Bellman/Lyapunov/POMDP/HJB/network-calculus claims are research bets needing qualification. Gittins index is killed for false optimality claim on non-independent jobs.
- **Flags:**
  - 103/114/115 overclaim solver speed and city-scale tractability
  - 120 misapplies Gittins optimality to non-independent jobs
  - 108 better mapped to GRID interconnection queue
  - 110-119 cluster is research-bet heavy; label hypotheses
  - 112 cashflow negative-cycle is metaphor not accounting

### R08 — D3 entries 212-221 + 258-266 (optimal transport; bandits and off-policy evaluation)
- **Summary:** Audited 19 entries. Killed #212 as OT misuse; kept exact assignment/min-cost flow and standard off-policy/bandit baselines; reframed Sinkhorn, barycenter, GW, dynamic OT, UCB1, MDP-DR, CQL, EXP3 as later-phase or fallback. Main risk: missing propensity logging and overlap evidence.
- **Flags:**
  - Only 19 IDs received (212-221, 258-266); coverage returned 19.
  - D3 OT cluster overclaims exact dispatch; #212 killed, #214/#215/#221 need soft/unbalanced qualification.
  - D5 off-policy methods require logged propensities and overlap; no evidence in text that ANVIL logs them.
  - Pricing/dispatch ownership split: NERVE for dispatch, SUPPLY for pricing/margin; confirm DAG boundaries.
  - Several D5 items (#264/#265) are later-phase research bets, not Stage-1.

### R09 — D4 entries 122-140 (rkyv, zero-copy, lock-free, allocators, mmap, Rust, SIMD, io_uring, eBPF/XDP/DPDK, NUMA)
- **Summary:** R09: 4 KEEP, 10 REFRAME, 5 KILL. Real low-level patterns (bump arena, cache-line padding, generation tags) survive as dispatch/field-ops optimizations. Most city-scale, real-time, cross-device, and safety claims are unbenchmarked or physically false; kill shared-tablet mmap, Rust switchgear safety, SVE/NEON conflation, and eBPF sensing.
- **Flags:**
  - No benchmark/repo citations for numeric claims (1 ms, 500k events/s, 2M→40M, sub-ms pricing).
  - Cross-device shared-memory/cache-line claims in 123 and 129 are physically impossible.
  - 130 treats Rust borrow checker as 480 V switchgear safety case; unsafe regulatory overreach.
  - 139 conflates SVE with NEON; 140 invents kernel-visible GPS/CAN/diesel telemetry.
  - KEEP items 128/131/132/137 are low-level dispatch patterns; map to NERVE, not GRID.

### R10 — D4 entries 141-157 + 194-201 + 232-237 (kernel bypass, perf, databases, MVCC/HNSW/WASM/MCP/CRDT/WAL/LSM/securi
- **Summary:** 31 items audited. KEEP 10 core data/security/agent items (MVCC, Wasm, MCP, CRDT, WAL, capabilities, SSI, components, isolates, MCP HTTP). REFRAME 20 as later-phase perf/GRID/ANN bets. KILL 1 (VFIO grid-edge certification overreach). Most kernel-bypass claims are real but premature for Phase 0-1.
- **Flags:**
  - Utility-scale telemetry items 141,142,148,155 are later-phase GRID, not Phase 0-1 contractor OS.
  - 143 VFIO grid-edge actuation certification is unsupported overreach; kill.
  - 151 'without re-certification' overclaim: Wasm portability does not equal certification.
  - 200 'zero cold-start tax' overclaim; V8 isolates still incur startup.
  - Dispatch/crew matching mapped to TALENT; confirm NERVE vs TALENT ownership boundary.

### R11 — D5 entries 158-172 + 202-211 + 222-231 (JEPA/world models, GNN/PINN, temporal KGs, evolution, DSPy/OPRO, TComp
- **Summary:** 35 items audited. 10 KEEP (GNN/MPNN/GAT, AC power flow, DSPy, APE, LinUCB, reward-hacking audit, GraphSAGE, PowerModels.jl), 24 REFRAME as research bets or metaphors, 1 KILL (swing-equation PINN misapplied). Most JEPA/RL/EBM claims are later-phase; GRID and NERVE own nearly all survivors.
- **Flags:**
  - JEPA family (158-160) all research bets; no Phase-1 shippable claim
  - 230 swing equation misapplied to distribution contractor dispatch
  - 207 CQL 'guaranteed floor' and 210 VCG 'audit-proof' are unsupported overreach
  - 222 MAE '3-4x FLOPs' claim has no cited benchmark
  - Strong KEEP cluster: 162-164, 166, 206, 208, 229, 231 map cleanly to GRID/NERVE

### R12 — D6 entries 173-193 + 248-257 + 267-276 (OSM/Overpass, Black Marble/VIIRS, permits, parcels, registries, copper
- **Summary:** Most D6 geospatial, permit, weather, labor and copper inputs are real and shippable. Killed only DNB job-level verification. Reframed nightlights, skyglow, STAC, hedge math and futures as proxies/estimates. Main risks: duplicate copper feed, overclaimed sensing, UK-only parcel data.
- **Flags:**
  - Duplicate copper contract: #180 and #268 both COMEX HG; consolidate.
  - Overreach: #176 DNB job-level lighting/outage verification unsupported.
  - Overreach: #257 Sentinel-2 roof-damage detection at 10m unsupported.
  - Scope: #255 UK-only parcel data not US Phase-1.
  - Weak: #181 HDD/CDD futures are weather derivatives, not load forecast.

### R13 — Stage 2 core stack manifest: 35 verified repos (5 per category)
- **Summary:** Real grid math (PyPSA, pandapower), routing (OSRM, vrp), scraping (spider, Maps, JobSpy), vector retrieval (LanceDB), MCP browser/voice (Playwright, LiveKit) and an MIT agent control plane form a shippable Phase 0-1 core. AGPL CRM/marketing apps, unproven graph engines and campaign sites are deferred or killed.
- **Flags:**
  - Google Maps scraping ToS and anti-block legality unresolved
  - AGPL network copyleft: postiz, twenty, windmill, sellbird, bigcapital
  - License field mismatches: pandapower, hermes-agent, windmill, twenty, mautic
  - Sub-200ms telephony and self-improving agent claims unbenchmarked
  - duckdb-spatial README marked work-in-progress; C not Rust
- **Core picks:** `PyPSA/PyPSA`, `e2nIEE/pandapower`, `gosom/google-maps-scraper`, `spider-rs/spider`, `speedyapply/JobSpy`, `lancedb/lancedb`, `paperclipai/paperclip`, `microsoft/playwright-mcp`, `livekit/agents`, `livekit/livekit`, `reinterpretcat/vrp`, `Project-OSRM/osrm-backend`

### R14 — Stage 2 expanded discovery: additional verified repos + HF models + npm/crates packages
- **Summary:** Strong real grid stack: power-grid-model, gridstatus, Overture and building footprints are shippable Phase 0-1. Orchestration via trigger.dev plus mcp-proxy; local voice via Kokoro and faster-whisper. Kill stale or off-domain tools (reviewdog, gorilla/feeds, firefly-iii). Watch AGPL, Elastic License, bot-evasion marketing and unverified latency claims.
- **Flags:**
  - AGPL-3.0: Overpass-API, electricitymaps-contrib, listmonk, plunk, firefly-iii
  - Elastic License 2.0 (non-OSI): invoiceninja; legal review before commercial use
  - Bot-evasion marketing in crawlee and browser-use; enforce public-data-only policy
  - Unverified latency/perf claims: streamcore sub-200ms, speech-to-speech, VROOM milliseconds, USearch
  - License metadata mismatch: valhalla and GlobalMLBuildingFootprints API reports Other; sqlite-vec pre-v1
- **Core picks:** `PowerGridModel/power-grid-model`, `gridstatus/gridstatus`, `microsoft/GlobalMLBuildingFootprints`, `OvertureMaps/overturemaps-py`, `triggerdotdev/trigger.dev`, `tbxark/mcp-proxy`, `hexgrad/kokoro`, `SYSTRAN/faster-whisper`, `payloadcms/payload`, `valhalla/valhalla`, `PyVRP/PyVRP`, `petgraph`

### R15 — Stage 3 visual engine spec (ANV-37, full document). Its research ledger admits the 16-worker run did NOT compl
- **Summary:** Solid, mostly shippable visual engine spec: MapLibre+deck.gl WebGL2 default, uPlot telemetry, concrete fallback ladder and perf contract are keepers. Reframe WebGPU, Cesium, cosmos.gl, ECharts, and all demo figures as gated or synthetic. Kill 'Rust Goes Brrr'/sub-ms theatre. Swarm run incomplete; treat as primary-source verified only.
- **Flags:**
  - Research ledger admits 16-worker swarm did not complete; no swarm verification.
  - WebGPU remains experimental per deck.gl docs; WebGL2 must stay default.
  - $1.42 to $18,400 and booked(t) are fabricated demo figures.
  - Synthetic contacts require clear labeling and zero real PII.
  - 'Rust Goes Brrr'/sub-ms claims unsupported by stack or evidence.
  - God's Eye View attribution is creator-authored, not verified.

### R16 — ANV-39 interaction spec §19 D1-D8 + ANV-40 evidence (latest revisions ANV-39 rev ee3cfc6a, ANV-40 rev 6f14e2a3
- **Summary:** D1, D5, D7, D8, D8a approved (D1/D5/D8 with conditions); D2, D3, D4, D6 deferred to Finance/Counsel/Privacy/Integration. Honesty adaptation and anti-compulsion invariants are evidence-aligned and must stay non-negotiable. Evidence accepted as design signal, not measured effect; 20% lift remains hypothesis. No legal/DPO decisions self-approved.
- **Flags:**
  - xQc evidence is press plus one vendor blog, secondhand; design signal, not measured effect.
  - METR studies are OSS developers, not contractors; selection effects; no contractor-specific studies.
  - Burn rates are hypotheses; must not appear as fixed $/min in marketing or plan copy.
  - 20% lift stays pre-registered hypothesis with CI lower bound; remove if EXP-02 inconclusive.
  - Fortnox scopes are read+write; read-only enforced at tool layer; document in consent card.
  - Pricing pages date-bound; re-fetch before pricing UI ships; credit expiry/refund needs counsel.
  - D2/D4/D6 are Finance/Counsel/Privacy decisions, not auditor-approvable.
  - Turbo/Hyper opt-in per batch, Calm default; no auto-escalation or silent persistence.

---

## Appendix B — Claims ledger (evidence vs estimate vs simulation)

| Claim | Status | Rule |
|---|---|---|
| AI demand drives electricity/grid demand; orbital compute is radiator-limited | **Macro thesis** | Narrative only; not an ANVIL measurement. Stefan–Boltzmann/heat rejection are real physics; the orbital market thesis is a bet. |
| KCL/KVL/Joule/complex power/three-phase/PF, AC power flow, transformer lead time | **Verified physics** | Used for feasibility/BOM with disclosed assumptions; not a utility certification. |
| MILP/VRP/OSRM schedule crews | **Verified CS/OR** | Real solvers; solve times/results must be measured and disclosed. |
| OSM/Overture/permits/weather/labor/copper feeds | **Verified public data** | Provenance + timestamp + coverage caveat per source; OSM not authoritative. |
| User logs in, receives messages, burns tokens | **Not a win** | Only a source-backed `WinEvent` increments the goal meter. |
| ANVIL → 20% more revenue-moving actions | **Hypothesis (E7)** | Pre-registered `EXP-02`; power/CI rule; removed if inconclusive. |
| Verified-only celebration improves retention | **Hypothesis (E8)** | `EXP-03`; no fabricated wins ever. |
| Pre-action ranges reduce surprise-bill complaints | **Hypothesis (E9)** | `EXP-04`/`EXP-06`. |
| Turbo default opt-in; voluntary limit prompts insufficient | **Evidence + design decision** | ANV-40 §3.3–3.4; Calm default; opt-in per batch; hard cap. |
| $1.42 → $18,400, booked(t) curve, seeded buyers/crews/grid stress | **SIMULATION** | Labelled in Phase 0; never presented as forecast or fact. |
| "Sub-millisecond CRM" | **KILLED** | No benchmark; no Rust kernel in Phase 0–1. |
| "Stage 3 verified by 16 agents" | **FALSE / DISCLOSED** | 0/16 workers completed; primary-source verified only. |

## Appendix C — Artifact provenance and reproducibility

- Audit run: 2026-12-20, agent `38f59ec0-0c32-4b82-be12-75e3055b52ee` (Controller), run `a2bf7c33-6aae-4cab-ae54-48a3bf3953b8`.
- Review workers: 16/16 returned via OpenRouter model `deepseek/deepseek-v4.1-flash-1214`; observed usage $0.031; raw outputs attached as `16_review_worker_outputs.json`.
- Inputs fetched from ANV-35, ANV-36, ANV-37, ANV-39, ANV-40 at the revisions in the header; Stage-1/2 JSON artifacts downloaded from their work products.
- Live checks: GitHub REST API for 9 core repos + 4 visual stack repos (2026-12-20); Fortnox developer docs HTTP status check (auth/scopes/rate-limits 200; sandbox path redirected to marketing homepage — no sandbox confirmation).
- Coverage: Stage 1 276/276 entries; Stage 2 35/35 core + 63 expanded/registry; Stage 3 16 concepts/claims (worker coverage not met); Stage 4 D1–D8/D8a reviewed.
- This blueprint is published as issue document `04_anvil_master_blueprint` on [ANV-38](/ANV/issues/ANV-38) and attached as Markdown. The requestor notification is posted on [ANV-34](/ANV/issues/ANV-34), preserving the existing blueprint notification path. No production system, credential, tenant, SMS or outreach was touched.

*End of blueprint.*
