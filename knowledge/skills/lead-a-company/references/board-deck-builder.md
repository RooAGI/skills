# Build a board deck

Build board decks that tell a story — not just show data. Every section has an owner, a narrative, and a "so what."

## Keywords
board deck, investor update, board meeting, board pack, investor relations, quarterly review, board presentation, fundraising deck, investor deck, board narrative, QBR, quarterly business review

## Quick Start

Ask for a board deck in natural language, naming cadence and stage:

> "Build a quarterly board deck — we're Series A."
> "Draft a fundraising board deck for a seed-stage company."

Provide available metrics. The builder fills gaps with explicit placeholders — never invents numbers.

## Deck Structure (Standard Order)

Every section follows: **Headline → Data → Narrative → Ask/Next**

### 1. Executive Summary (CEO)
**3 sentences. No more.**
- Sentence 1: State of the business (where we are)
- Sentence 2: Biggest thing that happened this period
- Sentence 3: Where we're going next quarter

*Bad:* "We had a good quarter with lots of progress across all areas."
*Good:* "We closed Q3 at $2.4M ARR (+22% QoQ), signed our largest enterprise contract, and enter Q4 with 14-month runway. The strategic shift to mid-market is working — ACV up 40% and sales cycle down 3 weeks. Q4 priority: close the $3M Series A and hit $2.8M ARR."

### 2. Key Metrics Dashboard (COO)
**6-8 metrics max. Use a table.**

| Metric | This Period | Last Period | Target | Status |
|--------|-------------|-------------|--------|--------|
| ARR | $2.4M | $1.97M | $2.3M | ✅ |
| MoM growth | 8.1% | 7.2% | 7.5% | ✅ |
| Burn multiple | 1.8x | 2.1x | <2x | ✅ |
| NRR | 112% | 108% | >110% | ✅ |
| CAC payback | 11 months | 14 months | <12 months | ✅ |
| Headcount | 24 | 21 | 25 | 🟡 |

Pick metrics the board actually tracks. Swap out anything they've said they don't care about.

### 3. Financial Update (CFO)
- P&L summary: Revenue, COGS, Gross margin, OpEx, Net burn
- Cash position and runway (months)
- Burn multiple trend (3-quarter view)
- Variance to plan (what was different and why)
- Forecast update for next quarter

**One sentence on each variance.** Boards hate "revenue was below target" with no explanation. Say why.

### 4. Revenue & Pipeline (CRO)
- ARR waterfall: starting → new → expansion → churn → ending
- NRR and logo churn rates
- Pipeline by stage (in $, not just count)
- Forecast: next quarter with confidence level
- Top 3 deals: name/amount/close date/risk

**The forecast must have a confidence level.** "We expect $2.8M" is weak. "High confidence $2.6M, upside to $2.9M if two late-stage deals close" is useful.

### 5. Product Update (CPO)
- Shipped this quarter: 3-5 bullets, user impact for each
- Shipping next quarter: 3-5 bullets with target dates
- PMF signal: NPS trend, DAU/MAU ratio, feature adoption
- One key learning from customer research

**No feature lists.** Only features with evidence of user impact.

### 6. Growth & Marketing (CMO)
- CAC by channel (table)
- Pipeline contribution by channel ($)
- Brand/awareness metrics relevant to stage (traffic, share of voice)
- What's working, what's being cut, what's being tested

### 7. Engineering & Technical (CTO)
- Delivery velocity trend (last 4 quarters)
- Tech debt ratio and plan
- Infrastructure: uptime, incidents, cost trend
- Security posture (one line, flag anything pending)

**Keep this short unless there's a material issue.** Boards don't need sprint details.

### 8. Team & People (CHRO)
- Headcount: actual vs plan
- Hiring: offers out, pipeline, time-to-fill trend
- Attrition: regrettable vs non-regrettable
- Engagement: last survey score, trend
- Key hires this quarter, key open roles

### 9. Risk & Security (CISO)
- Security posture: status of critical controls
- Compliance: certifications in progress, deadlines
- Incidents this quarter (if any): impact, resolution, prevention
- Top 3 risks and mitigation status

### 10. Strategic Outlook (CEO)
- Next quarter priorities: 3-5 items, ranked
- Key decisions needed from the board
- Asks: budget, introductions, advice, votes

**The "asks" slide is the most important.** Be specific. "We'd like 3 warm introductions to CFOs at Series B companies" beats "any help would be appreciated."

### 11. Appendix
- Detailed financial model
- Full pipeline data
- Cohort retention charts
- Customer case studies
- Detailed headcount breakdown

---

## Narrative Framework

Boards see 10+ decks per quarter. Yours needs a through-line.

**The 4-Act Structure:**
1. **Where we said we'd be** (last quarter's targets)
2. **Where we actually are** (honest assessment)
3. **Why the gap exists** (one cause per variance, not excuses)
4. **What we're doing about it** (specific, dated actions)

This works for good news AND bad news. It's credible because it acknowledges reality.

**Opening frame:** Start with the one thing that matters most — the board should know the key message by slide 3, not slide 30.

---

## Delivering Bad News

Never bury it. Boards find out eventually. Finding out late makes it worse.

**Framework:**
1. **State it plainly** — "We missed Q3 ARR target by $300K (12% gap)"
2. **Own the cause** — "Primary driver was longer-than-expected sales cycle in enterprise segment"
3. **Show you understand it** — "We analyzed 8 lost/stalled deals; the pattern is X"
4. **Present the fix** — "We've made 3 changes: [specific, dated changes]"
5. **Update the forecast** — "Revised Q4 target is $2.6M; here's the bottom-up build"

**What NOT to do:**
- Don't lead with good news to soften bad news — boards notice and distrust the framing
- Don't explain without owning — "market conditions" is not a cause, it's a context
- Don't present a fix without data behind it
- Don't show a revised forecast without showing your assumptions

---

## Common Board Deck Mistakes

| Mistake | Fix |
|---------|-----|
| Too many slides (>25) | Cut ruthlessly — if you can't explain it in the room, the slide is wrong |
| Metrics without targets | Every metric needs a target and a status |
| No narrative | Data without story forces boards to draw their own conclusions |
| Burying bad news | Lead with it, own it, fix it |
| Vague asks | Specific, actionable, person-assigned asks only |
| No variance explanation | Every gap from target needs one-sentence cause |
| Stale appendix | Appendix is only useful if it's current |
| Designing for the reader, not the room | Decks are presented — they must work spoken aloud |

---

## Cadence Notes

**Quarterly (standard):** Full deck, all sections, 20-30 slides. Sent 48 hours in advance.
**Monthly (for early-stage):** Condensed — metrics dashboard, financials, pipeline, top risks. 8-12 slides.
**Fundraising:** Opens with market/vision, closes with ask. See `references/deck-frameworks.md` for Sequoia format.

## References
- `references/deck-frameworks.md` — SaaS board pack format, Sequoia structure, investor tailoring
- `templates/board-deck-template.md` — fill-in template for complete board decks

## From references/deck-frameworks.md

## The SaaS Board Pack (Christoph Janz / Point Nine Style)

Point Nine's board pack format became the de facto standard for early-stage SaaS. Core principle: **the numbers tell the story; the narrative explains the numbers.**

### Required Metrics (non-negotiable for SaaS boards)
- **ARR** (not MRR — boards think annually)
- **MoM / QoQ growth rate**
- **NRR (Net Revenue Retention)** — the single most important SaaS metric
- **Gross margin** — typically 60-80% SaaS; <60% is a flag
- **CAC payback period** — months to recover customer acquisition cost
- **Burn multiple** = net burn / net new ARR; <2x is good, >3x is a problem
- **Runway** — months at current burn

### Point Nine Benchmark Targets (Series A SaaS)
| Metric | Good | Great | Warning |
|--------|------|-------|---------|
| MoM growth | 10-15% | >20% | <7% |
| NRR | >110% | >130% | <100% |
| Gross margin | >65% | >75% | <60% |
| CAC payback | <18 months | <12 months | >24 months |
| Burn multiple | <2x | <1.5x | >3x |
| Logo churn | <10%/yr | <5%/yr | >15%/yr |

### SaaS ARR Waterfall (Christoph Janz Format)
Show this every quarter:
```
Starting ARR:        $1,970,000
+ New ARR:           +$480,000   (new logos)
+ Expansion ARR:     +$120,000   (upsells/cross-sells)
- Churned ARR:       -$90,000    (cancellations)
- Contraction ARR:   -$35,000    (downgrades)
= Ending ARR:        $2,445,000
```
NRR = (Ending - New) / Starting = ($1,965K) / ($1,970K) = 99.7% ← flag this

---

## Sequoia Board Deck Structure

Sequoia's canonical deck (used for both fundraising and board updates):

1. **Company Purpose** — one sentence, the existential "why"
2. **The Problem** — pain, size, who has it
3. **The Solution** — what you do, how it's different
4. **Why Now** — market timing, tailwinds, enabling factors
5. **Market Size** — TAM/SAM/SOM with methodology
6. **Business Model** — how you make money
7. **Traction** — proof it's working (growth, retention, logos)
8. **Team** — why you're the ones to win this
9. **Financials** — 3-year model, current metrics
10. **The Ask** — amount, use of funds, milestones to next round

**For ongoing board updates:** Swap 1-5 (context) for "State of the Business" and "Last Quarter vs Plan." Boards know the company — skip the pitch.

---

## Investor-Specific Tailoring

### What Different Investor Types Care About

**Early-stage VCs (Seed, A):**
- Growth rate above all else
- NRR — "does the product retain?"
- Founder-market fit narrative
- Milestone achievement vs last board meeting

**Growth-stage VCs (B, C):**
- Capital efficiency (burn multiple, CAC payback)
- GTM repeatability — can you hire 10 AEs and have it work?
- Market leadership signals
- Path to profitability (even if years away)

**Strategic investors:**
- Synergies with their portfolio/business
- Technology differentiation
- Partnership potential

**Angels:**
- Team above all
- Personal conviction in the thesis
- Exit scenarios

### Tailoring the Narrative
- If you're ahead of plan: "Here's why, and here's how we'll sustain it"
- If you're behind plan: "Here's why, here's what we've learned, here's the new plan"
- If the plan was wrong: "The assumption that was wrong, what we know now, updated thesis"

Never pretend the plan was right when it wasn't. Board members have memories and models.

---

## How to Present Bad News

Boards have seen everything. What loses credibility isn't bad results — it's bad framing.

### The Credibility Formula
1. **Lead with the headline** — "We missed ARR target by 18%"
2. **Quantify the gap** — absolute and percentage
3. **Diagnose the cause** (one primary, max two secondary)
4. **Show your work** — "We analyzed 12 churned/stalled deals and found..."
5. **Present the fix** — specific, dated, owned by a name
6. **Update the forecast** — bottom-up rebuild, not wishful thinking
7. **Flag the risk** — "If X doesn't close, here's the contingency"

### What "Showing Your Work" Looks Like
Bad: "Sales cycle was longer than expected."
Good: "Sales cycle stretched from 45 to 72 days. Root cause: new legal review requirement at enterprise accounts, triggered by our SOC 2 Type II gap. Fix: SOC 2 audit underway (target: Dec 15), and we've pre-built contract language to accelerate review. Impact: estimated 3 stalled deals ($420K ARR) unblock in Q4."

### Scenarios and How to Handle Each
| Scenario | Frame |
|----------|-------|
| Missed revenue target | Lead with it; diagnose cause; bottom-up revised forecast |
| Key customer churned | Announce it; explain why; show retention analysis of remaining accounts |
| Key exec left | Announce it; show succession/coverage plan; don't overpromise the replacement timeline |
| Burn accelerated | Show P&L detail; explain what drove it; adjust runway projection; plan to fix |
| Market headwinds | Acknowledge; show relative performance vs peers; pivot if needed |
| Fundraise delayed | Runway impact; bridge options; revised timeline |

---

## Appendix Data That Boards Actually Use

Boards use the appendix for due diligence, not during the meeting. Include:

**Financial:**
- Full P&L (monthly for last 4 quarters)
- Cash flow statement
- 3-year model with assumptions
- Unit economics by cohort

**Revenue:**
- Customer list by ARR (anonymized or full, per board agreement)
- Pipeline detail by deal
- Cohort analysis (NRR by cohort vintage)
- Churn analysis: when, why, segment

**Product:**
- Feature adoption rates
- NPS score distribution and trend
- DAU/MAU by segment

**Team:**
- Org chart
- Full headcount list with fully loaded costs
- Open reqs with priority ranking

**One rule:** If the appendix is more than 20 slides, you have too much. Boards won't read it.

---

## Quarterly vs Monthly Board Meetings

### Quarterly (Series A+)
- Full board pack, all sections
- 2 hours: 30 min pre-read, 90 min discussion
- Voting items at end
- Sent 48 hours before (72 hours preferred)
- Add 1-2 "deep dive" topics beyond standard update

### Monthly (Seed / High-Growth A)
- Metrics dashboard + financials + top risks only
- 45-60 minutes
- Informal tone, more conversational
- Sent 24 hours before
- Skip slides for items where nothing changed

### When to Increase Frequency
- Approaching 6-month runway
- Major strategic pivot
- Fundraise in progress
- Significant underperformance vs plan
- M&A discussions

---

## Meeting Logistics (Often Overlooked)

- **Pre-read requirement:** Board packs should be read before the meeting. If you're presenting slides, you're wasting time.
- **Discussion format:** "I'll be brief on X since you've read it. Want to spend time on Y?" — respect board members' time
- **One note-taker:** CEO's EA or COO; not the CEO (they need to be present)
- **Follow-up within 24 hours:** Action items, voting outcomes, next meeting date
- **Board portal vs email:** Use a board portal (Carta, Boardable, Notion) for version control and D&O protection

## From templates/board-deck-template.md

Fill in bracketed fields. Remove placeholders before sharing. Never invent numbers — use `[TBD]` if unknown.

---

## Slide 1: Executive Summary (CEO)

**[Company Name] — Q[X] [Year] Board Update**

> [One sentence: State of the business — where you are.]
> [One sentence: The most important thing that happened this quarter.]
> [One sentence: Where you're going next quarter and what determines success.]

---

## Slide 2: Key Metrics Dashboard (COO)

**Quarter at a Glance**

| Metric | Q[X] Actual | Q[X] Target | Q[X-1] Actual | Status |
|--------|-------------|-------------|---------------|--------|
| ARR | $[X]M | $[X]M | $[X]M | [✅/🟡/🔴] |
| QoQ Growth | [X]% | [X]% | [X]% | [✅/🟡/🔴] |
| NRR | [X]% | >[X]% | [X]% | [✅/🟡/🔴] |
| Gross Margin | [X]% | >[X]% | [X]% | [✅/🟡/🔴] |
| Burn Multiple | [X]x | <[X]x | [X]x | [✅/🟡/🔴] |
| Runway | [X] months | >[X] months | [X] months | [✅/🟡/🔴] |
| Headcount | [X] | [X] | [X] | [✅/🟡/🔴] |
| CAC Payback | [X] months | <[X] months | [X] months | [✅/🟡/🔴] |

---

## Slide 3: Financial Update (CFO)

**P&L Summary**

| | Q[X] | Q[X-1] | QoQ |
|--|------|--------|-----|
| Revenue | $[X]K | $[X]K | [+/-X]% |
| COGS | $[X]K | $[X]K | |
| Gross Profit | $[X]K | $[X]K | |
| Gross Margin | [X]% | [X]% | |
| OpEx | $[X]K | $[X]K | |
| Net Burn | $[X]K | $[X]K | |

**Cash & Runway**
- Cash on hand: $[X]M
- Monthly burn: $[X]K
- Runway: [X] months
- Burn multiple: [X]x (target: <2x)

**Variance to Plan**
- Revenue: [+/-$X]K vs plan — [one sentence cause]
- Burn: [+/-$X]K vs plan — [one sentence cause]

**Q[X+1] Forecast:** $[X]M revenue, $[X]K burn — [confidence: high/medium/low]

---

## Slide 4: Revenue & Pipeline (CRO)

**ARR Waterfall**
```
Starting ARR:         $[X]M
+ New ARR:            +$[X]K
+ Expansion ARR:      +$[X]K
- Churned ARR:        -$[X]K
- Contraction ARR:    -$[X]K
= Ending ARR:         $[X]M
```

**Health Metrics**
- NRR: [X]% | Logo churn: [X]% | Avg ACV: $[X]K

**Pipeline (next 90 days)**
| Stage | # Deals | $ Value |
|-------|---------|---------|
| Proposal | [X] | $[X]K |
| Negotiation | [X] | $[X]K |
| Verbal commit | [X] | $[X]K |

**Q[X+1] Forecast:** $[X]M ARR — [one sentence confidence statement]

**Top 3 Deals**
1. [Company] — $[X]K ARR — close date [X] — risk: [one word]
2. [Company] — $[X]K ARR — close date [X] — risk: [one word]
3. [Company] — $[X]K ARR — close date [X] — risk: [one word]

---

## Slide 5: Product Update (CPO)

**Shipped This Quarter**
- [Feature/initiative] — impact: [metric or user outcome]
- [Feature/initiative] — impact: [metric or user outcome]
- [Feature/initiative] — impact: [metric or user outcome]

**Shipping Next Quarter**
- [Feature] — target: [date] — why it matters: [one line]
- [Feature] — target: [date] — why it matters: [one line]
- [Feature] — target: [date] — why it matters: [one line]

**PMF Signals**
- NPS: [X] (trend: [up/flat/down])
- DAU/MAU: [X]%
- Feature adoption ([key feature]): [X]%

**Key Learning:** [One thing customer research taught you this quarter]

---

## Slide 6: Growth & Marketing (CMO)

**CAC by Channel**
| Channel | CAC | Pipeline $ | % of Total |
|---------|-----|-----------|------------|
| Outbound | $[X]K | $[X]K | [X]% |
| Inbound | $[X]K | $[X]K | [X]% |
| Partner | $[X]K | $[X]K | [X]% |

**What's Working:** [One channel or initiative with data]
**What We Cut:** [One thing, and why]
**What We're Testing:** [One experiment running now]

---

## Slide 7: Engineering & Technical (CTO)

**Delivery**
- Velocity trend: [up/flat/down vs last quarter]
- Q[X] commitments delivered: [X]% on time

**Quality & Reliability**
- P0/P1 incidents: [X] (vs [X] last quarter)
- Uptime: [X]%
- Infrastructure cost: $[X]K/month (trend: [up/flat/down])

**Tech Debt**
- Ratio: [X]% of roadmap allocated to debt reduction
- Key item in progress: [description, target date]

**Security:** [one line status; flag anything pending]

---

## Slide 8: Team & People (CHRO)

**Headcount**
- Total: [X] (vs [X] plan, [X] last quarter)
- By function: Eng [X], Product [X], Sales [X], CS [X], G&A [X]

**Hiring**
- Hired this quarter: [X]
- Open reqs: [X] — time-to-fill avg: [X] days
- Offers outstanding: [X]

**Retention**
- Regrettable attrition: [X]% (annualized)
- Engagement score: [X]/10 (trend: [up/flat/down])

**Notable Hires:** [Name, role — one sentence on why they matter]
**Key Open Roles:** [Role, priority: critical/high/medium]

---

## Slide 9: Risk & Security (CISO)

**Compliance Status**
| Certification | Status | Target Date |
|--------------|--------|-------------|
| [SOC 2 / ISO 27001 / etc.] | [In progress / Complete / Not started] | [Date] |

**Security Posture:** [One line — overall status]

**Incidents This Quarter:** [X] total — [description if >0]

**Top Risks**
1. [Risk] — likelihood: [H/M/L] — impact: [H/M/L] — mitigation: [one line]
2. [Risk] — likelihood: [H/M/L] — impact: [H/M/L] — mitigation: [one line]
3. [Risk] — likelihood: [H/M/L] — impact: [H/M/L] — mitigation: [one line]

---

## Slide 10: Strategic Outlook (CEO)

**Q[X+1] Priorities**
1. [Priority] — owner: [name] — success metric: [specific]
2. [Priority] — owner: [name] — success metric: [specific]
3. [Priority] — owner: [name] — success metric: [specific]

**Asks from the Board**
- [Specific ask: warm intro / advice / vote / resource]
- [Specific ask]
- [Specific ask]

**Decisions Needed Today**
- [Decision with options]: [Option A] vs [Option B] — recommendation: [A/B] — rationale: [one line]

---

## Appendix

- A1: Full P&L (monthly, last 4 quarters)
- A2: 3-year financial model
- A3: Customer list / ARR breakdown
- A4: Full pipeline by deal
- A5: Cohort retention analysis
- A6: Org chart + headcount detail
- A7: [Other as relevant]

---

By Alireza Rezvani, MIT license. Original: https://github.com/alirezarezvani/claude-skills/tree/ea7b5ab8da93bbba8880152d9ccb8c9979f12252/c-level-advisor/skills/board-deck-builder Changes: none.
