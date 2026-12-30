# Choose a supplier or software

Pick the right tool or service, negotiate fair terms, and avoid the lock-in traps. Stack-agnostic. Applies to SaaS, infrastructure providers, agencies, and any external dependency.

---

## When to use

- Selecting a tool or vendor for a new need
- Evaluating alternatives to a current vendor
- Build vs buy analysis
- Renewal coming up: should we stay or switch?
- Running a formal RFP or RFI
- Comparing finalists in a vendor selection
- Negotiating a contract
- Assessing vendor risk (financial, security, dependency)

## When NOT to use

- General cost reduction
- Specific contract legal terms (those go to legal)
- Performance issues with an existing vendor (try fixing before switching)
- Hiring an agency for a one-off project (lighter framework needed)

---

## Required inputs

- The need (what problem are you solving, what would success look like)
- Constraints (budget, timeline, integration requirements)
- Stakeholders (users, IT, security, finance, legal)
- Existing context (what's already used, what's been tried)
- Compliance requirements

---

## The framework: 5 phases

A structured vendor evaluation. Skip phases at your peril.

### Phase 1: Define the need

Before looking at vendors, define what you actually need.

- What problem are you solving?
- What's the user / use case?
- What does "success" look like in 6 months? In 2 years?
- What's the budget (range, not just ceiling)?
- What's the timeline?
- Are there must-have integrations or constraints?

The temptation: skip this and start demoing. Vendors are happy to show off; you end up choosing what looks shiny rather than what fits.

### Phase 2: Build vs buy

Before evaluating vendors, decide whether you should build instead.

**Build when:**
- It's core to the business (differentiating)
- The need is so specific no vendor matches
- The economics work at your scale
- You have the team to maintain it
- Vendor lock-in would be unacceptable

**Buy when:**
- It's table stakes (not differentiating)
- The need is well-served by existing products
- The economics favor it
- The team should focus elsewhere
- The vendor's specialization beats your generalism

Most teams over-build. The rule of thumb: buy unless there's a strong reason to build. Then question even that strong reason.

### Phase 3: Generate the shortlist

Cast a wider net than feels comfortable, then narrow.

Sources:
- Internal team's existing knowledge
- Industry analyst reports (Gartner, Forrester, etc.)
- Peer recommendations (other companies similar to yours)
- Reviews (G2, Capterra; with caveats about review quality)
- Adjacent vendors you already use (often have the feature you need)
- Open-source alternatives

Cast wide first. Aim for 5-8 candidates. Then narrow to 2-4 finalists for deep evaluation.

### Phase 4: Score the finalists

Use a scorecard. Without one, you'll be swayed by demo theatrics or who has the friendliest sales rep.

Scorecard dimensions (weight by your situation):

**Functional fit (40%):** Does it do what you need? Edge cases handled? UX quality. Workflow fit.

**Technical fit (15%):** Integration with your stack. API quality and completeness. Data export and portability. Performance at your scale. Self-hosted, hybrid, or SaaS-only.

**Operational fit (10%):** Onboarding effort. Training and adoption. Documentation quality. Support quality (test by submitting a ticket). SLAs.

**Security and compliance (10%):** SOC 2, ISO 27001, HIPAA, etc., as applicable. Data residency. Encryption at rest and in transit. Access controls and audit logs. Penetration test results (ask). Subprocessors.

**Vendor health (10%):** Years in business. Funding and runway (or revenue if private). Customer base size and similar customers. Public references. Roadmap visibility.

**Cost (10%):** License or subscription cost. Implementation and onboarding cost. Training cost. Integration cost. Opportunity cost (in-house resource time). Switching cost (in case of failure).

**Lock-in risk (5%):** Data export quality. Standard formats vs proprietary. Migration paths to alternatives. Open standards alignment. Contract escape clauses.

Score each finalist 1-5 on each dimension. Multiply by weight. Sum.

The score isn't gospel. It surfaces the tradeoffs.

### Phase 5: Negotiate

Most enterprise contracts are negotiable. Most aren't negotiated.

**What's negotiable:**
- Price (multi-year, volume, prepayment, end-of-quarter timing)
- Terms (payment schedule, renewal terms)
- Success commitments (training, onboarding, support)
- SLAs (uptime, response time, credits)
- Termination clauses (auto-renewal, notice period, data export)
- Liability caps and indemnity (legal will care about these)
- Subprocessors and data handling (security/legal cares)

**Common negotiation moves:**
- Multi-year discount (3-year for a 15-30% discount is common)
- Volume tiers (commit to higher usage for a per-unit discount)
- Annual prepayment for a discount
- Free or discounted onboarding
- Pilot pricing (trial period at reduced rate)
- "Most favored customer" clauses (if your size warrants)

**What to avoid:**
- Multi-year lock with no escape clause for material breach
- Auto-renewal with short notice window (under 60 days; want longer)
- "All right, no further negotiation" stance from the start
- Signing without legal review

---

## Workflow

### Step 1: Define the need

Write a one-page brief: what we need, why, success criteria, constraints, stakeholders.

### Step 2: Build vs buy

Honestly answer the build/buy question. Document the rationale.

### Step 3: Generate shortlist

Wider net first, narrowed via desk research:
- Read summaries
- Skim reviews
- Look at customer logos
- Skim docs
- Skim API specs

Eliminate obvious misfits. Land on 2-4 finalists.

### Step 4: Run demos and trials

For each finalist:
- Demo with the use case (don't take their default demo; bring yours)
- Trial period if possible
- Reference calls with similar customers
- Pilot with real data if feasible

Don't be charmed by the polished demo. Try it with your real workflow.

### Step 5: Run security and compliance review

Critical for any vendor handling sensitive data:
- Request SOC 2 / ISO 27001 reports
- Review their security questionnaire (most have one ready)
- Verify data handling matches your requirements
- Identify subprocessors

This can take weeks for enterprise vendors. Start early.

### Step 6: Score

Apply the scorecard. Do this collaboratively with stakeholders.

The scoring conversation matters more than the final number. It surfaces disagreement (one person scored UX 5, another scored 2: why?).

### Step 7: Negotiate

With the apparent winner:
- Open negotiation by asking for terms (not just price)
- Be willing to walk
- Run negotiations with #2 in parallel where appropriate (gives you leverage)

### Step 8: Plan the rollout

Contract signing is the start, not the end. Plan:
- Onboarding owner
- Training plan
- Migration plan if replacing an incumbent
- Success criteria at 30, 90, 180 days
- Renewal calendar

### Step 9: Document

Record:
- The decision and the rationale
- Alternatives considered
- Scorecard results
- Negotiated terms
- Renewal date and notice deadlines
- Owner of the relationship

This is gold for the next renewal or the next similar evaluation.

---

## Failure patterns

**Skipping the needs definition.** Demoing first. Buying what's shiny. Realizing 6 months in that the actual need wasn't met.

**Single-source decisions.** Talking to one vendor; deciding. No comparison. Probably overpaying or under-fitting.

**Charisma-driven decisions.** Buying based on the sales rep's likability. The product is what you'll use for years; the rep won't be there.

**Reference calls that the vendor curated.** Of course their references love them. Find references the vendor didn't suggest.

**Glossing over security.** Security review skipped because of timeline pressure. Then a breach. Slow down or accept the risk explicitly.

**Demos that don't match the use case.** Their default demo, not yours. Always do a use-case demo.

**Trial that doesn't simulate real usage.** A trial with synthetic data tells you the product works in synthetic conditions. Use real (or close to real) data.

**Negotiating only on price.** Terms, SLAs, and exit clauses matter more for long-term satisfaction than 5% price.

**Auto-renewal without notice tracking.** Renewal happens; rate goes up 15%. No one was watching. Track renewals; review with notice.

**Lock-in without exit plan.** Tightly integrating into a vendor's proprietary surface. When you want to leave, you can't. Plan exit at the start.

**Multi-year contract for an unproven vendor.** Save the multi-year for vendors you trust. New vendor: shorter term, evaluate after.

**No internal champion.** Tool selected; no one drives adoption. Tool sits unused. Identify the champion before signing.

**Negotiating after a verbal commitment.** "Yes, we want to buy" means they have less reason to negotiate. Keep options open until terms are settled.

**Ignoring red flags in security review.** Vendor's security responses are evasive or incomplete. Treat as a no.

**Comparing apples to oranges.** Vendors price differently (per user, per usage, flat). Build a comparable cost model at your scale.

---

## Output format

A vendor evaluation document includes:

- **Need brief:** problem, success criteria, constraints
- **Build vs buy decision:** with rationale
- **Shortlist:** 2-4 finalists with brief description
- **Scorecard:** filled out per finalist, or state the gap per the data-availability rule
- **Demo and trial notes:** what was learned
- **Security and compliance summary:** findings per finalist
- **Reference call notes:** what customers said
- **Recommendation:** which vendor, with rationale
- **Negotiated terms:** what was agreed
- **Rollout plan:** onboarding, training, migration
- **Renewal calendar:** with notice deadline

---

## If required data is unavailable

This skill's output depends on data, measurements, or tool results it cannot generate on its own. When a required input, tool, or data source is unavailable or unverifiable, the sanctioned output is the deliverable with the gap stated: what was needed, what was actually obtained or verified, and which parts of the output are affected. Fabricating, estimating, or interpolating a required number to complete the deliverable is never sanctioned. A stated gap is a complete answer.

---



## Scoring template

A scoring template for vendor evaluations. Adapt the dimensions, weights, and scale to fit the decision.

## The rubric structure

Score each candidate on each dimension using a 1-5 scale. Multiply by the dimension's weight. Sum for a total.

Numbers do not make the decision. They make differences visible. Use the totals to challenge your gut, not replace it.

## Dimensions and what to score

### Functional fit (typical weight: 25%)

How well does the product do the specific job?

| Score | Meaning |
| --- | --- |
| 5 | Does the job exactly. Built for this use case. |
| 4 | Does the job with minor configuration. |
| 3 | Does the job with workarounds or extensions. |
| 2 | Partial fit. Significant gaps. |
| 1 | Wrong tool for the job. |

Evaluation method: trial the product on real (or representative) data.

### Total cost (typical weight: 20%)

Three-year total cost of ownership, including hidden fees and scaling.

| Score | Meaning |
| --- | --- |
| 5 | Cost is well below alternatives. Pricing is predictable. No hidden fees. |
| 4 | Cost is competitive. Pricing scales gracefully. |
| 3 | Cost is fair. Some scaling concerns. |
| 2 | Cost is high or scaling is punitive. |
| 1 | Cost is prohibitive or pricing is opaque. |

Evaluation method: project cost at 1x, 5x, and 10x current usage. Read the pricing page line by line. Ask sales for a custom quote at projected scale.

### Reliability (typical weight: 15%)

How often does it work?

| Score | Meaning |
| --- | --- |
| 5 | Strong SLA, public status page, low historical incidents. |
| 4 | Reasonable SLA, transparent status, infrequent incidents. |
| 3 | Standard SLA, some visibility, occasional issues. |
| 2 | Weak SLA, limited visibility, frequent issues. |
| 1 | No SLA, no status page, customer reports of unreliability. |

Evaluation method: read the SLA, browse status page history for 90 days, search for outage reports.

### Integrations and ecosystem (typical weight: 15%)

How well does it fit your stack and what is the exit story?

| Score | Meaning |
| --- | --- |
| 5 | Native integrations to your stack, comprehensive API, easy data export. |
| 4 | Most integrations exist or are easy to build. Clean export path. |
| 3 | Some integrations, partial API, exportable with effort. |
| 2 | Limited integrations, weak API, hard to export. |
| 1 | Closed ecosystem, no API, vendor lock-in. |

Evaluation method: list the integrations you need. Check each. Test the export.

### Operational fit (typical weight: 10%)

How easy is it to run?

| Score | Meaning |
| --- | --- |
| 5 | Self-service, well-documented, low ongoing burden. |
| 4 | Mostly self-service. Support responds when needed. |
| 3 | Requires some hand-holding from vendor. |
| 2 | Requires significant ops effort or vendor intervention. |
| 1 | Black box that needs constant management. |

Evaluation method: read the docs, send a test support question, ask "who would own this internally" and gauge the answer.

### Vendor durability (typical weight: 10%)

Will they be around in 3 years?

| Score | Meaning |
| --- | --- |
| 5 | Profitable, established, deep customer base, growing. |
| 4 | Well-funded, growing, healthy customer base. |
| 3 | Stable but uncertain. Some risk signals. |
| 2 | Layoffs, leadership turnover, customer churn signals. |
| 1 | Likely to be acquired, shut down, or pivot. |

Evaluation method: company news search, LinkedIn for headcount trends, customer review sites for sentiment.

### Support quality (typical weight: 5%)

What happens when something goes wrong?

| Score | Meaning |
| --- | --- |
| 5 | Fast, technical, available 24/7 if needed. |
| 4 | Reliable, knowledgeable, business-hours coverage. |
| 3 | Adequate. Sometimes slow. |
| 2 | Slow, scripted, escalation needed for real issues. |
| 1 | Unreachable or unhelpful. |

Evaluation method: send a real technical question during the trial. Time the response. Read the answer.

## Worked example: picking an email service provider

Job statement: "Send 200K transactional emails per month, 50K marketing emails per month, with deliverability above 98%, webhook delivery confirmation, and integration with our CRM."

### Weighted scores

| Dimension | Weight | Vendor A | Vendor B | Vendor C |
| --- | --- | --- | --- | --- |
| Functional fit | 25% | 5 (1.25) | 4 (1.00) | 5 (1.25) |
| Total cost | 20% | 3 (0.60) | 4 (0.80) | 2 (0.40) |
| Reliability | 15% | 5 (0.75) | 4 (0.60) | 5 (0.75) |
| Integrations | 15% | 4 (0.60) | 3 (0.45) | 5 (0.75) |
| Operational fit | 10% | 4 (0.40) | 5 (0.50) | 3 (0.30) |
| Vendor durability | 10% | 5 (0.50) | 3 (0.30) | 5 (0.50) |
| Support quality | 5% | 4 (0.20) | 4 (0.20) | 5 (0.25) |
| **Total** | **100%** | **4.30** | **3.85** | **4.20** |

### What the numbers say

Vendor A and Vendor C are close. The difference comes down to cost (B and A both better than C) vs integrations (C better than A and B).

### What the numbers do not say

The numbers do not capture:

- A's pricing has a cliff at 500K monthly emails. We project crossing that within 18 months.
- C has best-in-class deliverability for our specific industry.
- B is rumored to be in acquisition talks.

The numbers narrow the field to A and C. The qualitative read picks one. In this hypothetical: Vendor C wins on the strength of deliverability and ecosystem fit, despite being more expensive, because deliverability is the actual job and cost is recoverable.

### What the decision memo looks like

```
Vendor: C
Reasoning:
- Best functional fit on deliverability and webhook reliability.
- Strongest ecosystem and exit story.
- Higher cost is justified by ROI from deliverability lift.
- A was a strong second; we will revisit if C disappoints in
  year 1.

Decision date: [date]
Reviewer: [person]
Next review: [date + 12 months]
Contract terms:
- 1-year commit, with option to extend
- Termination notice: 60 days
- Data export confirmed working in trial
```

## Adapting the rubric

Different decisions weight dimensions differently. Some examples:

- **Hosting decision**: reliability and operational fit weighted higher.
- **CMS decision**: functional fit and integrations weighted higher.
- **Analytics decision**: vendor durability and integrations weighted higher (you keep data here for years).
- **Payment processor decision**: reliability, support quality, and vendor durability weighted higher.

Adjust weights before scoring. If you adjust after, you are rationalizing.

## How to use the rubric without lying to yourself

- Score independently first if multiple stakeholders are evaluating. Compare scores. Discuss the differences.
- Sleep on the scores before deciding.
- If the math points to a vendor your gut hates, find out why. Either the rubric is missing a dimension or your gut is wrong. Both happen.
- Document the score, the weights, and the qualitative notes. Store with the contract.

---

By rampstackco, MIT license. Original: https://github.com/rampstackco/claude-skills/tree/9d281db6e7a5c4a0084ba89c91633a07f5f7e42b/skills/vendor-evaluation Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
