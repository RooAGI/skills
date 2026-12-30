# Find keywords people search for

## Step 1. Brief and mode

Ask once, in one message, and start with what the user gives:
- the topic or seed keywords (1 to 10) and the site address;
- what the business sells and to whom (this decides which keywords are worth anything), and what it does not sell;
- country and language;
- 2 or 3 competitor sites, if known.

Use the supplied exports or keyword list. If a source is missing, use the options in Step 2. Then map the columns in Step 3.

Before using DataForSEO or another metered lookup, name the provider, exact terms, and maximum calls. Continue with the data you have until the user approves that lookup.

## Step 2. Export mode

Start with any of these sources. See `references/export-guide.md` for export steps.

| Source | What it adds |
|---|---|
| Google Keyword Planner (Google Ads > Tools > Keyword Planner > Discover new keywords > download) | Average monthly searches (Google counts a keyword together with its close variants), Competition (advertiser competition, **not** SEO difficulty), top-of-page bid range. Accounts with little ad spend see ranges like "1K-10K". |
| Search Console Performance, last 3 months, `Queries.csv` (and query + page pairs for the quick wins) | What the site already shows for: impressions, clicks, position. Monthly impressions = 3-month impressions / 3. These are the site's own impressions, not search volume: show them next to volume, never as volume. |
| An SEO tool export (Semrush, Ahrefs, Moz or similar) | Volume and difficulty from that tool. Never compare difficulty numbers from two tools. |
| Google Trends | Relative interest and season; not volumes. |
| A plain list | Grouping and intent only. |


With no data source at all, still do Step 4 A to D on a candidate list built from the brief, mark every volume "no data", rank by business fit and intent, and say the order may change once volumes are known.

## Step 3. Read the columns

Map the columns: keyword; volume ("Avg. monthly searches", "Volume", "Search Volume"); difficulty ("KD", "Keyword Difficulty"); bid ("Top of page bid (high range)", "CPC"); position and impressions from Search Console. Compare sources only for the same country, language and period, and name the period of each (Keyword Planner: average of the last 12 months by default; Search Console: the export window).

## Step 4. Analyze

**A. Candidates (only when the user's data is thin).** From the brief, add: product words and synonyms; problems the product solves ("how to …"); comparisons ("X vs Y", "best X for Y"); use cases. These are candidates to measure, not recommendations.

**B. Clean.**
- Lower-case, trim, merge exact duplicates.
- Merge close variants one page can rank for: singular and plural, word order, spelling and hyphens, "women's X" and "X women". Keep the variant with the highest volume as the head term.
- **Do not double-count volume.** Keyword Planner counts a keyword together with its close variants, so two close variants with the same number are one demand. Within a set of close variants, use the **largest** value as the reference volume. Add volumes only across clearly different queries. A sum that includes possible variants is an "overlap-sensitive scenario": show it beside the reference, never instead of it. Never add a range to a number, and never add volumes from two tools.
- **Exclude** off-topic terms into a separate list with the reason: other companies' brands the business does not sell, "near me" for an online-only business, repairs or services it does not offer, DIY terms when the user sells products, jobs, wrong country or language. They are candidates for negative keywords in Google Ads, to check against the account's real search terms first.


**C. Intent** (from the words; in live mode the result page wins):
- transactional: `buy`, `shop`, `near me`, a product name with a model → product or category page;
- commercial: best, top, vs, review, alternative, for [audience] → comparison or list page;
- informational: how, what, why, guide, sizing → article or guide;
- navigational: a brand with login, support → skip unless it is the user's brand.

**D. Group keywords one page can rank for.**
- **With measured search results** (the top 10 results per keyword from a live source): two keywords share a group when their top 10 share **at least 4 URLs** (3 for small or niche markets). Rule of thumb.
- **Without measured search results** (exports only): put keywords together only when they are close variants (B), or when one is the other plus words that do not change which page answers it ("hiking boot sizing" and "hiking boot sizing guide"). Label every such group **"grouped by wording"**. A modifier that changes the product or the audience (waterproof, women, kids, carbon, wide) makes a **borderline pair**: keep the two apart, show both, and say which search results to compare before merging (for example "waterproof hiking boots" and "waterproof hiking boots women").
- One group = one page. Never put two intents in one group.


**E. Score each group.**
- **Volume:** the group's reference volume from B (plus the scenario sum where it differs). For ranges, keep the range and sort by its lower bound.
- **Ad-cost index** (optional) = volume × top-of-page bid (high range), row by row for rows with a point volume and a bid, summed over the rows counted in the reference. Label it "ad-cost equivalent, scenario at the high bid": a way to compare groups, never traffic or money the site will get.
- **Business fit:** 3 = the product is the answer; 2 = close to the product; 1 = awareness only. Explain each 3 and 1 in a few words.
- **Chance to win:**
  - **already winning:** the site ranks 1 to 3 for the head term or a close variant (Search Console): no new page; keep and watch the page;
  - **high:** the site ranks 4 to 20 for the head term or a close variant: improve the existing page;
  - **medium:** no ranking, and difficulty in the lower third of that tool's scale (rule of thumb);
  - **low:** the top 10 is all large brands and the site has no ranking pages on the topic;
  - **unknown:** no ranking at 1 to 20 and no difficulty or result-page data. Say so.
  To name the page that ranks, you need the query + page pair. Without it write "existing page: unknown, check Search Console"; never guess the URL.
- **Order:** business fit first, then chance to win (high, medium, unknown, low), then volume. "Already winning" groups go to a separate list. State this rule so the user can reorder.


### Worked example (made-up numbers, not the sample data)

Keyword Planner: "camping chair" 12,100, "camping chairs" 12,100, "folding camping chair" 2,900. The first two are close variants: reference 12,100 (not 24,200). "folding camping chair" is a different query with the same intent: the group volume is 12,100 + 2,900 = 15,000. Search Console shows "camping chairs" at position 8.2 with 2,400 impressions in 3 months (800 a month): chance high, improve the page that ranks.

## Step 5. Report

1. **Summary:** keywords reviewed and kept, groups, the 3 groups to start with and why.
2. **page recommendations:** one table by priority: group (head term), intent, action (improve existing page / create new page), page (or "new page", or "unknown, check Search Console"), evidence (query + page pair or none), reference volume (and scenario sum if different), business fit, chance to win, grouping method, top 3 supporting keywords.
3. **Quick wins from Search Console:** use non-brand queries at positions 4 to 20 with at least 100 impressions in the lookback. Report the count, then list recommendations that fit the brief. Include the query, landing page or "unknown", position, monthly impressions, and what to change.
4. **Already winning:** groups where the site is in the top 3; nothing to create.
5. **Excluded keywords:** grouped by reason, as negative keyword candidates to check first.
6. **What to track:** 10 to 20 keywords to watch in Search Console, one or two per planned page.

Show the source and period of every number. Keep the page list to 20 rows and say how many more groups there are.


## If something is missing

- Volumes only as ranges: say so and avoid "twice as big" between groups in the same range.
- Volume 0 or "no data" but Search Console shows impressions: keep the keyword, mark volume "no data", show monthly impressions separately.
- A new site with no rankings: chance comes only from difficulty and the result page; start with long, specific groups.
- The user asks for a number you do not have: name the source that would give it. Never estimate volumes from memory.


## How to export the data

## Google Keyword Planner

1. Google Ads > **Tools** > **Keyword Planner** > **Discover new keywords**.
2. Enter up to 10 seed keywords or your site, set location and language, click **Get results**.
3. **Download keyword ideas** > CSV. The file is often UTF-16 with two title lines above the header; upload it as it is.

Keep: Keyword, Avg. monthly searches, Competition, Top of page bid (low range), Top of page bid (high range). Keyword Planner needs a Google Ads account. Accounts with little ad spend see ranges ("1K-10K") instead of numbers. Help pages: https://support.google.com/google-ads/answer/7337243 and https://support.google.com/google-ads/answer/3022575

## Google Search Console

1. Search Console (https://search.google.com/search-console) > **Performance > Search results**, last 3 months > **Export** > keep `Queries.csv`.
2. For the quick wins, find which page ranks: add the filter Query = the keyword (exact), open the **Pages** tab and export. Or build one table with Query and Landing Page in Looker Studio.

Help page: https://support.google.com/webmasters/answer/7576553

## SEO tools (optional)

Any keyword ideas or keyword gap export as CSV with Keyword, Volume and Difficulty. Say which tool it came from: difficulty scales differ between tools.

## Google Trends (optional)

https://trends.google.com/, compare up to 5 terms, for season and relative interest. Trends gives no volumes.

---

By Ryze-AI-Adgent, MIT license. Original: https://github.com/Ryze-AI-Adgent/seo-skills/tree/b7e0448f31903070159fcc072d2bf340926583d6/skills/seo-keyword-research Changes: New title and "Use this when" line. Removed or changed parts that need other files, tools or skills.
