# ANVIL OS — Voice-First Onboarding, Continuous Work & Turbo Controls

**Interaction spec v0.7 — scoped frontend release clearance recorded for the simulated opening scene + territory reveal; full signoff still gated**

| Field | Value |
|---|---|
| Issue | ANV-39 (child of ANV-34) |
| Author | Systems Builder |
| Status | Draft — Controller rulings D1–D8 recorded (§19); simulated frontend cleared under §21 with D3/D4/D6 still open |
| Scope | Design only. No production code, no live outreach, no spend. |
| Evidence cut-off | 2026-12-20 02:47 UTC (ANV-40 `final-cited-comparison` rev `6f14e2a3` + addendum `189b8532`) |
| Reviewer | Controller via ANV-34 |
| Related | ANV-2 (connectors/agents brief), ANV-34 comment `b4dd0e4e`, ANV-35 (deep-tech vault), ANV-40 (behaviour/pricing research) |

> **Design-only contract.** This document specifies behaviour, states, copy, and acceptance tests. It does not authorise building connectors, spending money, changing production, or contacting real people. Every external write, spend, connection, and live send keeps its own approval gate.

---

## 0. Read this first

### 0.1 The one-sentence product

A contractor opens ANVIL, a translucent blue face wakes up, asks what hurts, connects the tools they already pay for, finds the single most expensive bottleneck in minutes, and then keeps working through a spoken/text queue while the owner gets verified wins — with speed and cost visible at all times.

### 0.2 The loop we are designing

```
SPEAK  →  CONNECT  →  FIND THE BOTTLENECK  →  FIX ONE THING  →  VERIFY THE WIN  →  NEXT IDEA
  ↑                                                                                          │
  └──────────────────────────── continuous queue / face / energy wheel ──────────────────────┘
```

### 0.3 Non-negotiable invariants

These override every visual, copy, or growth idea in this document.

1. **Verified or labelled.** A number is either verified against a named source with a timestamp, or visibly labelled **Estimate**. Never present an estimate as a fact.
2. **No hidden spend.** Every action that can cost money shows a pre-action estimate, the applicable cap, and a confirmation when the threshold is crossed. The system stops at the hard cap; it never silently overspends.
3. **No fake wins.** Celebration fires only on a `WinEvent` with a verifiable source reference. Logins, messages sent, tokens burned, and plans drafted are not wins.
4. **Consent before contact.** SMS/push/voice re-engagement is opt-in per channel, with quiet hours and frequency caps. `STOP` is honoured immediately and permanently until the user opts in again.
5. **Least privilege.** Connections request the smallest useful scope set. Read-only is the default; write actions require a separate, explicit approval. Fortnox scopes are read+write, so read-only is enforced by a tool allowlist, not by the scope (see §5.4).
6. **Approval gates stay.** Connecting an account, spending above threshold, changing production, and any live outreach each require their own human approval. "Turbo" never bypasses a gate.
7. **Interrupt means stop.** The user can stop speech within 150 ms, pause work, and cancel work. Irreversible external writes are previewed and confirmed before execution.
8. **Honest coaching.** We keep the emotional payload — belief, momentum, identity, celebration — and drop the deceptive payload: fabricated success, manufactured scarcity, loss-framed streaks, and hidden costs.

### 0.4 Explicit adaptation of the brief

The original ANV-34 brief asks for a maximally sycophantic, dopamine-slot-machine experience that "frames destiny" around whatever the user wants to build. We are deliberately shipping the **honest version of that feeling**:

| Brief asks for | We ship | Why |
|---|---|---|
| "Unbelievably sycophantic" | Warm, specific, effort-praising coach that never asserts false facts | Sycophancy that lies destroys trust the first time a win is checked |
| "Frame stupid shit as destiny" | Enthusiastic framing of the *bet*, with the real cost, expected value, and a cheaper alternative | The user can still choose it; they just choose with the math visible |
| "Dopamine slot machine" | Variable reward from **real, verified outcomes**, plus progress/mastery loops | Variable-ratio reinforcement is powerful; tying it to real outcomes avoids compulsion and fabrication |
| "Always doing shit" | A durable queue that is genuinely working, with visible state and honest idle | Fake activity is the fastest way to lose an operator |
| "Burn more tokens, bigger plan needed" | Visible energy wheel, live cost, soft/hard caps, confirmation, auto-downgrade | Monetises speed without surprise bills |

### 0.5 What this document does **not** decide

- Final pricing numbers, margin targets, and plan names (finance/Controller).
- Whether Hermes is the real-time runtime or Paperclip is extended (architecture/Controller; see §6).
- Legal sufficiency of SMS consent for each launch country (counsel).
- Whether Fortnox offers a public sandbox tenant (integration owner; see §5.4).

---

## 1. Product thesis

### 1.1 The job to be done

An electrical contractor is not short of software. They are short of **follow-through**. Calls go unanswered, quotes go cold, invoices age, reviews never get asked for, and the owner is on a ladder. ANVIL's job is to turn "I should do that" into "it is already moving" — and to show the owner the money that came back.

### 1.2 Why voice first

- The user's hands and eyes are often busy (driving, pulling cable, on a roof).
- Typing a paragraph on a phone in gloves is a tax; a 12-second voice note is not.
- A face that speaks creates presence and trust faster than a form.
- Voice is also the fastest way to capture a messy idea before it evaporates.

Text remains a first-class peer. Voice is the front door, not a cage.

### 1.3 The 20% lift hypothesis

**Hypothesis (not a claim):** a contractor using ANVIL for 30 days completes at least 20% more revenue-moving actions (answered leads, booked jobs, reactivated customers, collected invoices) than they would have without it.

This is measured as a controlled experiment (§16), not asserted in copy. Until the experiment reports, the UI says "we're measuring this on your account" — never "you're 20% better."

**Why the claim discipline is not optional (E6).** The best-known field evidence points the other way: METR's 2025 RCT found experienced developers took **19% longer** with AI while believing they were **20% faster** — a ~40-point perception gap. METR's Feb 2026 update is more favourable (−18% for returning devs, −4% for new devs) but the confidence intervals cross zero, and its May 2026 survey (n=349) reports a median self-estimated **1.4–2× value / 3× speed** while explicitly warning those self-reports are likely overstated. Consequences for this spec:

- "Feels faster" is not evidence. The product measures **verified jobs and time-to-first-verified-win**, not session satisfaction or self-rated speed.
- The face may be warm about effort, but may never repeat a self-reported productivity number back as fact.
- If `EXP-02` fails or is inconclusive, the 20% language is removed rather than softened.

### 1.4 What "always working" means

"Always working" does **not** mean the face is always talking or the meter is always burning. It means:

- The durable queue survives app close, network loss, and device restart.
- A task that can run without the user runs, with visible state and spend.
- When there is nothing useful to do, the system says so and proposes the next highest-value move instead of inventing activity.
- Every unit of work has an owner, a state, a cost, and an audit trail.

### 1.5 Anti-goals

- Not a chatbot with a skin.
- Not a form-heavy CRM clone.
- Not a casino. No fake countdowns, no "someone else is taking your slot," no pay-to-keep-your-streak.
- Not a rage-prompting sim. Abuse is not a productivity technique; there is no "yell at the AI" mode, and hostility never improves results.
- Not an autonomous outreach cannon. Live sends are held and approved during the pilot.

---

## 2. Cast, surfaces, and context

### 2.1 Cast

| Actor | Description | Authority |
|---|---|---|
| **Owner** | Contractor/operator using ANVIL | Connects accounts, sets goals, approves spend/writes/live sends |
| **Face ("AVI")** | The translucent blue speaking presence | Speaks, listens, reflects state; never claims authority it lacks |
| **Queue** | Durable list of captured work | Holds voice notes, text, tasks, approvals |
| **Energy wheel** | Top-right speed/spend control | Changes speed within plan; cannot bypass approvals |
| **Goal meter** | Verified progress toward a 30-day goal | Read-only from verified events |
| **Win ledger** | Append-only list of verified outcomes | Source-linked, immutable |
| **Researcher** | Evidence owner (ANV-40) | Supplies cited behaviour/pricing evidence |
| **Controller** | Reviewer/approver (ANV-38 via ANV-34) | Signs off this design |

### 2.2 Surfaces

| Surface | Primary use | Must work one-handed | Must work offline |
|---|---|---|---|
| Voice session | Talk to AVI, capture ideas, interrupt | Yes | Capture only |
| Text composer | Type or paste, edit transcript | Yes | Queue only |
| Queue rail | See and reorder work | Yes | Cached |
| Energy wheel | Change speed, see cost | Yes | Cached limits |
| Goal meter | See verified progress | Yes | Cached last verified |
| Connections panel | Connect/repair/revoke | Yes | No |
| Win ledger | See verified wins | Yes | Cached |

### 2.3 Context assumptions

- Mobile-first, 360–430 px wide, portrait.
- Noisy environment; captions on by default; audio ducking for the face.
- Intermittent connectivity; optimistic UI with explicit "queued" states.
- The user may be driving. The face MUST NOT require visual attention for critical choices; critical confirmations are spoken **and** shown, and can be deferred.
- One-handed reach: primary controls in the lower 40% of the screen; energy wheel is top-right but also reachable via a bottom-sheet mirror.

---

## 3. The Face — translucent blue synthetic speaking presence

### 3.1 Design intent

A face that reads as **present, intelligent, and clearly synthetic** — not a human deepfake, not a cartoon mascot. It should feel like a hologram projected just behind the glass: volumetric, calm, and a little bit alive.

### 3.2 Visual specification

| Property | Spec |
|---|---|
| Palette | Obsidian `#05070A` background; electric cyan `#00F0FF` core; deep blue `#0A2A4A` volume; grid amber `#FFB800` only for warnings/energy; profit emerald `#00FF94` only for verified wins |
| Material | Additive translucent volume, 35–55% opacity core, fresnel rim light, subtle refraction; no skin texture, no teeth, no eye whites |
| Geometry | Low-poly head shell (~2–4k tris) with a soft interior point cloud; eyes are luminous apertures, not eyeballs; mouth is a deformable luminous band |
| Lighting | Two rim lights (cyan key, blue fill), slow breathing pulse at 0.15 Hz idle |
| Composition | Face occupies 38–46% of viewport height, centred, anchored above the queue rail; never covers captions or the energy wheel |
| Motion | Idle: micro-saccades, 0.5–1.5° head drift, breathing. Listening: head tilts 2–4° toward mic, eyes brighten. Thinking: gaze up-left, interior particles accelerate, mouth closed. Speaking: viseme-driven mouth band + subtle brow/cheek deformation |
| Transparency | Background and queue remain legible through the face; face dims to 20% when the user scrolls content under it |
| Distinctly synthetic | Visible wireframe/particle seams at the jaw and temples; colour shifts to amber on warnings, never red-alarm |

### 3.3 Face states

| State ID | Trigger | Visual | Audio | Exit |
|---|---|---|---|---|
| `FACE-BOOT` | App open | Face assembles from particles over 700 ms | Soft chime | → `FACE-IDLE` |
| `FACE-IDLE` | Session ready, not speaking/listening | Breathing, slow drift, 40% opacity | None | User speaks/taps → `FACE-LISTENING` |
| `FACE-LISTENING` | Mic active | Eyes brighten, head tilts, waveform ribbon at jaw | None (optional soft tick) | End of utterance → `FACE-THINKING` |
| `FACE-THINKING` | Processing | Gaze up-left, particles accelerate, subtle hum | None | First token → `FACE-SPEAKING` |
| `FACE-SPEAKING` | TTS streaming | Viseme mouth band, brow motion, captions sync | Speech | Utterance end → `FACE-LISTENING` or `FACE-IDLE` |
| `FACE-INTERRUPTED` | Barge-in/stop | Mouth closes in ≤150 ms, eyes snap to user, brief amber rim | Silence | → `FACE-LISTENING` |
| `FACE-CELEBRATING` | Verified win | Emerald pulse, 1.8 s particle burst, eyes arc | Short celebratory line | → `FACE-IDLE` |
| `FACE-CONCERNED` | Error/denied permission/cap | Amber rim, slower motion, head tilt | Plain-language explanation | → `FACE-IDLE` |
| `FACE-REDUCED` | Reduced-motion / low power | Static portrait, opacity pulse only | Speech + captions | → any |
| `FACE-OFF` | Mic/session ended | Face fades to 10% watermark | None | Tap to wake |

### 3.4 Speech and lip-sync

- **Viseme set:** 9 visemes (silence, AA, E, I, O, U, MBP, FV, L). Map from phonemes; do not attempt photorealism.
- **Latency budgets:** wake-to-listening ≤ 200 ms; end-of-speech-to-first-audio ≤ 700 ms (target 450 ms); barge-in-to-silence ≤ 150 ms.
- **Barge-in:** the user can speak over AVI at any time. AVI stops immediately and listens. No wake word is required inside an active session; outside a session, a single tap or the phrase "Hey ANVIL" may start one.
- **Turn-taking:** AVI yields after one question. It MUST NOT stack three questions in one turn. If it needs multiple inputs, it asks one and queues the rest.
- **Captions:** always on by default, 2 lines max, 18 px minimum, high contrast. Captions are the source of truth if audio and text disagree.

### 3.5 Accessibility and safety

- **Reduced motion:** honour OS setting; replace particle motion with a slow opacity pulse; no flashing above 3 Hz.
- **Screen reader:** every face state has a live-region label ("ANVIL is listening", "ANVIL is thinking", "ANVIL stopped").
- **Colour independence:** warnings use icon + text, not colour alone.
- **Camera:** off by default, never requested during onboarding. If ever added, it is a separate explicit opt-in.
- **Mic:** hardware/OS indicator must remain visible; a persistent in-app "mic live" pill is shown. No background always-listening.
- **Driving mode:** if the OS reports driving, the face suppresses visual-only confirmations; critical choices are spoken and can be deferred to park.

### 3.6 Performance budgets

| Metric | Budget |
|---|---|
| Render | 60 fps on a 2021 mid-range phone; degrade to 30 fps before dropping frames |
| Face asset payload | ≤ 900 KB compressed initial |
| Memory | ≤ 90 MB for the face scene |
| Battery | No continuous GPU loop when screen off; pause render on background |
| Cold start to face | ≤ 1.8 s on mid-range device |

### 3.7 Sample dialogue — first contact

> **FACE-BOOT** *(particles assemble; soft chime)*
>
> **AVI:** "Hey — I'm AVI. I'm going to help you turn the jobs you already have into more booked work. Before I do anything, I need two things: your microphone, and permission to look at the tools you already use. Nothing gets sent to a customer without you saying yes."
>
> **Owner:** "Okay."
>
> **AVI:** *(FACE-LISTENING → FACE-SPEAKING)* "Tap the mic once and say your name and what you do. Or type it — both work."
>
> **Owner:** "Darian. I run an electrical shop, mostly residential service and some panel upgrades."
>
> **AVI:** "Good. Darian, residential service and panel upgrades. I'll keep this short: connect your CRM and calendar, and I'll find the most expensive thing you're leaving on the table. It usually takes under three minutes."

---

## 4. First-run onboarding

### 4.1 Flow overview

```
SES-01 Open / consent
  └─ SES-02 Greeting + identity (name, trade, service area)
      └─ SES-03 Connect one source (GHL or Calendar)
          └─ SES-04 Bottleneck scan (≤ 3 min)
              └─ SES-05 Goal + plan
                  └─ SES-06 First fix draft (approval-gated)
                      └─ SES-07 First verified win or honest "not yet"
```

The user can skip any step except consent. Skipping connect leads to a limited demo mode using synthetic data, clearly labelled.

### 4.2 Step-by-step behaviour

| Step | Goal | AVI behaviour | UI | Time target | Skip path |
|---|---|---|---|---|---|
| `SES-01` Consent | Mic + data processing | Plain-language, two toggles | Two switches + "Continue" | ≤ 20 s | Cannot skip mic for voice; text-only allowed |
| `SES-02` Identity | Name, trade, area | One question per turn | Inline chips + text | ≤ 40 s | Defaults to "your business" |
| `SES-03` Connect | One usable source | Explains value, opens OAuth | One-tap cards | ≤ 60 s | Synthetic demo mode |
| `SES-04` Scan | Find top bottleneck | Narrates progress honestly | Progress + findings | ≤ 180 s | "Scan later" |
| `SES-05` Goal | 30-day revenue goal | Proposes based on scan | Slider + number | ≤ 45 s | Default from scan |
| `SES-06` Fix | Draft one workflow | Explains, asks approval | Preview card | ≤ 90 s | Save draft |
| `SES-07` First win | Verify or wait | Sets expectation | Win ledger entry or "watching" | ≤ 48 h | — |

### 4.3 Hard rules

- **MUST NOT** request camera, contacts, or location during onboarding. Location is asked only when needed for service-area logic, with a reason.
- **MUST NOT** connect anything without an explicit tap on that provider's consent card.
- **MUST** show what was read, what was written, and when, in a "What I did" receipt.
- **MUST** allow "not now" at every step without losing progress.
- **MUST** say when data is synthetic ("Demo mode — these are sample numbers, not your business").

### 4.4 Timing and fallbacks

| Failure | Fallback |
|---|---|
| Mic permission denied | Text-only mode; face still works; AVI explains how to enable later |
| OAuth abandoned | Return to connect card; no partial connection stored |
| Source returns no data | "I can't see enough yet. Connect calendar or CRM, or I can run a demo." |
| Scan exceeds 3 min | Show partial findings; continue in background; notify when done |
| Model timeout | "I hit a snag. Your data is safe. Retry or continue with what I have." |

### 4.5 Sample dialogue — full first run (abridged)

> **AVI:** "Darian, here's what I can see so far: 14 missed calls in the last 30 days, 9 leads with no follow-up after 48 hours, and 6 invoices older than 30 days. I'm going to rank these by what they're likely costing you — and I'll show you the math, not just a vibe."
>
> **Owner:** "How much are we talking?"
>
> **AVI:** "Rough estimate, and I'll label it: the 9 stale leads are the biggest. At your average job value of $640 and a conservative 12% reactivation rate, that's about $690 a month sitting still. The missed calls are close behind. Want me to fix the stale leads first?"
>
> **Owner:** "Yeah, do that."
>
> **AVI:** "I've drafted a reactivation sequence for those 9 people. Nothing sends until you approve it. It's three messages over eight days, and it stops the moment someone replies or opts out. Want to see it?"
>
> **Owner:** "Show me."
>
> **AVI:** *(FACE-THINKING → SPEAKING)* "Here's message one: 'Hey [name], it's Darian at [business]. We spoke about [job] a while back — I've got a slot this week if you still need it. Reply STOP to opt out.' I'll personalise the job line from your notes. Approve, edit, or hold?"

### 4.6 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `ONB-01` | Fresh install | App opens | Face reaches `FACE-IDLE` ≤ 1.8 s; no camera prompt |
| `ONB-02` | Mic denied | User taps voice | Text-only mode offered; no repeated permission nag |
| `ONB-03` | No source connected | User reaches scan | Demo mode is labelled "sample data"; no real numbers shown |
| `ONB-04` | GHL connected | Scan runs | Top 3 signals each carry source + timestamp + confidence |
| `ONB-05` | Scan finds < 3 signals | Scan completes | UI says "not enough data" and proposes one connect action; does not fabricate |
| `ONB-06` | Fix drafted | User has not approved | No external message is sent; state is `HELD` |
| `ONB-07` | User skips at any step | App reopens | Progress resumes at last completed step |
---

## 5. One-click permissioned connections

### 5.1 Principles

1. **One tap per provider.** The user taps the provider, completes that provider's own login/consent, and returns. No API keys to paste for mainstream tools.
2. **Show the deal.** Before the OAuth handoff, a plain-language card states: what ANVIL will read, what it may write, why, and how often.
3. **Verify before use.** A saved token is not a working connection. The connector must pass a live capability probe before it is marked `VERIFIED`.
4. **Read first, write later.** New connections start read-only where the provider allows it. Write scopes are a separate approval.
5. **Revocable.** A single "Disconnect" revokes the token where the provider supports revocation and deletes stored tokens within 60 s.
6. **Degrade loudly.** If a connector breaks, dependent tasks pause and the user is told which task and which connector.

### 5.2 Connection state machine

| State | Meaning | Allowed next |
|---|---|---|
| `CON-NOT_CONNECTED` | No token, no consent | → `CON-CONSENT_PENDING` |
| `CON-CONSENT_PENDING` | User tapped; provider consent open | → `CON-AUTHORIZING` / `CON-DECLINED` |
| `CON-AUTHORIZING` | Waiting on OAuth callback | → `CON-TOKEN_STORED` / `CON-ERROR` |
| `CON-TOKEN_STORED` | Token saved, unprobed | → `CON-VERIFYING` |
| `CON-VERIFYING` | Capability probe running | → `CON-VERIFIED` / `CON-DEGRADED` |
| `CON-VERIFIED` | Probe passed; read tools usable | → `CON-WRITE_PENDING` / `CON-DEGRADED` / `CON-REVOKED` |
| `CON-WRITE_PENDING` | User asked to enable writes | → `CON-VERIFIED` (write on) / `CON-VERIFIED` (read only) |
| `CON-DEGRADED` | Auth/rate/quota failure | → `CON-VERIFYING` / `CON-REVOKED` |
| `CON-REVOKED` | Token revoked/deleted | → `CON-NOT_CONNECTED` |
| `CON-DECLINED` | User declined | → `CON-NOT_CONNECTED` |

### 5.3 Consent card template

```
Connect GoHighLevel
Read: contacts, conversations, calendars, opportunities
Write: nothing yet (you can enable later)
Why: find missed leads and stale follow-ups
Frequency: continuous sync + webhooks; no messages sent without approval
[ Connect with GoHighLevel ]   [ Not now ]
```

Hard rules:

- The card MUST name the exact data classes, not "your data."
- The card MUST distinguish read from write.
- The connect button MUST NOT pre-check write scopes.
- The card MUST state that ANVIL never sees the password.

### 5.4 Fortnox connector (first-class requirement)

**Why Fortnox matters:** Swedish electrical contractors run invoicing and bookkeeping in Fortnox. If ANVIL cannot see invoices and customers, it cannot prove cash wins or find aged receivables.

**Provider facts (verified 2026-12-20):**

| Fact | Value | Source |
|---|---|---|
| Auth | OAuth 2.0 authorization code; access token + refresh token; client credentials also supported | Fortnox developer docs |
| Scopes | Per-resource; **every scope grants both read and write** — read-only scopes do not exist | Fortnox "Scopes" |
| Rate limit | 300 requests/minute per client-id **and** tenant; sliding 5 s window = 25 requests/5 s; HTTP 429 on exceed | Fortnox "Rate-limits" |
| Tenant model | Rate limit scales per tenant/access-token | Fortnox "Rate-limits" |
| Relevant scopes | `invoice`, `customer`, `order`, `offer`, `bookkeeping`, `payment`, `companyinformation`, `supplier`, `supplierinvoice`, `project`, `article`, `price`, `settings` | Fortnox "Scopes" |

**Design consequences:**

- Because Fortnox scopes are read+write, "read-only mode" MUST be enforced at the ANVIL tool layer: only allowlisted read tools are exposed; write tools are disabled until a separate approval. This MUST be documented in the consent card so the user is not misled by the provider's scope screen.
- Token refresh MUST be proactive (refresh at ≤ 80% of lifetime) and tenant-scoped. A refresh failure moves the connector to `CON-DEGRADED` and pauses invoice-dependent tasks.
- All Fortnox calls MUST pass through one per-tenant limiter that respects 25 req/5 s and backs off on 429. Bulk syncs are paced and resumable.
- Write tools start as **draft-only**: create invoice draft, create customer, add note. No delete, no send, no bookkeeping voucher posting until separately approved.
- Every write MUST carry an idempotency key derived from `(tenant, tool, business_key, request_hash)` so retries cannot duplicate invoices.

**Fortnox MCP tool surface (first release):**

| Tool | Mode | Purpose | Approval |
|---|---|---|---|
| `fortnox_company_info` | read | Tenant identity + licence check | none |
| `fortnox_list_unpaid_invoices` | read | Aged receivables signal | none |
| `fortnox_get_customer` | read | Customer context | none |
| `fortnox_list_orders` | read | Open orders/quotes | none |
| `fortnox_create_invoice_draft` | write (draft) | Draft an invoice for review | per-action confirm |
| `fortnox_create_customer` | write | Add a customer record | per-action confirm |
| `fortnox_attach_note` | write | Add internal note | per-action confirm |
| `fortnox_send_invoice` | write (live) | Send invoice | **held + separate approval** |

### 5.5 GoHighLevel connector

**Why GHL matters:** it is the CRM, conversation, calendar, opportunity, and reputation hub for the pilot.

**Provider facts (verified 2026-12-20):**

| Fact | Value | Source |
|---|---|---|
| Auth | OAuth 2.0 (marketplace app) or Private Integration Token (single sub-account) | GHL Authorization docs |
| Rate limit (OAuth) | 100 requests / 10 s burst; 200,000 / 24 h, per app per location/company | GHL Rate Limits |
| Rate limit (Private Integration) | Same burst; daily counter shared across all PITs on a location | GHL Rate Limits |
| Headers | `X-RateLimit-Remaining`, `X-RateLimit-Max`, `X-RateLimit-Limit-Daily`, `X-RateLimit-Daily-Remaining`, `X-RateLimit-Daily-Reset` | GHL Rate Limits |
| 429 behaviour | No `Retry-After`; read headers and back off | GHL Rate Limits |
| Official MCP server | Remote Streamable HTTP; 4 tools: `list_locations`, `search_operations`, `describe_operation`, `execute_operation`; 700+ actions; preview supported; no automatic undo | GHL MCP docs |
| Write safety | Preview request without executing; new workflows saved as drafts; approvals optional per assistant | GHL MCP docs |

**Design consequences:**

- Prefer GHL's official MCP server for agent tool access where the host supports remote MCP; use direct API v2 for deterministic syncs, webhooks, and bulk reads. Do not build a duplicate GHL MCP server.
- Treat GHL writes as irreversible unless a preview confirms otherwise. Deletes are never automated in the pilot.
- Use webhooks for inbound replies and opt-outs; polling is a fallback only.
- Webhook handler MUST be idempotent on `(locationId, messageId)` and MUST process opt-out keywords before any other automation.
- GHL MCP `execute_operation` MUST run behind the ANVIL approval layer, never directly from the voice model.

### 5.6 Connection catalog (pilot priority)

| Priority | Provider | Capability | Auth | Default mode | Write gate |
|---|---|---|---|---|---|
| P0 | GoHighLevel | CRM, conversations, calendar, opportunities, reputation | OAuth 2.0 | Read | Per-action + live-send approval |
| P0 | Google Calendar / Outlook | Availability, bookings | OAuth 2.0 | Read | Per-action |
| P0 | Fortnox | Invoices, customers, orders | OAuth 2.0 | Read (tool-enforced) | Draft → per-action → live approval |
| P1 | Stripe | Payments, invoices | OAuth/keys | Read | Per-action |
| P1 | Meta Ads | Lead forms, campaigns | OAuth | Read | Separate spend approval |
| P1 | WhatsApp Business | Messaging | OAuth | Read | Held sends only |
| P2 | Telegram / Slack | Operator notifications | Bot token | Write (internal) | None for internal alerts |
| P2 | Postiz | Social scheduling | OAuth/API key | Read | Per-post approval |

### 5.7 Missing connector → Connector Factory

When a task needs a provider with no usable connector, ANVIL does not silently fail and does not improvise credentials. It runs a gated factory:

```
DETECT missing capability
  → SEARCH official MCP / community MCP / OpenAPI spec / auth docs
    → DECIDE build vs. wait vs. degrade
      → BUILD adapter (sandbox only)
        → TEST (contract, auth, scope, rate limit, error, idempotency)
          → HUMAN APPROVE to enable
            → ENABLE read
              → MONITOR + ROLLBACK
```

| Stage | State | Output | Gate |
|---|---|---|---|
| Detect | `MCP-NEEDED` | Capability gap record | none |
| Search | `MCP-SEARCHING` | Candidate registry + licence | none |
| Decide | `MCP-DECIDED` | Build/wait/degrade + rationale | Operator notified |
| Build | `MCP-BUILDING` | Adapter in sandbox, no prod creds | Sandbox only |
| Test | `MCP-TESTING` | Test report | **Human approve** |
| Enable read | `MCP-READ_READY` | Read tools live | **Human approve** |
| Enable write | `MCP-WRITE_READY` | Write tools live | **Separate human approve** |
| Monitor | `MCP-MONITORED` | Health + error budget | Auto-rollback on breach |

**Test suite (minimum):**

1. **Auth:** authorization code, refresh, revoke, expired token, wrong tenant.
2. **Contract:** schema validation for each tool input/output against recorded fixtures.
3. **Scope:** verify the token cannot call a tool outside the allowlist.
4. **Rate limit:** burst above 25/5 s (Fortnox) and 100/10 s (GHL) triggers backoff, not retry storms.
5. **Error mapping:** 401/403/404/409/429/5xx map to `CON-DEGRADED` or retryable with bounded attempts.
6. **Idempotency:** duplicate request does not duplicate a record.
7. **PII:** logs redact tokens, emails, phones, and invoice amounts by default.
8. **Rollback:** disabling the connector stops new calls and leaves existing tasks paused, not failed silently.

**Build rules:**

- Prefer an official MCP server; wrap it, do not fork it.
- If generating from OpenAPI, pin the spec version and commit the generated client.
- Every write tool needs a dry-run/preview mode.
- No connector ships with a model-chosen URL. MCP endpoints are operator-configured allowlist entries.

### 5.8 Sample dialogue — Fortnox missing connector

> **Owner:** "Can you check who hasn't paid me?"
>
> **AVI:** "I can — but I don't have Fortnox connected yet. I can see your calendar and CRM, not your invoices. Want to connect Fortnox now? It's one tap and you log in on Fortnox's own page. I'll only read invoices and customers to start."
>
> **Owner:** "Yeah."
>
> **AVI:** *(consent card; Fortnox OAuth)* "Connected. I'm checking the licence and the last 90 days of unpaid invoices. One thing to know: Fortnox doesn't offer a read-only switch, so I enforce read-only on my side. I won't create or send anything until you approve it."
>
> **Owner:** "Fine."
>
> **AVI:** "You have 11 unpaid invoices totaling $8,420. Four are over 45 days — that's the expensive group. Want the four oldest drafted into reminders for your approval?"

### 5.9 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `CON-01` | Provider not connected | User taps connect | Consent card names data classes and read/write split before OAuth |
| `CON-02` | OAuth returns token | Probe runs | `CON-VERIFIED` only after a real read succeeds |
| `CON-03` | Fortnox connected | User has not approved writes | Only read tools are exposed in the tool list |
| `CON-04` | Fortnox 429 | Burst exceeds 25/5 s | Limiter backs off; no retry storm; task state `DEGRADED` |
| `CON-05` | GHL webhook duplicate | Same `messageId` twice | Second event is a no-op; no duplicate task or message |
| `CON-06` | User disconnects | Tap "Disconnect" | Token deleted ≤ 60 s; dependent tasks pause with reason |
| `CON-07` | Missing connector | Task needs it | Factory state `MCP-NEEDED`; no silent fallback to scraping |
| `CON-08` | MCP write tool | Model calls it | Requires ANVIL approval layer; preview shown first |

---

## 6. Paperclip vs Hermes orchestration

### 6.1 The actual question

The brief says the base is "something like Paperclip or Hermes." The wrong answer is to pick one and force it to do both jobs. The right answer is to **split by latency and durability**, then define one contract.

### 6.2 Proposed split

| Concern | Paperclip | Hermes |
|---|---|---|
| Live voice turn-taking | No | **Yes** — STT, barge-in, TTS, viseme timing |
| Sub-second tool routing | No | **Yes** — per-turn tool selection inside a sandbox |
| Durable task queue | **Yes** — issue/task/run ledger | No (ephemeral session) |
| Human approvals | **Yes** — first-class gates | No (requests approval from Paperclip) |
| Budget authority | **Yes** — leases, caps, ledger | Requests leases; never mints spend |
| Long-horizon work | **Yes** — resumable, monitored | No |
| Connector OAuth + governance | **Yes** | Uses mediated connector tools only |
| Scheduling / re-engagement | **Yes** — monitors, routines, quiet hours | No |
| Audit trail | **Yes** — immutable run + decision log | Emits events to Paperclip |
| CRM write execution | **Yes** — approved action | May propose, never execute unapproved |

**Rule of thumb:** if it must survive the next 30 seconds, Hermes. If it must survive a reboot, a reviewer, or a bill, Paperclip.

### 6.3 Handoff contract

Hermes → Paperclip:

```json
{
  "type": "task.intent",
  "idempotencyKey": "sha256:...",
  "sessionId": "...",
  "capturedBy": "voice|text|share",
  "intent": "reactivate_stale_leads",
  "params": {"source": "ghl", "windowDays": 30, "limit": 9},
  "estimate": {"costUsd": {"p50": 0.42, "p90": 1.10}, "credits": 18},
  "requiresApproval": ["live_send", "write:ghl"],
  "transcriptRef": "...",
  "createdAt": "..."
}
```

Paperclip → Hermes:

```json
{
  "type": "task.state",
  "taskId": "...",
  "state": "QUEUED|RUNNING|BLOCKED_APPROVAL|DONE_VERIFIED|FAILED|CANCELLED",
  "progress": 0.42,
  "spend": {"spentUsd": 0.19, "capUsd": 1.10},
  "userMessage": "Drafting message 2 of 3",
  "evidence": [{"source": "ghl", "ref": "..."}]
}
```

Contract rules:

- Every intent carries an idempotency key; Paperclip dedupes.
- Every spend is a lease with a cap; Hermes cannot exceed it.
- Every external write is a Paperclip action with an approval state.
- Hermes may stream partial speech, but may not claim a task is done before Paperclip confirms `DONE_VERIFIED`.

### 6.4 Failure and fallback

| Failure | Behaviour |
|---|---|
| Hermes down | Text mode takes over; queue still accepts captures; face shows `FACE-CONCERNED` |
| Paperclip down | Hermes can converse and capture, but cannot execute external writes or spend; queue shows "waiting for control plane" |
| Budget service down | Fail closed: no spend, no live sends; read-only conversation continues |
| Approval service down | Fail closed: writes remain `HELD` |

### 6.5 Why not either/or

- Hermes alone cannot provide auditable approvals, durable retries, or company governance.
- Paperclip alone adds latency and complexity to a live voice loop; a 700 ms turn target is hard if every token is an issue transition.
- Splitting keeps the live experience fast and the back office honest.

### 6.6 Controller ruling on the architecture (D1)

Controller approved the split with conditions on 2026-12-20 (see §19). The answers:

1. **Runtime:** "Hermes" is a **thin voice gateway** built on LiveKit/agents + ElevenLabs, not `NousResearch/hermes-agent`. It does not replace Paperclip.
2. **Credentials:** voice never writes or sees raw credentials; connector tools stay mediated through Paperclip.
3. **Cost meter:** Paperclip owns the **authoritative** cost meter; Hermes estimates are advisory.
4. **Latency budget:** p50 ≤ 700 ms, p95 ≤ 1.2 s; barge-in ≤ 150 ms.
5. **Transcripts:** D6 is still unresolved. Interim: 30 days, user-deletable, encrypted, no credentials, no training (owner: Privacy/DPO).

---

## 7. Immediate bottleneck discovery

### 7.1 Promise

Within **three minutes of connecting one usable source**, ANVIL names the top three revenue leaks with evidence, confidence, and a one-tap fix — or says honestly that it cannot see enough yet.

### 7.2 Signals (pilot)

| Signal | Source | Definition | Revenue link |
|---|---|---|---|
| Missed calls | GHL conversations / call logs | Inbound calls with no outbound follow-up within 24 h | Lost booking |
| Stale leads | GHL opportunities/contacts | No outbound touch in 48 h and no booked appointment | Cold pipeline |
| Unscheduled estimates | GHL opportunities | Quote/estimate stage with no next action in 7 days | Unclosed revenue |
| Aged receivables | Fortnox invoices | Unpaid > 30 days | Cash stuck |
| Review gap | GHL reputation | Completed jobs vs. reviews requested | Local demand |
| Calendar holes | Google/Outlook | Next 7 days below capacity | Idle crew |
| Response time | GHL conversations | Median first response > 1 h | Conversion loss |

Each signal MUST carry: `source`, `sourceRef`, `window`, `count`, `confidence` (high/med/low), and `lastVerifiedAt`.

### 7.3 Scoring

For each signal:

```
expectedMonthlyValue = volume × conversionLift × avgJobValue × confidenceFactor
costToFix           = estimatedComputeUsd + estimatedOperatorMinutes × hourlyRate
priorityScore       = (expectedMonthlyValue − costToFix) / max(timeToFixMinutes, 1)
```

- `conversionLift` comes from published benchmarks or the account's own history; if neither exists, use a conservative default and label it **Estimate**.
- `confidenceFactor` is 1.0 for high, 0.6 for medium, 0.3 for low.
- Never sort by raw volume. Sort by expected value minus cost, normalised by time.
- Show the formula and inputs in a "show the math" drawer.

### 7.4 Top-3 UI

```
YOUR BIGGEST LEAKS                         [show the math]
1. 9 stale leads                    ~$690/mo  [Fix this first]
   No follow-up in 48h · GHL · high confidence · verified 2m ago
2. 14 missed calls                  ~$520/mo  [Fix this]
   No callback within 24h · GHL · med confidence
3. $8,420 unpaid invoices           ~$310/mo  [Draft reminders]
   4 invoices >45d · Fortnox · high confidence
```

Rules:

- The first card is visually dominant; only one primary CTA.
- Every card has a source link and "why this number."
- If fewer than three signals are available, show what exists and one connect action; do not pad.
- If the user's data contradicts the benchmark, show both and prefer their data.
- **Verify against the requested deliverable, not just a successful run.** Every fix declares its target outcome before starting (e.g., "UE5 build," not "a game"); a task that executes cleanly but builds the wrong artifact is `FAILED_VERIFICATION`, not a win. The xQc case burned ~45 minutes on the wrong stack and produced no verified outcome.

### 7.5 Sample dialogue

> **AVI:** "I found three leaks. The biggest is nine leads that went quiet — no follow-up in 48 hours. I'm estimating about $690 a month, and I'll show you exactly how I got that. Second is missed calls: fourteen with no callback. Third is invoices: $8,420 unpaid, four of them over 45 days. Which one do you want to fix first?"
>
> **Owner:** "The leads."
>
> **AVI:** "Good choice. I've drafted a three-touch reactivation. Nothing sends until you approve. Want to see the first message?"

### 7.6 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `BN-01` | GHL connected with data | Scan runs | Result ≤ 180 s; each signal has source, window, confidence, timestamp |
| `BN-02` | Only calendar connected | Scan runs | System reports insufficient data and offers CRM connect; no invented leads |
| `BN-03` | User taps "show the math" | Drawer opens | Formula, inputs, and benchmark source are visible |
| `BN-04` | Signal confidence low | Card renders | Card says "low confidence" and does not show a hard dollar claim |
| `BN-05` | User fixes top leak | 48 h later | Goal meter updates only from verified events |

---

## 8. Goal meter

### 8.1 Purpose

Give the owner a single honest answer to "am I winning?" without turning the product into a vanity dashboard.

### 8.2 Goal setup

- One active 30-day goal at a time.
- Goal types: revenue booked, invoices collected, reactivated customers, reviews, jobs completed.
- ANVIL proposes a goal from the scan: `baseline + (identified opportunity × 0.3)`.
- The user can set any goal; the UI shows whether it is "stretch" or "conservative" relative to baseline, with the assumption stated.

### 8.3 Verified progress model

```
progress = sum(verified events attributed to goal) / goal target
```

- A `verified event` is a booking confirmed in calendar, an invoice marked paid in Fortnox, a review published in GHL, or a job marked complete by the owner **and** corroborated by a calendar/invoice event.
- Manual claims are allowed but shown as `self-reported` and do not trigger celebration.
- Attribution: last-touch within 30 days, or explicit campaign tag. If attribution is ambiguous, split credit or mark `unattributed`.

### 8.4 Meter states

| State | Condition | UI | Copy |
|---|---|---|---|
| `GOAL-ON_TRACK` | projected ≥ 100% with high confidence | Emerald arc | "On track — $X verified" |
| `GOAL-AT_RISK` | projected 70–99% | Amber arc | "At risk — $X verified, $Y needed" |
| `GOAL-BEHIND` | projected < 70% | Amber/neutral | "Behind — here's the cheapest way to close the gap" |
| `GOAL-UNCERTAIN` | insufficient data | Grey arc | "Not enough verified data yet" |
| `GOAL-HIT` | progress ≥ 100% | Emerald + celebration | "Goal hit — verified by [source]" |

### 8.5 Honesty rules

- Projection is always labelled **Projection** and shows its confidence.
- No "projected" number may appear in the same visual weight as verified.
- If a user misses a goal, do not shame. Offer the next cheapest action.
- Streaks are allowed only for **verified actions**, never for logins. A broken streak never deletes earned credit or charges money.

### 8.6 Sample dialogue

> **Owner:** "Where am I at?"
>
> **AVI:** "You're at $2,140 verified toward your $4,000 goal, with 11 days left. That's behind pace, but not by much. The cheapest path is the four aged invoices — two reminders usually collect one. Want me to draft those?"
>
> **Owner:** "Do it."
>
> **AVI:** "Drafted. I'll show you before anything sends."

### 8.7 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `GM-01` | Goal active | Verified payment arrives | Meter increments within 60 s; ledger entry links to invoice |
| `GM-02` | Unverified manual claim | User adds it | Progress shows `self-reported`; no celebration |
| `GM-03` | Data insufficient | Meter renders | Shows `GOAL-UNCERTAIN`, not a fake 0% or 100% |
| `GM-04` | Goal missed | 30 days end | No shame copy, no lost credit, next action offered |
---

## 9. Continuous work: concurrent voice-note and text queue

### 9.1 Intent

The user should never have to wait for a task to finish before throwing the next idea. The queue is the "always working" surface: capture is instant, ordering is visible, and execution is honest.

### 9.2 Queue item model

```json
{
  "id": "q_...",
  "source": "voice|text|share|sms|email|api",
  "rawRef": "audio_...|text_...",
  "transcript": "...",
  "intent": "reactivate_leads|book_job|draft_invoice|research|build|unknown",
  "params": {},
  "state": "CAPTURED|TRANSCRIBING|INTERPRETED|QUEUED|HELD|RUNNING|PAUSED|BLOCKED_APPROVAL|DONE|FAILED|CANCELLED",
  "priority": 0,
  "dedupeKey": "sha256:...",
  "estimate": {"costUsd": {"p50": 0.0, "p90": 0.0}, "minutes": 0},
  "spend": {"spentUsd": 0.0, "capUsd": 0.0},
  "createdAt": "...",
  "startedAt": null,
  "finishedAt": null,
  "evidence": [],
  "parentTaskId": null
}
```

### 9.3 Capture paths

| Path | Behaviour |
|---|---|
| Hold-to-talk | Records while held; release to transcribe; max 5 min |
| Tap-to-talk | Tap start, tap stop; live transcript preview |
| Text | Type or paste; send on Enter or tap |
| Share sheet | Share a link/photo/PDF into ANVIL; becomes a queue item with attachment |
| SMS reply | Inbound SMS to the ANVIL number becomes a queue item if the sender is the owner |
| Voice during speech | Barge-in; AVI stops and captures the new instruction |

Capture MUST work offline: audio/text is stored locally and synced later with a visible "queued" badge.

### 9.4 Transcription and interpretation

1. Transcribe with word timestamps and confidence.
2. Show the transcript for 2 s with an "Edit" affordance before committing (configurable; can be skipped for speed).
3. Extract intent + entities. If confidence < 0.7, ask one clarifying question rather than guessing.
4. **Translate user vocabulary into scope and cost.** Phrases like "mega cook this," "swarm the invoices," or "go turbo" are interpreted into a named plan (what will run, worker count, what "done" means, estimated range) and shown back before spend. Invented vocabulary is allowed; invented scope is not.
5. Estimate cost/time before enqueueing. If the estimate exceeds the confirmation threshold, ask before enqueueing (see §11.7).
6. Enqueue with a dedupe key.

### 9.5 Deduplication

Dedupe across three keys, in order:

1. **Source identity:** same provider message ID / same audio file hash.
2. **Semantic hash:** normalised intent + entities + 10-minute bucket.
3. **User confirmation:** if a near-duplicate is detected, show "I think this is the same as 'X' — add to it, replace it, or keep both?"

Rules:

- Never silently drop a capture. If deduped, show a merged item with a count.
- Across channels (voice note then text), prefer the richer item but keep both transcripts.
- Dedup window: 10 minutes for identical intent; 24 hours for identical external message IDs.

### 9.6 Ordering, priority, and concurrency

- Default: FIFO within a priority band.
- Priority bands: `P0 approval/blocker`, `P1 user-stated urgent`, `P2 normal`, `P3 background`.
- The user can drag to reorder; running tasks are not reordered, only queued ones.
- Concurrency: default 2 running tasks (1 if the device is low on memory); Hyper 4; Turbo 8, capped by plan and by provider rate limits.
- A `BLOCKED_APPROVAL` task does not block the queue; other tasks continue.
- Background/cheap tasks (sync, summarise) may run in the lowest band without user-visible cost.

### 9.7 Conflict resolution

When a new instruction conflicts with a running task:

```
New: "Cancel the reactivation and do invoices instead."
→ Prompt: "That would stop the reactivation mid-send. Options:
   [Pause reactivation, start invoices]  [Queue invoices after]  [Run both]"
```

- Never silently mutate a running task's goal.
- Conflicting external writes are serialised per record (no two agents writing the same invoice/contact).
- If two tasks target the same contact, the second becomes `HELD` with a conflict badge.

### 9.8 Queue rail UI

```
┌──────────────────────────────────────┐
│  WORKING                    ⚡ Hyper  │
│  ● Reactivation · 3/9 sent  · $0.19  │
│  ○ Invoices (draft)         · queued │
│  ○ "Call the Bergstroms"    · queued │
│  ⏸ Website idea             · paused │
│  ⚠ Review request           · needs you │
│  + Add voice note        [ 🎙 Hold ]  │
└──────────────────────────────────────┘
```

- Each row shows state, progress, spend, and one primary action.
- `needs you` items float to the top with a distinct icon.
- Swipe: pause/resume; long-press: reorder/cancel.
- The rail is reachable from every screen.

### 9.9 Sample dialogue — concurrent capture

> **AVI:** "I'm halfway through the reactivation — three of nine sent. No replies yet."
>
> **Owner:** *(voice note while AVI is speaking)* "Also call the Bergstroms about the panel, and remind me to order the 200-amp breaker."
>
> **AVI:** *(stops immediately)* "Got it. I've queued 'call Bergstroms about panel' and 'order 200-amp breaker'. The reactivation is still running. Do you want the call drafted now or after?"
>
> **Owner:** "After."
>
> **AVI:** "After it is. Two items queued."

### 9.10 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `Q-01` | Task running | User sends voice note | Capture succeeds; running task unaffected; new item `QUEUED` |
| `Q-02` | Duplicate text + voice | Second capture arrives | Merged item shown; no duplicate execution |
| `Q-03` | Offline | User captures note | Item stored locally; visible `queued`; syncs on reconnect |
| `Q-04` | Conflicting instruction | User says "cancel and do X" | Conflict prompt appears; running task not silently changed |
| `Q-05` | Two tasks target same contact | Second starts | Second `HELD` with conflict badge |
| `Q-06` | Low confidence transcript | Intent confidence < 0.7 | One clarifying question; no guessed execution |
| `Q-07` | App killed | Reopen | Queue is intact; running task resumes or is marked `PAUSED` with reason |

---

## 10. Interrupt, cancel, pause, and undo

### 10.1 Voice and gesture commands

| Command | Aliases | Effect |
|---|---|---|
| "Stop" | "shut up", "quiet", "pause" | Stop speech within 150 ms; task keeps running unless "stop the task" |
| "Wait" | "hold on", "one sec" | Pause current task; preserve partial state |
| "Cancel that" | "kill it", "scrap it" | Cancel the current/named task; confirm if spend or writes occurred |
| "Undo" | "take it back" | Revert the last reversible action; otherwise explain what cannot be undone |
| "Delete that work" | "scrap the files", "wipe it", "delete it" | Delete generated artifacts/workspace output from the named task; keep the audit record and the task row; confirm when anything was shared or is irreversible |
| "Skip" | "next" | Skip the current item/step |
| "Louder/slower" | — | Accessibility controls |
| Tap face | — | Pause/resume speech |
| Swipe down on queue item | — | Pause |
| Long-press queue item | — | Cancel menu |

### 10.2 Semantics

| Action | Speech | Task execution | External writes | Spend | Reversible |
|---|---|---|---|---|---|
| **Interrupt speech** | Stops | Continues | Continues | Continues | N/A |
| **Pause task** | Stops | Suspends at safe point | In-flight call completes or aborts safely | Stops new spend | Yes |
| **Cancel task** | Stops | Terminates | No new writes; in-flight preview aborted | Releases remaining lease | Partial |
| **Undo last action** | Confirms | N/A | Reverts if provider supports it | Refund only if provider refunds | Provider-dependent |

### 10.3 Cancel rules

- **Before any external write:** cancel is immediate; no confirmation needed.
- **After a reversible write:** cancel offers "undo" with a plain description; if undo fails, say so.
- **After an irreversible write or live send:** cancel stops future steps but cannot unsend. Show exactly what was sent, to whom, and when.
- **During a paid action:** show `spent so far` vs `remaining estimate`; confirm if cancelling leaves a partial charge.
- **Delete generated work:** deletion removes only artifacts the task produced in ANVIL-controlled storage. It never deletes source records in a connected provider, never deletes the audit trail, and never prevents an already-sent message from having been sent. AVI states each of those three limits before deleting.
- **Never** mark a cancelled task `DONE`. Use `CANCELLED` with a reason.

### 10.4 Partial results

- Pausing preserves partial artifacts (drafted messages, fetched data) in the task record.
- Cancelling keeps partial artifacts marked `PARTIAL` and never presents them as complete.
- Resuming a paused task re-validates data freshness before continuing (a paused invoice reminder from yesterday may be stale).

### 10.5 Sample dialogue — interrupt and cancel

> **AVI:** "...so the next step is to send the second message to—"
>
> **Owner:** "Stop."
>
> **AVI:** *(silence in 120 ms; eyes snap to user)* "Stopped."
>
> **Owner:** "Cancel the whole reactivation. I'll call them myself."
>
> **AVI:** "Okay. Three messages already went out — I can't unsend those. The remaining six haven't been touched. Do you want me to mark those six as do-not-contact, or leave them?"
>
> **Owner:** "Leave them."
>
> **AVI:** "Done. Reactivation cancelled. Three sent, six untouched, $0.19 spent. I've put 'call them yourself' in the queue."

### 10.6 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `INT-01` | AVI speaking | User says "stop" | Audio silent ≤ 150 ms; task state unchanged |
| `INT-02` | Task drafting, no writes | User cancels | Immediate `CANCELLED`; no external call |
| `INT-03` | 3 of 9 messages sent | User cancels | Future sends stop; sent items listed; irreversible warning shown |
| `INT-04` | Reversible action | User says "undo" | Action reverted or explicit failure with reason |
| `INT-05` | Paused task resumes next day | User resumes | Freshness check runs before continuing |
| `INT-06` | Cancel during paid run | User cancels | Spent vs remaining shown; no further spend |
| `INT-07` | Task produced files/artifacts | User says "delete that work" | Artifacts removed; task row and audit record remain; external source records untouched; limits stated first |
| `INT-08` | Turbo swarm running | User cancels the swarm | Queued workers stop; any worker that could not be stopped is named; no new spend |

---

## 11. Energy wheel, Hyper/Turbo, cost, plans, and caps

### 11.1 The energy wheel

Top-right circular control, 270° arc, always visible but visually quiet at Calm.

```
        ╭───────────────╮
        │   ◔  CALM     │   ← arc + centre label
        │   $0.04/min   │
        ╰───────────────╯
```

| Property | Spec |
|---|---|
| Position | Top-right, 44–56 px, safe-area aware; mirrored as a bottom sheet for one-handed use |
| Arc | 270°, three labelled zones: Calm (cyan), Hyper (amber), Turbo (hot cyan/white) |
| Centre | Current tier + burn rate ($/min and credits/min) |
| Interaction | Drag around arc, scroll over it, tap to open panel, keyboard +/- |
| Haptics | One detent per tier; no continuous buzz |
| Reduced motion | Tier changes via cross-fade, no spinning |
| Accessibility | `role="slider"`, `aria-valuetext="Hyper, about $0.18 per minute, 40% of plan remaining"` |
| State colours | Cyan `#00F0FF` Calm; amber `#FFB800` Hyper; white-hot `#E8FFFF` Turbo; amber pulse when near cap; solid grey when capped |

### 11.2 Speed tiers

| Tier | Model/routing | Parallelism | Thinking | Polling cadence | Typical burn | Best for |
|---|---|---|---|---|---|---|
| **Calm** | Efficient model, cached context | 1–2 | Shallow | Slow | $0.02–0.06/min | Conversation, simple drafts, reading |
| **Hyper** | Frontier model, tool routing | 4 | Medium | Normal | $0.10–0.30/min | Multi-step workflows, research, drafting |
| **Turbo** | Frontier model + critic, speculative tools | 8 | Deep | Fast | $0.40–1.20/min | Complex builds, bulk personalisation, deadline work |

**All burn rates in this table are Hypotheses until measured on ANVIL's stack (E6).** They must not appear in marketing or plan copy as fixed $/min. The UI shows live measured spend, and the estimate range carries its confidence. Concurrency caps are enforced server-side; client display is never the enforcement point.

- Speed changes **how much work runs in parallel and how deeply it reasons**. It MUST NOT change truthfulness, safety checks, approval gates, or opt-out handling.
- Turbo MAY pre-warm tools and draft in parallel; it MUST still preview and confirm external writes.
- Auto-downgrade: at 90% of a soft cap, Turbo → Hyper; at 100% of a hard cap, all tiers → read-only/paused.
- **Default is Calm. Hyper and Turbo are opt-in per batch (E6, Researcher recommendation).** New users start at Calm; nobody is auto-selected or auto-escalated into Hyper/Turbo. A tier is not persisted across sessions without an explicit "remember this" opt-in after a confirmed paid use. Even when a plan bundles a Turbo allowance, each Turbo batch above the standard confirmation threshold needs a fresh confirmation. Rationale: 8 workers + critic imply ~7–15× token scaling, most Turbo batches cross the >$5 line, and the evidence on voluntary limits shows the safe default must be chosen by the system, not offered as an optional prompt.
- **No spend pressure.** The UI never suggests upgrading tier to increase wins, never frames Calm as "slow," and never pre-selects a higher tier based on time of day, streak, or projected revenue.
- **Disclose the multiplier (E6).** Parallelism is not linear value. Anthropic reports multi-agent systems at roughly **15×** the tokens of chat (agents ~4×) and notes coding has fewer truly parallelisable tasks than research; Claude Code docs put agent teams at ~**7×** a standard session. The Turbo confirmation therefore states the parallel-worker count and the expected multiplier versus Calm in plain words ("8 workers; typically 6–12× the tokens of Calm"), not just a dollar range.

### 11.3 Cost estimation

Every cost-bearing action shows a pre-action estimate:

```
Estimated cost: $0.42–$1.10   (p50–p90)
This task: up to $1.10
Plan remaining: $14.20 of $25.00
[ Run Calm ] [ Run Hyper ] [ Schedule off-peak ] [ Cancel ]
```

- Estimates are ranges, not single numbers.
- The live meter updates at least every 2 s during a run.
- After completion, show actual vs estimate and a one-line reason if off by > 30%.
- Estimates MUST account for retries and tool calls, not just tokens.
- **Anchor ranges to observed spend, not optimism (E6).** Claude Code's own docs report enterprise averages near $13/developer/active day and $150–250/developer/month, with 90% of users below $30/active day. These are coding-assistant benchmarks, not contractor workloads, so use them only as a sanity band for heavy agent use — and label the extrapolation **Estimate**. If a task's p90 exceeds the published heavy-use band by more than 2×, AVI says so before starting.

### 11.4 Plan model

| Field | Definition |
|---|---|
| Included credits | Monthly allowance, expressed in both credits and $ |
| Overage rate | $/credit beyond allowance |
| Soft cap | Warning threshold (default 80% of allowance) |
| Hard cap | Absolute stop (default = allowance + approved overage) |
| Rollover | Optional; expires at period end |
| Boost | One-time credit purchase; explicit, never auto-charged |
| Concurrency limit | Max parallel tasks by tier and plan |

**Market pattern (E6, fetched 2026-12-20).** Current business-AI plans converge on: base subscription + included metered pool + an explicit multiplier for speed/effort + overage with user-set caps. Observed: Claude (5-hour + weekly limits, usage credits, fast mode at 2× list, effort levels); GitHub Copilot (credits at $0.01, overage budget with alerts at 75/90/100%); Devin (daily/weekly quotas, purchase extra usage at API pricing); Replit (included credits, top-ups, invoice thresholds, budgets); Google AI (5-hour refresh + weekly limits, AI credits). Copy the transparent structure. Do **not** copy opaque credit burn or silent auto-top-up. This table is vendor-pricing evidence, not a pricing recommendation (see D2, §20.1).

### 11.5 Cap enforcement

1. At **80%**: amber wheel, one-time in-session notice, no modal.
2. At **95%**: confirmation required to start any new non-trivial task; suggests Calm or off-peak.
3. At **100% (hard cap)**: new work pauses; running work completes its current safe step and stops; no overage without approval.
4. At **any single action > $5 or > 20% of remaining**: explicit confirmation with alternatives.
5. At **> $25 or > 50% of remaining**: a second confirmation that requires reading the total range and the cheaper alternative (no one-tap "yes").
6. Overage is **opt-in only**. Default is stop, not bill. **No auto-reload and no auto-cap-raise defaults.**
7. **Raising a hard cap** requires a cooling-off period (proposed: 10 minutes) plus an explicit typed confirmation, so a burst of prompting cannot raise its own ceiling. The cooling-off is server-enforced and does not block read-only work.
8. Optional limit prompts are not sufficient: a 4,328-player RCT found prompting slot players to set a deposit limit raised limit-setting but did not reduce net loss. Defaults, server-side enforcement and friction are the controls that matter.

### 11.6 Confirmation dialog

```
This will use about $2.40 (up to $4.10).
That's 16% of what's left this month.
[ Run Calm — ~$0.90 ]  [ Run Hyper — ~$2.40 ]  [ Cancel ]
```
- The cheapest safe option is always shown.
- The dialog states what the user gets for the money.
- The dialog never uses countdowns or scarcity.

### 11.7 Receipts and statements

- **Per task:** itemised spend (model, tool calls, retries), estimate vs actual.
- **Daily:** one notification max, only if spend > $0 or a cap event occurred.
- **Monthly:** statement with verified wins vs spend, exportable.
- Receipts are immutable and linked from the win ledger.

### 11.8 Anti-surprise-bill invariants

- No background task may start above the confirmation threshold without consent.
- No silent plan upgrade, no auto-boost, no negative-balance billing.
- **No auto-reload.** Credits are bought explicitly; no stored-payment top-up runs without a fresh confirmation.
- **No silent credit expiry or non-refundable surprise.** Any expiry or refund restriction is stated in the same dialog as the purchase, in plain language, before payment.
- **Cancellation is as easy as sign-up.** No phone-only cancellation, no retention maze, no hidden downgrade fee.
- A hard cap is enforced server-side, not only in the client.
- If metering fails, fail closed (pause spend), never open.
- **Cost before the next swarm (E6).** When the user starts a second or third concurrent high-tier batch, AVI shows cumulative session spend and remaining plan before enqueueing, not after. The xQc case documents exactly this failure: stream-of-consciousness prompting plus unbounded sub-agents produced "I'm overspending on useless prompts but I CANT STOP," a 128-sub-agent suggestion flagged as heavy usage, and a token overspend that had to be forgiven by the vendor. Continuous capture must not make spend invisible.
- **Cancellation must reclaim, not just deschedule.** Cancelling a swarm cancels queued and running workers where the runtime supports it and reports any worker that could not be stopped. "Delete the work" is a distinct command from "stop the work" (see `INT-07`).

### 11.9 Sample dialogue — Turbo and cost

> **Owner:** "Go turbo. I need all 40 quotes personalised tonight."
>
> **AVI:** "Turbo can do that, but I want you to see the number first. Forty personalised quotes at Turbo is about $6.20, up to $9.80 if there are retries. You've got $14.20 left this month. That leaves you thin for the rest of the week. Hyper would be about $2.10 and take 20 minutes longer."
>
> **Owner:** "Turbo. I need them tonight."
>
> **AVI:** "Understood. Confirming $9.80 max. I'll pause at $8.00 and check in, so a retry loop can't eat the rest. Starting now."
>
> **Owner:** "Good."
>
> **AVI:** *(FACE-THINKING; wheel to white-hot)* "Turbo on. Eight workers. I'll show you the first three before the batch runs."

### 11.10 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `NRG-01` | Wheel at Calm | User drags to Turbo | Tier changes; burn rate and cap impact update |
| `NRG-02` | Remaining $0.50 | User starts a $2 task | Blocked before execution; Calm/off-peak offered |
| `NRG-03` | Agent at 95% | New task starts | Confirmation required; no auto-charge |
| `NRG-04` | Hard cap reached | Running task hits safe point | Task pauses; no overage; user notified |
| `NRG-05` | Turbo selected | External write proposed | Preview + approval still required |
| `NRG-06` | Metering service down | Spend would occur | Fail closed; task pauses with reason |
| `NRG-07` | Task completes | Receipt opens | Actual vs estimate shown; win linked if verified |
| `NRG-08` | New session or new user | Wheel renders | Calm selected; Hyper/Turbo not auto-selected, not restored without recorded opt-in |
| `NRG-09` | Turbo bundled in plan | User starts a Turbo batch | Per-batch confirmation above threshold still required; no silent use of allowance |

---

## 12. Opt-in SMS and quiet hours

### 12.1 Consent model

- **Per channel, per purpose.** Transactional (task updates) and marketing (offers, reactivation prompts to the owner) are separate.
- **Explicit opt-in.** A checkbox is never pre-checked. The user sees the expected frequency and how to stop.
- **Double opt-in for SMS.** After entering a number, the user replies `YES` to a confirmation message. Consent record stores timestamp, number, message text/version, and source.
- **Proof.** Consent records are exportable and retained for the legally required period.
- **Revocation.** `STOP`, `UNSUBSCRIBE`, `CANCEL`, `END`, `QUIT` (case-insensitive) immediately set `SMS-STOPPED`. `HELP` returns support info.
- **Re-opt-in.** Only after the user actively opts in again; a `START` message alone does not restore marketing consent unless the number was previously verified.

### 12.2 Quiet hours

- Default: **21:00–08:00 local time**, Monday–Sunday.
- Timezone from the verified phone number; user can override.
- During quiet hours:
  - No marketing or nudge SMS.
  - No push notifications unless the user explicitly enabled "critical alerts."
  - User-initiated replies are always answered (they started the conversation).
  - Queued digests deliver at window open, not at 03:00.
- Critical alerts (security, payment failure, approval expiring) may break quiet hours only if the user opted in to critical alerts; they MUST identify themselves as critical.

### 12.3 Frequency caps

| Type | Default cap | Notes |
|---|---|---|
| Task status SMS | 3/day, 10/week | Batched where possible |
| Nudges/marketing | 1/day, 4/week | Requires marketing opt-in |
| Win celebrations | 1/day | Only verified wins |
| Critical alerts | Unlimited but rate-limited to 1/10 min | Opt-in |

- Dedupe by event ID; never send the same win twice.
- If a cap is hit, queue for the next window and show it in-app.
- **No loss-framed re-engagement (E6).** Nudges MUST NOT threaten a lost streak, expired credit, "last chance," or a rival taking the slot. Habit evidence argues against same-day pressure: Lally et al. (2010) found a median ~66 days to automaticity and that missing one day did not derail habit formation. If the user has been away, the next message is a concrete, sourced next action, not a guilt prompt.
- **No tangible reward for compliance.** Deci, Koestner & Ryan's meta-analysis (128 studies) found expected tangible rewards undermined free-choice intrinsic motivation (d ≈ −0.40 engagement-contingent, −0.36 completion-contingent, −0.28 performance-contingent). Do not pay, credit, or unlock features for opening the app, keeping a streak, or replying to a nudge.

### 12.4 Message types and templates

| Type | Example | Requires |
|---|---|---|
| Transactional | "Your reactivation batch is ready for approval." | Task opt-in |
| Win | "Verified: Bergstroms booked a panel upgrade, $1,850." | Win opt-in |
| Nudge | "4 invoices are over 45 days. Draft reminders?" | Marketing opt-in |
| Critical | "Payment failed — Turbo paused to avoid overage." | Critical opt-in |

All outbound messages include the business name and an opt-out instruction where required.

- **No marketing in the transactional stream.** A task update never carries an upsell, boost offer, or plan prompt. Mixing them makes consent scopes meaningless and trains users to distrust operational messages.
- **Measure value per message, not sends.** Report verified wins per SMS and STOP rate per message type; a high send count is not success.

### 12.5 Compliance notes

- US SMS: TCPA + carrier 10DLC registration; consent must be prior express written for marketing.
- EU/UK: GDPR/ePrivacy; legitimate interest is not a blanket basis for SMS marketing.
- Sweden/Nordics: follow local marketing consent rules; Fortnox data may be GDPR-sensitive.
- This spec is not legal advice; counsel must approve the final consent copy and retention period.

### 12.6 Sample dialogue — opt-in and quiet hours

> **AVI:** "Want me to text you when a real win lands, or when something needs your approval?"
>
> **Owner:** "Yeah, text me."
>
> **AVI:** "Two separate things, so you control it: task updates, and marketing nudges. I'll text a confirmation to your number now — reply YES to turn on task updates. You can say STOP anytime. Quiet hours are 9pm to 8am by default. Want to change that?"
>
> **Owner:** "Keep it."
>
> **AVI:** "Done. I won't text you at 3am. If something's on fire, I'll only break quiet hours if you turn on critical alerts."

### 12.7 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `SMS-01` | No consent | A win occurs | No SMS sent; in-app only |
| `SMS-02` | Consent pending | User replies YES | `SMS-OPTED_IN` recorded with timestamp and message version |
| `SMS-03` | Opted in | User replies STOP | Immediate `SMS-STOPPED`; no further marketing; confirmation sent once |
| `SMS-04` | Quiet hours | Nudge scheduled | Held until window open; not delivered at night |
| `SMS-05` | Weekly cap reached | New nudge | Queued; in-app shows "held for next window" |
| `SMS-06` | Duplicate win event | Same event twice | One SMS only |
| `SMS-07` | Critical alert opt-in | Payment failure at 02:00 | Delivered, labelled critical |

---

## 13. Celebrating verified wins honestly

### 13.1 Win taxonomy

| Win type | Verification source | Celebration |
|---|---|---|
| Booking confirmed | Calendar event + CRM opportunity | Full |
| Invoice paid | Fortnox/Stripe status = paid | Full |
| Review published | GHL reputation / Google | Full |
| Lead replied positively | Inbound message classified | Light |
| Job marked complete | Owner + calendar/invoice corroboration | Light |
| Estimate sent | System action | None (not a win) |
| Message delivered | Provider receipt | None (not a win) |
| Login/streak | App event | None |

### 13.2 Verification rules

- `WinEvent` MUST include `source`, `sourceRef`, `verifiedAt`, `amount` (if any), `confidence`.
- Amounts come from the source record, not the model.
- If sources disagree, show the lower amount and flag the discrepancy.
- A win older than 24 h that arrives late is still celebrated once, labelled with its date.

### 13.3 Celebration spec

- **Visual:** emerald pulse from the face centre, 1.8 s particle burst, goal meter arc advances; confetti never covers a CTA.
- **Audio:** one short line, ≤ 4 s, warm not manic.
- **Copy:** specific, sourced, and modest. Praise the decision, not the person's worth.
- **Praise the effort, name the evidence (E6).** Mueller & Dweck (1998) found praise for intelligence was worse than praise for effort after failure, and Brummelman et al. (2017) found inflated praise predicted lower self-esteem in children. The product equivalent: "the connection fix took two attempts and it worked" beats "you're a natural." Never praise a trait, and never praise a spend.
- **Reduced motion:** emerald pulse + text only.
- **Frequency:** max one full celebration per session; subsequent wins use a compact toast.
- **Do not interrupt flow.** If the owner is mid-task or driving, the celebration defers to the next natural pause; it never blocks a CTA or a confirmation.
- **Pair with the next useful step.** A win is a checkpoint, not a slot payout: after celebrating, offer one concrete next action or stop. Never imply that more spending will produce another win.

### 13.4 Copy bank

**Good:**

- "That's a real one. Bergstroms booked the panel upgrade — $1,850, confirmed in your calendar two minutes ago."
- "Invoice #1042 is paid. $980 in, verified by Fortnox."
- "New five-star review from Julie M. That's three this month, all verified."

**Not allowed:**

- "You're a genius." (unverifiable, and hollow)
- "You're crushing it!" with no evidence.
- "You just made $5,000!" when the job is only estimated.
- "Someone else is about to take this lead." (manufactured scarcity)
- "Don't break your streak!" (loss-framed compulsion)

### 13.5 Anti-dark-pattern rules

- No countdown timers on spend or opportunity.
- No fake social proof.
- No pay-to-restore a streak.
- No celebration for spending money.
- No notification that implies a win before verification.
- No variable-reward animation on an unverified event.
- **No losses-disguised-as-wins (E6).** A net-negative spend, a failed run, a partial refund, or a failed build is never presented with win sights, win sounds, or "you earned" copy. In slot research, LDWs cause players to overestimate wins (Myles et al., 2023) and three-LDW streaks above 75% of stake increased next bets and sped play in a 42,669-gambler field study (Salaghe et al., 2023).
- **No near-miss theatre.** Do not render "so close," almost-won, or re-roll framing around failed agent work. Near misses recruit win-related brain circuitry and increase motivation to keep gambling (Clark et al., 2009); importing that into paid AI work would be a casino mechanic with a progress bar.
- **No chance-based paid rewards.** No loot boxes, random boosts, or paid spins. Loot-box spending correlates with problem-gambling symptoms (Garea et al., 2021) and is argued to be psychologically akin to gambling (Zendle & Cairns, 2018).

### 13.6 Sample dialogue

> **AVI:** *(FACE-CELEBRATING, emerald pulse)* "That's a real one. The Bergstroms booked the panel upgrade — $1,850, confirmed in your calendar just now. That's 46% of your monthly goal, verified."
>
> **Owner:** "Let's go."
>
> **AVI:** "One more thing that's actually true: two of the four aged invoices were opened this morning. Want me to draft the second reminder?"

### 13.7 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `WIN-01` | Calendar booking confirmed | Event ingested | Full celebration; ledger entry source-linked |
| `WIN-02` | Model says "won" but no source | Event proposed | No celebration; marked unverified |
| `WIN-03` | Invoice paid | Fortnox webhook | Celebration amount equals invoice amount |
| `WIN-04` | Two wins same session | Second win | Compact toast, not a second full burst |
| `WIN-05` | Reduced motion on | Win occurs | No particle burst; text + pulse only |
| `WIN-06` | Late win (30 h old) | Event arrives | Celebrated once with original date |
| `WIN-07` | Task spent $4.00 and produced no verified outcome | Task closes | No celebration, no "earned" copy; receipt shows cost; optional next step offered |
| `WIN-08` | Run fails near completion | Failure shows | No near-miss animation, no re-roll prompt, no win sound |

---

## 14. Low-value expensive idea — worked example with tradeoffs

### 14.1 Scenario

The owner asks: *"Build me a custom animated 3D landing page for my business. I want it to look like a video game."*

### 14.2 Honest math (illustrative, labelled Estimate)

| Line | Calm | Hyper | Turbo |
|---|---|---|---|
| Agent time | 6.5 h | 4 h | 2.5 h |
| Tokens + tools | $2.10 | $8.40 | $22.00 |
| Asset/render/hosting | $18/mo | $18/mo | $18/mo |
| Revision cycles | 3 | 3 | 3 |
| Total first-month cost | ~$20 | ~$26 | ~$40 |
| Expected direct value | one $180 outlet job | same | same |
| Gross margin on that job | ~$90 | ~$90 | ~$90 |
| Payback | negative | negative | negative |

**Verdict:** a custom 3D site for one $180 job is a **negative-expected-value** use of the owner's time and money unless it is a deliberate brand asset with a longer horizon.

### 14.3 Alternatives

| Option | Cost | Time | Expected value | Risk | Reversible |
|---|---|---|---|---|---|
| A. One-page template + Google Business Profile refresh | ~$0.80 | 20 min | 2–4 extra calls/mo | Low | Yes |
| B. Reactivate 120 past customers for panel upgrades | ~$24 (compute + SMS) | 45 min | ~4 jobs × $1,800 = $7,200 (estimate) | Medium (consent) | Yes, per send |
| C. Custom 3D site | ~$40 + 2.5–6.5 h | 1–3 days | Brand/learning value, not direct ROI | High (scope creep) | Partly |
| D. Do B first, fund C from proceeds | ~$24 | 45 min now | B's value, then C self-funded | Low | Yes |

### 14.4 Dialogue

> **Owner:** "Build me a 3D animated website. Like a video game."
>
> **AVI:** "I can. Before I do, here's the honest math, because I'd rather you win than just keep you busy. A custom 3D site is about $40 in the first month and two to six hours of my time. The job you're trying to win is a $180 outlet repair — so it's a negative return unless you're building a brand asset on purpose."
>
> **Owner:** "I want it anyway."
>
> **AVI:** "Then we'll do it — your call, and I'll make it good. One condition: let me run the cheap win in parallel. Reactivating 120 past customers for panel upgrades is about $24 and 45 minutes, and it could fund the site ten times over. Want both?"
>
> **Owner:** "Yeah, both."
>
> **AVI:** "Good bet. I'll cap the site build at $30 and show you the first concept before it renders the full scene. The reactivation stays held until you approve the messages."

### 14.5 "Build it anyway" path

- The system never refuses a lawful build request. It explains the tradeoff, offers cheaper/higher-value alternatives, then asks for confirmation if the cost crosses the threshold.
- The confirmation includes: max spend, estimated time, what "done" means, and what will not be done meanwhile.
- The low-value build is tagged `strategic_brand` if the owner chooses it, so later analysis does not count it as a failed ROI task.

### 14.6 Calibration loop

- Record estimate vs actual cost and time for every build.
- If estimates are off by > 30% for three consecutive builds, recalibrate and show the new confidence.
- Surface a monthly "where your money went" view: verified wins, strategic builds, and waste.

### 14.7 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `IDEA-01` | Low-ROI request | User asks for it | Response includes cost, expected value, and at least one cheaper alternative |
| `IDEA-02` | User insists | Confirmation shown | Max spend/time stated; build proceeds only after confirm |
| `IDEA-03` | Build exceeds cap | Spend hits cap | Pauses; no silent overage |
| `IDEA-04` | Build completes | Outcome logged | Actual cost/time stored for calibration |
| `IDEA-05` | Build is strategic | User tags it | Not counted as ROI failure in reports |
---

## 15. Master testable state matrix

### 15.1 Session and face

| From | Event | To | Forbidden |
|---|---|---|---|
| `SES-CONSENT` | Mic granted + data accepted | `SES-GREETING` | Starting scan before consent |
| `SES-GREETING` | Identity captured | `SES-CONNECT` | Connecting a provider without a tap |
| `SES-CONNECT` | ≥1 source `CON-VERIFIED` | `SES-SCAN` | Scanning with zero usable sources |
| `SES-SCAN` | Findings ready or 180 s elapsed | `SES-GOAL` | Presenting synthetic data as real |
| `SES-GOAL` | Goal set or defaulted | `SES-READY` | Celebration before a verified win |
| `SES-READY` | User speaks/taps | `SES-LISTENING` | Always-listening without indicator |
| `SES-LISTENING` | Utterance end | `SES-THINKING` | Stacking >1 question per turn |
| `SES-THINKING` | First token | `SES-SPEAKING` | Claiming task done before confirmation |
| `SES-SPEAKING` | Barge-in | `SES-LISTENING` | Continuing audio after stop >150 ms |
| `SES-ANY` | Network loss | `SES-OFFLINE` | Dropping captures |

### 15.2 Connector

| From | Event | To | Forbidden |
|---|---|---|---|
| `CON-NOT_CONNECTED` | Tap connect | `CON-CONSENT_PENDING` | Pre-checked write scopes |
| `CON-CONSENT_PENDING` | Provider consent | `CON-AUTHORIZING` | Storing partial tokens |
| `CON-AUTHORIZING` | Callback OK | `CON-TOKEN_STORED` | Marking verified before probe |
| `CON-TOKEN_STORED` | Probe starts | `CON-VERIFYING` | Exposing tools pre-probe |
| `CON-VERIFYING` | Probe OK | `CON-VERIFIED` | Write tools on by default |
| `CON-VERIFYING` | Probe fails | `CON-DEGRADED` | Silent retry loop |
| `CON-VERIFIED` | 429 / auth fail | `CON-DEGRADED` | Dropping queued tasks |
| `CON-ANY` | Disconnect | `CON-REVOKED` | Retaining tokens >60 s |

### 15.3 Queue and task

| From | Event | To | Forbidden |
|---|---|---|---|
| `CAPTURED` | Audio saved | `TRANSCRIBING` | Losing capture on crash |
| `TRANSCRIBING` | Transcript ready | `INTERPRETED` | Executing on confidence <0.7 |
| `INTERPRETED` | User submits | `QUEUED` | Starting without cost check |
| `QUEUED` | Slot free | `RUNNING` | Exceeding concurrency cap |
| `RUNNING` | Needs approval | `BLOCKED_APPROVAL` | External write without approval |
| `RUNNING` | User pause | `PAUSED` | Losing partial artifacts |
| `RUNNING` | User cancel | `CANCELLED` | Marking cancelled as done |
| `RUNNING` | Verified complete | `DONE` | Celebrating unverified |
| `BLOCKED_APPROVAL` | Approved | `RUNNING` | Reusing a stale approval |
| `ANY` | App killed | `PAUSED` (reason) | Silent loss |

### 15.4 Energy and plan

| From | Event | To | Forbidden |
|---|---|---|---|
| `CALM` | Drag up | `HYPER` | Bypassing approval gates |
| `HYPER` | Drag up | `TURBO` | Auto-charging a boost |
| `TURBO` | 90% soft cap | `HYPER` (auto) | Silent overage |
| `ANY` | Hard cap | `CAPPED` | Starting new paid work |
| `CAPPED` | User approves overage | `ANY` | Overage without explicit consent |
| `ANY` | Metering down | `CAPPED` | Fail-open spend |

### 15.5 Re-engagement

| From | Event | To | Forbidden |
|---|---|---|---|
| `SMS-NOT_OPTED_IN` | User checks box + YES | `SMS-OPTED_IN` | Sending marketing before YES |
| `SMS-OPTED_IN` | STOP keyword | `SMS-STOPPED` | Any further marketing |
| `SMS-OPTED_IN` | Quiet hours | `SMS-QUIET_HELD` | Night delivery of nudges |
| `SMS-QUIET_HELD` | Window opens | `SMS-OPTED_IN` | Delivering before 08:00 |
| `SMS-OPTED_IN` | Cap hit | `SMS-CAP_HELD` | Over-cap send |

### 15.6 Win and goal

| From | Event | To | Forbidden |
|---|---|---|---|
| `WIN-PROPOSED` | Source verified | `WIN-VERIFIED` | Celebrating proposed |
| `WIN-VERIFIED` | Celebration shown | `WIN-LEDGERED` | Double-counting |
| `GOAL-UNCERTAIN` | Enough verified data | `GOAL-ON_TRACK/AT_RISK/BEHIND` | Fake precision |
| `GOAL-HIT` | 30-day reset | `GOAL-UNCERTAIN` | Deleting earned credit |

### 15.7 Call handoff (release criterion)

| From | Event | To | Forbidden |
|---|---|---|---|
| `CALL-RINGING` | AI answers | `CALL-QUALIFYING` | Dead air >2 s |
| `CALL-QUALIFYING` | Human requested / emergency / high value | `CALL-HANDOFF_PENDING` | Promising a human without one |
| `CALL-HANDOFF_PENDING` | Human accepts | `CALL-TRANSFERRED` | Transferring without context package |
| `CALL-HANDOFF_PENDING` | No answer in 20 s | `CALL-CALLBACK` | Dropping the call silently |
| `CALL-CALLBACK` | Owner calls back | `CALL-CLOSED` | Losing the recording/summary |

---

## 16. Instrumentation and experiments

### 16.1 Events

| Event | Key fields |
|---|---|
| `session.started` | device, network, tier, experiment arms |
| `onboarding.step` | step, duration, skipped |
| `connector.state` | provider, from, to, latency, error_code |
| `bottleneck.found` | signal, value, confidence, source |
| `queue.captured` | source, latency, transcript_conf |
| `task.state` | task_id, from, to, spend, duration |
| `approval.requested` | kind, task_id, estimate |
| `approval.resolved` | kind, decision, latency |
| `energy.changed` | from, to, cap_pct |
| `cost.estimated` / `cost.actual` | task_id, p50, p90, actual |
| `win.verified` | type, amount, source, latency |
| `win.rejected` | reason |
| `sms.consent` / `sms.send` / `sms.stop` | number_hash, type, cap_state |
| `call.handoff` | reason, accept, wait_s |
| `interrupt` | kind, latency_ms |
| `error` | component, code, retryable |

All events are pseudonymised; phone numbers/emails are hashed; no raw message bodies in analytics.

### 16.2 Metrics

**North star:** verified revenue-moving actions per active contractor per week.

**Supporting:**

- Time to first verified insight (target < 3 min).
- Time to first verified win (target < 48 h).
- Queue capture-to-ack latency (target < 2 s).
- Task completion rate by type.
- Approval wait time.
- Cost per verified outcome.
- Overspend incidents (target: zero).
- Share of users hitting the hard cap; top-up/boost purchase rate; p90 spend as % of plan (E6 cost-discipline metrics).
- User-regret proxies: "this felt pushy," refund/cancellation reason, complaint rate, and post-session pressure rating.
- Opt-out rate (guardrail: < 2% of SMS recipients/month).
- Connector verification success rate (target > 95%).
- Call handoff accept rate and wait time.

### 16.3 Experiments

| ID | Hypothesis | Design | Primary metric | Guardrails | Stop rule |
|---|---|---|---|---|---|
| `EXP-01` | Voice-first onboarding reaches first verified insight faster than text-first | 50/50 by device cohort | Time to first insight | Drop-off, consent rate | Stop if consent rate falls >20% |
| `EXP-02` | A 30-day goal + verified meter increases verified revenue-moving jobs ≥20% | Holdout vs. goal-on; pre-registered, power-sized | Verified revenue-moving jobs/active contractor/week | Overspend, opt-out | Stop if an unconfirmed charge, surprise-bill event or billing complaint occurs, or opt-out >2% — voluntary confirmed boosts do not count as overspend; claim only if CI lower bound ≥ +20% |
| `EXP-03` | Honest celebration (verified only) improves 14-day retention vs. no celebration | 3 arms: none, generic, verified | D7/D14 retention | Trust score, report rate | Stop if fabricated-win reports >0 |
| `EXP-04` | Pre-action cost ranges reduce surprise-bill complaints without reducing Turbo use | 50/50 | Complaint rate, Turbo minutes | Task completion | Stop if completion drops >10% |
| `EXP-05` | Quiet-hours default reduces STOP rate without reducing wins | Randomized switchback across time zones (not before/after) | STOP rate, wins | Response time | Stop if time-to-response >24 h for P1 |
| `EXP-06` | Showing cumulative session spend + remaining plan before each additional high-tier batch reduces cap-hits and top-ups without reducing verified outcomes | 50/50 within Turbo users | Cap-hit rate, cost per verified outcome | Verified actions, task completion | Stop if verified actions fall >10% |
| `EXP-07` | Specific effort-praise celebration outperforms generic hype on trust and D14 retention | 3 arms: generic, sourced-specific, sourced-specific + effort detail | D14 retention, trust rating | Fabricated-win reports, complaint rate | Stop if trust falls or fabricated-win reports >0 |
| `EXP-08` | Higher parallelism (workers per tier) improves cost per verified outcome, or does not | Randomized tier concurrency within eligible tasks | Cost per verified outcome, time-to-win | Overspend, rework rate | Stop/revert if cost per outcome rises >20% |
| `EXP-09` | Opt-in SMS cadence (caps, timing) increases verified wins per message without raising STOP | Randomized cadence within opted-in users | Wins per message, STOP rate | Complaint rate, quiet-hours violations | Stop if STOP rises >2 pts or complaints increase |

### 16.4 Measurement honesty

- Report confidence intervals, not point estimates.
- Pre-register the primary metric and stop rules.
- No peeking and stopping early on a favourable slice.
- Publish negative results internally.
- Never claim the 20% lift in product copy until `EXP-02` passes. The primary endpoint is **verified revenue-moving jobs completed per active contractor per week** (not any action, not sessions), and the claim requires a confidence-interval lower bound at or above +20% — a point estimate is not enough.
- Pre-register and use sequential-testing rules; do not stop early on a favourable slice.
- Power first: for a two-arm 20% relative lift, 30%→36% needs ~963/arm at 80% power; 50%→60% needs ~388/arm; 10%→12% needs ~3,841/arm. If the pilot cannot reach the required n, report it as inconclusive rather than underpowered.

### 16.5 Ethics review

Before any experiment ships:

- Does it manipulate a vulnerable user (financial stress, time pressure)?
- Does it hide cost or consent?
- Can the user opt out without losing earned value?
- Is the control group treated fairly?
- Would we be comfortable explaining the experiment to the user?

If any answer is "no," do not ship.

---

## 17. Release criteria and approval gates (pilot)

### 17.1 Pilot posture

- **Synthetic contacts first.** All end-to-end runs use seeded fake contacts, fake invoices, and a test calendar until the pilot is approved.
- **Held sends.** Every outbound SMS/email/call is created in `HELD` state and requires operator approval; no live outreach during build.
- **Read-only connections first.** Write scopes enabled only after the read path is verified and approved.
- **One real tenant, one operator.** No multi-tenant rollout until the release checklist passes.

### 17.2 CRM reply handling (release criterion)

Inbound replies MUST be:

1. **Ingested** via webhook with idempotency on provider message ID.
2. **Classified** into: `interested`, `not_interested`, `question`, `opt_out`, `wrong_number`, `human_requested`, `unclassified`.
3. **Routed:**
   - `interested` → draft a booking reply; `HELD` for approval.
   - `question` → answer only from verified business facts; otherwise escalate to owner.
   - `opt_out` → immediate suppression, no further sends, audit record.
   - `wrong_number` → suppress and tag; no reply unless approved.
   - `human_requested` → call handoff (§17.5).
4. **Acknowledged** to the owner within 60 s (in-app; SMS if opted in).
5. **Never auto-replied** with pricing, availability, or commitments unless the value comes from a verified source and the reply is approved.

Acceptance: replay 200 synthetic replies; 100% classified or queued for human; 0 opt-outs missed; 0 duplicate outbound.

### 17.3 Opt-out handling (release criterion)

- Keywords: `STOP`, `STOPALL`, `UNSUBSCRIBE`, `CANCEL`, `END`, `QUIT`, `OPTOUT`, `REVOKE`, `OPT OUT` (case-insensitive, with punctuation).
- Processing time: < 5 s from webhook receipt.
- Effect: suppress all marketing immediately; suppress transactional unless the user explicitly keeps them; write an immutable audit record.
- Confirmation: one message confirming opt-out, then silence.
- Propagation: within 60 s across all queues, scheduled sends, and drafts; a held draft for that contact is cancelled.
- Re-opt-in: only via the double opt-in flow; `START` alone does not restore marketing consent.

Acceptance: opt-out during an active batch stops the next send; no message after confirmation; audit record present.

### 17.4 Deduplication (release criterion)

- **Inbound:** `(provider, locationId, messageId)` unique; replay is a no-op.
- **Contacts:** normalise phone (E.164) and email (lowercase, trim); merge on exact match only; never auto-merge on fuzzy name.
- **Tasks:** `idempotencyKey` from intent + params + source; duplicate capture merges.
- **Writes:** provider idempotency key or a local dedupe ledger with the same key.
- **Wins:** `(source, sourceRef, type)` unique; a win cannot be celebrated or counted twice.
- **Calls:** `(provider, callId)` unique; handoff cannot create two tasks.

Acceptance: replay the same webhook 10×, the same voice note 3×, and the same win 5×; exactly one task, one outbound, one ledger entry.

### 17.5 Call handoff (release criterion)

**When to hand off:**

- Caller explicitly asks for a human.
- Emergency or safety language (gas, fire, live wire, shock).
- High-value job above a configured threshold.
- AI confidence below threshold on qualification.
- Caller is distressed or abusive.
- Outside configured AI coverage hours.

**Handoff package (created before transfer):**

```
Caller: name (if given), number, consent to callback
Reason: human_requested | emergency | high_value | low_confidence
Summary: 2–3 sentences, verified facts only
Job: type, address/service area, urgency
Transcript: link, retained per policy
Attempts: ring order, timestamps
```

**Behaviour:**

- Warm transfer where the provider supports it; otherwise a callback promise with a time window.
- Ring the owner for 20 s, then the backup, then voicemail + SMS.
- Never say "someone will call you right back" unless a callback task is created.
- Never transfer to a number that has not opted in to receive calls.
- If no human is available, offer a booked slot or a callback window; do not leave dead air.
- Emergency calls: give safety guidance, then escalate immediately; never queue behind normal work.

**Acceptance:** 20 synthetic handoff scenarios; 100% create a task with a package; 0 silent drops; median accept < 20 s in business hours; emergency path < 10 s to escalation.

### 17.6 Approval gate matrix

| Action | Who approves | Default | Bypassable by Turbo? |
|---|---|---|---|
| Connect a provider (read) | User | Required | No |
| Enable write scope | User | Required | No |
| Create/send live outreach | Operator (pilot) / user | Required | No |
| Spend above threshold | User | Required | No |
| Production config change | Operator | Required | No |
| Connector MCP enable | Operator | Required | No |
| Delete any CRM record | Operator + user | Blocked in pilot | No |
| Plan upgrade / boost purchase | User | Required | No |

### 17.7 Rollback plan

| Change | Rollback | Time |
|---|---|---|
| Connector enabled | Disable connector; pause dependent tasks | < 60 s |
| MCP adapter enabled | Revert to previous adapter version; disable tools | < 5 min |
| Prompt/model change | Pin previous version; replay golden set | < 5 min |
| Pricing/cap change | Restore previous config; notify affected users | < 15 min |
| Live outreach batch | Stop queue; cancel held sends; suppress list | < 60 s |
| Win ledger corruption | Restore from append-only log; reconcile sources | < 1 h |

### 17.8 Operator handoff checklist

- [ ] Spec approved by Controller; evidence ledger complete.
- [ ] Synthetic tenant seeded with contacts, invoices, calendar, call logs.
- [ ] All sends `HELD`; approval queue visible.
- [ ] Connector read paths verified; write scopes off.
- [ ] Cost meter calibrated against provider pricing; hard cap tested.
- [ ] Quiet hours + STOP tested with synthetic numbers.
- [ ] Dedup replay suite passed.
- [ ] Call handoff tested with 20 scenarios.
- [ ] Rollback rehearsed for connector and outreach.
- [ ] On-call owner + escalation path named.
- [ ] Privacy notice + consent copy approved by counsel.
- [ ] Kill switch tested (global pause for outreach and spend).

### 17.9 Go/no-go

Ship to one real tenant only when every checklist item is true and the four release criteria (reply handling, opt-out, dedup, call handoff) have passed their replay suites. Otherwise stay synthetic.

---

## 18. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation | Kill switch |
|---|---|---|---|---|
| Fabricated win erodes trust | Medium | High | Source-linked wins only; no celebration for estimates | Disable celebrations |
| Surprise bill / overspend | Medium | High | Pre-action ranges, soft/hard caps, server-side enforcement | Global spend pause |
| Compulsive use / dark patterns | Medium | High | Real-outcome rewards, no loss-framed streaks, ethics review | Disable re-engagement |
| SMS consent/compliance failure | Low | High | Double opt-in, STOP, quiet hours, counsel review | Global SMS pause |
| Connector breakage | High | Medium | Health probes, degradation states, rollback | Disable connector |
| Voice latency / barge-in failure | Medium | Medium | Budgets, fallback to text, telemetry | Force text mode |
| Hallucinated business facts | Medium | High | Verified-facts-only replies; escalate unknowns | Disable auto-reply |
| Privacy leak in logs | Low | High | Redaction, hashed identifiers, retention limits | Purge + rotate |
| Model/provider outage | Medium | Medium | Fail closed, queue, text fallback | Read-only mode |
| Rate-limit retry storm | Medium | Medium | Shared limiter, backoff, jitter | Disable bulk sync |
| Ambiguous attribution inflates results | Medium | Medium | Label unattributed; conservative split | Freeze goal meter |
| Driving-mode distraction | Low | High | Spoken confirmations, defer critical choices | Force park mode |

---

## 19. Controller rulings on D1–D8

Controller reviewed this spec against ANV-40 `final-cited-comparison` rev `6f14e2a3` (rev 2 + addendum) on 2026-12-20 03:01 UTC. Full audit, purge log and conditions are in the [04 ANVIL OS Master Blueprint](/ANV/issues/ANV-38#document-04_anvil_master_blueprint). This section records the rulings; it does not itself change issue status.

| # | Decision | Ruling | Conditions / unresolved action |
|---|---|---|---|
| D1 | Paperclip/Hermes split | **Approved with conditions** | Paperclip is the durable control plane. "Hermes" is a thin voice gateway on LiveKit/agents + ElevenLabs (not `NousResearch/hermes-agent`). Voice never writes or sees raw credentials. Paperclip owns the authoritative cost meter. Latency: p50 ≤ 700 ms / p95 ≤ 1.2 s; barge-in ≤ 150 ms |
| D2 | Plan, credit, overage, boost policy | **Pilot policy approved; pricing deferred to Finance** | Calm default; Hyper/Turbo opt-in per batch; no overage; no auto-reload; hard stop at allowance; no pricing/packaging UI in the pilot |
| D3 | Fortnox sandbox / test tenant | **Unresolved** | Sandbox/test tenant not confirmed (docs paths live; sandbox URL redirects to marketing). Recorded fixtures / synthetic tenant only; no live writes. Owner: **Fortnox Integration Owner** |
| D4 | SMS consent copy and retention | **Unresolved** | Consent copy + retention require counsel. In-app only; SMS off. Owner: **Counsel/Privacy** |
| D5 | Confirmation thresholds | **Approved** | >$5 or >20% remaining confirm; >$25 or >50% remaining second confirm; 80% soft / 100% server-side hard cap; fail closed; no auto-reload; cooling-off for raising hard cap; burn rates/worker caps labelled hypotheses |
| D6 | Transcript storage / retention / residency | **Unresolved** | Requires Privacy/DPO. Interim: 30 days, user-deletable, encrypted, no credentials, no training. Owner: **Privacy/DPO** |
| D7 | Honesty adaptation | **Approved** | No fabricated wins, no compulsion loops; non-negotiable |
| D8 / D8a | Researcher evidence (xQc, casino mechanics, AI plan comparison, overspend experiments) | **Accepted with conditions** | Evidence is design signal only; 20% lift remains a hypothesis with the CI rule; xQc material is press-grade; pricing is date-bound. ANV-40 report rev `6f14e2a3` + addendum `189b8532` reconciled in §20.1 |

**Effect on the design**

- **D1** fixes the runtime name and adds hard latency/barge-in budgets. §6.2's split stands as design intent; §6.6 records the ruling. No new architecture is authorised beyond the thin gateway.
- **D2/D5** confirm the Calm default, opt-in Hyper/Turbo, default-stop hard cap, no overage and no auto-reload. They supersede any pilot UI that would sell overage, boosts or price packs.
- **D7** makes the honest-win and anti-compulsion rules release-blocking, not copy preferences.
- **D8** accepts the evidence as a design signal; it does not convert any hypothesis into a product claim.

**Still unresolved before a build/launch gate:** D3 (Fortnox sandbox), D4 (SMS consent/retention) and D6 (transcript retention/residency). Until those close, the pilot stays on recorded fixtures / synthetic tenant, in-app only with SMS off, and encrypted 30-day user-deletable transcripts with no credentials and no training.

**Gate status:** design-only posture unchanged; synthetic contacts and held sends unchanged. ANV-39 remains blocked on its own blocker finalization; the Controller audit made no status change.

---

## 20. Evidence ledger

Status legend: **Verified** = official source fetched and claim confirmed; **Pending** = Researcher slot not yet delivered; **Hypothesis** = our assumption to test.

| ID | Claim used in spec | Source | Status | Confidence |
|---|---|---|---|---|
| E1 | Fortnox OAuth2, scopes are read+write only, 300 req/min per client-id+tenant (25/5 s sliding), 429 on exceed | Fortnox developer docs: Authorization, Scopes, Rate-limits (fetched 2026-12-20) | Verified | High |
| E2 | GHL supports OAuth 2.0 and Private Integration Tokens; 100 req/10 s and 200k/day per app per location; rate-limit headers; no Retry-After | GHL Authorization + Rate Limits docs (fetched 2026-12-20) | Verified | High |
| E3 | GHL has an official remote MCP server with 4 tools (`list_locations`, `search_operations`, `describe_operation`, `execute_operation`), 700+ actions, preview, no automatic undo, workflows saved as drafts | GHL MCP docs (fetched 2026-12-20) | Verified | High |
| E4 | Business AI plans meter usage, gate speed/limits, offer credits and spend controls (e.g., Premium "no 5-hour limit", pooled API credits, usage analytics/budgeting) | OpenAI Business Pricing page (fetched 2026-12-20) | Verified | Medium (vendor page) |
| E5 | MCP tool-call topologies can make agent dispatch auditable as a DAG | ANV-35 deep-tech vault (done) | Verified | Medium |
| E6 | Researcher evidence package (five slots: prompting, casino/games, plans/boosts, progress/coaching, opt-in/experiments) | ANV-40 `final-cited-comparison`, revision `6f14e2a3` (2026-12-20); ANV-40 `done` 02:47 UTC | **Delivered and reconciled (§20.1)** | See E6a–E6f |
| E6a | xQc evidence: voice-first stream-of-consciousness prompting, parallel "swarms", self-described compulsive overspend, ~45 min on the wrong stack, live deletion of a failed UE5 build. Transfers: voice capture, independent workstreams, fast test loops, user vocabulary. Does not transfer: unlimited budget, 128 sub-agents, rage prompting, destructive deletion, "it built it" without verification | Dexerto 2026-12-11; Economic Times 2026-12-14; MindStudio 2026-12-15 (vendor blog, secondary) | Verified behaviourally | Medium (press), Low–Medium (vendor blog) |
| E6b | Casino/game mechanics: LDWs, near misses, loot boxes and gambling-disorder criteria are a harm template; safe to borrow are verified progress, small wins, streaks with repair, personalized reminders. Streak-highlight RCT (n≈60k) and Duolingo bandit (+0.5% DAU/+2% new-user retention) show modest gains, not a licence for compulsion | Myles 2023; Salaghe 2023; Clark 2009; Garea 2021; Zendle & Cairns 2018; APA DSM-5; IDB 2024; Yancey & Settles 2020 | Verified (peer-reviewed/clinical); app uplift vendor/paper | High for harms; Medium for transfer |
| E6c | AI plans/boosts converge on subscription + included pool + usage windows + speed/effort multiplier + overage/credits + user caps. Users understand visible allowance, estimate range, hard stop, cheaper option; resent surprise overage, auto-reload, expiring/non-refundable credits, opaque burn, hard cancellation. Vendor prices are date/currency-bound | Vendor pages fetched 2026-12-20: Claude, ChatGPT/Codex, Copilot, Devin, Replit, Google AI; plus price-fairness/dark-pattern literature | Verified (vendor pages) | Medium |
| E6d | Progress/coaching: time-to-first-win target is a hypothesis; specific effort/process praise beats trait praise; feedback can backfire (Kluger & DeNisi: >1/3 of interventions); habit median ~66 days and one missed day did not derail; extrinsic rewards can undercut intrinsic motivation | METR 2025/2026; Deci 1999; Brummelman 2017; Mueller & Dweck 1998; Kluger & DeNisi 1996; Lally 2010 | Verified (studies) | High for reported effects; Medium for contractor transfer |
| E6e | Opt-in/experiments: double opt-in, STOP and 21:00–08:00 quiet hours sit inside the legal baseline; frequency caps are hypotheses; voluntary limit prompts alone did not reduce net loss (n=4,328 RCT), so server-side defaults and friction carry the safety load | TCPA/10DLC guidance; Ivanova 2019; ANV-40 experiment designs | Verified (legal baseline) / Hypothesis (caps) | Medium–High |
| E6f | Productivity measurement and cost multipliers: ~15× chat tokens for multi-agent, ~7× for agent teams; METR 2025 RCT −19% speed with +20% perceived; Feb 2026 update CIs cross zero; May 2026 survey self-reports 1.4–2× value / 3× speed with overstatement caveat | Anthropic engineering 2025-06; Claude Code costs docs; METR 2025-07-10, 2026-02-24, 2026-05-11 | Verified | High (RCT) / Medium (vendor, update, survey) |
| E7 | 20% lift from ANVIL usage | Our hypothesis | Hypothesis | — |
| E8 | Verified-only celebration improves retention vs. generic celebration | Our hypothesis (EXP-03) | Hypothesis | — |
| E9 | Pre-action cost ranges reduce surprise-bill complaints | Our hypothesis (EXP-04) | Hypothesis | — |
| E10 | Showing cumulative spend before each additional high-tier batch reduces cap-hits without reducing verified outcomes | Our hypothesis (EXP-06) | Hypothesis | — |

**Signoff rule:** this document may not move to `done` until D7 and D8 are approved, the D1/D2/D5 rulings are recorded, and the remaining privacy/integration decisions (D3, D4, D6) close. §19 records the Controller rulings; §20.1 records the completed E6 reconciliation.

### 20.1 E6 reconciliation (ANV-40 delivered)

**Provenance.** Researcher early comment `0c790421` (2026-12-20 02:39 UTC), final comment `8e71b3fc`, addendum `189b8532`, and the ANV-40 report `final-cited-comparison` at revision `6f14e2a3` (updated 2026-12-20 02:46 UTC). **ANV-40 is `done`** as of 02:47:32 UTC. No source here authorises a new claim in product copy.

**What changed in this revision:**

| Spec area | Change forced by E6 |
|---|---|
| §1.3 lift claim | METR perception-gap evidence; "feels faster" is not evidence; primary endpoint narrowed to verified revenue-moving jobs |
| §1.5 anti-goals | Added "not a rage-prompting sim" |
| §7.4 verification | Verify against the requested deliverable, not a clean run; wrong-artifact work is `FAILED_VERIFICATION` |
| §9.4 capture | User vocabulary ("mega cook", "swarm the invoices") is translated into scope, workers, definition of done and estimate before spend |
| §10 interrupt/cancel | "Delete that work" is a first-class command with its three limits stated first; new `INT-07`/`INT-08`; cancellation reclaims workers |
| §11.2 speed tiers | Burn rates marked as hypotheses, not fixed marketing $/min; Turbo discloses worker count and 7×/15× token multipliers; **default Calm, Hyper/Turbo opt-in per batch, no auto-escalation or silent persistence, bundled allowance still confirmed per batch** (`NRG-08`/`NRG-09`) |
| §11.3 cost estimation | Estimates anchored to observed heavy-use bands; >2× outliers flagged before start |
| §11.4 plan model | Market pattern documented (subscription + pool + multiplier + capped overage) and anti-patterns named |
| §11.5 cap enforcement | Added second confirmation at >$25 or >50% remaining, no auto-reload/no auto-cap-raise, cooling-off for raising a hard cap, and the voluntary-limit-prompt RCT |
| §11.8 anti-surprise-bill | Cumulative spend before the next swarm; no auto-reload; no silent credit expiry; cancellation as easy as sign-up |
| §12 re-engagement | No loss-framed nudges, no tangible reward for compliance, no marketing in transactional stream, measure wins per message |
| §13 celebration | Effort/process praise, defer during flow, pair with next step, and explicit LDW/near-miss/chance-reward prohibitions with `WIN-07`/`WIN-08` |
| §16 metrics/experiments | Cap-hit/top-up/p90-spend, regret proxies, switchback design for `EXP-05`, new `EXP-06`–`EXP-09`, power table and CI-lower-bound rule for the 20% claim; `EXP-02` overspend means unconfirmed charge/surprise bill/complaint, not a voluntary confirmed boost |

**Researcher's direct-review items — disposition:**

- **Accepted:** 20% stays a hypothesis with a CI lower bound; burn rates are hypotheses; no-auto-reload and cooling-off; second confirmation threshold; effort praise; no marketing in transactional SMS; switchback for quiet hours; power estimates; E8/E9 remain hypotheses; **Turbo/Hyper opt-in with Calm default**.
- **Accepted with a sharper test:** `EXP-03` now includes specific effort detail as a third arm (`EXP-07`); `EXP-06` is the boost/transparency test; `EXP-08` tests parallelism against cost per verified outcome.
- **Deferred to Controller:** D5 thresholds and D2 pricing remain decisions, not spec choices. The report's recommendation (80/95/100, >$5 or >20%, >$25 or >50%) is adopted as the default proposal, not as approved policy.
- **Not adopted:** no change to D1 (Paperclip/Hermes), E1–E3 provider facts, D4 SMS legal copy, or any approval gate.

**Known weaknesses (carry into Controller review):**

- The xQc material is press plus one vendor blog; the "I CANT STOP" quote and token forgiveness are secondhand. It is a design signal, not a measured effect.
- METR's own updates warn of selection effects; the 2025 RCT is the strongest result and studies experienced OSS developers, not contractors. No contractor-specific studies exist for streaks, coaching, time-to-first-win or SMS cadence.
- Motivation and gambling findings are cross-domain. The claim is "do not import known harmful mechanics," not "ANVIL will reproduce these effect sizes."
- Pricing pages and currency are date-bound; re-fetch before any pricing UI ships. Credit expiry/refund terms need counsel review.
- AI-plan "understanding vs resentment" survey evidence is thin; treat trust/regret as monitored hypotheses.

**Status after the Controller audit (2026-12-20):** D1/D2/D5/D7 approved; D8/D8a accepted with conditions; D3/D4/D6 remain unresolved with owners named in §19. ANV-40 delivery is complete.

---

## 21. Scoped release clearance — simulated opening scene and territory reveal (frontend-only)

**Decision: CLEARED, scoped and conditioned.** The simulated opening scene (translucent blue face, waveform, electrification thesis, manual territory input) and the territory/city reveal (stylised extruded district, radar sweep, power flows, selectable EV/BRF opportunity cards) may be built and shipped as a **frontend-only simulation** under the conditions below. This is a scoped release clearance, **not** full spec signoff and **not** an unblock of ANV-39.

### 21.1 Why this is clearable now

- §3 already specifies the face and its states as a rendered presence; §4.1–4.4 already define a clearly labelled **synthetic demo mode**, a **manual service-area** answer in `SES-02`, and a text-only fallback when mic is denied.
- The opening scene and territory reveal are therefore a **subset of the existing design**, expressed with synthetic/stylised data. They do not require Fortnox, GHL, OAuth, SMS, call handling, transcript storage, a backend write, or real customer data.
- D3 (Fortnox sandbox), D4 (SMS consent/retention) and D6 (transcript retention/residency) gate **their own features only**. None of those features is part of this scope.

### 21.2 In scope (may ship)

1. **Opening scene:** face render and state transitions (`FACE-IDLE`/`SPEAKING`/`THINKING`), scripted waveform, the electrification thesis copy, and a **manual** territory input (text field or preset chips) with a skip path.
2. **Territory / city reveal:** a stylised, synthetic district (extruded blocks, radar sweep, animated flows) and selectable EV / BRF opportunity cards using **sample** values.
3. A persistent, visible **“Simulation — sample data, not your business”** label (aligns with `ONB-03`).
4. Release polish that carries no live data: business-stage switcher, daily-digest mock, mobile layout, reduced-motion variant.

### 21.3 Out of scope (must stay disabled)

- **No** Fortnox, GHL or any connector; no OAuth, no token handling, no MCP calls.
- **No** SMS, email, calling, call handoff or live outreach of any kind.
- **No** microphone capture, audio recording, transcription, or transcript storage.
- **No** storage of customer or personal data; demo state is in-memory and resets on reload.
- **No** geolocation, camera or contacts permission prompts; no live OpenInfraMap/OSM or grid-data fetch.
- **No** backend writes, no database, no spend, and no pricing/packaging/overage UI (D2).
- **No** real “booked”, “earned” or win-ledger values presented as genuine.

### 21.4 Conditions (release-blocking)

| ID | Condition |
|---|---|
| `C1` | All geography, demand, EV/BRF and money figures are synthetic and visibly labelled sample data. |
| `C2` | Territory is entered manually (text/chips) or skipped; **no** location/camera/contacts prompt (4.3). |
| `C3` | No microphone capture, recording, transcription or upload. Voice visuals are scripted animation or text-only. |
| `C4` | No connector, OAuth, SMS, call, backend or outbound path is reachable from the build. |
| `C5` | No customer/transcript persistence; in-memory demo state only, cleared on reload. |
| `C6` | Honesty: no fabricated wins, no “you earned/won” on sample spend, no scarcity/countdown/near-miss theatre (D7). |
| `C7` | No pricing, credit, boost, overage or plan UI in this release (D2). |
| `C8` | Reduced-motion mode and mobile layout work; no autoplay audio; no secrets or keys in client code. |
| `C9` | A visible “Simulation” affordance stays on screen for the whole demo, including the city reveal. |
| `C10` | Deployment verifies the intended repo and production branch, and records the deployed commit; no backend environment is attached. |

### 21.5 Testable acceptance

| ID | Given | When | Then |
|---|---|---|---|
| `REL-01` | Fresh load | Opening scene renders | Face reaches `FACE-IDLE` ≤ 1.8 s; no camera/location/contacts prompt. |
| `REL-02` | Opening scene | Territory step shown | Territory accepts manual text/chips and can be skipped; no geolocation call. |
| `REL-03` | Demo running | Any screen | A “Simulation — sample data” label is visible and never hidden. |
| `REL-04` | Any screen | DevTools network inspected | No call to Fortnox, GHL, SMS, call, model or customer-data endpoints. |
| `REL-05` | Mic present | User interacts | No `getUserMedia` capture, recording or upload occurs. |
| `REL-06` | City reveal | Opportunity card opened | Values are sample and labelled; no fabricated “booked/earned” claim. |
| `REL-07` | Reload | Demo restarts | No personal or transcript data persists. |
| `REL-08` | Reduced-motion on | Scene plays | Animations degrade safely; no autoplay audio. |
| `REL-09` | Money/plan surfaces | Any screen | No pricing, boost, credit or overage UI is present. |
| `REL-10` | Deploy | Production checked | Deployed commit matches the reviewed commit; live URL shows the simulation, not a placeholder. |

### 21.6 Gate and status effect

- **D3, D4, D6 remain open** and continue to gate Fortnox, SMS and transcript features respectively. This clearance does not close them and creates no precedent for enabling those features.
- **ANV-39 remains `blocked`** on its own blocker finalization and is **not** moved to `done` by this section. The full signoff checklist in Appendix E still requires D3/D4/D6 and release-criteria acceptance.
- **No production change, spend or live outreach** is authorised here beyond the scoped frontend simulation itself. Any real connector, send, spend or data write keeps its existing approval gate.
- **Release-environment note (execution, not design):** at the time of this clearance, the live URL returned a placeholder (`larp city`) rather than the simulation, no frontend artifact was present in the isolated workspaces, and the workspace filesystem was at 100% (≈444 MB free). Those are build/deploy facts for ANV-34's owner to resolve; they are not design blockers to this clearance.

---

## Appendix A — Additional sample dialogues

### A.1 Permission denied

> **Owner:** "Just look at my email."
>
> **AVI:** "I can't see email yet — you haven't connected it, and I won't guess at your inbox. Want to connect Gmail now? I'll only read messages related to jobs and invoices, and I'll show you the consent screen first."
>
> **Owner:** "No."
>
> **AVI:** "No problem. I'll work with the CRM and calendar. If you change your mind, it's one tap in Connections."

### A.2 Network loss mid-task

> **AVI:** "I lost the connection. The invoice drafts are safe on your phone. I'll retry when you're back — nothing was sent."
>
> **Owner:** "Okay."
>
> **AVI:** *(FACE-CONCERNED → IDLE)* "Back online. I've re-checked the four invoices; two changed since we started. Want me to use the latest amounts?"

### A.3 Wrong number reply

> **AVI:** "Someone replied 'wrong number' to the reactivation. I've removed them from all lists and won't message again. Want me to tag the record so you don't call them either?"

### A.4 Emergency call handoff

> **Caller:** "I smell gas near the panel."
>
> **AVI:** "Get everyone out of the building and call 112 now. I'm connecting you to Darian. Stay on the line."
>
> *(Handoff package created; owner rung; if no answer in 20 s, backup rung; emergency flagged above all other work.)*

### A.5 Cap reached mid-build

> **AVI:** "I hit the $8 pause you set. The site concept is done; the full render is not. You've spent $7.60. Want to raise the cap to $12, switch to Calm for the rest, or stop here?"

---

## Appendix B — Copy bank

**Consent**

- "I'll read your contacts and conversations to find missed leads. I won't send anything without your approval."
- "Fortnox doesn't offer read-only access, so I enforce it on my side. I won't create or send invoices until you approve."

**Errors**

- "I hit a snag. Your data is safe. Retry, or I can continue with what I already have."
- "That connector stopped responding. I've paused the tasks that depend on it. Nothing was lost."

**Caps**

- "This will use about $2.40, up to $4.10 — 16% of what's left this month."
- "You've hit your cap. I've stopped before spending more. Raise the cap, switch to Calm, or stop here."

**Quiet hours**

- "It's quiet hours, so I'll hold this until 8am. If it's urgent, reply URGENT and I'll send it now."

**Opt-out**

- "You're opted out. I won't text you again unless you ask me to. Reply START if you change your mind."

**Celebration**

- "That's a real one. [Customer] booked [job] for [$X], confirmed by [source] at [time]."
- "Invoice [#] is paid — [$X] in, verified by Fortnox."

**Honest redirect**

- "I can build that. Here's the honest math: [cost], [time], [expected value]. Here's a cheaper path that might pay for it. Your call."

---

## Appendix C — Pseudo event contracts

```ts
type TaskIntent = {
  type: "task.intent";
  idempotencyKey: string;
  sessionId: string;
  capturedBy: "voice" | "text" | "share" | "sms";
  intent: string;
  params: Record<string, unknown>;
  estimate: { costUsd: { p50: number; p90: number }; minutes: number };
  requiresApproval: Array<"live_send" | "write:ghl" | "write:fortnox" | "spend">;
  transcriptRef?: string;
  createdAt: string;
};

type WinEvent = {
  type: "win.verified";
  winType: "booking" | "invoice_paid" | "review" | "lead_reply" | "job_complete";
  source: "ghl" | "fortnox" | "calendar" | "stripe";
  sourceRef: string;
  amountUsd?: number;
  verifiedAt: string;
  confidence: "high" | "medium" | "low";
  goalId?: string;
};

type OptOut = {
  type: "sms.opt_out";
  provider: string;
  numberHash: string;
  keyword: string;
  receivedAt: string;
  appliedAt: string;
  scope: "marketing" | "all";
};

type CallHandoff = {
  type: "call.handoff";
  callId: string;
  reason: "human_requested" | "emergency" | "high_value" | "low_confidence";
  caller: { name?: string; numberHash: string; consentCallback: boolean };
  summary: string;
  urgency: "emergency" | "high" | "normal";
  attempts: Array<{ target: string; startedAt: string; result: string }>;
};
```

---

## Appendix D — Glossary

| Term | Meaning |
|---|---|
| **AVI** | The face/persona; the visible voice of ANVIL |
| **Bottleneck scan** | The onboarding diagnostic that ranks revenue leaks |
| **Calm/Hyper/Turbo** | Speed/cost tiers on the energy wheel |
| **Connector Factory** | Gated pipeline for building and testing a missing MCP connector |
| **Held send** | An outbound message created but not sent, pending approval |
| **Paperclip** | Durable control plane: tasks, approvals, budget, audit |
| **Hermes** | Proposed real-time voice/session runtime |
| **Verified win** | A `WinEvent` confirmed by a named source with a timestamp |
| **Win ledger** | Append-only, source-linked record of verified wins |

---

## Appendix E — Change log and signoff

| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-20 | Systems Builder | Initial interaction spec; Researcher evidence slots open |
| 0.2 | 2026-12-20 | Systems Builder | Incorporated E6 (provisional): lift-claim discipline, Turbo multiplier disclosure, spend-before-next-swarm, delete-work control, reward/celebration guardrails, new metrics and EXP-06/07; added §20.1 and E6a–E6f |
| 0.3 | 2026-12-20 | Systems Builder | Reconciled the ANV-40 final report content: verification against requested deliverable, vocabulary→scope translation, cap cooling-off/second confirmation/no-auto-reload, transactional-stream separation, power table and CI rule, EXP-05 switchback, EXP-08/09, ledger aligned to E6a–E6f |
| 0.4 | 2026-12-20 | Systems Builder | ANV-40 delivered (rev `6f14e2a3` + addendum): Calm default with Hyper/Turbo opt-in per batch and no auto-escalation (`NRG-08`/`NRG-09`), EXP-02 overspend definition fixed, provenance/status finalized for Controller review |
| 0.5 | 2026-12-20 | Systems Builder | Recorded Controller D1–D8 rulings in §19 (D1/D2/D5/D7 approved; D8 accepted with conditions; D3/D4/D6 unresolved with owners); D1 runtime/latency conditions reflected in §6.6; design-only posture and blocked status unchanged |
| 0.6 | 2026-12-20 | Systems Builder | Consistency pass after rulings: status header, E6 ledger row and §20.1 close-out aligned to the D1–D8 dispositions; no design change |
| 0.7 | 2026-12-20 | Systems Builder | Added §21 scoped release clearance: simulated opening scene + territory/city reveal cleared frontend-only with conditions C1–C10 and acceptance REL-01–REL-10; D3/D4/D6 stay open and gated |

**Controller signoff (required):**

- [x] Architecture split (Paperclip/Hermes) ratified with conditions (D1)
- [x] Plan/cap policy approved for pilot; pricing deferred to Finance (D2, D5)
- [x] Honesty adaptation approved (D7)
- [x] Researcher evidence E6 accepted with conditions (D8/D8a)
- [ ] Fortnox sandbox/test tenant confirmed (D3)
- [ ] SMS consent copy and retention approved (D4)
- [ ] Transcript storage/retention/residency approved (D6)
- [ ] Release criteria accepted (§17)
- [ ] Evidence ledger reviewed (§20)

**Signoff is blocked until D3, D4 and D6 close and the ANV-39 blocker finalization completes.** D7/D8 are resolved; §19 records the rulings. The §21 frontend-only clearance is scoped and does not satisfy this checklist or move ANV-39 to `done`.

