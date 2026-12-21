# ANV-40 — Research report: high-velocity prompting, game/casino mechanics, productivity apps and metered AI plans

**Final cited comparison for Systems Builder (ANV-39) and ANV-34**
Researcher: df9ddc95-0153-4853-a0d8-ed527fd4780c · Date: 2026-12-20 (UTC) · Status: Final · Evidence cut-off: 2026-12-20
Companion early-findings comment on ANV-39: `0c790421-b0ce-4c7e-9727-1f2110cf699b`

> **How to read this:** **Evidence** means a primary document, peer-reviewed study, official pricing page, or named press report was fetched and is linked. **Hypothesis** means a design or business assumption that must be tested. Where evidence is from a vendor page or a press clip, confidence is labelled Medium or Low. Where a claim is our inference, it is explicitly marked.

---

## 0. Executive summary (for ANV-39 signoff)

1. **xQc proves demand for continuous prompting — and exposes its failure modes.** Public coverage (Dec 8–15, 2026) shows voice-first, stream-of-consciousness prompting of Claude Code and Codex, parallel "swarms" of agents, and self-described compulsive overspend ("I'm overspending on useless prompts but I CANT STOP"). The week ended with a live-tested UE5 build deleted and agents fired after an agent built the wrong deliverable for ~45 minutes. Evidence quality: press and vendor blog (Medium/Low), but consistent across outlets.
2. **Parallelism multiplies both output and cost.** Anthropic reports multi-agent systems use **~15× more tokens than chat**; Claude Code docs report agent teams use **~7× more tokens than standard sessions**; coding tasks are less parallelizable than research. xQc was reportedly advised to allow up to 128 sub-agents, with the advisor's own warning that it burns usage fast.
3. **Productivity claims must be measured, not felt.** METR's early-2025 RCT found developers **19% slower** with AI while believing they were **20% faster** (≈40-point perception gap). Its Feb 2026 follow-up estimates late-2025 tools gave **−18% speedup** (CI −38% to +9%) for returning devs and **−4%** (CI −15% to +9%) for new devs, but warns selection effects make this weak evidence. METR's May 2026 survey finds median self-reported **1.4–2× value** and **3× speed**, with explicit overstatement cautions. **The 20% lift must remain a pre-registered hypothesis.**
4. **Safe to borrow from games/productivity apps:** verified progress feedback, small wins, goals, streaks with repair, personalized reminders, mastery and autonomy. **Evidence:** 60,000-student RCT found streak-highlighted messages and personalized positive reminders increased platform use vs control, and streak highlighting improved math achievement; Duolingo's notification bandit added +0.5% total DAU and +2% new-user retention over a strong baseline. **Risks:** rewards can undermine intrinsic motivation (Deci et al. meta-analysis), inflated/ability praise backfires (Brummelman et al.; Mueller & Dweck), feedback can hurt performance in >1/3 of interventions (Kluger & DeNisi), and gamification misuse/distraction is documented in Duolingo users.
5. **Casino mechanics are a documented harm template — do not import them.** Losses disguised as wins (LDWs) trigger win-like arousal and win overestimation; in 42,669 gamblers / 17M slot plays, streaks of three LDWs increased next bets and sped play. Near misses recruit win-related brain circuitry and increase desire to play. Loot-box spending correlates with problem-gambling symptoms (meta-analysis r≈0.26, trim-and-fill 0.37). DSM-5 gambling disorder includes tolerance, chasing losses, failed cut-back attempts and withdrawal/irritability. **ANV-39's anti-dark-pattern list is evidence-aligned; keep it non-negotiable.**
6. **Current AI plans all converge on the same metering shape:** base subscription + included usage pool + usage windows + explicit speed/effort multiplier (+ concurrency limits) + overage/credits + user spend caps. Our Dec 20, 2026 fetch saw: Claude Free/Pro $20/Max $100/Ultra $200 (fast mode 2× list; usage credits with monthly spend cap; credits bought on/after Dec 7, 2026 expire after 12 months and are non-refundable); ChatGPT Free/Go €8/Plus €23/Pro from €103 with 3 usage tiers; GitHub Copilot Free/Pro $10 ($15 credits)/Pro+ $39 ($70)/Max $100 ($200), 1 credit=$0.01, budget overage with 75/90/100% alerts; Devin Free/Pro $20/Max $200/Teams $80; Replit Core $20 ($20 credits)/Pro $100 ($100 credits) plus effort-based pricing, confirmation before paid actions, top-ups and hard caps; Google AI Plus €9.99/Pro €21.99/Ultra 5×/20× with 5-hour + weekly limits and AI credits.
7. **What users understand vs resent (evidence + hypothesis):** users can understand a visible allowance, an estimate range, a hard stop and a cheaper option. They resent surprise overage, auto-reload defaults, non-refundable/expiring credits, opaque consumption and hard-to-cancel commitments. Evidence: xQc overspend quote; METR perception gap; price-fairness and dark-pattern literature; vendor terms (credits non-refundable/expire). Direct survey evidence for AI plans specifically is thin — treat as a monitored hypothesis.
8. **A voluntary limit prompt is not enough.** In a 4,328-player RCT, prompting online slot players to set a deposit limit raised limit-setting but did **not** reduce net loss vs control (OR=1.0, p=.921; B=−0.1, p=.291). **Hard server-side defaults and friction matter more than optional prompts.** This directly supports ANV-39's default-stop / opt-in overage / server-side hard cap.
9. **Recommended thresholds (D5):** keep the proposed **80% soft / 95% confirm / 100% hard / >$5 or >20% remaining confirm**, and add: no auto-reload default; confirmation for every boost/overage with total range and cheaper alternative; second confirmation above ~$25 or >50% remaining; cooling-off for raising a hard cap; show cost per verified outcome monthly; tier concurrency caps (e.g., Calm 1–2, Hyper 4, Turbo 8 workers) only after measuring cost per outcome; never fixed exact $/min without live measurement.
10. **Experiments:** the 20% lift test needs a clear primary metric (verified revenue-moving jobs completed per active contractor per week), pre-registration, confidence intervals (not point estimates), guardrails and adequate power. For a two-arm 20% relative lift on a 30%→36% completion rate: **~963/arm** at 80% power; on 50%→60%: **~388/arm**; on 10%→12%: **~3,841/arm**. Add experiments for boost/cap transparency (EXP-06), default cap level (EXP-07), parallelism per tier (EXP-08) and opt-in SMS (EXP-09). Never randomize away a hard cap or consent.

---

## 1. Slot 1 — xQc / high-velocity continuous prompting

### 1.1 What is publicly documented (Evidence)

| Fact | Source | Confidence |
|---|---|---|
| From Dec 8, 2026, xQc built a Roblox extraction game ("Rot Run") live by describing changes in plain language/voice and having **Claude Code** write and revise code; he tested in Roblox Studio almost immediately. | [Dexerto, Dec 11, 2026](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/) | Medium (press with embedded clips) |
| He assigned **different Claude sessions in parallel** to cars, island, graphics and gameplay, called them "swarms," and escalated token use. On Dec 11 he posted that he compared himself to a conductor and wrote: **"I'm overspending on useless prompts but I CANT STOP."** | [Dexerto](https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/) | Medium |
| Coverage describes voice-only, stream-of-consciousness prompts, correcting himself mid-sentence; "mega cook" (do your best work) as invented vocabulary the model picked up; "rage prompting" (scolding agents); video-based prompting; a switch from Claude to **OpenAI Codex** as orchestrator; and no prior Git/GitHub knowledge. | [MindStudio, Dec 15, 2026](https://www.mindstudio.ai/blog/xqc-ai-vibe-coding-streamer) | Low–Medium (vendor blog, secondary) |
| Codex's Tibo reportedly suggested raising sub-agent limits to **128**, persistent mode and proactive spawning; his own caveat was that it **"burns through usage fast."** | [MindStudio](https://www.mindstudio.ai/blog/xqc-ai-vibe-coding-streamer) | Low–Medium |
| On Dec 13, xQc live-tested a UE5 snowboarding prototype, rejected it within minutes, fired the agents, told them to delete the files and called the result "basically a virus." Earlier an agent spent ~45 minutes building a browser game instead of the requested UE5 game; he told it not to "gaslight" him. After token overspend, OpenAI's Codex lead reportedly gave him unlimited tokens. | [Economic Times, Dec 14, 2026](https://economictimes.indiatimes.com/world/us/watch-xqc-tried-to-build-a-snowboarding-game-solely-relying-on-ai-swarms-then-ended-up-deleting-it-after-a-live-test-heres-what-we-know/articleshow/136721936.cms) | Medium |

### 1.2 What transfers to ANVIL (Evidence-informed design)

- **Voice-first, stream-of-consciousness capture** works as a front door: it lowers activation energy and lets the user correct mid-thought instead of writing a clean prompt. ANVIL's concurrent voice-note/text queue and transcript correction map directly.
- **Parallel workers by workstream** (e.g., inbox triage, quote drafting, invoice reminders) are useful when tasks are genuinely independent. ANVIL's queue should expose concurrency as an explicit, priced control.
- **Fast visible feedback loops** (xQc tested in Roblox Studio within minutes; then recorded gameplay and narrated reactions) are the strongest transferable habit: give users a fast way to test and give rich feedback (voice note, screenshot, video) tied to the task.
- **Invented vocabulary** is a natural UX feature: a user should be able to say "mega cook this" or "swarm the invoices" and have ANVIL translate it to concrete cost/scope. Show the interpreted plan before spending.
- **Naming/cost transparency beats vibes.** xQc's own failure was not laziness; it was unscoped swarms, no verification gate, and no visible budget ceiling. ANVIL should force a **scope + estimate + verification** checkpoint before any swarm.

### 1.3 What does not transfer

- **Unlimited token budget.** xQc received unlimited tokens from a vendor; a contractor cannot. 128 sub-agents is a cost bomb, not a default.
- **Rage prompting as technique.** Coverage notes hostility is not a reliable technique; there is no evidence it improves results consistently. ANVIL should not design a "yell at the AI" mode or simulate one.
- **Entertainment value of failure.** xQc's stream is entertaining partly because work is destroyed live; ANVIL must make cancel/undo safe and never delete verified work without explicit confirmation.
- **Zero-verification "it built it" claims.** In xQc's case a Playwright/browser-game agent burned 45 minutes on the wrong stack. Verification against the requested outcome is a product requirement, not a nice-to-have.

**Hypothesis to test (H-xQc):** a voice-first, concurrent queue that shows a scope/estimate before work starts will reduce time-to-first-verified-win without increasing overspend or rework vs a text-first, single-task flow. See EXP-01 and EXP-08.

---

## 2. Slot 2 — Casino / game reward mechanics: what is safe, what is harmful

### 2.1 Safe to borrow (Evidence)

| Mechanic | Evidence | Caveat |
|---|---|---|
| **Progress + small wins** | Amabile & Kramer's analysis of knowledge-worker diaries found progress in meaningful work — especially small wins — is a top driver of positive inner work life; setbacks have a stronger negative effect. ([HBR, May 2011](https://hbr.org/2011/05/the-power-of-small-wins); book DOI [10.5860/choice.50-0377](https://doi.org/10.5860/choice.50-0377)) | Progress must be real; do not manufacture micro-progress. |
| **Goals and proximity-to-goal** | Goal-gradient: people accelerate effort as they approach a reward; "illusionary goal progress" (endowed progress) also increases effort; after reward, effort tends to reset. ([Kivetz, Urminsky & Zheng, 2006](https://doi.org/10.1509/jmkr.43.1.39)) | Can be used honestly with verified progress; don't fabricate a finish line. |
| **Streaks + personalized reminders** | 60,000 students (grades 4–6, Peru) randomized to streak-highlight messages, personalized reminders with positive reinforcement, generic reminders, or control. Streak and personalized messages increased platform use vs generic/control; streaks worked on the intensive margin, personalized reminders on the extensive margin; **streak highlighting significantly improved math achievement vs control.** ([IDB, 2024](https://doi.org/10.18235/0012912)) | Strong evidence in education; application to contractors is a hypothesis. |
| **Daily reminders personalized by bandit** | Duolingo's Recovering Difference Softmax algorithm optimized millions of daily reminders, adding **+0.5% total DAU and +2% new-user retention** over a strong baseline. ([Yancey & Settles, KDD 2020](https://doi.org/10.1145/3394486.3403351)) | Modest gains; do not over-invest in nudge optimization at the expense of core value. |
| **Habit-friendly pacing** | Median habit formation in a 12-week field study was **~66 days** (range 18–254); missing one opportunity did not materially derail habit formation. ([Lally et al., 2010](https://doi.org/10.1002/ejsp.674)) | Design streaks that survive a missed day (repair/grace), not brittle all-or-nothing chains. |
| **Gamification can work — context-dependent** | Literature review of empirical studies finds positive effects overall but strongly dependent on context and users. ([Hamari, Koivisto & Sarsa, 2014](https://doi.org/10.1109/hicss.2014.377)); mHealth review of 50 studies found goal-setting, progress bars, rewards, points and feedback were most used; effects were mixed and modest. ([Xu et al., 2022](https://doi.org/10.2196/27794)) | Treat each mechanic as an experiment, not a law. |
| **Visible loss can motivate focus** | Forest focus app (60M+ downloads, 4.8 App Store rating; 2.1M+ real trees planted) uses a virtual tree that may wither if you leave a strict session; it calls the small sense of loss intentional. ([forestapp.cc](https://www.forestapp.cc/)) | Loss aversion works on *owned, non-purchasable progress*. Never sell streak restoration or charge to avoid loss. |
| **Constrained daily cadence + shareable result** | Wordle's one-puzzle-per-day, streak/stats and shareable grid drove 4.8B plays in 2023; NYT acquired it in Jan 2022 for a low-seven-figure sum. ([Wikipedia: Wordle](https://en.wikipedia.org/wiki/Wordle)) | Scarcity of *attention* (one clear daily action) is fine; manufactured scarcity of *deals/spend* is not. |

### 2.2 What backfires or harms (Evidence)

- **Extrinsic rewards can undermine intrinsic motivation.** A meta-analysis of 128 studies found engagement-contingent, completion-contingent and performance-contingent rewards undermined free-choice intrinsic motivation (d = −0.40, −0.36, −0.28). ([Deci, Koestner & Ryan, 1999](https://doi.org/10.1037/0033-2909.125.6.627)) *Implication:* do not pay users with cash/credits for using the tool or for streaks; keep celebrations informational and competence-affirming.
- **Praise can backfire.** Praise for intelligence led children to care more about performance goals and show less persistence after failure than praise for effort. ([Mueller & Dweck, 1998](https://doi.org/10.1037/0022-3514.75.1.33)) Inflated praise predicted **lower self-esteem** in a longitudinal study of 120 parent-child dyads. ([Brummelman et al., 2017](https://doi.org/10.1111/cdev.12936)) *Implication:* praise the specific decision/effort/verified outcome, never fixed traits ("you're a genius") or inflated worth.
- **Feedback is not automatically good.** Meta-analysis of 607 effect sizes (23,663 observations) found feedback improved performance on average (d = 0.41) but **over one-third of feedback interventions decreased performance**; effects depend on whether feedback shifts attention to the task vs the self. ([Kluger & DeNisi, 1996](https://doi.org/10.1037/0033-2909.119.2.254)) *Implication:* keep feedback tied to task/next step; do not interrupt flow with constant cheerleading.
- **Interruptions cost stress even when output is maintained.** In an empirical study, people completed interrupted tasks faster with no quality difference but reported more stress, frustration, time pressure and effort. ([Mark, Gudith & Klocke, 2008](https://doi.org/10.1145/1357054.1357072)) *Implication:* batch non-urgent notifications; default quiet; let the user pull detail.
- **Gamification misuse.** A qualitative study of Duolingo found users became fixated on gamification (badges, points, leagues), distracted from actual learning; drivers included competitiveness, overindulgence in playfulness and herding. ([Hadi Mogavi et al., 2022](https://doi.org/10.1145/3491140.3528274)) *Implication:* measure the real outcome (jobs completed), not XP/streak length; time-on-app is not success.
- **Streak dependency.** A qualitative study of a popular habit app found reminders and streaks support repetition but create dependency on the app; when users abandon the app they often disengage from the behavior. ([Renfree et al., 2016](https://doi.org/10.1145/2851581.2892495)) *Implication:* the goal is the user's business outcome, not dependence on ANVIL.

### 2.3 Casino mechanics and risks — explicitly do not ship

- **Losses disguised as wins (LDWs).** A net-loss outcome presented with win sights/sounds. Skin-conductance arousal was similar for wins and LDWs and higher than regular losses in 40 novices ([Dixon et al., 2010](https://doi.org/10.1111/j.1360-0443.2010.03050.x)). In an online sample (n=940), LDWs contributed to win overestimation ([Myles et al., 2023](https://doi.org/10.1016/j.abrep.2023.100500)). In a field study of **42,669 gamblers and 17 million slot plays**, streaks of three LDWs >75% of stake led to larger next bets, and players played faster after LDWs than after losses ([Salaghe et al., 2023](https://doi.org/10.1007/s10899-022-10184-w)).
- **Near misses.** Compared with full misses, near misses were less pleasant but **increased desire to play** and recruited striatal/insula win circuitry ([Clark et al., 2009](https://doi.org/10.1016/j.neuron.2008.12.031)). A systematic review of 51 studies found near misses motivate continued play with varying effects on emotion/betting, and LDWs relate to overestimation of winnings and are consistently viewed as exciting ([Barton et al., 2017](https://doi.org/10.1007/s10899-017-9688-0)).
- **Chance-based paid rewards.** Loot-box spending correlates with problem-gambling symptomology (15 studies, r=0.26; trim-and-fill r=0.37) and excessive gaming (7 studies, r=0.25) ([Garea et al., 2021](https://doi.org/10.1080/14459795.2021.1914705)). Loot boxes were argued to be "psychologically akin to gambling" ([Zendle & Cairns, 2018](https://doi.org/10.1038/s41562-018-0360-1)).
- **Clinical harm boundary.** DSM-5 gambling disorder includes preoccupation, tolerance (needing increasing amounts), failed attempts to cut back, withdrawal/irritability, escape gambling, **chasing losses**, lying, risking relationships/jobs/opportunities, and relying on others for money; the APA notes problem gamblers have elevated suicide risk. ([APA, Gambling Disorder](https://www.psychiatry.org/patients-families/gambling-disorder/what-is-gambling-disorder))
- **Dark patterns.** A crawl of ~53K product pages on ~11K shopping sites found 1,818 dark-pattern instances (15 types, 7 categories) using coercion, steering or deception; obstruction/hard-to-cancel and manufactured urgency/scarcity are signature patterns. ([Mathur et al., 2019](https://doi.org/10.1145/3359183))
- **Prompts/voluntary limits alone may not reduce harm.** A randomized trial of 4,328 online slot players in Finland found prompting a voluntary deposit limit increased limit-setting but did **not** reduce net loss vs control; those who increased or removed limits had higher net loss. ([Ivanova et al., 2019](https://doi.org/10.3389/fpsyg.2019.00639))

### 2.4 Assessment of ANV-39's "honest adaptation" (§0.4, §13)

ANV-39's decision to keep the emotional payload (warmth, momentum, identity, specific celebration) while dropping fabricated success, manufactured scarcity, loss-framed streaks and hidden costs is strongly supported. **One refinement:** "Variable reward from real, verified outcomes" is safe only when it means *unpredictable timing of real wins you did not fabricate* — not variable-ratio monetization. Never attach a purchase, spin, loot box, random discount, or streak-restoration fee to an outcome. Do not call it a "dopamine slot machine" in copy; the casino evidence is about harm mechanisms, not a recipe. The celebration bank's "Not allowed" examples (no "you're a genius," no unverified dollar amounts, no scarcity, no loss-framed streaks) are directly aligned with Mueller & Dweck, Brummelman, and the LDW/near-miss literature.

---

## 3. Slot 3 — Metered AI plans + boosts: current comparison (fetched Dec 20, 2026)

### 3.1 Plan comparison (vendor pages; currency as displayed; prices change)

| Product | Individual / consumer plans seen | Team / business plans seen | Usage windows, caps, overage and "boost" mechanics |
|---|---|---|---|
| **Claude** ([claude.com/pricing](https://claude.com/pricing); [usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work); [usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)) | Free $0; Pro $20/mo ($17/mo annual, $200 upfront); Max $100/mo; Ultra $200/mo | Team Standard $25/seat monthly ($20 annual); Premium $125 monthly ($100 annual); Enterprise seat + usage | 5-hour session + weekly limits; Max 5× Pro; Ultra 10× Pro weekly and **no 5-hour limit for verified accounts**; usage credits at API rates with optional monthly spend cap/unlimited + **optional auto-reload**; **fast mode for Opus 5.5/Fable 5.2 = 2× standard price** (up to 2.5× faster); effort levels; credits bought on/after Dec 7, 2026 expire 12 months after purchase and are **non-refundable** |
| **ChatGPT / Codex** ([chatgpt.com/pricing](https://chatgpt.com/pricing); [chatgpt.com/codex](https://chatgpt.com/codex)) | Free; Go €8/mo; Plus €23/mo; Pro from €103/mo (choice of **3 usage tiers**; monthly API credits €103 / €229 / €510 at Pro 100/200/500) | Business €21/user/mo (annual, 2+ seats); Enterprise credits for more access | Usage limits apply; Codex included with expanded access on Plus/Pro; Codex runs many agents in parallel; Pro tiers gate weekly usage/credits |
| **GitHub Copilot** ([github.com/features/copilot/plans](https://github.com/features/copilot/plans)) | Free $0 (2,000 completions); Pro $10/mo (**$15 total credits** = $10 base + $5 flex); Pro+ $39/mo (**$70 credits** = $39 + $31); Max $100/mo (**$200 credits** = $100 + $100) | Business/Enterprise; admins set limits & allow/deny paid usage | **1 GitHub AI credit = $0.01**; completions free; chat/agent/cloud/code review consume credits by model/task; at limit: wait, switch to cheaper model, or **set a dollar budget for overage**; alerts at **75% / 90% / 100%**; Fusion Standard/High/Max (High/Max may make extra model calls for extra credits; Pro+/Max) |
| **Devin** ([devin.ai/pricing](https://devin.ai/pricing)) | Free $0; Pro $20/mo; Max $200/mo | Teams $80/mo shared on-demand credits up to 100 members; Enterprise custom | Pro allowance refreshes daily + weekly; Max weekly; Teams shared credits; 2 concurrent Free-mode sessions on Pro, 4 on Max; purchase extra usage at API pricing; cost controls with 3 usage tiers (Teams/Enterprise) |
| **Replit** ([replit.com/pricing](https://replit.com/pricing); [billing](https://docs.replit.com/category/billing); [AI billing](https://docs.replit.com/billing/ai-billing)) | Core $20/mo ($18 annual, $20 toward stronger models); Pro $100/mo ($90 annual, $100 toward strongest models); higher Pro credit tiers $215 / $425 / $825 / $2,000 per month | Core up to 5 collaborators; Pro up to 15; Enterprise custom | Monthly credits cover platform use; **top-ups** beyond allowance; Core/Pro invoice threshold starts at **$50, can grow to $250**; user budgets/usage limits/hard caps; Free/Power/Max modes; **effort-based pricing** per checkpoint; **confirmation before a paid action starts**; Pro supports **10 parallel Agent tasks** |
| **Google AI** ([one.google.com/about/plans](https://one.google.com/about/plans); [AI plans](https://one.google.com/about/ai-premium)) | AI Plus €9.99/mo; AI Pro €21.99/mo; AI Ultra **5×** and **20×** tiers (EUR price not rendered in our fetch) | Workspace add-on / business | 5-hour refresh until weekly limit; AI credits/top-ups; Antigravity manages multiple coding agents; Ultra higher limits + third-party agents (pilot) |
| **Cursor pricing docs (page now titled "Grok Build")** ([cursor.com/docs/account/pricing](https://cursor.com/docs/account/pricing)) | Free; Plus; Premium (4× Plus); Super (15× Plus); Ultra (50× Plus); legacy Hobby/Start/Pro/Pro+/Ultra honored | Teams (Premium/Super/Ultra seats); Enterprise pooled | Included models share **one weekly pool**; different models draw at different rates; **Fast mode and effort levels**; third-party models at API list price from prepaid credit (Premium+); top-ups + optional Auto Top-up + **monthly additional usage cap**; requests never downgraded; legacy Max Mode bills API rate **+20%** |

**Also from Claude's page (API rates, per million tokens):** Fable 5.2 $8 in / $40 out; Opus 5.5 $4 / $20; Sonnet 5.5 $2 / $10; Haiku 5.5 $0.10 / $0.50; fast mode 2× standard. Claude Code docs report enterprise averages of **~$13 per developer per active day** and **$150–250 per developer per month**, with **90% below $30/active day**. ([Claude Code costs](https://code.claude.com/docs/en/costs))

### 3.2 Patterns across plans (Evidence) and what it means for ANVIL (Hypothesis/recommendation)

**Observed patterns (Evidence, vendor pages):**
1. **Subscription + included pool + windows.** Every major product has a base fee and a metered allowance; windows are 5-hour + weekly (Claude, Google), weekly pool (Grok Build), monthly credits (Copilot, Replit, Devin, Claude Code).
2. **Boost = speed/effort/parallelism/credits, with a multiplier.** Claude fast mode = 2× price; Copilot Fusion High/Max consumes extra AI credits; Replit Power/Max with effort-based pricing; Devin daily/weekly quotas and concurrent sessions; Grok Build Fast mode + effort; xQc's swarms scale tokens roughly linearly with agents; Anthropic multi-agent ≈15× chat tokens; Claude Code agent teams ≈7×.
3. **Overage is opt-in/tunable, usually with caps and alerts.** Copilot: optional dollar budget + 75/90/100% alerts. Claude: usage credits toggle + monthly spend cap (or unlimited) + auto-reload. Replit: budgets/hard caps. Replit explicitly confirms before a paid action starts. Claude's credits expire after 12 months and are non-refundable (from Dec 7, 2026 policy).
4. **Concurrency is the premium lever.** Devin: 2 vs 4 concurrent Free-mode sessions; Replit Pro: 10 parallel Agent tasks; Codex: "many agents in parallel."

**What users understand vs resent (Evidence + Hypothesis):**
- **Understand:** a monthly allowance in dollars/credits, what one action will cost as a range, what is left, what happens at the cap, and a cheaper option. Replit's confirmation-before-paid-action and Copilot's percentage alerts are good precedents.
- **Resent (evidence-backed in adjacent literature; AI-specific survey evidence is thin):** surprise overage, auto-reload defaults, non-refundable/expiring credits, hidden consumption, hard-to-cancel. Evidence: price-fairness perceptions depend on transparency/procedures ([Xia, Monroe & Cox, 2004](https://doi.org/10.1509/jmkg.68.4.1.42733)); obstruction/hard-to-cancel is a dark-pattern category ([Mathur et al., 2019](https://doi.org/10.1145/3359183)); xQc's overspend quote shows even a motivated power user feels out of control; METR shows perceived productivity diverges from actual.
- **Hypothesis (monitor):** users will tolerate metered pricing more when the estimate is pre-action, the cap is a hard stop, boost purchases are explicit, unused credits do not vanish, and monthly statements show **verified wins per dollar**.

### 3.3 Recommended cap/confirmation policy for ANV-39 (response to D5; defaults are hypotheses to test)

1. **Default stop, not bill.** Keep 80% soft warning, 95% confirmation for any non-trivial task, 100% server-side hard cap. Fail closed if metering fails (already in spec §11.8).
2. **Confirm at >$5 or >20% of remaining** (spec §11.5) — sensible. Add a **second confirmation at >$25 or >50% of remaining**, and require the cheapest safe alternative to be shown first.
3. **No auto-reload default.** If auto-reload is offered, require per-plan opt-in, a monthly cap, and a notification for every reload. (Contrast: Claude's auto-reload is opt-in on web; still a resentment risk.)
4. **Cooling-off on cap increases.** Raising a hard cap or enabling overage should not be instantaneous in the same impulse; use a short delay (e.g., 10 minutes) or next-session confirmation. *Hypothesis* — test in EXP-07; do not block emergency approvals without an explicit user override.
5. **Credits:** no expiry within at least 12 months; no non-refundable bundles; unused credits visible and portable; never silently burn credits on background retries.
6. **Boosts:** every boost shows (a) total p50–p90 cost including retries/tool calls, (b) remaining plan and cap after the boost, (c) what verified outcome is expected, (d) cheaper option. Never auto-escalate tier. Never say "you won/earned" for a paid boost. No countdown/scarcity.
7. **Metering honesty:** show estimate vs actual; if off by >30%, give a one-line reason (spec already requires this). Report **cost per verified outcome** monthly; avoid fixed "$0.04/min" promises unless measured — label as typical range with timestamp.
8. **Concurrency caps by plan/tier.** Calm 1–2, Hyper 4, Turbo 8 (spec) are plausible *starting hypotheses*; enforce server-side worker caps and require measured cost-per-outcome before publishing burn rates. A vendor's "128 sub-agents" setting is not a model to copy.


### 3.4 Turbo default: opt-in, not opt-out (explicit recommendation; evidence-informed, test in EXP-06/EXP-08)

**Recommendation: Turbo (and Hyper) must be opt-in. New users default to Calm; Turbo is never auto-selected or auto-persisted across sessions.**

- **Why opt-in:** Turbo as specified (8 workers, frontier + critic, speculative tools) implies roughly 7–15× token scaling versus a single-agent session (Anthropic ~15× multi-agent; Claude Code ~7× agent teams), and most Turbo tasks will cross the >$5 confirmation line. xQc's public overspend ("I CANT STOP") is a live example of how quickly parallel swarms feel normative. Defaults are powerful: the Finnish deposit-limit RCT showed optional prompts alone did not reduce net loss (Ivanova et al., 2019), so the system must choose the safe default, not rely on the user to resist escalation.
- **Persistence:** remember a tier only within the current session; a cross-session "remember Turbo" setting requires explicit opt-in after a confirmed paid use. Never auto-escalate a running task from Calm/Hyper to Turbo.
- **Auto-downgrade / stop:** at 90% of soft cap, Turbo→Hyper; at 100% hard cap, pause all tiers; if metering fails, fail closed (as ANV-39 §11.8 already specifies).
- **If opt-out were ever proposed** (Turbo on for everyone unless turned off): reject it. It combines high burn, surprise-bill risk, and the "always accelerating" pressure that the xQc evidence warns against. If a plan later includes a bundled Turbo allowance, still require explicit confirmation before each Turbo batch above the standard confirmation threshold.
- **Test:** EXP-06 (transparent boost flow) and EXP-08 (parallelism cost-per-outcome) should compare acceptance, verified outcomes per dollar, and regret between opt-in Calm default and explicit Turbo selection. Never test an arm without a hard cap.

---

## 4. Slot 4 — Progress + coaching: time-to-first-win, streaks, honest celebration

### 4.1 Time-to-first-win and progress (Evidence + Hypothesis)

- **Direct evidence for contractor "time to first verified win" is absent** — treat the target (<48 h in ANV-39 §16.2) as a hypothesis. What is evidenced: progress in meaningful work and small wins drive motivation and engagement (Amabile & Kramer, 2011); goal proximity accelerates effort (Kivetz et al., 2006); immediate visible feedback loops powered xQc's continued iteration (press reports).
- **Instrumentation:** define first win as a `WinEvent` with source reference (invoice paid, booking confirmed, review published) — not a login, message sent, draft, or token burn. Measure time from first session start to first `WinEvent` (median and p75; use survival analysis to handle censoring).
- **Progress presentation:** show verified progress toward a user-chosen 30-day goal; when nothing is verified, show "in progress" honestly rather than inflating the meter. ANV-39 §8 and §13 already do this.

### 4.2 Streaks and retention (Evidence)

- **Positive evidence:** the 60,000-student RCT found streak highlighting and personalized positive reminders increased use and streak highlighting improved math achievement vs control ([IDB, 2024](https://doi.org/10.18235/0012912)). Duolingo's personalized reminder bandit gave +0.5% total DAU and +2% new-user retention over a strong baseline ([KDD 2020](https://doi.org/10.1145/3394486.3403351)). Habit formation has a median ~66 days and one missed day did not derail it ([Lally et al., 2010](https://doi.org/10.1002/ejsp.674)).
- **Risks:** gamification misuse/distraction ([Hadi Mogavi et al., 2022](https://doi.org/10.1145/3491140.3528274)); habit-app dependency ([Renfree et al., 2016](https://doi.org/10.1145/2851581.2892495)); tangible rewards can crowd out intrinsic motivation ([Deci et al., 1999](https://doi.org/10.1037/0033-2909.125.6.627)).
- **Design recommendation:** if ANVIL uses streaks at all, tie them to *verified actions the user already values* (e.g., "3 days of invoices cleared"), allow repair/grace without payment, never loss-frame ("don't lose your streak!"), and never charge to restore. Keep streaks secondary to verified business outcomes.

### 4.3 Coaching and praise: what to say (Evidence)

- **Specific, process/effort praise, not trait praise.** Mueller & Dweck (1998): effort praise beat intelligence praise after failure. Brummelman et al. (2017): inflated praise predicted lower self-esteem; noninflated praise did not. So: "You closed your first invoice after two retries — the Fortnox connection fix worked" is better than "You're a genius" or "You're crushing it!" (already in ANV-39's copy bank as "Not allowed" — correct).
- **Feedback should be task-focused and actionable.** Kluger & DeNisi (1996): >1/3 of feedback interventions reduced performance; attention to task level matters. Pair each celebration with one honest, useful next step (ANV-39 §13.6 already does this).
- **Avoid interrupting flow.** Interruptions raise stress and time pressure even when tasks finish faster (Mark et al., 2008). Max one full celebration per session (spec §13.3) is good; batch the rest.
- **Honesty over sycophancy.** The user brief asks for "unbelievably sycophantic" coaching; the evidence-compatible version is **warm, specific, effort-praising coaching that never asserts false facts**. Sycophancy that inflates a number will be caught by the next verified win or invoice and erode trust. METR's 40-point perception gap is the cautionary tale: making users *feel* 20% faster while they are 19% slower is exactly the failure mode to avoid.

### 4.4 Honesty about the "the more they use it, the more successful they are" claim

This is a **hypothesis (E7)**. It cannot be claimed in product copy before controlled evidence. Track verified jobs, revenue recovered, invoice days-sales-outstanding, and time-to-first-win; report measured lift with confidence intervals; publish negative results internally. Do not use time-in-app, sessions, prompts sent, or tokens as a proxy for success.

---

## 5. Slot 5 — Opt-in reengagement, quiet hours, frequency caps and experiments

### 5.1 Opt-in reengagement (Evidence)

- **Legal baseline (US):** marketing calls/texts using an autodialer require **prior express written consent**; telephone solicitations are restricted to **8 a.m.–9 p.m. local time**; do-not-call and opt-out rules apply. ([47 CFR §64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200)) In the EU/Nordics, ePrivacy/GDPR and local marketing law require prior consent for electronic marketing. ANV-39's default quiet hours **21:00–08:00** are stricter than the US floor, and its double opt-in + STOP/HELP handling are appropriate.
- **What evidence supports:** personalized, permissioned reminders can produce modest retention gains (Duolingo bandit: +0.5% DAU, +2% new-user retention) and positive-reinforcement reminders increased platform use in a large RCT ([IDB, 2024](https://doi.org/10.18235/0012912)). Messages should be few, specific, and tied to a real event or next useful step.
- **What is hypothesis:** specific frequency caps (1/day, 4/week), quiet-hours 21:00–08:00 reducing STOP rate, and "win SMS increases wins" all need testing. Batching/quiet-by-default is supported by interruption-cost evidence (Mark et al., 2008).
- **Do not ship:** buying/importing numbers; pre-checked consent; marketing mixed into transactional messages; SMS after STOP (even a confirmation must be a single compliant message); time-zone guessing; sending at night; loss-framed nudges ("your streak will die", "someone else will take this lead"); clickbait win claims; sending unverified "wins."

### 5.2 Experiment design: 20% lift, time-to-first-win, jobs completed, cost per outcome, overspend

**Core definitions (recommended for ANV-39 §16):**
- **Verified job completed (primary):** a `WinEvent` (invoice paid, booking confirmed, review published) with source reference, deduplicated by event ID, counted per active contractor per week. Exclude logins, messages, drafts, estimates sent, tokens, sessions.
- **Time to first verified win:** hours from first session to first verified `WinEvent`; report median and p75, survival curves, and censoring.
- **20% lift hypothesis:** H1: relative lift of verified jobs per active contractor per week ≥20% vs control. Pre-register metric, analysis, and stopping rule. Report point estimate + 95% CI; do not claim "20% lift" unless the CI lower bound is ≥20% (or clearly state "observed +X%, CI …"). METR's perception gap makes self-report unsuitable as a primary endpoint.
- **Cost per verified outcome (CPO):** (inference + infrastructure + messaging + support + payment fees) / verified jobs completed, by cohort, tier and channel; report marginal CPO and cost per first win.
- **Overspend metrics:** % users reaching 95% / 100% cap; top-up/boost purchase rate; p90/p99 monthly spend; % whose spend exceeds plan allowance; surprise-bill complaints/refunds; support tickets about billing; time-to-cancel; self-reported regret ("I spent more than I intended"); involuntary churn. Guardrail target: **zero** unresolvable overspend incidents and **zero** charges without explicit consent.

**Power / sample size.** Two-arm, 80% power, two-sided α=0.05, 20% relative lift in a binary outcome (per arm; double for 90% power; inflate for clustering/attrition):

| Baseline → treated | n per arm | Baseline → treated | n per arm |
|---|---:|---|---:|
| 5% → 6% | 8,158 | 30% → 36% | 963 |
| 10% → 12% | 3,841 | 40% → 48% | 604 |
| 15% → 18% | 2,402 | 50% → 60% | 388 |
| 20% → 24% | 1,683 | 60% → 72% | 244 |
| 25% → 30% | 1,251 | 70% → 84% | 141 |

For a continuous outcome (e.g., days to first win, log-transformed): approximate n/arm ≈ 2(zα/2+zβ)²·CV²/relative-effect². At 20% lift: CV 0.5 → ~99/arm; CV 1.0 → ~393/arm; CV 1.5 → ~883/arm; CV 2.0 → ~1,570/arm; CV 3.0 → ~3,532/arm. For a 20% target with a superiority margin over 20% (e.g., true lift 30% vs a 20% threshold), sample sizes rise (roughly 136–569/arm depending on baseline) — budget for replication rather than one underpowered launch.

**Recommended experiment portfolio (built on ANV-39 EXP-01..05):**

| ID | Hypothesis | Arms / design | Primary metric | Guardrails / stop rules |
|---|---|---|---|---|
| **EXP-01** (existing) | Voice-first onboarding reaches first verified insight/win faster than text-first | 50/50 by device cohort, pre-registered | Time to first verified insight; time to first verified win | Drop-off, consent rate; stop if consent falls >20% or overspend incidents >0 |
| **EXP-02** (existing) | 30-day verified goal + meter increases verified jobs ≥20% | Holdout vs goal-on; stratify by baseline activity; run ≥4 weeks or until powered | Verified jobs completed/week | Overspend incidents, opt-out >2%; stop if overspend >0 or opt-out >2%. Analyze both superiority (lift >0) and ≥20% target; don't claim before CI lower bound ≥20% |
| **EXP-03** (existing) | Verified-only celebration improves D14 retention vs generic/no celebration | 3 arms: none, generic praise, verified-specific celebration; add trust/honesty self-report | D7/D14 retention; verified jobs | Fabricated-win reports (target 0), felt pressure, unsubscribe; stop if fabricated-win reports >0 |
| **EXP-04** (existing) | Pre-action cost ranges reduce surprise-bill complaints without reducing Turbo use | 50/50; include estimate vs actual display | Complaint rate; Turbo minutes; verified jobs per $ | Task completion drop >10%; overspend incidents; do not hide cost in either arm |
| **EXP-05** (existing) | Quiet-hours default reduces STOP without reducing wins | Prefer randomized switchback by timezone/cohort, not only before/after | STOP rate; verified wins; response time | Time-to-response >24 h for P1; complaints |
| **EXP-06 (new)** | Transparent boost flow (total range + cheaper option + confirmation + hard cap) improves net verified outcomes per dollar and reduces regret vs standard boost | 50/50 within eligible users; both arms have server-side hard cap; never test "no cap" | Verified outcomes per $; boost conversion; regret | Overspend incidents (zero), complaint/refund rate, completion drop |
| **EXP-07 (new)** | Default hard-cap level (e.g., allowance vs allowance+small buffer) changes completion vs overspend | Do **not** randomize absence of cap; compare safe cap levels (e.g., 100% vs 120% allowance) with user-visible controls; require ethics review | Verified jobs completed/$; cap-hit rate; overspend/regret | Zero surprise charges; no charge without confirmation; stop on any billing complaint spike |
| **EXP-08 (new)** | Parallelism pays for itself: 1 vs 3 vs 8 workers on the same task class at the same price | Within-user or stratified randomized; measure duplicate work and rework | Verified outcomes per dollar; time-to-win; error/rework rate | Cost per outcome worse than Calm; quality failures; cap overruns |
| **EXP-09 (new)** | Opt-in SMS re-engagement (double opt-in, default quiet hours, verified-win only) improves verified outcomes without raising STOP | Offer opt-in vs in-app only; never enroll without consent; randomize eligible consenters on cadence (e.g., 1/day vs 1/week) | Opt-in rate; verified wins; STOP rate; complaints | STOP >2% of SMS recipients/month; complaints; stop immediately on any compliance concern |
| **EXP-10 (new)** | Progress/coaching tone: specific effort/process praise vs generic enthusiastic praise vs neutral progress | 3 arms, same verified events; pre-register | Verified jobs/week; trust/honesty; retention | Perceived manipulation/pressure; fabricated-win reports; feedback-annoyance/unsubscribe |

**Sequential testing / integrity:** no peeking without an alpha-spending plan; pre-register primary metric, hypotheses, exclusions and stop rules; report confidence intervals and negative results internally; intent-to-treat; account for weekly cycles (minimum 2–4 weeks); cluster by contractor; consider CUPED/stratification to reduce variance.

**Ethics:** never randomize away server-side hard caps, consent, quiet hours or STOP; never test dark patterns (fake scarcity/urgency, loss-framed streaks, hidden cost) as "growth experiments"; do not target users showing financial distress; give both arms the same safety controls; review every experiment against ANV-39 §16.5 before launch.

---

## 6. Direct review of ANV-39 interaction spec v0.1 (evidence mapper)

**Overall:** the spec's honesty adaptation (§0.3–0.4, §13) is strongly evidence-aligned. Recommended edits when incorporating E6:

1. **§1.3 / §16.3 EXP-02 — 20% lift:** keep as hypothesis; define primary endpoint as verified revenue-moving jobs (not any action) and require CI lower bound ≥20% before copy claims. Add power/sample-size table above; note METR's 40-point perception gap as the reason self-report is not primary.
2. **§11.2 — Calm/Hyper/Turbo burn rates and parallelism:** mark `$0.02–0.06/min`, `$0.10–0.30/min`, `$0.40–1.20/min` as **hypotheses** until measured on ANVIL's stack. Cite Anthropic's ~15× multi-agent tokens and Claude Code's ~7× agent-team tokens; enforce server-side worker caps and include retries/tool calls in estimates. Do not market fixed $/min.
3. **§11.4–11.5 — caps:** validate default stop / opt-in overage / server-side hard cap; add no-auto-reload default and cooling-off for raising caps. Cite the Finnish RCT showing voluntary deposit-limit prompts alone did not reduce net loss — defaults and enforcement matter, not prompts. Keep >$5 or >20% confirmation; add second confirmation at >$25 or >50% remaining.
4. **§11.7 / §13.1 — celebration:** add explicit evidence note: specific effort/process praise, not trait praise; no "genius"/"crushing it" (already blocked); avoid interrupting flow; pair with next useful step. "Verified-only celebration improves retention" (E8) remains a hypothesis until EXP-03.
5. **§12 — SMS:** double opt-in, STOP, 21:00–08:00 default quiet hours are supported (stricter than TCPA 8–21). Add: no marketing in transactional stream; every message includes opt-out where required; measure wins per message and STOP, not just sends. Frequency caps are hypotheses to test in EXP-09.
6. **§16.3 — experiments:** EXP-05 before/after is weak; prefer randomized switchback/timezone cohort. Add EXP-06 (transparent boost), EXP-07 (safe default cap levels), EXP-08 (parallelism cost-per-outcome), EXP-09 (opt-in SMS cadence). Add power estimates and sequential-testing rules; pre-register stop rules. E8 and E9 are hypotheses — label them as such in the ledger.
7. **§20 evidence ledger — E6:** mark E6 as delivered with the five slots below; keep vendor pages Medium confidence due to date/currency; keep E7/E8/E9 as Hypothesis.
   - **E6a xQc / continuous prompting:** Verified behaviorally (press & vendor blog, Medium/Low); transfers: voice capture, parallel workstreams, fast test loops, user vocabulary; does not transfer: unlimited budget, 128 agents, rage prompting, deleting work.
   - **E6b Casino/reward mechanics:** Verified (peer-reviewed, High): LDWs, near misses, loot boxes, gambling disorder, dark patterns; safe to borrow: verified progress, small wins, streaks with repair, personalized reminders.
   - **E6c AI plans + boosts:** Verified (vendor pages, Medium, fetched Dec 20, 2026): subscription + included pool + windows + multipliers + overage/credits + caps; recommend default-stop, no auto-reload, credit expiry/refund limits, confirmation thresholds.
   - **E6d Progress + coaching:** Verified (peer-reviewed + RCT, Medium–High; contractor generalization untested): time-to-first-win target is a hypothesis; actions/effort praise; feedback can backfire; verify wins.
   - **E6e Opt-in + experiments:** Verified legal baseline (TCPA; Medium–High); Duolingo bandit modest uplift (Medium); frequency caps and 20% lift are hypotheses to test with the experiments above.
8. **§0.4 "dopamine slot machine" language:** keep out of user-facing copy. Explain internally that the evidence is against casino-style mechanics, not a license to build them.

---

## 7. Explicit "do not ship" list (cannot be ethically shipped)

- Losses disguised as wins, "you won/earned" framing on net-negative spend or on a paid boost, near-miss animations/sounds, win-style celebration on non-verified events.
- Paid random rewards, loot boxes, spins, gacha, random discounts tied to spend, or "pity timers" that exploit the gambler's fallacy.
- Loss-framed streaks ("don't break your streak"), pay-to-restore streaks, countdown timers on spend/opportunity, fake scarcity, fake social proof, fabricated or unverified dollar wins.
- Auto-reload default, hidden overage, non-refundable expiring credits, hard-to-cancel subscriptions, obstruction dark patterns, negative-option tricks.
- "Just one more boost" prompts, escalating temp/parallel workers to stimulate spend, targeting users in financial distress, charging for background retries the user did not authorize.
- Buying/importing phone numbers; pre-checked or bundled consent; marketing texts outside consent scope; texts during quiet hours; ignoring STOP.
- "The more you use it, the smarter/successful you are" claims before controlled evidence; any 20% lift claim before confidence-interval support.

---

## 8. Evidence vs hypothesis register

| Claim | Status | Source |
|---|---|---|
| xQc used voice-first prompting, parallel Claude/Codex swarms, overspent, deleted a failed build | **Evidence** (press/vendor; Medium/Low) | Dexerto Dec 11; MindStudio Dec 15; Economic Times Dec 14, 2026 |
| Multi-agent systems use ~15× chat tokens; agent teams ~7× standard sessions | **Evidence** (vendor engineering; Medium) | Anthropic multi-agent post; Claude Code costs docs |
| Developers can be slower with AI while believing they are faster (19% slower vs 20% perceived faster) | **Evidence** (RCT; High, early-2025 setting) | METR 2025; METR Feb 2026; METR May 2026 |
| LdWs/near-misses/loot boxes create harm risk; gambling disorder criteria include chasing losses/tolerance | **Evidence** (peer-reviewed/clinical; High) | Dixon 2010; Myles 2023; Salaghe 2023; Clark 2009; Garea 2021; APA |
| Streak highlighting + personalized positive reminders improved use and math achievement (n=60k) | **Evidence** (RCT; High in that setting) | IDB 2024 |
| Duolingo notification bandit +0.5% DAU/+2% new-user retention over strong baseline | **Evidence** (KDD paper; Medium–High) | Yancey & Settles 2020 |
| Extrinsic rewards can undermine free-choice intrinsic motivation; inflated/ability praise can backfire; feedback can hurt >1/3 of the time | **Evidence** (meta-analyses/studies; High) | Deci 1999; Brummelman 2017; Mueller & Dweck 1998; Kluger & DeNisi 1996 |
| Habit formation median ~66 days; one missed day did not derail | **Evidence** (field study; Medium) | Lally 2010 |
| Voluntary deposit-limit prompt alone did not reduce net loss | **Evidence** (RCT n=4,328; High) | Ivanova 2019 |
| Current AI plan/boost structures and prices | **Evidence** (vendor pages fetched Dec 20, 2026; Medium; date/currency-bound) | Claude, ChatGPT/Codex, Copilot, Devin, Replit, Google AI, Cursor/Grok Build |
| ANVIL can produce ≥20% lift in verified jobs | **Hypothesis (E7)** | Experiment EXP-02 (power table above) |
| Verified-only celebration improves retention vs generic celebration | **Hypothesis (E8)** | EXP-03 |
| Pre-action cost ranges reduce surprise-bill complaints | **Hypothesis (E9)** | EXP-04 / EXP-06 |
| Voice-first + concurrent queue reduces time-to-first-win without overspend | **Hypothesis** | EXP-01 / EXP-08 |
| Frequency caps (1/day, 4/week) and 21:00–08:00 quiet hours reduce STOP without reducing wins | **Hypothesis** | EXP-05 / EXP-09 |
| Contractors will tolerate metered boosts if shown estimate, cap, cheaper option and verified outcomes/$ | **Hypothesis** | EXP-06; measure trust/regret |
| Streaks/leagues transfer from Duolingo/education to contractor work | **Hypothesis** | Test carefully; watch misuse/dependency |

---

## 9. Limitations and open questions

- **xQc sources** are press and a vendor blog; clips are social-media posts embedded by Dexerto; we did not independently verify every clip. That is sufficient for behavioral examples, not causal claims.
- **Pricing pages change frequently** and our fetch displayed USD for some products and EUR for others based on region; prices/tiers for ChatGPT and Google Ultra should be re-verified in the billing region before finance locks numbers. Vendor pages are Medium confidence.
- **AI productivity evidence is conflicting** and setting-dependent; METR's own updates note selection effects and unreliable time measurement when agents run concurrently. The 20% lift target is a product hypothesis, not a literature finding.
- **No direct contractor-specific studies** were found for streaks, coaching, time-to-first-win, or SMS cadence; all recommendations transfer from education, consumer apps and gambling research and need pilot validation.
- **AI plan "understanding vs resentment" survey evidence is thin**; recommendations rely on price-fairness/dark-pattern literature, vendor terms and behavioral observation. Add trust/regret items to every experiment.
- **Regulatory notes are not legal advice**; counsel should confirm SMS consent, retention and credit-expiry/refund disclosures for launch countries.

---

## 10. Sources (all accessed 2026-12-20)

**Confidence grading used throughout:** peer-reviewed studies/meta-analyses and official legal/clinical sources = **High** where directly on point, **Medium** when transferring from another domain (gambling/education/OSS developers to contractors); official vendor pricing/engineering pages = **Medium** (authoritative for the vendor's own plans/claims, date- and region-bound, not independent); press reports with embedded clips = **Medium** (behavioral signal, secondhand quotes); vendor blogs and Wikipedia = **Low–Medium** (orientation only, primary citations checked where possible). Specific claims are graded in §8.


**xQc / prompting**
1. Dexerto — "xQc is building a Roblox game with Claude and his AI workers already 'took a break' to play it" (Dec 11, 2026): https://www.dexerto.com/twitch/xqc-is-building-a-roblox-game-with-claude-and-his-ai-workers-already-took-a-break-to-play-it-3436077/
2. MindStudio — "How XQC Is Building Games With AI Without Writing Code" (Dec 15, 2026; vendor blog): https://www.mindstudio.ai/blog/xqc-ai-vibe-coding-streamer
3. Economic Times — "xQc tried to build a Snowboarding game solely relying on AI Swarms then ended up deleting it after a live test" (Dec 14, 2026): https://economictimes.indiatimes.com/world/us/watch-xqc-tried-to-build-a-snowboarding-game-solely-relying-on-ai-swarms-then-ended-up-deleting-it-after-a-live-test-heres-what-we-know/articleshow/136721936.cms
4. Dexerto — "Roblox faces backlash over AI tool that lets players create games with text prompts" (Dec 9, 2026): https://www.dexerto.com/roblox/roblox-faces-backlash-over-ai-tool-that-lets-players-create-games-with-text-prompts-3435204/

**Parallel coding / productivity**
5. Anthropic — "How we built our multi-agent research system" (Jun 13, 2025): https://www.anthropic.com/engineering/multi-agent-research-system
6. Claude Code docs — "Manage costs effectively": https://code.claude.com/docs/en/costs
7. METR — "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity" (Jul 10, 2025): https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
8. METR — "We are Changing our Developer Productivity Experiment Design" (Feb 24, 2026): https://metr.org/blog/2026-02-24-uplift-update/
9. METR — "Measuring the Self-Reported Impact of Early-2026 AI on Technical Worker Productivity" (May 11, 2026): https://metr.org/blog/2026-05-11-ai-usage-survey/

**Games / productivity / coaching**
10. IDB — "Streaking to Success: The Effects of Highlighting Streaks on Student Effort and Achievement" (2024): https://doi.org/10.18235/0012912
11. Yancey & Settles — "A Sleeping, Recovering Bandit Algorithm for Optimizing Recurring Notifications" (KDD 2020): https://doi.org/10.1145/3394486.3403351
12. Hamari, Koivisto & Sarsa — "Does Gamification Work? A Literature Review of Empirical Studies on Gamification" (HICSS 2014): https://doi.org/10.1109/hicss.2014.377
13. Lally et al. — "How are habits formed: Modelling habit formation in the real world" (2010): https://doi.org/10.1002/ejsp.674
14. Amabile & Kramer — "The Power of Small Wins" (HBR, May 2011): https://hbr.org/2011/05/the-power-of-small-wins
15. Kivetz, Urminsky & Zheng — "The Goal-Gradient Hypothesis Resurrected" (2006): https://doi.org/10.1509/jmkr.43.1.39
16. Deci, Koestner & Ryan — "A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation" (1999): https://doi.org/10.1037/0033-2909.125.6.627
17. Mueller & Dweck — "Praise for intelligence can undermine children's motivation and performance" (1998): https://doi.org/10.1037/0022-3514.75.1.33
18. Brummelman et al. — "When Parents' Praise Inflates, Children's Self-Esteem Deflates" (2017): https://doi.org/10.1111/cdev.12936
19. Kluger & DeNisi — "The effects of feedback interventions on performance: A historical review, a meta-analysis, and a preliminary feedback intervention theory" (1996): https://doi.org/10.1037/0033-2909.119.2.254
20. Mark, Gudith & Klocke — "The cost of interrupted work: more speed and stress" (CHI 2008): https://doi.org/10.1145/1357054.1357072
21. Hadi Mogavi et al. — "When Gamification Spoils Your Learning: A Qualitative Case Study of Gamification Misuse in a Language-Learning App" (2022): https://doi.org/10.1145/3491140.3528274
22. Renfree et al. — "Don't Kick the Habit: The Role of Dependency in Habit Formation Apps" (CHI EA 2016): https://doi.org/10.1145/2851581.2892495
23. Xu et al. — "The Effects of mHealth-Based Gamification Interventions on Participation in Physical Activity: Systematic Review" (2022): https://doi.org/10.2196/27794
24. Wikipedia — Duolingo: https://en.wikipedia.org/wiki/Duolingo ; Wordle: https://en.wikipedia.org/wiki/Wordle
25. Forest — official site: https://www.forestapp.cc/

**Casino / harm / dark patterns**
26. Dixon et al. — "Losses disguised as wins in modern multi-line video slot machines" (2010): https://doi.org/10.1111/j.1360-0443.2010.03050.x
27. Myles et al. — "'Losses disguised as wins' in electronic gambling machines contribute to win overestimation in a large online sample" (2023): https://doi.org/10.1016/j.abrep.2023.100500
28. Salaghe et al. — "Behavioral Responses to Losses Disguised as Wins: A Field Study of Slot Machine Players" (2023): https://doi.org/10.1007/s10899-022-10184-w
29. Clark et al. — "Gambling Near-Misses Enhance Motivation to Gamble and Recruit Win-Related Brain Circuitry" (Neuron 2009): https://doi.org/10.1016/j.neuron.2008.12.031
30. Barton et al. — "The Effect of Losses Disguised as Wins and Near Misses in Electronic Gaming Machines: A Systematic Review" (2017): https://doi.org/10.1007/s10899-017-9688-0
31. Garea et al. — "Meta-analysis of the relationship between problem gambling, excessive gaming and loot box spending" (2021): https://doi.org/10.1080/14459795.2021.1914705
32. Zendle & Cairns — "Video game loot boxes are psychologically akin to gambling" (Nature Human Behaviour, 2018): https://doi.org/10.1038/s41562-018-0360-1
33. American Psychiatric Association — "What is Gambling Disorder?": https://www.psychiatry.org/patients-families/gambling-disorder/what-is-gambling-disorder
34. Mathur et al. — "Dark Patterns at Scale: Findings from a Crawl of 11K Shopping Websites" (2019): https://doi.org/10.1145/3359183
35. Ivanova et al. — "Deposit Limit Prompt in Online Gambling for Reducing Gambling Intensity: A Randomized Controlled Trial" (2019): https://doi.org/10.3389/fpsyg.2019.00639
36. Xia, Monroe & Cox — "The Price is Unfair! A Conceptual Framework of Price Fairness Perceptions" (2004): https://doi.org/10.1509/jmkg.68.4.1.42733

**Pricing / metered plans (official pages fetched Dec 20, 2026)**
37. Claude pricing: https://claude.com/pricing ; usage limits: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work ; usage credits: https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans
38. ChatGPT pricing: https://chatgpt.com/pricing ; Codex: https://chatgpt.com/codex
39. GitHub Copilot plans: https://github.com/features/copilot/plans
40. Devin pricing: https://devin.ai/pricing
41. Replit pricing: https://replit.com/pricing ; billing: https://docs.replit.com/category/billing ; AI billing: https://docs.replit.com/billing/ai-billing
42. Google One / Google AI plans: https://one.google.com/about/plans ; https://one.google.com/about/ai-premium
43. Cursor pricing docs (currently titled Grok Build): https://cursor.com/docs/account/pricing

**Opt-in / SMS**
44. 47 CFR §64.1200 (TCPA rules): https://www.law.cornell.edu/cfr/text/47/64.1200

