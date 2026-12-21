# ANVIL OS — Research Archive

This folder is the canonical copy of the ANVIL OS research documents produced in Paperclip.

It covers the deep-tech vault, OSS stack manifest, visual engine spec, signed-off master blueprint, voice interaction spec, prompting/pricing research, the Sweden-first contractor workflow matrix and the contractor profit roadmap.

## Important status

- **Research and design only.** Nothing here is proof of customer outcomes, permission for outreach, authorization for spend, or approval to ship live integrations.
- **Vendor ROI claims remain hypotheses.** See ANV-42 §2 and ANV-43 for evidence tiers; no vendor had independent, workflow-level causal proof.
- **Simulation-only product caveat.** The LarpCity frontend remains a simulation with synthetic data. Research does not change that release boundary.

## Documents

| Issue | Title | Primary file | Documents |
|---|---|---|---|
| ANV-35 | Phase-one deep-tech intelligence vault | [01_deep_tech_vault.md](01-deep-tech-vault/01_deep_tech_vault.md) | [01_deep_tech_vault.md](01-deep-tech-vault/01_deep_tech_vault.md); [01_deep_tech_vault.json](01-deep-tech-vault/01_deep_tech_vault.json) |
| ANV-36 | ANVIL OS OSS stack manifest | [02_stack_manifest.md](02-stack-manifest/02_stack_manifest.md) | [02_stack_manifest.md](02-stack-manifest/02_stack_manifest.md); [02_stack_manifest.json](02-stack-manifest/02_stack_manifest.json) |
| ANV-37 | Visual engine spec (city renderer + HUD) | [03_visual_engine_spec.md](03-visual-engine-spec/03_visual_engine_spec.md) | [03_visual_engine_spec.md](03-visual-engine-spec/03_visual_engine_spec.md) |
| ANV-38 | ANVIL OS master blueprint (signed off) | [04_anvil_master_blueprint.md](04-anvil-master-blueprint/04_anvil_master_blueprint.md) | [04_anvil_master_blueprint.md](04-anvil-master-blueprint/04_anvil_master_blueprint.md); [16_review_worker_outputs.json](04-anvil-master-blueprint/16_review_worker_outputs.json) |
| ANV-39 | Voice-first onboarding, continuous work and Turbo controls | [anv39_interaction_spec.md](05-voice-interaction-spec/anv39_interaction_spec.md) | [anv39_interaction_spec.md](05-voice-interaction-spec/anv39_interaction_spec.md) |
| ANV-40 | Prompting, games/casino mechanics and metered AI plans | [anv40_final_cited_comparison.md](06-prompting-and-ai-pricing/anv40_final_cited_comparison.md) | [anv40_final_cited_comparison.md](06-prompting-and-ai-pricing/anv40_final_cited_comparison.md) |
| ANV-42 | 16-worker DeepSwarm contractor revenue and operations matrix (Sweden first) | [workflow_matrix.md](07-contractor-workflow-matrix/workflow_matrix.md) | [workflow_matrix.md](07-contractor-workflow-matrix/workflow_matrix.md); [workflow_matrix.json](07-contractor-workflow-matrix/workflow_matrix.json); [gap_register.csv](07-contractor-workflow-matrix/gap_register.csv); [oss_reuse_map.csv](07-contractor-workflow-matrix/oss_reuse_map.csv); [evidence_ledger.csv](07-contractor-workflow-matrix/evidence_ledger.csv); [worker_receipts.json](07-contractor-workflow-matrix/worker_receipts.json); [mock_test_results.json](07-contractor-workflow-matrix/mock_test_results.json) |
| ANV-43 | Contractor profit roadmap and stage gates | [anv43_roadmap.md](08-contractor-profit-roadmap/anv43_roadmap.md) | [anv43_roadmap.md](08-contractor-profit-roadmap/anv43_roadmap.md); [anv43_roadmap.csv](08-contractor-profit-roadmap/anv43_roadmap.csv); [anv43_offer_model.json](08-contractor-profit-roadmap/anv43_offer_model.json) |

## Contents by issue

### ANV-35 — Phase-one deep-tech intelligence vault

- `01-deep-tech-vault/01_deep_tech_vault.md` — 16-worker DeepSwarm vault: 6 domains, 276 entries, independent source verification
- `01-deep-tech-vault/01_deep_tech_vault.json` — Structured vault data (entries, evidence, metadata)

### ANV-36 — ANVIL OS OSS stack manifest

- `02-stack-manifest/02_stack_manifest.md` — Curated OSS stack: 35 core repos, 63 expanded/registry repos, API/licence/gap notes
- `02-stack-manifest/02_stack_manifest.json` — Structured stack manifest

### ANV-37 — Visual engine spec (city renderer + HUD)

- `03-visual-engine-spec/03_visual_engine_spec.md` — WebGPU/WebGL, geospatial, graph, typography, motion and design tokens

### ANV-38 — ANVIL OS master blueprint (signed off)

- `04-anvil-master-blueprint/04_anvil_master_blueprint.md` — Controller audit: keep/reframe/kill, final 5-agent DAG, build order and gates
- `04-anvil-master-blueprint/16_review_worker_outputs.json` — 16 Controller review-worker outputs and purge log data

### ANV-39 — Voice-first onboarding, continuous work and Turbo controls

- `05-voice-interaction-spec/anv39_interaction_spec.md` — Interaction spec v0.7; includes frontend-only release clearance and unresolved pilot gates

### ANV-40 — Prompting, games/casino mechanics and metered AI plans

- `06-prompting-and-ai-pricing/anv40_final_cited_comparison.md` — Final cited comparison for Systems Builder and ANV-34

### ANV-42 — 16-worker DeepSwarm contractor revenue and operations matrix (Sweden first)

- `07-contractor-workflow-matrix/workflow_matrix.md` — Primary report: vendor evidence vs proven outcomes, workflow matrix, compliance and OSS gaps
- `07-contractor-workflow-matrix/workflow_matrix.json` — Structured matrix and gap register
- `07-contractor-workflow-matrix/gap_register.csv` — 20 prioritized gaps
- `07-contractor-workflow-matrix/oss_reuse_map.csv` — OSS reuse map by workflow
- `07-contractor-workflow-matrix/evidence_ledger.csv` — 163 unique sources with verification status
- `07-contractor-workflow-matrix/worker_receipts.json` — 16 worker receipts, timing, token and cost telemetry
- `07-contractor-workflow-matrix/mock_test_results.json` — 7/7 mock pipeline checks passed

### ANV-43 — Contractor profit roadmap and stage gates

- `08-contractor-profit-roadmap/anv43_roadmap.md` — Build Now / Build Next / Optional, transition thresholds, offer trace and incrementality model
- `08-contractor-profit-roadmap/anv43_roadmap.csv` — Roadmap table
- `08-contractor-profit-roadmap/anv43_offer_model.json` — Offer and incrementality model

## Provenance

- Source system: Paperclip issues ANV-35, ANV-36, ANV-37, ANV-38, ANV-39, ANV-40, ANV-42 and ANV-43.
- ANV-42 was produced by 16 distinct DeepSeek Flash workers (`deepseek/deepseek-v4.1-flash-1214`), 37 calls, 424,657 tokens, $0.357142 against a $2.00 cap; 7/7 mock checks passed; 317/344 findings verified or annotation-verified.
- ANV-42 exports were downloaded from the published Paperclip attachments; earlier issues were copied from their published workspace artifacts / Paperclip documents.
- `manifest.json` records the SHA-256 digest and byte size of every file for integrity checks.

## Gaps and compliance boundaries (ANV-42 / ANV-43)

See `07-contractor-workflow-matrix/gap_register.csv` for the 20 tracked gaps. The largest Sweden-first gaps are Swish/BankID checkout, Swedish accounting/payroll/AGI/ROT, Google Business Profile API access, consent and opt-out enforcement, supplier pricing, Swedish-language AI phone support and OSS dispatch/job-costing depth. AGPL-3.0/GPL-3.0 and scraping ToS/GDPR risk require a legal decision before any production dependency.

No secrets, credentials or customer personal data are included in this archive.
