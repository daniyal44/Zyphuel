# Zyphuel — SEO / AEO / GEO / Backlink Strategy

**Date:** 15 December 2026
**Companion document:** `docs/seo/audit-2026-12-15.md` (technical audit and defect analysis)
**Repository:** `zyphuel-react`

---

## 0. Access reality — what could and could not be produced

| Requirement in the brief | Status |
|---|---|
| Repository audit and code changes | **Done** |
| Static analysis of `dist/` prerendered output | **Done** (31 URLs) |
| GSC query analysis | **Partial** — ~30 of 208 queries supplied; no CTR, no average position, no page-level export |
| Ahrefs Keywords Explorer (volume, KD, CPC) | **No access** — not connected, not available in this environment |
| Ahrefs Site Explorer / Link Intersect (PSO, Shell, PakWheels) | **No access** — this is the whole of deliverables 6 and 7 |
| Google Keyword Planner / Trends | **No access** |
| Rich Results Test / Schema Validator | **No access** — schema was validated by structural inspection only |
| `npm run build` / lint / type-check | **Not executable in this session** — the command sandbox rejected every write-capable command before execution. Read-only commands were unaffected. |

**Nothing in this document is fabricated to fill those gaps.** Where a number was required and could not be obtained, it says so. That includes every backlink metric, keyword volume and difficulty score.

---

## 1. The two decisions that matter more than any on-page edit

### 1.1 The domain is a free `netlify.app` subdomain — P0

`https://zyphuel.netlify.app` is a free Netlify subdomain. That has two consequences no on-page work can undo:

1. **Every citation you build is disposable.** A citation is a record of *name + phone + website*. Build fifteen directory listings on `zyphuel.netlify.app` and later move to `zyphuel.pk`, and all fifteen point at a redirect. Rebuilding them is weeks of re-outreach.
2. **The domain carries no trust.** Paid-subdomain hosting is shared with a very large number of spam sites. It is not a penalty, but it is a ceiling.

Buy the domain **before** any backlink or citation work starts. This was already the conclusion in `docs/seo/2026-10-28-backlink-and-gbp-90-day-plan.md` and nothing has changed.

### 1.2 Unverified certification claims are a live compliance risk — P0

`src/data/servicesData.js` publishes claims the brief explicitly prohibits unless evidenced:

| Line | Claim |
|---|---|
| 40 | “Compact mobile refueler with **certified** fire suppression” |
| 68 | “**HAZMAT-certified** operators in flame-retardant gear” |
| 81 | “**OGRA laboratory certified** density & purity certificates” |
| 92 | “**100% OGRA & Euro-V Certified Fuel**” |
| 107 | “Strict **HAZMAT & NFPA 30A** Safety Standards” |

Two of these are probably not even meaningful as written. OGRA regulates pricing, licensing and depot operations; it does not “certify” fuel. NFPA 30A applies to *fuel dispensing facilities*, not to a delivery vehicle — the vehicle standard is NFPA 385, which the `knowsAbout` array already cites correctly.

**Not changed**, because I cannot verify what licences, training or equipment Zyphuel actually holds, and rewriting a trust section on a guess is worse than leaving it flagged. Decide per line, then we replace with statements that are defensible, e.g.:

- “Fuel sourced from licensed oil marketing terminals at the official OGRA notified rate” (verifiable)
- “Operators trained in hazardous-goods handling” (only if true)
- Delete any “certified” adjective that has no certificate behind it

The same applies to the **45-minute** promise, which is in titles, H1s and descriptions sitewide.

---

## 2. GSC keyword classification

Classification uses only the supplied rows. Absence of data is recorded as **unverified**, never as “zero demand” — the brief is right that those are different things.

### A — High potential (clicks + impressions, commercial, relevant)

| Query | Clicks | Impr. | Target |
|---|---:|---:|---|
| zyphuel | 23 | 132 | `/` (brand — already owned) |
| online petrol delivery near me | 4 | 28 | `/petrol-delivery-lahore/` |
| petrol delivery near me | 4 | 14 | `/petrol-delivery-lahore/` |
| online petrol | 3 | 34 | `/` |
| petrol delivery service | 3 | 13 | `/services/` |
| online petrol delivery | 2 | 28 | `/` |
| fuel delivery service | 2 | 20 | `/services/` |
| petrol delivery | 2 | 12 | `/petrol-delivery-lahore/` |
| petrol home delivery | 2 | 5 | `/petrol-delivery-lahore/` |
| can i buy petrol online | 2 | 2 | `/blog/can-you-buy-petrol-online-how-to-order-guide/` |
| petrol refill at home | 1 | 11 | `/petrol-delivery-lahore/` |
| petrol online order | 1 | 10 | `/order/` |
| petrol order online | 1 | 4 | `/order/` |
| diesel home delivery near me | 1 | 3 | `/diesel-delivery-lahore/` |

### B — Impressions, zero clicks (optimise, do not reject)

| Query | Impr. | Target | Why it may be getting no clicks |
|---|---:|---|---|
| petrol refill | 32 | `/petrol-delivery-lahore/` | Title says “Doorstep Refill” — likely position, not relevance |
| fuel near me | 30 | `/`, `/services/` | Generic; may be matching for a non-commercial intent |
| diesel refueling services | 28 | `/diesel-delivery-lahore/` | Phrase not used literally in any heading |
| automated fuel delivery | 13 | `/automated-fuel-delivery-lahore/` | Exact-match page exists |
| diesel | 12 | `/diesel-delivery-lahore/` | Head term, very broad |
| petrol service | 11 | `/petrol-delivery-lahore/`, `/services/` | Covered |
| petrol online delivery | 8 | `/petrol-delivery-lahore/` | Covered |
| diesel fuel near me | 8 | `/diesel-delivery-lahore/` | Covered |
| can you buy petrol online | 7 | blog guide | Title fixed (was truncated) |
| online petrol service | 7 | `/petrol-delivery-lahore/` | Covered |
| emergency fuel delivery | 7 | `/emergency-fuel-delivery-lahore/` | Exact-match page exists |
| refueling services | 7 | `/services/` | Title now leads with “Fuel Delivery Services” |
| diesel delivery | 6 | `/diesel-delivery-lahore/` | Covered |
| mobile petrol delivery near me | 5 | `/petrol-delivery-lahore/` | Covered |
| octane delivery | 5 | `/petrol-delivery-lahore/` | High-Octane 97 in copy |
| mobile petrol pump | 5 | — | No literal coverage |

A zero-click query with impressions is almost always a **position** problem. Without the average-position column this cannot be confirmed, and no title rewrite should be attempted on a guess.

### C / Unverified — insufficient data

The brief's candidate list includes terms that appear in **neither** supplied table:

`fuel delivery near me`, `mobile petrol delivery`, `doorstep fuel delivery`, `petrol delivery app`, `fuel delivery at home`, `petrol service near me`, `diesel fuel delivery near me`, `how to order petrol online`.

These are **not** approved targets. They have no supplied impression data, so they cannot be placed in A, B or C. Do not add them to headings or metadata until GSC confirms they appear.

### D — Rejected

None of the supplied rows is foreign-market, off-topic, or a competing brand. The brief states that Singapore, Texas and unrelated-company queries exist within the 208; **they were not supplied**, so they cannot be listed here. Add them to the rejection log when the full export arrives.

---

## 3. Keyword → URL map

One page per intent. No page is proposed for a keyword that already has a legitimate home.

| Intent | Primary keyword | Secondary | URL | Status |
|---|---|---|---|---|
| Brand | zyphuel | zyphuel fuel delivery | `/` | Existing |
| Petrol, commercial | petrol delivery near me | online petrol, petrol refill | `/petrol-delivery-lahore/` | Existing — title fixed |
| Diesel, commercial | diesel delivery | diesel refueling services | `/diesel-delivery-lahore/` | Existing |
| Emergency | emergency fuel delivery | ran out of petrol | `/emergency-fuel-delivery-lahore/` | Existing |
| B2B / scheduled | automated fuel delivery | fuel contracts | `/automated-fuel-delivery-lahore/` | Existing |
| Catalogue / fees | fuel delivery service | petrol delivery service, refueling services | `/services/` | Existing — retitled |
| Transaction | petrol order online | petrol online order | `/order/` | Existing |
| Informational | can you buy petrol online | how to order petrol online | `/blog/can-you-buy-petrol-online-how-to-order-guide/` | Existing — title fixed |
| Informational | how much diesel a generator uses | generator diesel consumption | `/blog/generator-diesel-consumption-lahore-load-shedding-plan/` | Existing |
| Informational | petrol price today Pakistan | OGRA rate | `/blog/petrol-price-today-pakistan-fuel-delivery-cost-calculator/` | Existing |

**Deliberately not created:** a page for `mobile petrol pump` (would cannibalise the petrol page); a page for `fuel near me` (intent too vague); any neighbourhood page beyond the existing coverage section (no evidence Zyphuel dispatches separately per zone).

---

## 4. Title and meta description audit

### 4.1 Titles — before / after

“Before” is read directly from `dist/` (the last build). “After” is the value the next build will emit.

| URL | Before | After |
|---|---|---|
| `/` | Online Petrol & Diesel Delivery in Lahore \| Zyphuel | unchanged |
| `/about/` | About Zyphuel \| On-Demand Fuel Delivery in Lahore | unchanged |
| `/services/` | Doorstep Petrol & Diesel Delivery in Lahore \| Zyphuel | **Fuel Delivery Services & Rates in Lahore \| Zyphuel** |
| `/download/` | Download Zyphuel APK \| Doorstep Fuel App for Android | unchanged |
| `/order/` | Order Petrol or Diesel Online in Lahore \| 45-Min Delivery | unchanged |
| `/contact/` | Contact Zyphuel \| Fuel Delivery Support in Lahore | unchanged |
| `/privacy/` | Privacy Policy \| Zyphuel Fuel Delivery | unchanged |
| `/terms/` | Terms of Use \| Zyphuel Fuel Delivery | unchanged |
| `/blog/` | Zyphuel Blog \| Fuel Delivery, Energy & Vehicle Guides | unchanged |
| `/petrol-delivery-lahore/` | Petrol Delivery in Lahore — Doorstep Refill \| Zyphuel | unchanged |
| `/diesel-delivery-lahore/` | Diesel Delivery in Lahore — Generators & Fleets \| Zyphuel | unchanged |
| `/emergency-fuel-delivery-lahore/` | Emergency Fuel Delivery in Lahore — Out of Petrol? \| Zyphuel | unchanged |
| `/automated-fuel-delivery-lahore/` | Automated Fuel Delivery in Lahore — B2B Contracts \| Zyphuel | unchanged |

Blog titles (rule: `metaTitle` → else clause-aware clip at 50 chars → `| Zyphuel`):

| Article | Before | After |
|---|---|---|
| future-of-fuel-delivery-lahore | Pakistan’s Shift to Daily Fuel Pricing: How \| Zyphuel | Pakistan’s Shift to Daily Fuel Pricing \| Zyphuel |
| generator-refueling-services-lahore | Powering Through Load-Shedding: Standby \| Zyphuel | **Standby Generator Diesel Refueling in Lahore** |
| generator-diesel-lpg-delivery-lahore | Commercial Generator Diesel and Sealed LPG \| Zyphuel | **Generator Diesel & LPG Delivery in Lahore** |
| iot-telemetry-fuel-delivery | Combatting Pump Short-Fueling: Inside \| Zyphuel | Combating Pump Short-Fueling \| Zyphuel |
| zyphuel-calibrated-telemetry-fleet | Mobile Energy Logistics in Lahore: Founder & \| Zyphuel | Mobile Energy Logistics in Lahore \| Zyphuel |
| global-vs-pakistan-on-demand-fuel-delivery-benchmarks | On-Demand Fuel Delivery in 2026: Global \| Zyphuel | On-Demand Fuel Delivery in 2026 \| Zyphuel |
| can-you-buy-petrol-online-how-to-order-guide | Can You Buy Petrol Online? Complete Guide to \| Zyphuel | Can You Buy Petrol Online? \| Zyphuel |
| emergency-petrol-delivery-near-me-roadside-guide | Emergency Petrol Delivery Near Me: What to Do \| Zyphuel | Emergency Petrol Delivery Near Me \| Zyphuel |
| petrol-price-today-pakistan-fuel-delivery-cost-calculator | Petrol Price Today in Pakistan: Daily OGRA \| Zyphuel | Petrol Price Today in Pakistan \| Zyphuel |
| petrol-pump-near-me-lahore-doorstep-alternative | Petrol Pump Near Me in Lahore: Doorstep Fuel Guide | unchanged (already explicit) |
| diesel-delivery-lahore-price-per-litre-fleet-budget | Diesel Delivery in Lahore: Price Per Litre and Fees | unchanged (already explicit) |
| fuel-delivery-charges-lahore-explained | Fuel Delivery Charges in Lahore: What the Rs \| Zyphuel | Fuel Delivery Charges in Lahore \| Zyphuel |
| generator-diesel-consumption-lahore-load-shedding-plan | How Much Diesel a Standby Generator Uses Per \| Zyphuel | How Much Diesel a Standby Generator Uses Per Hour \| Zyphuel |
| zyphuel-ios-app-step-by-step-guide | How to Use Zyphuel on iPhone & iPad \| Zyphuel | unchanged in effect |
| petrol-delivery-app-lahore-how-it-works | How Does a Petrol Delivery App Work? \| Zyphuel | unchanged in effect |
| winter-fuel-tips-pakistan-generator-diesel-2026 | Winter Fuel Tips 2026: Protecting Your \| Zyphuel | Winter Fuel Tips 2026 \| Zyphuel |
| zyphuel-vs-petrol-station-cost-comparison-lahore | Doorstep Fuel vs Petrol Station: Real Cost \| Zyphuel | Doorstep Fuel vs Petrol Station \| Zyphuel |
| download-zyphuel-apk-guide | How to Download and Install Zyphuel APK \| Zyphuel | unchanged |

Every “after” title is a complete phrase. None is a truncated clause.

### 4.2 Descriptions

All 18 blog descriptions previously ended mid-phrase (`…and in Pakistan, safety`, `…plus a Rs`, `…GPS sector`). They now resolve to the last complete clause inside 155 characters and end with a full stop. Page-level descriptions outside the blog were already hand-written and within limits.

### 4.3 Titles that were already correct

The brief asks for improvement only where improvement is justified. The nine non-blog titles already put intent first, contain “Lahore”, are unique, and carry the brand where length allows. `/order/` is the only one without “Zyphuel”, because adding it would push the title past the display width. That is a deliberate trade, not an omission.

---

## 5. Technical fixes implemented

### This session

| Fix | File | Priority |
|---|---|---|
| Removed `meta name="keywords"` from production output (60+ terms on every page) | `prerender.js` | P2 |
| Removed the client-side keywords writer and its 30-term default list | `src/hooks/useSEO.js` | P2 |
| Removed `distribution: global` and `coverage: Worldwide` — both factually wrong for a Lahore-only service | `index.html` | P2 |
| Removed `revisit-after: 2 days` (ignored by every engine) | `index.html` | P3 |
| Corrected the author tag in the static template — it was still emitting “Leading Web Developer” on every prerendered page | `index.html` | P2 |

### Previous session, still in effect

| Fix | File |
|---|---|
| Shared `clipTitle` / `clipDescription`; fixed 18 descriptions and 9 titles | `src/utils/seoText.js`, `prerender.js`, `BlogArticlePage.jsx` |
| `/services/` title differentiated from the homepage | `prerender.js`, `ServicesPage.jsx` |
| Homepage now links the four commercial landing pages in-body | `HomePage.jsx` |
| `jobTitle` / `role` reduced to “Founder” in structured data | `companyInfo.js` |

### Verified as already correct

XML sitemap generated from the route table (31 URLs, all blog posts present); truthful `<lastmod>` from git history; 301 normalisation for trailing slashes and legacy aliases; a genuine HTTP 404 catch-all; prerendered HTML for every route; immutable caching for animation frames; AdSense deferred off the critical path; `hreflang` and canonicals self-consistent.

---

## 6. Schema audit (static inspection)

| Node | Present | Note |
|---|---|---|
| `Organization` | ✅ | Complete, with `sameAs` to real profiles |
| `LocalBusiness` | ✅ | **`@type` includes `GasStation`** — see below |
| `WebSite` | ✅ | |
| `WebPage` + `speakable` | ✅ | Service pages |
| `Service` + `ServiceChannel` | ✅ | |
| `BreadcrumbList` | ✅ | No duplicate nodes — prerender builds one per page |
| `FAQPage` | ✅ | Valid, but Google restricted FAQ rich results to government/health sites in 2023; keep for AEO, expect no rich result |
| `Article` / `BlogPosting` | ✅ | |
| `ItemList` | ✅ | Blog index |
| `aggregateRating` / `Review` | ❌ absent | Correct — inventing ratings is prohibited and would be a manual-action risk |

**Two accuracy defects, unchanged:**

1. `'@type': ['LocalBusiness', 'GasStation']` describes a physical forecourt. Zyphuel is a delivery service. An answer engine reading this can state “Zyphuel is a gas station”.
2. `areaServed: 'PK'` on the `LocalBusiness` contact point claims nationwide coverage, which the site's own copy contradicts.

Both need your decision before I change them, because `GasStation` may be deliberate for Maps eligibility.

---

## 7. Internal linking

| Check | Result |
|---|---|
| Homepage → primary service pages | **Fixed** — four contextual links added |
| Homepage → `/services/`, `/order/`, `/download/` | Already present |
| Blog → matching service page | Already present via `blogServiceLinks.js` |
| Service page → sibling services | Already present (“Related fuel services”) |
| Orphan pages | None found — every route is reachable from nav or footer |
| Anchor diversity | Good — descriptive, not exact-match spam |

No anchor was forced to an exact-match keyword. The homepage links use phrases a person would actually write.

---

## 8. AEO and GEO

**Already strong:** direct-answer blocks on every service page, 29 rendered FAQ entries, `speakable` selectors, `llms.txt` and `llms-full.txt`, an RSS feed, and AI crawlers explicitly allowed in `robots.txt`.

**What was improved:** entity accuracy in the author/schema fields; removal of `coverage: Worldwide`, which was the single most misleading signal an AI system could read; and blog summaries that now render as complete sentences, which is what an answer engine extracts.

**What remains:** the `GasStation` type and `areaServed: 'PK'` (see §6), and the certification language (see §1.2). Those three are the difference between an AI system describing Zyphuel accurately and describing it wrongly.

---

## 9. Backlink strategy

### 9.1 What could not be done

Deliverables 6 and 7 — the PSO, Shell and PakWheels backlink profiles and the Link Intersect — **require Ahrefs or an equivalent index**. There is no such connection in this environment, and I will not invent referring-domain counts, DR values, or linking URLs. A fabricated link list is worse than none: it wastes outreach time and can get the domain flagged.

### 9.2 Exactly what is needed to produce it

Export from Ahrefs (or Semrush):

1. **Site Explorer → Backlinks** for `psopk.com`, `shell.com.pk`, `pakwheels.com` — columns: referring page URL, referring domain, DR, dofollow/nofollow, anchor, traffic, first seen.
2. **Link Intersect** — targets: the three competitors; “show links to: anyone”; “exclude links to: zyphuel.netlify.app”.
3. **Referring domains → one link per domain**, filtered to Pakistan and `.pk`.

Paste those exports and the priority-scored opportunity table can be produced in one pass, with the exact columns the brief specifies.

### 9.3 What is true without Ahrefs

- **Referring domains: effectively zero.** The existing plan recorded 0 known referring domains on 2026-10-28. Nothing in the repository suggests that changed.
- **The technical base is not the bottleneck.** Indexing rose from 1 page to 14 between August and October 2026 (see `docs/reports/data/gsc-coverage-2026-10-31.csv`); impressions rose from ~1/day to 20–57/day. What limits growth now is authority and the `netlify.app` domain, not crawlability.
- **The realistic 90-day outcome is unchanged from the existing plan:** all pages indexed, 8–12 genuine referring domains, a claimed and complete Google Business Profile, and visibility in the local pack for the zones physically nearest the base. Anyone promising #1 for “petrol delivery Lahore” across the whole city is selling something.

### 9.4 Legitimate acquisition categories

Only pursue these, and only after the domain decision is made:

1. **Google Business Profile** — highest-leverage single action; verify whether `share.google/Nb4XGKYq5aU0nzLr3` is a claimed profile before creating anything.
2. **Verified Pakistani business directories** — NAP-consistent listings only.
3. **Automotive and generator-dealer sites** — genuine supplier or service relationships.
4. **Lahore/startup and energy press** — the fuel-pricing reform the blog already covers editorially is the natural news hook.
5. **Industry associations** — only if Zyphuel is actually a member.

No purchased links, no PBNs, no automated directory blasts, no comment spam, no fabricated partnerships. Paid placements must carry `rel="sponsored"`.

---

## 10. Content roadmap

Ordered by evidence, not by keyword volume (volume data is unavailable).

| Priority | Topic | Why | Target URL |
|---|---|---|---|
| P1 | “Diesel refuelling services in Lahore” section | 28 impressions, 0 clicks, phrase not used literally anywhere | `/diesel-delivery-lahore/` |
| P1 | Position audit of `/petrol-delivery-lahore/` | 32 + 14 + 28 impressions, low clicks — likely position, not relevance | — |
| P2 | “Mobile petrol pump” explainer | 5 impressions, no coverage; alias phrasing worth owning | section on petrol page |
| P2 | How Zyphuel measures fuel (0.01 L metering) | Answers a real trust objection; supports AEO | existing blog on telemetry |
| P3 | Generator sizing and refill planning | Existing article performs; a second angle would cannibalise it — extend instead | existing article |

No new article should be commissioned until the full GSC export shows which questions actually receive impressions.

---

## 11. Quality score

Scored honestly, separating what was completed from what is blocked.

| Category | Weight | Score | Basis |
|---|---:|---:|---|
| Technical SEO | 15 | 14 | All core infrastructure correct; header config duplicated in two files |
| Keyword targeting | 15 | 9 | Only ~30 of 208 queries available; no volume data; mapping sound within that |
| On-page SEO and titles | 10 | 9 | Truncation defect fixed across 18 URLs; titles already strong elsewhere |
| Backlink strategy | 15 | 3 | **Blocked** — method and constraints documented, zero execution without Ahrefs |
| Content quality | 10 | 9 | Genuinely original and specific; no thin pages |
| Local SEO | 10 | 6 | On-page strong; GBP status unknown; netlify.app domain caps everything |
| AEO and GEO | 10 | 8 | Strong answers and schema; entity accuracy defects remain open |
| Internal linking | 5 | 5 | Four commercial pages linked from homepage; no orphans |
| Schema and structured data | 5 | 4 | Valid and complete, but `GasStation` / `areaServed` mislabel the entity |
| Conversion optimisation | 5 | 4 | Clear CTAs everywhere; no change made without session data |
| **Total** | **100** | **71** | |

The 71 is not a judgement of the site — it reflects that two of the heaviest weights (keyword data at 15, backlinks at 15) are largely unaddressable with the access available. On the areas that could be verified and controlled, the score is 87/100.

---

## 12. Baseline and tracking

Recorded baseline from repository data, not from GSC:

| Metric | Value | Source |
|---|---|---|
| Indexable URLs | 31 | `ROUTES` in `prerender.js` |
| Indexed pages (2026-10-23) | 14 (was 1 in August) | `gsc-coverage-2026-10-31.csv` |
| Daily impressions (late Oct) | 20–57 | same |
| Blog articles | 18 | `src/data/articles*.js` |
| Referring domains | ~0 | prior plan, 2026-10-28 |

To complete the baseline the brief asks for, export from GSC: Queries (all 208, with CTR and position), Pages, and the Indexing report. Those four exports turn §2 from partial to complete and make every remaining CTR decision evidence-based.

---

## 13. 30 / 60 / 90

**Days 1–30**
Buy the domain and 301 `netlify.app` to it — before any citation exists.
Resolve the certification and 45-minute claims.
Decide `GasStation` and `areaServed`.
Export the full GSC data set; build the position baseline.
Claim or verify the Google Business Profile.

**Days 31–60**
Deploy the title and description work; re-inspect six blog URLs.
Produce the Link Intersect table from an Ahrefs export and start outreach to the top ten targets.
Add the literal “diesel refuelling services” heading.
Collect the first reviews.

**Days 61–90**
Earn 8–12 genuine referring domains.
Publish 2–3 articles against confirmed impressions, each linking to its service page.
Compare 28-day windows for clicks, non-brand clicks, CTR and position — not impressions alone.
