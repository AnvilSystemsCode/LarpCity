# 05 — Contractor Profit Roadmap: Build Now / Next / Optional, Stage Gates, Offer Trace & Incrementality Model

| Field | Value |
|---|---|
| Issue | [ANV-43](/ANV/issues/ANV-43) — Rank contractor workflows by incremental profit and define stage gates |
| Parent | [ANV-34](/ANV/issues/ANV-34) — Design ANVIL OS and prototype its contractor command center |
| Author | Controller (`38f59ec0-0c32-4b82-be12-75e3055b52ee`) |
| Date | 2026-12-20 (UTC) |
| Status | **Decision-ready roadmap. Research/design only — no approval for live sends, SMS, live Fortnox writes, production pricing, spend, or any gate bypass.** |
| Scope | Audit ANV-42 evidence against the latest ANV-34 functionality brief and ANV-38; publish Build Now / Next / Optional roadmap by contractor size; stage-transition thresholds; buy/reuse/build; effort, confidence, downside; one offer trace; attribution vs incrementality; contribution and MoM model; preserved release gates. |
| Primary inputs | ANV-34 functionality brief comment `ef3f6090` (2026-12-20T02:43:58Z) and frontend release brief `801fdfb2` (02:53:17Z); [ANV-38 `04_anvil_master_blueprint`](/ANV/issues/ANV-38#document-04_anvil_master_blueprint) rev `b24cc793`; [ANV-42 `workflow_matrix`](/ANV/issues/ANV-42#document-workflow_matrix) rev `661adea1`; [ANV-39 `interaction-spec`](/ANV/issues/ANV-39#document-interaction-spec) v0.5 (latest revision `97b029e0`, updated 03:16Z); ANV-40 `6f14e2a3`; ANV-36 manifest. |
| Companion outputs | `05_contractor_profit_roadmap` (this document) · roadmap CSV and offer-model JSON attached to ANV-43 |

**Label legend used throughout:** **Evidence** = sourced in ANV-42/ANV-38 and traceable; **Estimate** = Controller judgment with stated basis; **Hypothesis** = must be tested by a pre-registered pilot; **Gate** = binding approval/release condition. Vendor-reported outcome claims are always hypotheses, never evidence of causal ROI.

---

## 0. Controller verdict (one screen)

1. **The profit wedge is one closed loop, not a feature catalogue:** offer → qualified lead → paid deposit → completed job → actual job cost → refund/credit → reconciled contribution → verified `WinEvent`, measured against a holdout. If a workflow does not increase that loop's **incremental contribution** or reduce a **verified cash outlay**, it is not Build Now.
2. **Build Now is narrow:** (a) ship the already-cleared frontend-only simulation under ANV-39 §21 (cleared and queued with ANV-34's 16-worker frontend brief); (b) thin Paperclip backend spine, approvals, cost meter and `WinEvent` ledger; (c) Swedish money layer via Stripe Checkout/Payment Links + Swish/Klarna; (d) cross-channel offer kit with human-approved email/GBP/website and **held sends**; (e) job-costing v0 on actual hours, receipts and approved pricebook; (f) consent ledger and held-send inbox; (g) experiment/holdout engine; (h) AI phone and Fortnox only as **synthetic / gated prototypes**.
3. **Do not build or enable now:** live SMS (D4), live Fortnox writes (D3), persistent transcript storage beyond the interim default (D6), pricing/credit/boost UI (D2), autonomous ads or budget changes, autonomous tax/payroll filings, auto-reject hiring, supplier auto-ordering, scraping gated boards, or any "proven ROI / 20% lift / MoM growth" claim before holdout evidence clears.
4. **Beachhead is Solo (1–2 techs)** because it needs the shortest offer-to-cash loop and least integration surface. **Multi-crew (3–10)** is the margin expansion. **Commercial (10+ / projects & BRFs)** is gated on measurable team, revenue, project, materials and data-readiness thresholds — not on feature upsell.
5. **ANV-42 evidence supports the thesis but not any vendor ROI claim.** 16/16 workers completed, 344 findings, 317 verified/annotation-verified, 26 partial, 1 excluded, 163 sources. No independent causal ROI exists for ServiceTitan, Housecall Pro or GoHighLevel; their outcome numbers are vendor-reported. The Swedish end-to-end loop is closed by **no** vendor reviewed.
6. **ANV-34's latest direction (ship the frontend to live quickly) is honored only inside the existing scoped clearance** (ANV-39 §21, conditions `C1`–`C10`). That clearance explicitly excludes connectors, mic capture, persistence, SMS/calls, backend writes, and pricing UI. Backend and live-data gates remain closed.
7. **Sweden-first gaps are hard gates, not backlog niceties:** Swish/BankID/ROT checkout, Swedish accounting/payroll/AGI, consent/opt-out enforcement, GBP API access, Swedish-language AI phone, supplier pricing, and OSS dispatch/job-costing depth (ANV-42 G-04, G-05, G-06, G-07, G-08, G-09, G-10, G-14, G-20).
8. **One worked order (illustrative, Estimate):** 24,900 SEK incl. VAT EV-charger offer → 1,500 SEK post-completion credit → net revenue 18,720 SEK → actual job COGS 12,914 SEK → **gross contribution 5,806 SEK (31.0%)** → **operating contribution 3,506 SEK (18.7%)** after allocated CAC, tooling and overhead. Without actual job costing, the quoted gross contribution would have been 8,192 SEK (41.1%); the gap is **2,386 SEK**, mostly labor overrun (860 SEK), refund (1,200 SEK), material overrun (300 SEK) and vehicle (50 SEK).
9. **One worked cohort (illustrative, Estimate):** 4,000 eligible households split 3,200 treated / 800 holdout; 51 treated vs 4 holdout bookings → 1.594% vs 0.500% → **35 incremental jobs** (95% Newcombe CI 7.3–53.6; Fisher exact two-sided p = 0.016). Attributed revenue 985,442 SEK vs **incremental revenue 676,284 SEK**; incremental gross contribution 223,858 SEK; campaign cost 75,000 SEK → **net incremental contribution 148,858 SEK, 95% CI −28,403 to +267,998** → **do not scale or claim MoM until a second pre-registered cohort replicates it.** Point-estimate MoM: +13.5% net revenue (CI +2.8% to +20.7%).
10. **Release gates are preserved in full** (§6): ANV-39 §17.2–17.9 pilot criteria; D2/D3/D4/D6 unresolved with named owners and interim guardrails; approval matrix; synthetic contacts; held sends; no fake wins; no hidden spend; measurement/claim gates.

---

## 1. Scope, inputs and method

### 1.1 What this audit does

- Traces every capability in the latest ANV-34 functionality brief to ANV-42 evidence and an explicit verdict.
- Checks the brief and ANV-42 recommendations against ANV-38's signed-off architecture, invariants and do-not-ship list.
- Ranks initiatives by **expected incremental profit** (topline contribution and/or verified bottom-line cash saved) and evidence confidence.
- Defines contractor-size stages and measurable transition thresholds.
- Traces one cross-channel offer end-to-end through payment, refunds and actual job costs.
- Defines how to separate attributed revenue from incremental revenue with holdouts, how to avoid double-counting labor savings, and how to quantify contribution and MoM impact with assumptions and stop rules.
- Keeps every existing release gate intact.

### 1.2 What this audit does not do

- It does not approve live outreach, SMS, Fortnox writes, spend, pricing UI, hiring decisions, tax filings or deployments.
- It does not treat vendor marketing or ANV-42 "verified URL" status as causal outcome proof.
- It is not legal, tax or investment advice. Swedish counsel/accountant review is required before implementing marketing, payments, payroll, tax, recording or hiring automation (ANV-42 §12).

### 1.3 Inputs and revisions checked

| Input | Revision / timestamp | What it contributes |
|---|---|---|
| ANV-34 latest functionality brief (comment `ef3f6090`) | 2026-12-20T02:43:58Z | The 25+ capabilities to audit, including "depending on size", profit focus, and moving a contractor from stage to next. |
| ANV-34 frontend release brief (comment `801fdfb2`) | 2026-12-20T02:53:17Z | 16-worker frontend build, simulation visible, no backend; four scenes. |
| ANV-34 latest human direction (`8aa270de`, `cb57a7b8`) | 03:06Z / 03:11Z | Ship the cleared frontend quickly; clear disk; no backend yet. |
| [ANV-38 blueprint](/ANV/issues/ANV-38#document-04_anvil_master_blueprint) `04_anvil_master_blueprint` | rev `b24cc793`, 03:01:07Z | Binding architecture, safety invariants, Phase 0/1 order, D1–D8 rulings, do-not-ship list. |
| [ANV-42 workflow matrix](/ANV/issues/ANV-42#document-workflow_matrix) `workflow_matrix` | rev `661adea1`, 03:13:41Z | Vendor/workflow evidence, 20 gaps (G-01–G-20), OSS reuse map, segment views, limitations. |
| [ANV-39 interaction spec](/ANV/issues/ANV-39#document-interaction-spec) `interaction-spec` | v0.5, latest revision `97b029e0`, 03:16:31Z | §17 pilot release criteria, §21 scoped frontend clearance C1–C10 / REL-01–REL-10. |
| ANV-40 `final-cited-comparison` | rev `6f14e2a3` | Accepted design signal (ANV-38 D8); not re-litigated here. |
| ANV-36 stack manifest | ANV-36 artifacts | Baseline OSS repos and licences reused by ANV-42. |

### 1.4 Ranking method

Each workflow is scored on four questions:

1. **Does it move verified incremental contribution?** (cash in minus true variable cost, measured against a counterfactual) or **verified cash outlay avoided** (only when paid hours/contracts actually change).
2. **Is there evidence the capability exists and can be lawfully wired in Sweden?** ANV-42 evidence tiers, not vendor claims.
3. **What is the narrowest safe build?** Buy, reuse, or build; smallest slice that produces a measurable job/offer record.
4. **What gate must remain closed until evidence exists?** ANV-38/ANV-39 gates plus this document's claim gate.

**Build Now** = 0–90 days, required for the first profitable closed loop and pilot evidence; lowest legal/technical risk.
**Build Next** = after Phase 1 pilot gates and the named decision (D2/D3/D4/D6) or access arrives; evidence-producing expansion.
**Optional** = Phase 2+ research, scale-only, or lower-confidence/lower-leverage; deferred until data justifies it.

---

## 2. Evidence audit vs ANV-34 functionality brief and ANV-38

### 2.1 What ANV-42 established — and what it did not

**Established (Evidence):**

- **Vendor surface vs outcomes:** ServiceTitan has the deepest field-service coverage (scheduling, dispatch, pricebook, job costing, accounting API) but is quote-only, targets 4+ trucks, has US-centric MAX features "coming soon", and no Sweden/EU evidence. Housecall Pro has transparent SMB USD pricing and strong booking/payments/CSR AI/job costing but terms are US/Canada-only and its API is top-tier-gated. GoHighLevel has strong funnels/CRM/order forms/calendars/messaging/Voice AI but no dispatch, routing, technician app, job costing, inventory, payroll or Swedish accounting evidence; no EU data residency; DPA permits transfers to any country; annual-price inconsistency (S012, S102, S104, S136).
- **No independent causal outcome proof** for any of the three vendors. SEC-filed ServiceTitan financials are corporate, not customer-level ROI (S088, S089). All quantified operational claims are vendor-reported (S002, S036, S038, S046).
- **The Swedish end-to-end loop is not closed by any vendor.** Core gaps: Swish/BankID/ROT and recurring/dispute limits (G-06), Swedish accounting/payroll/AGI/VAT (G-07), GBP API gated and consent-constrained (G-04), consent/opt-out across SMS/email/WhatsApp/calls (G-05), supplier/materials pricing and reconciled job costing (G-08), OSS dispatch/scheduling depth (G-09), Swedish-language AI phone and recording constraints (G-10), gated hiring/BRF/ads APIs (G-11, G-12, G-13), AGPL/GPL/licence and scraping risk (G-14), no OSS website/checkout (G-15), review policy constraints (G-16), no proven MoM/profit analytics (G-17), unpublished implementation costs (G-18), GoHighLevel unsafe as sole OS (G-19), governance/approval boundaries not implemented by vendors (G-20).
- **OSS reuse is real but shallow where it matters most for profit:** robust primitives exist for routing (VROOM, OSRM), voice (LiveKit, Pipecat, ElevenLabs SDK), orchestration (Paperclip), accounting ledgers (BigCapital, Accounted, NONOX), CRM (Twenty), campaigns (Mautic, Sellbird, Postiz). There is **no mature OSS field-service suite** for dispatch + job costing + reconciled profit; Crewtavo (AGPL-3.0, 43 stars) is the only job-costing candidate and is a licence/scale decision. No OSS supplier price feed or Swedish wholesaler API was found (S144–S146, S159).

**Not established (do not claim):**

- That any workflow lifts contractor revenue or margin. ANV-42 §12: "No causal ROI evidence exists for any workflow/vendor."
- That a vendor is Sweden-compliant, EU-resident, or Swedish-language-ready.
- That AI voice latency targets (sub-200ms etc.) or Swedish voice quality are met.
- That a review funnel, reactivation campaign, ads copilot or upsell/membership engine produces positive incremental contribution.
- That a contractor can be moved to a larger tier by software alone without the operational readiness thresholds in §3.

**Known evidence conflicts/defects carried forward (Evidence):** GoHighLevel annual price $4,970 vs $2,970 (S012, S102); ServiceTitan Dispatch Pro 6% vs 10% drive-time claims (S038); Housecall Pro API MAX vs XL (S007, S008); Prospektbasen 33,500+ vs FaktaBRF ~30,400 BRFs (S058–S062); Mautic licence is GPL-3.0 per ANV-36 manifest despite one worker labelling it AGPL; 26 findings partial and 1 excluded; no paid/gated sources accessed.

### 2.2 ANV-34 functionality brief → evidence → verdict → disposition

Verdicts: **EVIDENCED** = capability exists (market/OSS) but outcome unproven · **PARTIAL** = pieces exist, significant gap · **GAP** = no adequate capability/path found · **GATED** = exists but legal/access/decision gate blocks now · **CONFLICT** = brief conflicts with ANV-38 invariants or vendor limits.

| # | ANV-34 brief capability | ANV-42 evidence read | Verdict | ANV-38 / ANV-39 constraint | Disposition |
|---|---|---|---|---|---|
| B01 | Functionality depends on contractor size | No vendor defines a measurable stage model; segment views show different workflow priorities for Solo/Multi/Crew/Commercial (ANV-42 §5). | **GAP** | Verified outcomes only; no fake progress. | **Build Now:** stage definitions and measurable thresholds (§3.1); gate features by stage + data readiness. |
| B02 | Connect to GBP | GBP APIs not open; access request per Cloud project (~14 days), verified locations only, reply moderation, prior specific express consent for automated replies/edits; no OSS GBP manager (G-04, WF-03/WF-14; S024–S028, S108). | **GATED** | Human approves replies/edits; no incentives/fake reviews; consent. | **Now:** manual/human-in-loop GBP checklists + apply for API access. **Next:** X3 review funnel after access/counsel. |
| B03 | Connect website and domain, fast basic website build/update | GHL funnels/websites strong; ST/HCP no website builder; no OSS website/CMS builder in ANV-36; Payload (MIT) and next-sitemap (MIT) are reuse pieces; Stripe Payment Links avoid custom checkout (WF-01/02; S012, S021, S022). | **PARTIAL** | Human approves public claims, prices, legal/ROT text; cookie consent. | **Now:** N4 offer kit — REUSE Payload/existing site + Stripe Payment Links; no website-builder-from-scratch. |
| B04 | Lead capture + funnel (message new leads, "make sure they buy") | GHL strong forms/CRM/workflows/unified inbox; ST/HCP partial; no independent conversion outcome; consent/lawful basis prerequisite (WF-04; G-05). | **PARTIAL** | No messaging without documented lawful basis; human escalation; no binding price in auto-reply; held sends in pilot. | **Now:** N4/N6 lead intake + held-send reply drafts; **Next:** automated nurture only after consent ledger and reply-handling gate. |
| B05 | Reach old customers, campaigns visible on website | GHL workflows/campaigns; Mautic (GPL) / Sellbird (AGPL); soft opt-in only for similar products to existing customers; stale lists need re-consent; no causal lift evidence (WF-15; S081, S083, S115, S116). | **PARTIAL** | Consent proof; human approves audience/copy/offer/send; opt-out immediate. | **Now:** N4/N6 email-only reactivation pilot with holdout; **Next/optional:** SMS/WhatsApp after D4 / channel case. |
| B06 | AI launches offer, paylink on website, collects upfront | GHL funnels/order forms; Stripe Payment Links/Checkout (125+ methods); Stripe Sweden supports Swish + Klarna (Swish no recurring/disputes); Installer.com supports Swish + ROT/grön teknik at checkout; GHL Nordic payments is a feature request (WF-01/08; S021, S022, S105–S107). | **EVIDENCED / GATED** | Human approves final price, terms, deposit %, ROT eligibility and refunds; no card data outside PCI provider. | **Now:** N3 money layer + N4 offer page with upfront deposit; **no** automatic ROT claims. |
| B07 | Talk to customer through SMS, email, WhatsApp | GHL/Twilio/Brevo APIs; no OSS BSP; consent/opt-out gate; WhatsApp opt-in + 24h window + templates; A2P is US-centric; LC Email $0.675/1,000 (WF-05/06/07; S012, S013, S029–S034). | **GATED** | **SMS OFF until D4**; email needs lawful basis/opt-out; WhatsApp needs opt-in/templates; quiet hours 21:00–08:00; STOP <5s. | **Now:** email + in-app only, consent ledger, held sends. **Optional:** O6 WhatsApp; SMS only after D4 clearance. |
| B08 | Hiring: post to Glassdoor/LinkedIn/Indeed, SEO, online rep, high-volume pipelines | Arbetsförmedlingen API free but employer account/ID/consent key; Indeed Sponsored Jobs API billing/terms; LinkedIn Job Posting API requires approval and is not accepting new partnerships; Join €17–20/active job/month; JobSpy scraping conflicts with terms; no OSS ATS (WF-21, G-11; S049–S056, S120–S126). | **PARTIAL / GATED** | Human approves screening criteria, rejections, offers; no auto-reject or protected-trait scoring; AI Act/GDPR/discrimination review. | **Next:** X7 Arbetsförmedlingen + Join + local consent-based pipeline; **Optional:** O3 ATS/programmatic. |
| B09 | Reviews post-job / review funnel | GBP policy: no incentives/fake reviews; prior express consent for automated replies; EU Omnibus bans fake reviews; no OSS review manager; no independent lift evidence (WF-14, G-16; S027, S028, S109, S156). | **PARTIAL / GATED** | Request only after genuine service; human-approved replies; no gating/suppression. | **Next:** X3 after GBP access; **Now:** manual link/QR workflow inside N4 with baseline metric. |
| B10 | Answering phone — AI receptionist books straight in | GHL Voice AI (LC Phone/Twilio only, rate unpublished); ST AI Voice US/Canada, cannot add notes/transcripts to job records; ElevenLabs API/SDK; LiveKit/Pipecat/Whisper/Kokoro blocks; no Swedish-language evidence; recording consent (Brottsbalken 4:9/GDPR), AI Act transparency (WF-12, G-10; S043–S048, S149, S154). | **PARTIAL / GATED** | Disclose AI; human transfer; no covert recording; D6 transcript retention unresolved; D4 for SMS follow-up; no swipe-card or binding quote by AI. | **Now:** N7 Swedish-language synthetic pilot only; **Next:** X2 production after §17.5 handoff replay and D6/legal. |
| B11 | Does their taxes / export customer list through accounting software | Fortnox API real (25 req/5s) but pricing partner/quote and sandbox unverified; Skatteverket AGI/ROT APIs require agreements; 7-year retention; Accounted (AGPL, Swedish VAT/AGI/BankID/MCP), NONOX (AGPL beta, v1.0 stated 2027), BigCapital (AGPL, no Swedish payroll/AGI) (WF-19/20, G-07; S070, S072–S075, S094–S097, S140–S143, S158, S161). | **GATED** | D3 Fortnox unresolved (fixtures only); accountant/human approves journals, VAT, AGI, payroll, ROT; no self-approved tax filing. | **Now:** N9 synthetic Fortnox connector + N10 accountant-ready export; **Next:** X5/X6 read-only then draft-only after D3 and accountant sign-off. |
| B12 | Make them buy more/spend more — new-offer campaigns, upsells | GHL order forms/upsells/memberships; ST memberships + Field AI (MAX "coming soon", +11% ticket vendor claim); HCP recurring plans on Max; no independent margin/upsell evidence; Swedish consumer/membership terms need review (WF-16; S001, S002, S006, S015, S076). | **PARTIAL** | Approved pricebook only; human approves discounts, bundles, recurring charge consent; no emergency/vulnerable-customer upsell. | **Next:** X4 memberships/upsells; not Build Now. |
| B13 | Optimize routes / place crews ideally | ST Dispatch Pro and HCP route optimization exist (vendor claims; conflicting 6% vs 10%); GHL none; VROOM/OSRM BSD primitives, vrp/petgraph/duckdb-spatial; no OSS scheduling/dispatch UX or Swedish winter/traffic evidence; GDPR GPS (WF-11, G-09; S037–S041, S163). | **PARTIAL / GATED** | Dispatcher approves overrides, overtime, subcontractor assignment; employee GPS notice/GDPR. | **Next:** X1 buy vendor dispatch or build OSS wrapper; **Optional:** O5 real-time traffic. |
| B14 | Launch/optimize ads, Higgsfield or Meta plugin | Meta Marketing API permissions/tiers; Google Ads API developer token/tiers; ST Marketing Pro Ads Meta-only, Dynamic Call Tracking, fixed UTMs, no Lead Forms, 7-day click window; Higgsfield Ads Studio = image generation only (~$0.084/image illustrative), **no launch/budget/optimization endpoints**; no mature OSS optimizer (WF-23, G-13; S063–S069, S133, S137, S138). | **PARTIAL / CONFLICT** | Human approves budget, audience, creative/claims, offline conversion upload; Consent Mode v2; no autonomous spend. | **Next:** X8 human-approved ads copilot; **Optional:** O1 autonomous optimization only after attribution is clean; **do not** build a Higgsfield plugin. |
| B15 | Ecommerce-grade offer launch: email, SMS, checkouts for trades | GHL funnels/order forms; Stripe Checkout/Payment Links; no OSS offer/checkout builder; Crewtavo AGPL only; Swedish ROT/BankID adapter custom (WF-01/08, G-15; S021, S022, S105, S159). | **PARTIAL** | Human approves price/discount/terms/refund; PCI via provider. | **Now:** N3 + N4; **do not** build a custom website/checkout platform in Phase 1. |
| B16 | Clean payment and grow — direct correlation to revenue so they keep paying | Payments: Stripe + local rails; growth correlation requires reconciled job cost and holdout incrementality; no vendor proves MoM; analytics missing (WF-08/18/24, G-17; S076–S078, S089). | **GAP** | Verified wins only; no "20% lift" or ROI claim without pre-registered holdout + CI. | **Now:** N5 job costing + N8 experiment engine + N10 ledger; **Next:** X11 MoM dashboard; **Gate E** claim rules. |
| B17 | Manage people, payroll, replace admin staff, hire more | ST configurable payroll/commissions listing; HCP commissions; GHL none; Fortnox/Bokio payroll + AGI; NONOX OSS beta; Skatteverket AGI rules/API agreement (WF-20; S001, S006, S072, S073, S075, S097, S142). | **PARTIAL / GATED** | Human/accountant approves payslips, tax withholdings, AGI, bonuses, terminations; no autonomous hiring/firing or payment release. | **Next:** X6 partner payroll draft/export; **Optional:** O9 self-host evaluation. |
| B18 | Work management to see payout and overall MoM growth; data from website, GBP, calls answered/booked, SMS answer rates, demographics, job profitability | HCP shows cost/revenue/profit margin; ST job-costing reports; no vendor documents reconciled MoM dashboards combining accounting, payroll, ads, reviews and phone; no OSS contractor P&L/MoM layer; demographic data raises GDPR/minimisation questions (WF-24, G-17; S076, S078, S089). | **GAP** | Definitions approved by accountant; label vendor-reported vs verified; privacy basis for demographics (avoid special-category data). | **Now:** N5 actual job costing + N8 events; **Next:** X11 MoM/profit dashboard from ledger + event log; **no** demographics collection now. |
| B19 | Materials upsells, costs, "really accountant" — what makes more by job type, optimize schedule | ST Pricebook API + inventory; HCP pricebook/job costing; GHL none; no OSS supplier price feed; Swedish wholesalers via Totaltid/SoftOne/Mowin commercial/EDI, no public API docs, some price lists customer-only; Crewtavo AGPL only (WF-17/18, G-08; S076, S077, S079, S144–S146, S159). | **PARTIAL / GAP** | Human approves material substitutions, supplier choice, client pricing, POs; never auto-order; hide margins by permission. | **Now:** approved pricebook + actual receipts in N5; **Next:** X9 supplier/pricefeed pilot; **Optional:** O2 EDI/auto-order (never autonomous). |
| B20 | BRF and commercial project outreach + land meetings | Bolagsverket API: company/board data, no email/phone, 5,000 SEK setup + 1,000–24,000 SEK/month; Prospektbasen/FaktaBRF conflicting counts/no public pricing; Licitera free public procurement API; Byggfakta quote; BRFs generally private board decisions not LOU; legitimate-interest + Marketing Act opt-out (WF-22, G-12; S057–S062, S127–S130). | **PARTIAL / GATED** | Human approves list source, legitimate-interest record, sequence; no scraped personal emails; no consent-list sale. | **Next:** X10 small lawful B2B pilot with Bolagsverket backbone + licensed data quote; **Optional:** O10 tender feed. |
| B21 | "Run a 16 DeepSwarm to figure out what others proved and how much we can take from OSS — full solution" | Completed in ANV-42 (16/16 workers; 35 core + 52 expanded repos; 20 gaps; licence map). | **DONE (research)** | ANV-38 purge log and ANV-42 limitations apply; no 16-agent verification of Stage 3. | Not a product feature. Use ANV-42 as evidence ledger; do not re-run for the same question. |
| B22 | "Get clear with Controller on what moves the needle most vs nice to have; focus on profit; clearly go from next stage to next" | This document. | **DONE (this doc)** | Keep release gates; stage thresholds must be measured. | Roadmap §3; offer trace §4; measurement §5; gates §6. |

### 2.3 ANV-38 conformance check

**Kept and enforced (binding):**

| ANV-38 rule | How this roadmap conforms |
|---|---|
| Paperclip is the single durable control plane; "Hermes" is a thin voice gateway, not a second agent framework; `NousResearch/hermes-agent` is not Phase 0–1 runtime. | Every roadmap write goes through Paperclip tasks/approvals/event log; N7 uses Paperclip runs + LiveKit/agents + ElevenLabs SDK. |
| 5-agent DAG owns distinct jobs (`GROK-GRID`, `GROK-NERVE`, `GROK-SUPPLY`, `GROK-MEDIA`, `GROK-TALENT`). | Roadmap mapping: N4/N6/X3/X8/O1 → MEDIA; N5/N10/X5/X6/X9/O2 → SUPPLY/NERVE; N1/N3/N7/N8/N9/X1/X2/X7/X11 → NERVE + TALENT; X12 → GRID; all gated by Paperclip. |
| Voice never writes; external writes are preview → human approval → execute → event log; live sends held; synthetic contacts. | N4/N6 hold every outbound; N7 synthetic only; no connector write path in Build Now except approved payment collection. |
| `WinEvent` is the only thing that increments the goal meter; messages/tokens/drafts are not wins. | §4.5 and §5 define finalized `WinEvent` only after payment, refunds and cost reconciliation; provisional events labelled pending. |
| Cost meter: pre-action estimates; 80% soft/100% hard server cap; >$5/>20%, >$25/>50% confirmations; no auto-reload; Calm default; Hyper/Turbo opt-in per batch. | N1 and N8 enforce caps; campaign spend is human-approved; no pricing/boost UI (D2). |
| No fake wins, no casino/LDW/scarcity mechanics; honesty adaptation (D7). | §6.6 do-not-ship; claims tied to holdout CIs. |
| Verified or labelled; no estimate as fact. | Every number in §4/§5 is labelled illustrative Estimate; evidence IDs cited. |
| Credentials never reach the voice model; least privilege; read-only default; write tools draft-only. | N7/N9 enforce tool-layer allowlists; D3 keeps fixtures only. |
| Transcripts interim 30-day user-deletable; no training; D6 unresolved. | No persistent transcript storage in Build Now; N7 synthetic only; X2 gated on D6. |

**Corrected / demoted from the brief to conform to ANV-38 + ANV-42:**

- **"AI does their taxes"** → cannot be autonomous. Build only draft/export with accountant approval; integrate Fortnox/Bokio; D3 unresolved; no live writes.
- **"Launch and optimize ads" + Higgsfield plugin** → Higgsfield is image generation only; Meta/Google APIs are gated and attribution under-reports long sales cycles. Only a human-approved ads copilot; no autonomous budget changes.
- **"Higgsfield or similar to launch ads"** → not a roadmap item; creative generation can be a content input inside X8, not an ad-launch integration.
- **"Automate hiring/rejections"** → no auto-reject, no protected-trait scoring; human approves screening criteria/rejections/offers; EU AI Act high-risk employment rules may apply.
- **"Full-on autonomous OS / always working"** → no second control plane, no unapproved external writes, no "20% lift" copy before EXP-02 CI lower bound clears.
- **"Custom Rust kernel / world model"** → no unbenchmarked Rust claims; Phase 0/1 uses existing repos and thin adapters.
- **"Materials auto-upsell/ordering"** → suggestions only from approved pricebook; human approves POs/substitutions; supplier APIs are partner-gated.
- **"Direct correlation to revenue so they continue to pay"** → valid goal, but must be measured as **incremental contribution vs holdout**, not attributed revenue; pricing/packaging deferred to Finance (D2).

### 2.4 Audit conclusion

The brief is directionally right about where profit sits — **offers, response speed, reviews, old-customer reactivation, AI phone, job costing, materials and scheduling** — but ANV-42 shows most of those are unproven in Sweden and several are gated. The defensible sequence is: **get the offer-to-cash-to-job-cost loop correct and measured first**, then add operational depth for larger contractors only as their measured data readiness and team size justify it.

---

## 3. Roadmap by contractor size

### 3.1 Size definitions and measurable transition thresholds

Stage names are about **operating reality**, not software tier or vanity. Every threshold is measured from the contractor's approved ledger/accounting export, time logs, event log and HR/payroll records. Thresholds must hold for **2 consecutive months** unless stated otherwise; financial thresholds use **3-month rolling average net of VAT**. A contractor can always use Build Now workflows; larger-stage features unlock only when thresholds are met and gates are open.

| Stage | Size definition | Core job to be done | Primary profit levers | Default posture |
|---|---|---|---|---|
| **Solo** | 1–2 field electricians; owner operates and sells | Convert demand to paid jobs; stop admin drag; see true margin per job | Offer response time, upfront payment, review/reputation, reactivation, basic job costing | Mobile-first; low fixed cost; synthetic/read-only until pilot gate |
| **Multi-crew** | 3–10 field electricians; at least one dispatcher/office admin or owner-dispatch | Fill and route crews; collect reliably; know margin by job/tech; reduce rework | Dispatch/routing, deposits/progress billing, AI phone, job costing, memberships/upsells, payroll/commissions, ads attribution | Human-approved operations; pilot with one real tenant |
| **Commercial** | 11+ field electricians or 3+ crews; projects, BRFs, procurement; project leads | Win and deliver multi-stage projects profitably; procure materials; hire and comply | Reconciled project profit, materials/pricebook, BRF/commercial outreach, hiring, ads, accounting/payroll, governance | Evidence-rich; enterprise controls; legal/compliance review first |

#### Solo → Multi-crew transition thresholds (all required)

| # | Threshold (measurable) | Data source | Why this unlocks Multi-crew |
|---|---|---|---|
| S1 | **≥3 active field electricians** for ≥60 days, or 2 distinct crews | HR/payroll/contractor records | Multi-crew dispatch/payroll problems exist only with simultaneous crews |
| S2 | **≥15 completed jobs/month** and **≥20 days/month with 2+ concurrent jobs** | Event log + calendar | Enough volume to justify scheduling/dispatch tooling |
| S3 | **≥0.75 MSEK net revenue/month** (3-month rolling average) | Approved ledger export | Supports software + adapter cost without consuming margin |
| S4 | **≥80% of completed jobs have actual labor hours and material costs** reconciled for 2 consecutive months | Job-costing/ledger | Garbage data makes dispatch/margin features harmful |
| S5 | **Owner/dispatcher spends ≥5 h/week on scheduling/payroll**, or **≥10% of jobs rescheduled** | Time survey + event log | Quantifies the admin bottleneck for AI phone/dispatch |
| S6 | **≥3 employees on payroll**, or **≥2 electrical hires in trailing 6 months** | Payroll/HR record | Payroll/commission workflows become relevant |
| S7 | **Consent ledger and approval matrix in use**; no unresolved opt-out/complaint incident | Event log audit | Scale features require governance before more channels |

**Unlock when S1–S7 hold for 2 consecutive months:** Multi-crew onboarding, X1 dispatch pilot (or vendor dispatch), X2 AI phone production after §17.5/D6, X6 payroll/commission export, X4 memberships/upsells, X8 ads copilot, X11 MoM dashboard.

#### Multi-crew → Commercial transition thresholds (all required)

| # | Threshold (measurable) | Data source | Why this unlocks Commercial |
|---|---|---|---|
| C1 | **≥10 field electricians or ≥3 crews**; **≥2 project leads/supervisors** | HR/payroll records | Project and workforce complexity is real |
| C2 | **≥2.5 MSEK net revenue/month** (3-month rolling average); **≥25% of net revenue from commercial/BRF/project work** | Approved ledger export | Commercial feature cost is justified; not just more residential volume |
| C3 | **≥5 concurrent projects** with milestone/stage billing | Event log + ledger | Requires project costing and progress billing, not single-job costing |
| C4 | **≥50% of material spend** through approved pricebook/supplier price list; **≥1 supplier price feed or portal workflow** | Procurement records | Materials margin is material; otherwise pricebook debt grows |
| C5 | **≥90% of jobs have actual labor + materials + subcontractor costs reconciled**; **12 months clean data** | Job costing + ledger | Enables trustworthy MoM, job-type profitability and forecasting |
| C6 | **≥2 electrical hires/year** with time-to-fill tracked; **Elsäkerhetsverket/ID06/certification checks documented** | HR/compliance records | Hiring and site compliance are binding constraints |
| C7 | **Two pre-registered offer cohorts** show incremental gross contribution **95% CI lower bound > 0** after campaign cost; ledger reconciles within tolerance | Experiment engine + ledger | Claim and scale commercial growth on evidence, not vendor marketing |
| C8 | **Documented DPIA/consent ledger, approval matrix, VAT/payroll accountant review, and incident runbook** | Governance audit | Commercial/BRF/employee data raises the stakes |
| C9 | **MoM dashboard reconciled to ledger with variance < 1%** for 3 months | Finance reconciliation | Prevents false precision and mispriced tier upgrades |

**Unlock when C1–C9 hold for 3 consecutive months (C5/C7/C9 require 6–12 months where stated):** Commercial onboarding, X5 reconciled profit v1, X7 hiring pipeline, X9 materials supplier pilot, X10 BRF/commercial outreach, X12 project feasibility, O1/O2/O4/O10 evaluation.

**Pricing/value gate (applies to all stages; D2 remains Finance):** Do not show pricing, credit or boost packaging until Finance signs off and at least one verified pilot demonstrates **incremental contribution to the contractor ≥ 3× the proposed monthly fee** with a 95% CI lower bound **> 1× the fee** (or an agreed equivalent free-trial gate). No "ROI" or "pays for itself" copy before that gate clears.

**Stage threshold rules:** thresholds are assessed monthly from source data; no sales override without a documented exception record; reaching a size threshold does **not** auto-enable a gated feature (D2/D3/D4/D6, §17 criteria and §6.4 gate table still apply); failure of any threshold returns the account to the lower stage's default feature set, never silently revokes data access.

### 3.2 Build Now (0–90 days) — smallest closed profit loop

Legend: **Move** = BUY (commercial API/SaaS), REUSE (OSS with licence/legal gate), BUILD (thin custom layer). **Effort** = estimate in engineer-weeks for 1–2 engineers; excludes legal/vendor lead time; **Confidence** is Controller confidence in effort + outcome; **Downside** is what goes wrong / what we may waste.

| ID | Initiative | Sizes | Move | Dependencies | Effort (Est.) | Confidence | Downside / risk | Gate |
|---|---|---|---|---|---|---|---|---|
| **N2** | Ship cleared **frontend-only simulation** (opening scene, city reveal, stage switcher, digest mock, mobile/reduced motion). Cleared under ANV-39 §21 and queued/in flight with ANV-34's 16-worker frontend brief. | S, M, C | BUILD (existing frontend stack) | ANV-39 §21 clearance; deployment verification; no backend env | Already allocated (0 new from this roadmap; ANV-34/runner) | High on scope; Med on delivery | Simulation mistaken for live capability; disk/deploy issues; scope creep into backend/connectors | **C1–C10, REL-01–REL-10**; visible "Simulation" label; no connectors/mic/persistence/pricing |
| **N1** | **Paperclip spine**: tasks, approvals, budget reservation, event log, server-side cost meter, append-only `WinEvent` ledger. | S, M, C | BUILD on Paperclip (MIT) + Postgres | Self-host Paperclip; secrets store; run headers | 4–8 | High need / Med effort | A second control plane creeps in; cost meter diverges from invoices; event schema churn | D5 cost caps; D7; approval matrix; every action attributable/replayable |
| **N3** | **Swedish money layer**: Stripe Checkout/Payment Links, Swish/Klarna where supported, deposits, balance collection, human-approved refunds/credits, fee reconciliation. | S, M | BUY Stripe + BUILD thin Swedish adapter | Stripe account; counsel review of consumer/ROT/refund terms; N1 for event log | 2–4 | Med | Swish lacks recurring/disputes; refund/chargeback handling manual; payment fees and ROT eligibility misconfigured; PCI scope if custom card handling | Red: human approves amounts, refunds, credits, deposit %; no card storage outside PCI provider; no auto-charge without mandate |
| **N4** | **Cross-channel offer kit**: one offer page (REUSE Payload MIT or existing site), Stripe paylink, GBP/website update checklist, human-approved email sequence (listmonk internal or Mautic isolated), UTM/source capture, review ask link/QR. | S, M | REUSE Payload / listmonk + BUY Stripe + BUILD glue | Domain/hosting; email sending domain with SPF/DKIM/DMARC; consent ledger N6; content approval | 3–6 | Med | Deliverability/warm-up; consent/opt-out mistakes; public claims/ROT copy error; GBP API not yet available | Held sends; human approves public claims/prices/terms; no SMS/WhatsApp; no scraping |
| **N5** | **Job costing v0 + verified-win ledger**: quote vs actual labor hours, materials/receipts from approved pricebook, vehicle, fees, warranty reserve, refunds; contribution per job; `WinEvent` finalized only after reconciliation. | S, M, C | BUILD thin on ledger/time logs; REUSE Fortnox export via fixtures; no live writes | N1; N10 export format; time-capture UX (mobile-friendly); accountant definition sign-off | 3–6 | Med | Missing actual hours/receipts makes margin wrong; labor allocation disputes; crews resist time capture; "gross contribution" confused with profit | D3 fixtures only; human/accountant approves cost adjustments/write-offs; permission hides margins from field staff by default |
| **N6** | **Consent ledger + held-send inbox**: channel/purpose/source/timestamp/proof, suppression lists, STOP/opt-out propagation, human approval queue, quiet hours; email/in-app only. | S, M, C | BUILD | Counsel review (D4 scope); N1 | 2–4 | High | Legal review takes longer than build; opt-out edge cases; held queue bottlenecks (operator time) | **SMS OFF until D4**; no live send without approval; STOP honored <5s; audit record |
| **N7** | **Swedish-language AI phone pilot** — synthetic contacts, scripted scenarios, disclosure, human transfer, cost-per-call meter, no persistence beyond interim default. | S, M | BUY ElevenLabs + REUSE LiveKit/agents + faster-whisper/Kokoro fallback; BUILD adapter | N1 cost meter; D6 legal review; telephony test number; §17.5 handoff suite | 6–12 | Low–Med | Swedish STT/TTS accuracy unknown; latency p50≤700ms/p95≤1.2s unproven; per-minute cost unknown; recording consent; mis-booked jobs | Synthetic only; no raw credentials to model; D4 off; D6 interim 30-day user-deletable; §17.5 replay |
| **N8** | **Experiment/holdout engine**: pre-registered offers, stratified randomization, geo-cell holdout for paid, suppression for owned list, dedupe, interim-look rules, CI reporting, ledger reconciliation. | S, M, C | BUILD | N1 event log; N5 revenue/cost events; offer IDs/UTMs | 2–4 | High | Underpowered tests; holdout contamination; peeking; attribution double count | No incremental/MoM claim without pre-registration + CI; no scale until replication (§5.8) |
| **N9** | **Fortnox synthetic connector prototype**: Tool-layer read-only allowlist, fixture tenant, draft-only write previews, idempotency keys, 429 backoff, per-tenant limiter 25 req/5s / 300 req/min. | M, C | BUILD on Paperclip tool gateway; BUY Fortnox after D3 | D3 Fortnox Integration Owner; N1 | 2–4 | Med | D3 stays unresolved; fixture drift from real API; auth/scope mistakes if live later | **Fixtures only; no live credentials/writes**; D3 owner sign-off before live |
| **N10** | **Accountant-ready ledger/customer export**: customer list, invoices, payments, refunds, VAT/ROT fields, job-cost CSV/ledger mapping; accountant review checklist. | S, M, C | BUILD thin; REUSE existing accounting export/API | Accountant definition sign-off; Fortnox/Bokio field mapping | 1–3 | High | Mapping/VAT/ROT errors; wrong chart of accounts; false confidence in "taxes done" | Human/accountant approves; no auto-filing; D3/D4/D6 unaffected |

**Build Now exit gate:** N1–N10 are in place enough to run **one synthetic end-to-end offer** (synthetic contacts, test payments in provider test mode or refunded live test per provider rules) and **one real pilot tenant only after** §6.2 criteria pass; a `WinEvent` reconciles from source payment to ledger and job cost; cost meter matches provider invoice within documented tolerance; holdout report is produced; zero unapproved outbound messages; zero live Fortnox writes; SMS off.

### 3.3 Build Next (90–270 days, gated) — expand where the first loop proves value

| ID | Initiative | Sizes | Move | Dependencies | Effort (Est.) | Confidence | Downside / risk | Gate |
|---|---|---|---|---|---|---|---|---|
| **X1** | **Dispatch, routing & crew placement** (first choice: buy vendor dispatch where licensed/available; else thin wrapper on VROOM/OSRM + vrp/petgraph). | M, C | BUY vendor **or** REUSE VROOM/OSRM (BSD-2) + BUILD wrapper | S1–S7; Swedish address/routing test; GDPR employee GPS notice; dispatch UX | 6–12+ (build path) | Low–Med | No OSS scheduling/dispatch UX; winter/traffic/ETA errors; double-booking; dispatcher distrust; vendor cost quote-only | Dispatcher approves overrides/overtime/subcontractors; employee notice; no GPS without basis; SSI/dedup tested |
| **X2** | **AI phone production + call handoff**: Swedish/English booking, human transfer, emergency path, call/transcript policy, per-minute cost tracking. | S, M, C | BUY ElevenLabs + REUSE LiveKit; BUILD workflow | N7 pilot; D6/legal; §17.5 replay (20 scenarios); telephony numbers; D4 if SMS follow-up | 4–8 additive | Med | Emergency/handoff failure; recording consent; cost per call erodes margin; AI mis-books or quotes price | D6 signed off; disclosure; §17.5 acceptance; human transfer; no binding quote |
| **X3** | **Reviews funnel + GBP workflow**: human-approved review requests after genuine service, link/QR, draft replies, baseline rating/response metrics. | S, M, C | BUY/integrate Google GBP API (after access approval); BUILD workflow | GBP API access (~14-day review); counsel; N4/N6 | 2–4 | Med | Policy suspension; fake-review/EU Omnibus risk; no causal lift; API quota/review moderation | No incentives/gating; prior express consent for automated replies; human approval |
| **X4** | **Memberships, service plans & upsells** from approved pricebook; renewal reminders in-app/email. | M, C | BUILD on N3/N5; REUSE Stripe subscriptions if applicable | S1–S7; Swedish consumer terms/VAT/ROT review; pricebook | 3–6 | Low–Med | Discount leakage; cannibalization; recurring consent disputes; Swish recurring limits | Human approves terms/pricing/discounts; explicit recurring consent; no upsell in emergency |
| **X5** | **Reconciled profit v1 + Fortnox live read**; job-type and tech-level margin; variance alerts; accountant review. | M, C | BUY Fortnox API (after D3) + BUILD analytics on DuckDB/ledger | D3 cleared; Fortnox partner/quote; N5 actuals; accountant sign-off | 4–8 | Med | Rate limits 25 req/5s; field mapping errors; missing actuals; vendor pricing unknown | D3 owner; read-only allowlist; write tools draft-only; accountant approves definitions |
| **X6** | **Payroll/commission & AGI draft/export** — partner with Fortnox/Bokio; do not build a payroll engine. | M, C | BUY/partner Fortnox/Bokio + BUILD export/preview | S1–S7; C6 for Commercial; accountant; Skatteverket agreements | 4–8 | Low | Statutory/tax errors; AGI monthly deadlines; collective agreement/ID06 complexity; provider cost unknown | Human/accountant approves payslips, tax, AGI, bonuses, terminations; no autonomous payment release |
| **X7** | **Hiring pipeline**: Arbetsförmedlingen API + Join/ATS + local consent-based candidate CRM; job ad drafts; objective criteria; compliance checklist. | M, C | BUY/Join + integrate Arbetsförmedlingen; BUILD workflow | Employer account/ID/consent key; discrimination/AI Act review; C1/C6 | 3–6 | Med | Gated boards; LinkedIn closed; scraping ToS/GDPR; automated screening liability | Human approves criteria/rejections/offers; no protected-trait scoring; ID06/Elsäkerhetsverket checks labeled |
| **X8** | **Human-approved ads copilot**: small-budget Meta/Google campaigns, creative proposals, first-party conversion events, Consent Mode, offline conversion upload review, weekly ROI report by channel. | S, M, C | BUY official ad APIs (google-ads-python Apache-2.0; Meta SDK platform licence) + BUILD copilot | Ad account access; consent mode; N8 holdout; human media buyer; spend cap | 2–5 | Low–Med | Attribution under-reports long cycles; ad policy rejections; spend leakage; creative/claims errors | Human approves budget/audience/creative/claims/uploads; hard spend cap; no autonomous optimization; Consent Mode v2 |
| **X9** | **Materials pricebook + supplier price-feed pilot**: approved pricebook, vendor sheets via exceljs, capped public-portal checks, wholesaler EDI/partner discussions (Totaltid/SoftOne/Mowin). | M, C | BUY/partner supplier EDI; REUSE Playwright MCP/exceljs; BUILD cache | C4; supplier agreements; legal/ToS review; N5 | 4–8 | Low | No public wholesaler API; partner delays; stale prices; scraping risk; purchase-price leakage | Human approves price updates, substitutions, POs; no auto-order; cache timestamp/provenance |
| **X10** | **BRF/commercial outreach pilot**: Bolagsverket registry backbone + licensed registry quote; lawful B2B sequence; meeting booking; CRM pipeline; success measured by booked meetings and closed jobs vs holdout. | C | BUY Bolagsverket + licensed data (Prospektbasen/FaktaBRF) + REUSE Sellbird/Twenty isolated; BUILD workflow | C1–C9; BRF data quote; legitimate-interest assessment (DPA/legal); N6 | 3–6 | Low–Med | 5,000 SEK setup + 1,000–24,000 SEK/month; no contact fields; conflicting counts; low reply rate; compliance interpretation vendor-published | Human approves list source/legal basis/copy/sequence; no scraped personal emails; no list sale; opt-out |
| **X11** | **MoM & profit dashboard**: reconciled contribution, incremental vs attributed views, confidence intervals, job-type/tech/channel margin, data-quality flags. | M, C | BUILD on DuckDB/ledger/event log | N5/N8/N10; C5/C9; accountant definitions | 3–6 | Med | False precision; seasonality/confounding; missing data; users confuse attributed with incremental | Label vendor-reported vs verified; show CI and sample size; no MoM claim unless Gate E |
| **X12** | **Commercial project feasibility check (GROK-GRID)**: input panel/feeder/project scope; KCL/KVL/Joule/voltage-drop/ampacity checks with Pandapower/PyPSA; assumptions shown; engineer sign-off. | C | REUSE Pandapower (BSD-3), PyPSA (MIT); BUILD thin service | C1–C3; grid data ingestion (OSM/Overture); engineer review | 4–8 | Med | Data completeness; liability if treated as stamped design; model misuse; data licensing | "Estimate, not stamped design"; electrical engineer approves; source/timestamp provenance; no utility-authority claim |
| **X13** | **Swedish accounting/payroll OSS evaluation** (Accounted/NONOX): licence, maturity, security, support, total cost vs Fortnox/Bokio. | M, C | REUSE evaluation only (AGPL-3.0) | Legal licence review; Accounted/NONOX docs; NONOX v1.0 timing (stated 2027) | 2–4 (evaluation) | Low | AGPL network copyleft; NONOX beta; no mature OSS Swedish payroll; migration cost | Isolate/optional self-host only; legal sign-off; not a live dependency in Phase 1 |

### 3.4 Optional (Phase 2+ or defer until proven) — do not start by default

| ID | Initiative | Sizes | Move | Dependencies | Effort (Est.) | Confidence | Downside / reason deferred | Trigger to reconsider |
|---|---|---|---|---|---|---|---|---|
| **O1** | Autonomous ad optimization / auto-budget reallocation | M, C | BUILD on X8 APIs | X8 live with clean attribution + propensities + holdout; Finance spend limits | 6–12+ | Low | Spend leakage on bad attribution; ad-policy violations; long sales cycle under-reported | Two cohorts show stable incremental CAC and no policy incidents |
| **O2** | Supplier EDI/auto-ordering & inventory replenishment | C | BUY/partner EDI | X9 live; wholesaler agreements; C4 | 8–16+ | Low | Partner gating; wrong orders; purchasing/margin risk | Wholesaler API/EDI commercially available and tested |
| **O3** | Programmatic hiring/ATS with automated screening | M, C | BUY ATS / BUILD | X7; legal AI Act/discrimination review; enough applicant volume | 6–12 | Low | High-risk employment/automated-decision liability; discrimination; candidate trust | X7 running with human-only decisions and measured time-to-fill |
| **O4** | Contextual bandit / offline-RL pricing & scheduling | C | BUILD research | Propensity logging, overlap checks, reward-hacking audit; Phase 2 data | 8–16 research | Low | Reward hacking; confounded pricing; regulatory/pricing trust | Phase 1/2 clean logged data and explicit Finance/Controller approval |
| **O5** | Real-time traffic / Swedish winter routing | M, C | BUY traffic data / BUILD | X1 live; route-quality data; data budget | 6–12 | Low | Data cost vs marginal benefit unclear; winter/weather validation needed | X1 baseline shows measurable dispatch/route pain |
| **O6** | WhatsApp channel | S, M, C | BUY Meta Cloud API/BSP | D4-equivalent consent/template review; Swedish demand evidence | 3–6 | Med | Template/24h-window overhead; low Swedish contractor demand vs email/SMS; consent | Contractors request it and consented message volume justifies |
| **O7** | Non-Nordic expansion (US/Canada/EU) | C | Mixed | Sweden pilot complete; local legal/payment/telephony; vendor terms | 12+ | Low | Housecall Pro US/Canada terms; ServiceTitan US-centric; local compliance duplicated | Sweden pilot hits gates and expansion is a business decision |
| **O8** | Full inventory/upsell/membership engine | M, C | BUILD | X4/X9 live; demand from >10-tech contractors | 6–12 | Low | Overbuild vs pricebook + Stripe subscriptions; inventory complexity | X4/X9 adoption and margin data justify |
| **O9** | Self-host Swedish accounting/payroll (Accounted/NONOX) | M, C | REUSE AGPL | X13 evaluation; legal; NONOX v1.0 maturity | 6–12 + legal | Low | AGPL obligations; beta maturity; support risk | Fortnox/Bokio cost or access becomes a binding constraint |
| **O10** | Public tender/BRF project marketplace integration (Licitera/Byggfakta) | C | BUY/partner data | X10 pilot; data licensing/pricing | 4–8 | Low | Quote-only/gated data; low win-rate evidence; tender fit only for commercial | X10 shows commercial outreach pipeline demand |

**Explicitly not scheduled:** any pricing/credit/boost/overage UI (D2 Finance), autonomous tax filing, autonomous hiring firing, scraping gated job boards/GBP as production dependency, custom Rust "kernel" claims, orbital/quantum/satellite/world-model features from the ANV-38 kill list, or a second agent runtime.

### 3.5 Per-size sequence summary

| Stage | Build Now | Build Next | Optional / deferred |
|---|---|---|---|
| **Solo (1–2 techs)** | N2 (cleared sim) → N1 spine → N4 offer kit → N3 money layer → N5 job costing → N6 consent/held sends; N7 AI phone synthetic pilot after N6 | X3 reviews (after GBP access) · X4 memberships · X8 ads copilot · X2 phone production · X5 profit v1 | O6 WhatsApp · O8 upsell engine · O5 traffic |
| **Multi-crew (3–10 techs)** | N1, N3, N4, N5, N6, N8; N9 Fortnox fixtures; N7 phone pilot | X1 dispatch/routing · X2 phone production · X4 memberships · X5 reconciled profit · X6 payroll/commission · X8 ads · X11 MoM dashboard | O1 autonomous ads · O2 supplier EDI · O5 traffic · O6 WhatsApp · O8 inventory/upsell · O9 self-host accounting |
| **Commercial (11+ / projects & BRFs)** | N1, N5, N6, N8, N9 synthetic connector, N10 accountant export; N2 | X5 profit v1 · X6 payroll/AGI · X7 hiring · X9 materials · X10 BRF/commercial outreach · X11 MoM · X12 project feasibility | O1, O2, O3, O4, O5, O10, O9 |

**Cross-size rule:** every contractor starts in synthetic/read-only mode; no workflow is enabled merely because a tier was purchased. Feature enablement requires the §6.4 gate for that workflow **and** the stage thresholds in §3.1.

---

## 4. Cross-channel offer trace (worked example — illustrative Estimate)

> **Labels:** All figures below are illustrative Estimates for a Swedish multi-crew contractor, not evidence of actual market performance. Tax treatment is simplified. No SMS is used (D4). No live outreach or spend is authorized by this example.

### 4.1 Offer definition and assumptions

| Assumption | Value / statement |
|---|---|
| Seller | 5-electrician Swedish contractor (Multi-crew); 2 crews; owner-dispatcher; Fortnox/Bokio ledger |
| Offer | "EV charger installation + load audit" fixed-price package: 24,900 SEK incl. 25% VAT, 20% refundable deposit at booking, balance on completion |
| Channels | (1) Meta paid social with geo-cell holdout; (2) website offer page + GBP post (attributed only, no holdout); (3) email to opted-in prior customers (some held out); **no SMS**; **no WhatsApp** |
| Price/tax | 25% VAT; base case assumes **no ROT/grön teknik** claimed (simplifies treatment). If deduction applies, the customer price/Skatteverket claim split and payment-method rules must be modeled separately per ANV-42 S074/S150/S151 and payments must use card/BankID/Swish. |
| Payment | Stripe Checkout/Payment Links; card/Swish/Klarna where available; no card data stored outside provider |
| Refund policy | Deposit fully refundable before dispatch; post-completion credits/refunds require human approval (Red gate) |
| Labor | 2 techs × 5 h actual = 10 h × 430 SEK/h loaded cost (incl. employer contributions) |
| Materials | Actual net of recoverable input VAT: 7,200 SEK |
| Other costs | Vehicle/travel 650 SEK; payment fees 390 SEK; warranty/redo reserve 2% of net revenue |
| Quoted assumptions | Materials 6,900 SEK; labor 8 h (3,440 SEK); vehicle 600 SEK; fees 390 SEK; warranty reserve 2% of quoted net (398 SEK) |
| Cost allocation | Campaign/ads allocated 1,200 SEK per won job; offer tooling 150 SEK per job; overhead allocation 950 SEK per job (Estimate) |

### 4.2 Event trace: from channel to paid job to refund to reconciled contribution

| Day | Event (event log ref) | Channel / trigger | Cash (SEK) | VAT effect (SEK) | Net revenue (SEK) | WinEvent / handling |
|---|---|---|---|---|---|---|
| −14 | Offer approved and launched (`OFFER-01`) | Meta ad + GBP post + offer page + held-approved email (human approved copy, price, terms) | 0 | 0 | 0 | No win; campaign spend tracked in cost meter |
| 0 | Lead created (`LEAD-01`) | Meta click → form → CRM; UTM/source stored | 0 | 0 | 0 | No win; lead source recorded; consent basis recorded for follow-up |
| 1 | Booking + deposit (`PAY-01`) | Stripe Checkout; 20% deposit | +4,980 | +996 output VAT (deferred) | 0 recognized | **Not a win** — refundable deposit; liability/deferred revenue |
| 3 | Reminder (`MSG-01`) | Approved email (consented) | 0 | 0 | 0 | No win; no SMS |
| 10 | Job completed, proof-of-work uploaded, balance paid (`PAY-02`, `JOB-01`) | Stripe/online payment | +19,920 | +3,984 output VAT | 19,920 provisional | **Provisional `WinEvent`** `invoice_paid`: 24,900 gross; status **pending reconciliation**; does **not** increment goal meter |
| 17 | Quality complaint / billing error → goodwill credit approved by human (`REF-01`) | Stripe refund | −1,500 | −300 output VAT | −1,200 | `WinEvent` adjustment/reversal event with reason code; net revenue now 18,720 |
| 24 | Supplier invoice + time logs + vehicle actuals reconciled (`COST-01`) | N5 job costing | Costs booked | Input VAT handled separately | 18,720 | Job cost and variance recorded; contribution calculated |
| 30 | Cohort close and holdout readout (`EXP-01`) | N8 experiment engine | — | — | — | **Finalized `WinEvent`** only after payment, refund and cost reconciliation |

**Cash reconciliation:** gross collected 24,900 − refund 1,500 − payment fees 390 = cash in 23,010; output VAT remitted 4,980 − 300 = 4,680; net revenue 18,720; net cash after variable costs and allocated overhead (below) = contribution.

### 4.3 Per-order actual job cost, variance and contribution

| Line | Quoted (SEK) | Actual (SEK) | Variance (SEK) | Note |
|---|---:|---:|---:|---|
| Gross price incl. VAT | 24,900 | 24,900 | 0 | 25% VAT |
| Less refund/credit incl. VAT | 0 | (1,500) | (1,500) | Human-approved goodwill credit; VAT part 300 |
| **Net revenue (excl. VAT)** | **19,920** | **18,720** | **(1,200)** | 24,900 − 1,500 = 23,400 gross; /1.25 = 18,720 |
| Materials (net of input VAT) | 6,900 | 7,200 | (300) | Actual receipt |
| Field labor (loaded) | 3,440 (8 h) | 4,300 (10 h) | (860) | 2 techs × 5 h × 430 SEK/h |
| Vehicle / travel | 600 | 650 | (50) | Actual |
| Payment fees | 390 | 390 | 0 | ~1.5% + fixed, estimate |
| Warranty / redo reserve (2% net revenue) | 398 | 374 | +24 | 2% × 18,720 |
| **Total cost of revenue (COGS)** | **11,728** | **12,914** | **(1,186)** | |
| **Gross contribution** | **8,192** | **5,806** | **(2,386)** | Gross margin: quoted 41.1% → actual **31.0%** |
| Paid media allocated CAC | — | 1,200 | — | Attributed allocation; incremental treatment in §5 |
| Offer tooling allocation | — | 150 | — | |
| Overhead allocation (admin/insurance/software) | — | 950 | — | Estimate |
| **Operating contribution after allocations** | — | **3,506** | — | **18.7% of net revenue**; before owner time/tax |

**Variance explanation:** the 2,386 SEK gap between quoted and actual gross contribution is: refund −1,200; labor overrun −860; material overrun −300; vehicle −50; reserve release +24. **This is why job costing is a Build Now item:** without actuals, the contractor would believe this job made 8,192 SEK gross contribution instead of 5,806 SEK.

### 4.4 Refund, cancellation and dispute stress cases

| Scenario | Cash effect | Contribution effect (SEK) | Handling / gate |
|---|---|---:|---|
| **No refund** | 24,900 collected, fees 390 | Gross contribution 6,982 (35.0%); operating 4,682 after 2,300 allocations | Base quote outcome |
| **Partial post-completion credit** (case above, 1,500 incl VAT) | −1,500 refund | Gross contribution **5,806**; operating **3,506** | Human approves refund; `WinEvent` adjusted |
| **Cancel before dispatch** | Deposit +4,980 then −4,980 refund; payment fee ~75 retained by processor | Contribution ≈ **−75** (plus admin time not counted) | Deposit refund per policy; no WinEvent; refund event logged |
| **Card chargeback / dispute after completion** | −24,900 gross (if fully charged back) plus possible dispute fee; VAT recovered; fees often not returned | Gross contribution falls by ≈ **−18,720** plus fee; operating contribution negative | Finance/manager handles dispute (Red); evidence pack (proof of work, contract, communication); do not auto-settle |
| **Warranty callback** (redo within reserve) | Cost up to reserve (374) then over | Each 1,000 SEK redo cost reduces contribution 1,000 | Reserve actual vs estimate; track rework rate as stop-rule metric |
| **Refund rate sensitivity** | — | At 0%/3%/8%/15% refund rate, gross contribution/job ≈ 6,982 / 6,396 / 5,420 / 4,053; margin 35.0% / 33.1% / 29.6% / 23.9% | Stop rule: refund/credit rate > 8% triggers pause (§5.8) |

### 4.5 What counts as a WinEvent

- `WinEvent` fields: `id, type, source_ref, job_id, timestamp, amount_net, gross_contribution, verified_by, status`.
- **Only `status = finalized` increments the goal meter.** A paid invoice is provisional until refunds/credits are known and actual costs are reconciled (or the reconciliation window closes with the reserve policy stated).
- A **booking/deposit is not a win**; a **held send, draft or token burn is not a win**; an attributed lead is not a win.
- Every win is unique on `(source, source_ref, type)`; replaying a payment webhook 10× must produce one ledger entry (ANV-39 §17.4).
- Win events reconcile to the ledger within tolerance; unmatched payments > 2% or variance > 1% triggers a measurement stop (§5.8).

---

## 5. Attributed vs incremental revenue, labor-savings double count, contribution and MoM

### 5.1 Definitions and formulas

| Term | Definition | Formula |
|---|---|---|
| **Attributed revenue** | Net revenue from jobs that touched the campaign/channel (UTM, link, code, email click, call tracking) within the attribution window. Includes sales that would have happened anyway. | `A = Σ net revenue of jobs credited to channel` |
| **Counterfactual (holdout) rate** | Outcome rate in the randomized/geo holdout that saw no campaign. | `p_c = bookings_holdout / n_holdout` |
| **Incremental bookings** | Treated bookings minus what the holdout rate predicts would have happened in the treated group. | `ΔJobs = Jobs_treated − n_treated × p_c` |
| **Incremental revenue** | Incremental bookings × average net revenue per completed job. | `ΔRev = ΔJobs × AvgNetRev` |
| **Gross contribution per job** | Net revenue minus true cost of revenue (materials, loaded field labor, vehicle, payment fees, warranty reserve). | `GC_job = NetRev_job − COGS_job` |
| **Incremental gross contribution** | Contribution from incremental jobs. | `ΔGC = ΔJobs × AvgGC_job` |
| **Net incremental contribution** | Incremental gross contribution minus incremental campaign cost (media + tooling + variable ops). | `ΔNC = ΔGC − CampaignCost` |
| **Incremental CAC** | Campaign cost per incremental booking/job. | `CAC_inc = CampaignCost / ΔJobs` |
| **Attributed vs incremental gap** | Revenue that would be double-counted if credited as growth. | `A − ΔRev` |
| **MoM impact** | Incremental revenue/contribution divided by baseline month revenue/contribution, with CI. | `MoM% = Δ / Baseline` |
| **ROMI / net ROI** | Gross incremental contribution per campaign unit; net after campaign cost. | `ROMI = ΔGC / Cost`; `NetROI = (ΔGC − Cost) / Cost` |

**Rule:** Report **attributed** and **incremental** side by side every time. Any internal target, contractor ROI claim or pricing claim uses **incremental**; attributed is a diagnostics/operations metric only.

### 5.2 Holdout design by channel

| Channel | Design | Holdout unit | Contamination / leakage controls | What can be claimed |
|---|---|---|---|---|
| **Owned email** (opted-in list) | Randomize eligible contacts 80/20 (or 1:1 if list small), stratified by contractor, prior spend quartile, postcode | Household/contact | Suppress holdout from all campaign sends; check out-of-band calls/purchases via call tracking or self-report; never send holdout a coupon/code | Incremental effect if contamination check passes |
| **Paid social / search** | Geo-cell matched-pair randomization (postcode cells matched on baseline demand/value); holdout has ads suppressed/excluded where platform permits | Postcode cell | Do not target holdout; matched-cell balance check; measure spillover; no household-level mixing | Geo-holdout incremental; report cell-level cluster CI |
| **Website / GBP / organic** | No credible holdout; compare pre/post with baseline and seasonality controls | None | Label as attributed only | **Attributed only** — never "incremental" or "proven ROI" |
| **AI phone / reviews** | Sequential or stepped-wedge across contractors/weeks if feasible; else pre/post with matched baseline | Contractor/week | Pre-register analysis; monitor seasonality; avoid selection | Attributed + labelled pre/post hypothesis; no causal claim until holdout/wedge |
| **Multi-channel** | Avoid double counting: assign each job to first/last touch **and** report pooled holdout; channel-level splits only with pre-registered allocation rules and non-overlapping designs | Contact/geo-cell | Dedupe by job ID and payment ID; no channel claims summing to more than pooled incremental | Pooled incremental; channels only where independently identified |

**Pre-registration pack (per offer):** offer and creative, eligible population, randomization unit and seed, primary metric (`ΔJobs` and `ΔGC`), secondary metrics, analysis window, attribution window, MDE, sample size, interim look timing, stop rules, holdout contamination checks, and who signs off. No post-hoc metric switching.

**Integrity checks:** treatment vs holdout balance on pre-period spend/frequency/postcode; holdout share of bookings ≤ 70% of treated rate or investigate; campaign send log excludes holdout; dedupe by job ID; no crossover between contractors' customer lists.

### 5.3 Sample size and power — why most single-contractor pilots cannot prove small lifts

Two-proportion sample size per arm (80% power, two-sided α=0.05): `n_per_arm ≈ 2(z_0.975 + z_0.80)² p̄(1−p̄) / Δ²`, where `Δ = p_t − p_c` (Estimate).

| Baseline booking/lead rate | Target relative lift | Absolute lift | Required n per arm |
|---:|---:|---:|---:|
| 2% | +20% | 0.40 pp | **21,110** |
| 2% | +50% | 1.00 pp | **3,826** |
| 2% | +100% | 2.00 pp | **1,142** |
| 5% | +20% | 1.00 pp | **8,159** |
| 10% | +20% | 2.00 pp | **3,842** |
| 10% | +10% | 1.00 pp | **14,752** |

**Implication (Estimate):** With a single small contractor's list, a 20% relative lift on a 2% base needs ~21k per arm — usually impossible. Therefore:
- Use **pooled, multi-contractor randomized holdouts** or a larger geographic test for small lifts.
- Or test offers with **large expected effects** (reactivation/retargeting can plausibly move booking rates by ≥50%).
- Report **effect sizes and confidence intervals**, not just "we ran a pilot"; never claim a MoM lift from an underpowered n.
- For our observed design (0.5% → 1.594%, +1.094 pp), ~1,359 per arm gives 80% power at the observed effect; the actual 3,200/800 split provides adequate power for that large effect but the holdout has only 4 bookings → wide exact/Newcombe interval.

### 5.4 Labor-savings double-count guard

**Rule:** A labor benefit can be counted **at most once**, and only in one of two mutually exclusive forms:

1. **Cash outlay avoided (`B_cash`):** hours or contracts **actually reduced** (e.g., overtime hours not scheduled, admin contractor invoice cancelled, temps not hired). Value = hours avoided × loaded hourly cost actually avoided, **only** when payroll/invoice confirms the reduction. If salaried hours are freed but no one is paid less or replaced, `B_cash = 0`.
2. **Capacity sold (`B_capacity`):** freed hours converted into **extra incremental jobs that are actually sold**. Value = incremental gross contribution from those jobs **measured against a holdout**, where job COGS already includes the field labor cost. Use `ΔGC` from §5.1, not gross revenue and not the wage rate again.

**Double-count prohibition:** `B_cash × B_capacity = 0`. Never subtract "labor savings" from COGS and then also add incremental jobs enabled by the same freed hours. Never count "hours saved" as revenue. Never count vendor time-saved claims (e.g., "10 hours saved weekly") as money until one of the two forms is verified.

**Worked example (illustrative Estimate):** AI phone/admin automation is claimed to free 10 h/week of owner/admin time.
- Loaded admin cost = 320 SEK/h → 10 h × 4.33 weeks × 320 = **13,856 SEK/month** — count **only** if overtime/temp/admin hours actually fall by 10 h/week and payroll/procurement confirms it. Otherwise **0**.
- If the freed hours become billable field capacity: 43.3 h/month × 1,350 SEK/h net billing = 58,455 SEK net revenue — but only if those hours are **actually sold as incremental jobs** (holdout-proven) and can be served without adding cost. Then use the job's gross contribution (e.g., 33.1% margin → ~19,350 SEK if materials/vehicle scale with it) **instead of** the 13,856 SEK, never both. If hours are sold but the job is cannibalized from existing demand, `B_capacity = 0`.
- If neither reduction nor incremental sold capacity is verified: count **0** and show "capacity option — unmonetized".
- Similarly, if dispatch/routing saves drive time, count only actual paid overtime reduction or additional completed jobs that are holdout-proven; do not add "time saved × hourly rate" to revenue.

### 5.5 Worked cohort model: attributed vs incremental

**Setup (illustrative Estimate):** 4 Multi-crew contractors; 4 weeks; 4,000 eligible households across owned email + paid social geo-cells; stratified 80/20 randomization → **3,200 treated / 800 holdout**; SMS off; no WhatsApp; offer as §4.1; campaign media 60,000 SEK + creative/tooling 15,000 SEK = **75,000 SEK**; holdout suppressed from email/ads.

| Metric | Treated | Holdout | Incremental / readout |
|---|---:|---:|---:|
| Eligible | 3,200 | 800 | |
| Completed bookings | 51 | 4 | |
| Booking rate | 1.594% | 0.500% | **+1.094 pp**; Newcombe 95% CI **+0.228 pp to +1.676 pp**; Fisher exact two-sided **p = 0.016** |
| Average net revenue per completed job | 19,322 SEK (list 19,920; 3% average refunds/credits) | 19,322 SEK | Assumption |
| Average gross contribution per job | 6,396 SEK (33.1% margin) | 6,396 SEK | Derived from §4 cost structure with 3% refunds |
| **Attributed** net revenue | **985,442 SEK** | — | **Not a growth claim** |
| **Incremental** bookings | — | — | **35 jobs** (95% CI 7.3 to 53.6) |
| **Incremental** net revenue | — | — | **676,284 SEK** (CI 140,770 to 1,036,210) |
| **Incremental** gross contribution | — | — | **223,858 SEK** (CI 46,597 to 342,998) |
| Campaign cost | — | — | 75,000 SEK |
| **Net incremental contribution after campaign cost** | — | — | **148,858 SEK** (CI **−28,403 to +267,998**) |
| Incremental CAC | — | — | **2,143 SEK/job** (CI 1,399 to 10,295) |
| ROMI (gross contribution / cost) | — | — | 2.98x; net ROI 1.98x point estimate; 95% CI net ROI −0.38x to +3.57x |

**Reading the result honestly:**
- Attributed revenue (985k) overstates the offer's incremental impact by **309,158 SEK** (985,442 − 676,284), because 16 jobs would likely have happened anyway under the holdout rate.
- The point estimate is profitable, but the conservative 95% interval for net incremental contribution **includes zero/negative** (lower bound −28k). That is a **replicate-before-scale** result, not a proven MoM win. The interval is wide because the holdout recorded only 4 bookings; report the exact/Newcombe interval and avoid overclaiming normal-approximation precision.
- The primary readout is **incremental**, not attributed; channel-level claims are not additive.

### 5.6 MoM impact with assumptions

Assumed baseline for the 4 pooled contractors (Estimate; replace with actual ledger):
- Baseline net revenue **5,000,000 SEK/month**; baseline gross contribution **1,600,000 SEK** (32.0%).
- Baseline S&M 100,000 SEK and fixed overhead 1,100,000 SEK → baseline operating contribution **400,000 SEK** (8.0% of net revenue).

| MoM metric | Point estimate | 95% CI (Newcombe-based) | Assumptions / caveats |
|---|---:|---:|---|
| Incremental net revenue | **+676,284 SEK** | +140,770 to +1,036,210 | Baseline 5.0M SEK; no seasonality; no capacity constraint; holdout valid |
| MoM net revenue | **+13.5%** | +2.8% to +20.7% | 3% average refunds; 35 incremental jobs; average net revenue 19,322 |
| Incremental gross contribution | **+223,858 SEK** | +46,597 to +342,998 | Job COGS includes labor/materials/vehicle/fees/reserve |
| MoM gross contribution | **+14.0%** | +2.9% to +21.4% | Baseline gross contribution 1.6M (32%) |
| Net incremental contribution after campaign cost | **+148,858 SEK** | −28,403 to +267,998 | Campaign cost 75,000; one-time creative counted fully in month (conservative) |
| MoM operating contribution (after campaign) | **+37.2%** | −7.1% to +67.0% | Baseline operating contribution 400k; assumes no added fixed cost/capacity |
| Incremental CAC | 2,143 SEK/job | 1,399 to 10,295 | 75k cost / incremental jobs |

**Conditions required before any MoM claim is published:** pre-registered analysis; holdout integrity verified; two independent cohorts (different months/audiences) show the same direction; pooled (not cherry-picked) results; 95% CI lower bound > 0 for net incremental contribution after campaign cost; reconciled to ledger; no capacity/seasonality confound; Controller/Finance sign-off. **Until then, label the result "single-cohort point estimate, not proven MoM."**

### 5.7 Assumptions register and sensitivities

| Assumption | Base value | Type | Basis / sensitivity |
|---|---|---|---|
| Offer price / VAT | 24,900 SEK incl. 25% VAT | Estimate | Simple consumer/residential package; no ROT/grön teknik claim. If ROT applies, model customer price vs Skatteverket receivable and payment rails separately. |
| Refund/credit rate | 3% of net revenue | Estimate | Sensitivity: 0% → GC/job 6,982; 8% → 5,420; 15% → 4,053. Stop at >8%. |
| Quoted vs actual labor | 8 h quoted → 10 h actual | Estimate | 25% overrun on this order; track variance by job type |
| Materials actual | 7,200 SEK net | Estimate | +300 vs quote; wholesaler pricing/partner feed is G-08 |
| Payment fees | 390 SEK (~1.5% + fixed) | Estimate | Stripe Sweden pricing not captured in ANV-42 (gap); verify before launch |
| Campaign cost | 75,000 SEK | Estimate | 60k media + 15k creative/tooling; one-time creative fully expensed |
| Baseline revenue/margin | 5.0M SEK net / 32% GC | Estimate | Must be replaced with actual contractor ledger; MoM % scales inversely with baseline |
| Holdout ratio | 20% (800/4,000) | Design | Unbalanced 80/20 chosen to limit treated suppression; adequate for observed large effect; larger holdout/pool needed for small effects |
| Capacity | No constraint assumed | Assumption | Stop rule: lead time > 21 days or utilization > 90% means incremental demand may not convert to completed jobs |
| Seasonality | None | Assumption | Single month cannot separate offer effect from seasonality; repeat across months or use matched prior-year control |
| Owner/operator time | Not costed | Assumption | If operator hours are material, add them to campaign cost; do not hide them |
| Taxes/ROT | Simplified | Assumption | Swedish accountant/counsel must approve |

### 5.8 Stop rules (pre-register for every offer; example numbers shown)

| Rule | Trigger | Action | Owner |
|---|---|---|---|
| **R0 Safety/compliance stop (any time)** | Any consent/opt-out miss, complaint/policy flag, data incident, unapproved send, or gate breach | **Stop immediately**, cancel held sends/queue, suppress affected list, rollback <60s, incident log; resume only after review | Operator/Controller |
| **R1 Spend cap** | Pilot spend reaches approved cap (example 75,000 SEK) or server-side 100% cap (D5) | Stop new spend; no auto-reload/auto-boost; reconcile | Finance/Controller |
| **R2 Economic futility (interim look at 50% spend)** | Projected incremental CAC > gross contribution/job (example 6,400 SEK) or cumulative net incremental contribution < 0 with no plausible path to positive | Stop channel/offer; do not extend budget; write up learning | Controller/Finance |
| **R3 Scale gate (not a stop, a permission)** | Only scale if two pre-registered cohorts show net incremental contribution 95% CI lower bound > 0 and incremental CAC ≤ 3,200 SEK (gross ROMI ≥ 2x) | Scale in capped increments; keep holdout | Controller/Finance |
| **R4 Quality** | Refund/credit rate > 8%, no-show > 25%, or rework/callback cost > 5% of net revenue | Pause offer; fix fulfillment/pricing before new spend | Ops |
| **R5 Holdout contamination** | Holdout booking rate > 70% of treated, holdout received campaign creative, or treatment/control imbalance material | Stop; invalidate incremental claim; redesign holdout | Experiment owner |
| **R6 Capacity** | Booked lead time > 21 days or field utilization > 90% | Stop spend; waitlist is not revenue; resume only when capacity exists | Ops |
| **R7 Measurement integrity** | Event dedupe failure, ledger reconciliation variance > 1%, unmatched payments > 2%, or WinEvent missing source ref | Freeze claims; reconcile before continuing | Controller/Finance |
| **R8 Claim gate** | Any "proven", "ROI", "20% lift" or "MoM growth" copy before Gate E conditions | Remove copy; replace with "pilot estimate, CI"; no pricing/scale decision from it | Controller |
| **R9 Peeking** | More than one pre-registered interim look (50% spend) without alpha adjustment | Do not stop/scale on unregistered looks; report all looks | Experiment owner |

---

## 6. Release gates preserved (binding)

No item in this roadmap opens a gate. All gates below remain in force; where an item depends on a closed gate, it stays in synthetic/read-only/fixture mode.

### 6.1 Gate A — current frontend-only clearance (ANV-39 §21)

**Cleared, scoped, conditioned:** simulated opening scene (face, waveform, thesis, manual territory) and stylised territory/city reveal; business-stage switcher; digest mock; mobile/reduced motion; persistent "Simulation — sample data, not your business" label. **Conditions `C1`–`C10`:** all geography/demand/money figures synthetic and labelled; territory manual/skippable with no location/camera/contacts prompt; no mic capture, recording, transcription or upload; no connector/OAuth/SMS/call/backend/outbound path reachable; no customer/transcript persistence (in-memory, cleared on reload); no fabricated wins/scarcity/countdown; no pricing/credit/boost/overage UI; reduced-motion and mobile work, no autoplay audio, no secrets in client code; "Simulation" affordance always visible; deployment verifies intended repo/branch/commit with no backend env. **Acceptance `REL-01`–`REL-10`.** No backend, real data, connector, spend or live send is authorized by Gate A.

### 6.2 Gate B — pilot release criteria (ANV-39 §17)

Ship to one real tenant only when every §17.8 checklist item is true and all four criteria pass their replay suites; otherwise stay synthetic (one real tenant, one operator; synthetic contacts first; held sends; read-only connections first):

- **§17.2 CRM reply handling:** 200 synthetic replies replayed; 100% classified or queued for human; 0 opt-outs missed; 0 duplicate outbound; owner acknowledged within 60s; no auto-reply with pricing/availability/commitments unless verified + approved.
- **§17.3 Opt-out handling:** keywords incl. STOP/UNSUBSCRIBE/CANCEL/END/QUIT/OPTOUT/REVOKE; <5s processing; immediate suppression; immutable audit; confirmation then silence; propagation within 60s; re-opt-in only via double opt-in.
- **§17.4 Deduplication:** inbound webhook idempotency; E.164/lowercase-trim contact normalization, exact-match merge only; task idempotency keys; write dedupe; win unique `(source, source_ref, type)`; calls unique `(provider, callId)`; replay tests (same webhook 10×, voice note 3×, win 5× → one task/outbound/ledger entry).
- **§17.5 Call handoff:** 20 synthetic scenarios; 100% task with handoff package; 0 silent drops; median accept <20s; emergency escalation <10s; triggers include human request, emergency/safety language, high-value threshold, low confidence, distressed/abusive, outside hours; never promise callback without a task.
- **§17.6 Approval gate matrix:** connect provider (read), enable write scope, live outreach, spend above threshold, production config, MCP enable, delete CRM record (blocked in pilot), plan upgrade/boost — all require human approval; **Turbo never bypasses**.
- **§17.7 Rollback:** connector disable <60s; MCP adapter revert <5 min; prompt/model rollback <5 min; pricing/cap restore <15 min; live batch stop/suppress <60s; win-ledger restore/reconcile <1h.
- **§17.8 Operator checklist:** spec approved; synthetic tenant seeded; all sends HELD; connector read paths verified, write scopes off; cost meter calibrated and hard cap tested; quiet hours + STOP tested; dedup suite passed; call handoff tested; rollback rehearsed; on-call/escalation named; privacy notice + consent copy counsel-approved; kill switch tested.

### 6.3 Gate C — unresolved decisions (D2, D3, D4, D6)

| Decision | Status | Proposed owner | Binding interim guardrail | Needed before |
|---|---|---|---|---|
| **D3 Fortnox sandbox/test tenant** | UNRESOLVED — DEFER | **Fortnox Integration Owner** (natural person owning developer account; Systems Builder executes) | Fixtures/synthetic tenant only; no live Fortnox credentials or writes; tool-layer read-only allowlist; draft-only writes; 25 req/5s / 300 req/min limiter ready | Any Fortnox connector build against a real tenant; X5 live read |
| **D4 SMS consent copy + retention (launch countries)** | UNRESOLVED — DEFER | **Counsel/Privacy (legal)** with Controller as product approver | **In-app/email only; SMS OFF**; synthetic contacts only; double opt-in/STOP/quiet-hours design preserved | Any SMS feature or launch-country pilot |
| **D6 Transcript storage/retention/residency** | UNRESOLVED — DEFER | **Privacy/DPO** with Controller | Interim 30-day user-deletable default; encrypted; no raw credentials; no model training; preview/edit; redaction job; **N7 synthetic only; no persistent transcript storage** | Any persistent transcript storage beyond interim default; X2 production |
| **D2 Pricing/packaging/credits/overage/boost remainder** | DEFERRED | **Finance** + Controller | No pricing/packaging/boost/overage UI; no auto-reload; hard stop at allowance; Calm default; Hyper/Turbo opt-in per batch | Any paid plan or pricing UI |

**No unreviewed production gate is opened by this roadmap.** D3/D4/D6/D2 remain owned as above; this document does not close them.

### 6.4 Gate D — per-initiative enablement gates (mapping)

| Initiative | Required before enable |
|---|---|
| N2 frontend simulation | ANV-39 §21 C1–C10 + REL-01–REL-10; deployment commit verified |
| N1/N6/N8 backend/consent/experiments | Paperclip control plane; D5 cost caps; D7 honesty; approval matrix; no live sends in build |
| N3/N4 payments/offer/email | Human approval price/terms/refund/deposit; Stripe/PCI provider; counsel review consumer/ROT; email domain auth/consent; no SMS/WhatsApp |
| N5/N10 job costing & export | Accountant definition sign-off; D3 fixtures only; permission controls; human approves cost adjustments/ROT/VAT/tax |
| N7 AI phone synthetic | No mic/recording of real people; synthetic only; D6 interim; D4 off; cost meter; §17.5 replay before any real call |
| N9 Fortnox synthetic | D3 fixtures only; read-only tool allowlist; draft-only writes |
| X1 dispatch | S1–S7; dispatcher approval for overrides/overtime/subcontractor; GPS notice/GDPR |
| X2 phone production | N7 pass; D6/legal; §17.5 replay; telephony; disclosure; no binding quote |
| X3 reviews/GBP | GBP API access + prior express consent for automated replies; human approval; no incentives |
| X4 memberships/upsells | Swedish consumer/VAT/ROT review; explicit recurring consent; approved pricebook |
| X5 profit v1/Fortnox live read | D3 cleared; Fortnox partner/quote; accountant sign-off; read-only allowlist |
| X6 payroll/AGI | Accountant/human approval; Skatteverket/Fortnox partner; no autonomous filing/payment |
| X7 hiring | Employer account/consent keys; discrimination/AI Act review; human approves criteria/rejections/offers; no auto-reject |
| X8 ads copilot | Human approves budget/audience/creative/claims/offline uploads; Consent Mode v2; spend caps; no autonomous optimization |
| X9 materials | Supplier/partner agreements; legal/ToS; human approves price updates/substitutions/POs; no auto-order |
| X10 BRF/commercial | Legal legitimate-interest assessment; licensed data/Bolagsverket quote; human approves list/copy/sequence; no scraped personal emails |
| X11 MoM dashboard | N5/N8/N10; accountant definitions; Gate E claim rules |
| X12 project feasibility | Engineer sign-off; "estimate, not stamped design"; provenance |
| X13 OSS accounting evaluation | Legal licence review; isolated/optional; not live dependency |
| All pricing/boost UI | D2 Finance sign-off + value gate (§3.1) |

### 6.5 Gate E — measurement and claim gates

1. No **"proven ROI", "incremental lift", "20% productivity", "pays for itself" or "MoM growth"** claim without: pre-registered analysis, valid holdout/control (or labelled pre/post hypothesis with no causal wording), 95% CI, sample size, and Controller/Finance sign-off.
2. No **vendor-reported** metric presented as independently verified; label source tier (ANV-42 §2.4).
3. No **attributed revenue** presented as incremental; always show counterfactual/holdout and the attributed-vs-incremental gap.
4. No **labor savings** counted twice; `B_cash × B_capacity = 0`; only actual cash outlay reduction or holdout-proven incremental contribution once (§5.4).
5. No **MoM claim** when CI crosses zero or with <2 replicated cohorts; show point estimate as "pilot estimate" and the interval.
6. No **WinEvent** celebration/meter increment on provisional, unverified, refunded or cost-unreconciled events; no "booked" as fact on demo data.
7. Stop rules (§5.8) pre-registered and enforced; any breach pauses spend and claims.

### 6.6 Non-negotiables and do-not-ship (carried forward)

- Verified or labelled; no fake wins; no decisions disguised as wins; no near-miss/LDW/scarcity/fake social proof/countdown/compulsion loops; no paid random rewards.
- No hidden spend; pre-action estimates; 80% soft/100% hard server cap; >$5/>20% and >$25/>50% confirmations; no auto-reload; no automatic cap raise; ~10-min cooling-off; fail closed if metering fails; Calm default; Turbo never bypasses a gate.
- Consent before contact; per-channel/per-purpose opt-in; double opt-in for SMS; STOP honored; quiet hours 21:00–08:00; **SMS off until D4**; no purchased numbers; no marketing outside consent scope.
- Least privilege; read-only default; write tools draft-only; no raw credentials to voice model; credentials in control-plane secret store only.
- Synthetic contacts and held sends preserved for demo/pilot; no real contact data in demo.
- No live Fortnox writes, live outreach, auto-filing taxes/payroll, auto-reject hiring, supplier auto-order, or autonomous ad optimization.
- No "Rust Goes Brrr", sub-millisecond claims, quantum/OPM sensing, satellite job-level verification, literal world-model/MDP/HJB claims, or "16-agent verified visual spec" claim.
- No pricing/packaging/credit/boost UI before D2 + value gate.

---

## 7. Dependencies, risks and next 30 days

### 7.1 Dependency register

| Dependency | Needed for | Owner / type | Current status | Gate / action |
|---|---|---|---|---|
| Fortnox developer account/test tenant + sandbox evidence | N9 → X5 | Fortnox Integration Owner (human/ops) | Unresolved (D3) | Fixtures now; verify sandbox before connector build |
| Swedish counsel consent/retention opinion | N6, X3, X4, X7, X8, X10 | Counsel/Privacy + Controller | Unresolved (D4) | SMS off; email/in-app only; legal review before live marketing |
| Privacy/DPO transcript/residency decision | N7 → X2 | Privacy/DPO + Controller | Unresolved (D6) | Interim 30-day, no training, synthetic only |
| Finance pricing/packaging decision | Pricing UI, paid plan | Finance + Controller | Deferred (D2) | No pricing UI; value gate §3.1 |
| Stripe Sweden account + Swish/Klarna capabilities + fee schedule | N3 | Finance/Ops | Not yet verified | Verify fees/limits; counsel consumer/ROT |
| Google GBP API access | X3 | Ops/Controller | Not applied (~14-day review) | Apply early; manual workflow meanwhile |
| Email domain auth (SPF/DKIM/DMARC) + deliverability warm-up | N4 | Ops | Not started | Required for email pilot; no bulk reactivation until warm |
| Swedish telephony/test number + ElevenLabs/LiveKit pilot budget | N7 | Ops/Finance | Not started | Synthetic number/test mode; cost cap |
| Swedish wholesaler/partner EDI access (Totaltid/SoftOne/Mowin) | X9 | Partnerships | No public docs (G-08) | Partner conversations; do not scrape |
| Bolagsverket API agreement + licensed BRF registry quote | X10 | Ops/Legal | Bolagsverket: 5,000 SEK setup + monthly; registries quote-only | Small lawful pilot only after quote/counsel |
| 1–2 design-partner contractors (real tenant after pilot gates) | N1–N10 pilot | Controller/Ops | Not named | One real tenant, one operator after §17 checklist |
| Accountant sign-off on job-cost/ledger definitions | N5, N10, X5, X11 | Accountant/Finance | Not started | Required before margin/profit claims |
| Legal review of AGPL components | N4/N6/X10/O9 | Legal | Not started (G-14) | Isolate/optional; prefer MIT/Apache/BSD core |

### 7.2 Next 30 days (proposed; does not open gates)

1. **Keep shipping only the cleared frontend simulation** under ANV-39 §21; verify deployed repo/branch/commit; no backend/connectors/mic/persistence/pricing UI.
2. **Freeze the event schema** for `Offer`, `Lead`, `Payment`, `Refund`, `JobCost`, `WinEvent`, `Experiment`, `Synthetic`/`Provenance`; align with ANV-38.
3. **Stand up Paperclip spine + cost meter + holdout experiment engine (N1/N8)** with synthetic data; prove dedupe/replay and `WinEvent` uniqueness.
4. **Start N6 consent ledger + held-send inbox** and N3 Stripe test-mode money layer; verify refunds/fees in test mode.
5. **Request/confirm dependencies:** Fortnox sandbox path via Fortnox Integration Owner; counsel D4 scope; Privacy D6; Finance D2; apply for GBP API access; Stripe Sweden fee verification.
6. **Define job-costing v0 with an accountant** (chart of accounts, VAT/ROT fields, loaded labor, reserve policy, reconciliation window).
7. **Pre-register the first offer experiment** (after pilot gate): target stage Solo + Multi-crew, offer, audience, holdout design, MDE, sample size, primary metric (`ΔGC`), stop rules (§5.8), claim gate (Gate E).
8. **Run one synthetic end-to-end trace** on the §4 order and one synthetic cohort on the §5 model; rehearse rollback, STOP, dedupe and cost-cap tests.
9. **Prepare a short vendor-quote request** for ServiceTitan written quote, GoHighLevel pricing clarification, and Housecall Pro Sweden availability verification (ANV-42 §13) — no purchase.
10. **Bring the roadmap to the human on ANV-34** with final links; ask only for the decisions actually needed next (D3/D4/D6/D2 owners, design-partner tenant, pilot spend cap).

### 7.3 Open items carried forward

- D3 Fortnox sandbox; D4 SMS consent/retention; D6 transcript retention/residency; D2 pricing/packaging.
- Pilot release criteria §17.2–17.5 and §17.6–17.9 checklist.
- GBP API access; Stripe Sweden fee schedule; Swedish telephony/voice quality benchmarks; wholesaler EDI/partner access; Bolagsverket/BRF data quote.
- Legal review of AGPL/GPL/Elastic components and scraping prohibitions.
- Accountant sign-off on job-costing and MoM definitions.
- Design-partner pilot selection and one-operator rule.
- No causal ROI evidence yet for any workflow; every claim in §4/§5 is an illustrative Estimate until pilot data exists.

---

## Appendix A — Formula sheet

```
Net revenue (excl. VAT)      = Gross incl. VAT / (1 + VAT rate)
Refund net                   = Refund gross / (1 + VAT rate)
COGS_job                     = Materials_net + LoadedFieldLabor + Vehicle + PaymentFees + WarrantyReserve
GrossContribution_job (GC)   = NetRevenue_job − COGS_job
GrossMargin                  = GC / NetRevenue
OperatingContribution_job    = GC − AllocatedCAC − OfferTooling − OverheadAllocation

AttributedRevenue (A)        = Σ NetRevenue of jobs credited to channel
CounterfactualRate (p_c)     = bookings_holdout / n_holdout
IncrementalJobs (ΔJobs)      = Jobs_treated − n_treated × p_c
IncrementalRevenue (ΔRev)    = ΔJobs × AvgNetRevenue
IncrementalGrossContrib (ΔGC)= ΔJobs × AvgGC
NetIncrementalContrib (ΔNC)  = ΔGC − IncrementalCampaignCost
IncrementalCAC               = CampaignCost / ΔJobs
ROMI                         = ΔGC / CampaignCost
NetROI                       = (ΔGC − CampaignCost) / CampaignCost
MoM%                         = Δ / Baseline
Two-proportion sample size   ≈ 2(z_0.975 + z_0.80)^2 × p̄(1−p̄) / (p_t − p_c)^2   per arm
Diff CI (p1−p2)              = Newcombe hybrid score interval (preferred for small counts)
Labor benefit                = B_cash XOR B_capacity  (never both; B_cash only if actually paid less)
```

## Appendix B — Evidence anchors used in this document

| Topic | Key sources / ANV-42 refs |
|---|---|
| Vendor comparison and outcome quality | ANV-42 §3; S001–S011, S088–S089, S155–S157; G-03 |
| Offer/website/checkout/payments | ANV-42 WF-01/02/08/09; S012, S019–S023, S105–S107; G-06, G-15 |
| GBP/reviews | ANV-42 WF-03/14; S024–S028, S108–S110, S156, S160; G-04, G-16 |
| Messaging/consent | ANV-42 WF-05/06/07/15/25; S029–S034, S081–S086, S111–S116; G-05 |
| AI phone/voice | ANV-42 WF-12; S043–S048, S149, S154, S162; G-10 |
| Accounting/payroll/tax | ANV-42 WF-19/20; S070–S075, S094–S097, S140–S143, S158, S161; G-07 |
| Materials/job costing/profit | ANV-42 WF-13/17/18/24; S076–S080, S144–S146, S159; G-08, G-17 |
| Dispatch/routing | ANV-42 WF-11; S037–S041, S163; G-09 |
| Hiring | ANV-42 WF-21; S049–S056, S120–S126; G-11 |
| BRF/commercial | ANV-42 WF-22; S057–S062, S127–S130; G-12 |
| Ads/attribution | ANV-42 WF-23; S063–S069, S133, S137–S139; G-13 |
| Licences/OSS | ANV-42 §7; S097–S100, S117–S118, S132, S158–S161; G-14 |
| Architecture, invariants, gates | ANV-38 §4–§7; ANV-39 v0.5 §17, §21; ANV-34 comment `ef3f6090` |

## Appendix C — Companion artifacts

- `anv43_roadmap.csv` — one row per roadmap initiative (ID, phase, sizes, move, dependencies, effort, confidence, downside, gate).
- `anv43_offer_model.json` — machine-readable assumptions and worked-example calculations (§4–§5).

## Appendix D — Status and sign-off line

This roadmap is **published for decision and execution planning**. It does not close D2/D3/D4/D6, does not authorize live sends, SMS, live Fortnox writes, spend or deployments, and does not override ANV-38 or ANV-39. Next authority-bearing actions are a human decision on the named owners/open decisions and the §17 pilot checklist; the cleared frontend simulation remains the only currently shippable surface.
