# Zyphuel Web Application — Unified Documentation Hub (`docs/`)

This directory serves as the centralized, comprehensive documentation suite for the Zyphuel web application. It includes dedicated operational references, architecture breakdowns, master changelogs, and individual page/subpage specifications from project inception ("start") to the present ("now").

---

## Mandatory Maintenance Rule for AI Agents & Developers

> Whenever ANY page, subpage, component, pricing rule, delivery SLA, or data file is modified or created, you **MUST ALWAYS** immediately update:
> 1. The corresponding page documentation file in `docs/pages/` or `docs/pages/subpages/`.
> 2. The centralized master files (`docs/changes.md`, `docs/memory.md`, `docs/task.md`).
> 3. The master table of contents in `docs/README.md`.

---

## 1. Master Documentation Suite (13 Core Files)

All 13 core documentation files are consolidated directly in this directory (`docs/`):

| # | Document | File Path | Scope & Description |
|---|---|---|---|
| 1 | **Master Changelog** | [`docs/changes.md`](./changes.md) | Chronological log of all phases, sprints, and feature refactors (Phase 1 to Phase 9). |
| 2 | **Deletion & Cleanup Log** | [`docs/delete.md`](./delete.md) | Permanent deletions, purged UI banners, removed formula tags, and dead code cleanup. |
| 3 | **Removed & Deprecated Features** | [`docs/remove.md`](./remove.md) | Superseded pricing models, deprecated APIs, outdated fees, and legacy business logic. |
| 4 | **Core System Memory & Invariants** | [`docs/memory.md`](./memory.md) | Permanent business invariants: 5L–15L limits, flat Rs. 280 fee, 45-min SLA, payment policies. |
| 5 | **Codebase Architecture & Structure**| [`docs/structure.md`](./structure.md) | Complete directory tree, component hierarchy, state flow, and SSG build pipeline. |
| 6 | **Product Vision & Origin Story** | [`docs/idea.md`](./idea.md) | Problem statement, solution design, value pillars, founder story, and product roadmap. |
| 7 | **Master Task Registry** | [`docs/task.md`](./task.md) | Completed engineering milestones, active tasks, and upcoming backlog. |
| 8 | **Primary Pages Breakdown** | [`docs/pages.md`](./pages.md) | Comprehensive functional and technical catalog of all 11 primary pages. |
| 9 | **Subpages & Articles Scope** | [`docs/subpages.md`](./subpages.md) | Routing architecture, schema markup, and technical specifications for all 7 subpages. |
| 10 | **Corporate & Operational Intel** | [`docs/informtion.md`](./informtion.md) | Regulatory credentials (OGRA, SECP, NTN), fleet hardware, fuel specs, and hours. |
| 11 | **Editorial Knowledge Index** | [`docs/articles.md`](./articles.md) | Master editorial registry, SEO target keywords, search intents, and article sync logs. |
| 12 | **Executive Retrospective** | [`docs/conclusion.md`](./conclusion.md) | Executive synthesis, engineering achievements, business validation, and future horizons. |
| 13 | **Development Build Phases** | [`docs/phases.md`](./phases.md) | Phase 1 to Phase 9 milestone deep-dives, timelines, objectives, and deliverables. |

*(Note: [`docs/information.md`](./information.md) is provided as an exact alias for [`docs/informtion.md`](./informtion.md)).*

---

## 2. Primary Page Documentation Directory (`docs/pages/`)

| Page Name | Route | Source Component | Documentation File |
| :--- | :--- | :--- | :--- |
| **Home** | `/` | `src/pages/HomePage.jsx` | [`docs/pages/home.md`](./pages/home.md) |
| **Order Fuel** | `/order/` | `src/pages/OrderPage.jsx` | [`docs/pages/order.md`](./pages/order.md) |
| **About Us** | `/about/` | `src/pages/AboutPage.jsx` | [`docs/pages/about.md`](./pages/about.md) |
| **Services** | `/services/` | `src/pages/ServicesPage.jsx` | [`docs/pages/services.md`](./pages/services.md) |
| **Download App** | `/download/` | `src/pages/DownloadPage.jsx` | [`docs/pages/download.md`](./pages/download.md) |
| **Contact Us** | `/contact/` | `src/pages/ContactPage.jsx` | [`docs/pages/contact.md`](./pages/contact.md) |
| **Blog Listing** | `/blog/` | `src/pages/BlogListPage.jsx` | [`docs/pages/blog.md`](./pages/blog.md) |
| **Petrol Delivery Lahore** | `/petrol-delivery-lahore/` | `src/pages/FuelServiceLandingPage.jsx` | [`docs/pages/petrol-delivery-lahore.md`](./pages/petrol-delivery-lahore.md) |
| **Diesel Delivery Lahore** | `/diesel-delivery-lahore/` | `src/pages/FuelServiceLandingPage.jsx` | [`docs/pages/diesel-delivery-lahore.md`](./pages/diesel-delivery-lahore.md) |
| **Emergency Fuel Delivery Lahore** | `/emergency-fuel-delivery-lahore/` | `src/pages/FuelServiceLandingPage.jsx` | [`docs/pages/emergency-fuel-delivery-lahore.md`](./pages/emergency-fuel-delivery-lahore.md) |
| **Automated Fuel Delivery (B2B contracts)** | `/automated-fuel-delivery-lahore/` | `src/pages/FuelServiceLandingPage.jsx` | [`docs/pages/automated-fuel-delivery-lahore.md`](./pages/automated-fuel-delivery-lahore.md) |
| **Privacy Policy** | `/privacy/` | `src/pages/PrivacyPolicyPage.jsx` | [`docs/pages/privacy-policy.md`](./pages/privacy-policy.md) |
| **Terms of Use** | `/terms/` | `src/pages/TermsOfUsePage.jsx` | [`docs/pages/terms-of-use.md`](./pages/terms-of-use.md) |
| **HTML Sitemap (Retired)** | `/sitemap/` (Decommissioned) | Archived / Removed | [`docs/pages/sitemap.md`](./pages/sitemap.md) |
| **404 Not Found** | `/404.html` | `src/pages/NotFoundPage.jsx` | [`docs/pages/not-found.md`](./pages/not-found.md) |
| **Global Footer / Working Hours** | every page | `src/components/FooterSchedule.jsx` (data: `OperatingScheduleCard.jsx`) | [`docs/reports/2026-12-28-global-schedule-footer.md`](./reports/2026-12-28-global-schedule-footer.md) |
| **App Guide** | every page (inline on download/articles/country blogs; collapsed global guide elsewhere) | `src/components/AppGuide.jsx` + `src/App.jsx` (`GlobalAppGuide`) | [`docs/reports/2026-12-28-app-guide.md`](./reports/2026-12-28-app-guide.md) |

> **Global footer strip**: every prerendered page includes the same three grouped support-desk rows
> (Monday–Thursday, Friday with break, Saturday–Sunday) and the 24/7 WhatsApp link. The data is shared
> with the homepage card via `SCHEDULE`, so the two cannot drift.

---

## 3. Subpages & Blog Articles Directory (`docs/pages/subpages/`)

| Subpage Title | Route | Source Data / Component | Documentation File |
| :--- | :--- | :--- | :--- |
| **Pakistan Shift to Daily Fuel Pricing** | `/blog/future-of-fuel-delivery-lahore/` | `src/data/articles.js` (ID: 1) | [`docs/pages/subpages/future-of-fuel-delivery-lahore.md`](./pages/subpages/future-of-fuel-delivery-lahore.md) |
| **Download & Install Zyphuel APK Guide** | `/blog/download-zyphuel-apk-guide/` | `src/data/articles.js` (ID: 2) | [`docs/pages/subpages/download-zyphuel-apk-guide.md`](./pages/subpages/download-zyphuel-apk-guide.md) |
| **Industrial Generator Refueling** | `/blog/generator-refueling-services-lahore/` | `src/data/articles.js` (ID: 3) | [`docs/pages/subpages/generator-refueling-services-lahore.md`](./pages/subpages/generator-refueling-services-lahore.md) |
| **Generator Diesel & LPG Cylinder Delivery** | `/blog/generator-diesel-lpg-delivery-lahore/` | `src/data/articles.js` (ID: 4) | [`docs/pages/subpages/generator-diesel-lpg-delivery-lahore.md`](./pages/subpages/generator-diesel-lpg-delivery-lahore.md) |
| **IoT Telemetry & Smart Fuel Calibration** | `/blog/iot-telemetry-fuel-delivery/` | `src/data/articles.js` (ID: 5) | [`docs/pages/subpages/iot-telemetry-fuel-delivery.md`](./pages/subpages/iot-telemetry-fuel-delivery.md) |
| **Calibrated Telemetry Bowser Fleet** | `/blog/zyphuel-calibrated-telemetry-fleet/` | `src/data/articles.js` (ID: 6) | [`docs/pages/subpages/zyphuel-calibrated-telemetry-fleet.md`](./pages/subpages/zyphuel-calibrated-telemetry-fleet.md) |
| **Global vs Pakistan Fuel Delivery Benchmarks** | `/blog/global-vs-pakistan-on-demand-fuel-delivery-benchmarks/` | `src/data/articles.js` (ID: 7) | [`docs/pages/subpages/global-vs-pakistan-on-demand-fuel-delivery-benchmarks.md`](./pages/subpages/global-vs-pakistan-on-demand-fuel-delivery-benchmarks.md) |
| **Can You Buy Petrol Online? Complete Ordering Guide** | `/blog/can-you-buy-petrol-online-how-to-order-guide/` | `src/data/articles.js` (ID: 8) | [`docs/pages/subpages/can-you-buy-petrol-online-how-to-order-guide.md`](./pages/subpages/can-you-buy-petrol-online-how-to-order-guide.md) |
| **Emergency Petrol Delivery Near Me Roadside Guide** | `/blog/emergency-petrol-delivery-near-me-roadside-guide/` | `src/data/articles.js` (ID: 9) | [`docs/pages/subpages/emergency-petrol-delivery-near-me-roadside-guide.md`](./pages/subpages/emergency-petrol-delivery-near-me-roadside-guide.md) |
| **Petrol Price Today Pakistan & Cost Calculator** | `/blog/petrol-price-today-pakistan-fuel-delivery-cost-calculator/` | `src/data/articles.js` (ID: 10) | [`docs/pages/subpages/petrol-price-today-pakistan-fuel-delivery-cost-calculator.md`](./pages/subpages/petrol-price-today-pakistan-fuel-delivery-cost-calculator.md) |

---

## 4. Core System Architecture & Vibe-Coding Context Directory (`docs/vibe-coding/`)

| Document | Purpose | File Link |
| :--- | :--- | :--- |
| **Vibe Coding Guide** | Context files guide & golden rules | [`docs/vibe-coding/README.md`](./vibe-coding/README.md) |
| **Architecture** | High-level solution design, tech stack & data flow | [`docs/vibe-coding/architecture.md`](./vibe-coding/architecture.md) |
| **Phases** | Product milestones and build phases (Phase 1–7) | [`docs/vibe-coding/phases.md`](./vibe-coding/phases.md) |
| **Database & Storage**| Client schemas, SessionStorage & LocalStorage contracts | [`docs/vibe-coding/database.md`](./vibe-coding/database.md) |
| **Prompts** | AI system prompts and WhatsApp dispatch templates | [`docs/vibe-coding/prompts.md`](./vibe-coding/prompts.md) |
| **Security** | Input sanitization, CORS proxies, rate limits & anti-spam | [`docs/vibe-coding/security.md`](./vibe-coding/security.md) |
| **Error Handling** | Failover strategy, toast bus & validation error states | [`docs/vibe-coding/error-handling.md`](./vibe-coding/error-handling.md) |
| **Generator Prompt** | Meta-prompt for feature expansions | [`docs/vibe-coding/generator-prompt.md`](./vibe-coding/generator-prompt.md) |

---

## 5. Real-Time Development & Chat Session Logs (`docs/chat/`)

| Session Date | Scope & Key Focus | File Link |
| :--- | :--- | :--- |
| **2026-09-19** | Retail Pump Markup (+Rs. 2.50), UI De-cluttering, Vibe-Coding Context Files & Robots.txt Protocol | [`docs/chat/chat-history-2026-09-19.md`](./chat/chat-history-2026-09-19.md) |

---

## 6. Audit & Performance Reports (`docs/audits/`)

| Audit Date | Scope & Key Findings | File Link |
| :--- | :--- | :--- |
| **2026-10-31** | **Coverage actions, third-party deferral and edge caching**: the 31 Oct export (14 indexed / 3 not, 9–57 impressions/day) plus a Lighthouse mobile baseline of 32 / 48 / 36 for `/services/`, `/download/`, `/order/` — all three already at SEO 100. AdSense was moved off the critical path (~223 KB of third-party JS), HTML and the three commercial routes now send `s-maxage=600`, below-the-fold sections are paint-contained, the home page links to all three pages from body copy, and the `/order/` “delivery speed” contradiction was removed. Includes a master plan and measured before/after Lighthouse runs (`/services/` 32→53, `/order/` 36→56, `/download/` 48→51). | [`docs/reports/2026-10-31-coverage-and-speed-report.md`](./reports/2026-10-31-coverage-and-speed-report.md) · [master plan](./seo/2026-10-31-indexing-master-plan.md) |
| **2026-10-31** | **Sitemap redirect loop + restored activity graph**: `/sitemap/` was answering `301 → itself` for 50 hops, which breaks any trailing-slash sitemap submission; both `/sitemap` and `/sitemap/` now resolve to `/sitemap.xml` in one hop. The live XML was already valid (200, `application/xml`, 23 URLs, 23 `lastmod`). The three un-indexed URLs were re-verified with a Googlebot UA and all pass. The repository change-velocity graph is restored as a generated SVG+PNG (`scripts/make-activity-graph.mjs`) and replaces the Mermaid `xychart-beta` block GitHub could not render. | [`docs/reports/2026-10-31-sitemap-loop-and-activity-graph.md`](./reports/2026-10-31-sitemap-loop-and-activity-graph.md) |
| **2026-10-31** | **Indexing depth, chart PNGs and hours verification**: the three un-indexed URLs were confirmed technically indexable and given unique prerendered depth, fee tables and schema; FAQ structured data now matches visible content 34/34; Android 7.0 and iOS availability claims corrected; 2 new articles; all 20 charts rasterised to PNG for reliable GitHub display. | [`docs/reports/2026-10-31-indexing-depth-and-hours-verification.md`](./reports/2026-10-31-indexing-depth-and-hours-verification.md) |
| **2026-10-30** | **Scroll animation, live-site speed, hours and indexing**: 1,500 hero frames converted to WebP (97.5 MB → 50.9 MB), 3D carousel art 18.7 MB → 1.0 MB, canvas/progress verified on the built site, operating-hours cards labelled and schema split, and the three un-indexed URLs proven indexable with the remaining owner-only actions listed. | [`docs/reports/2026-10-30-scroll-frames-speed-indexing-report.md`](./reports/2026-10-30-scroll-frames-speed-indexing-report.md) |
| **2026-10-29** | **Latest mobile Lighthouse report — Home + Services**: both Performance **46/100**, LCP 9.7 s / 8.4 s; target 67 not met. Includes a committed 2D SVG graph and full metrics. | [`docs/reports/2026-10-29-mobile-lighthouse-home-services.md`](./reports/2026-10-29-mobile-lighthouse-home-services.md) |
| **2026-10-29** | **Scroll/speed/indexing/hour investigation** — 5 canvas frame redraw fixes, remote TTFB ranges, hidden Home carousel transfer, schedule-card clarification, sitemap/indexability facts, and honest indexing/deployment limits; includes a GitHub-rendered 2D chart. | [`docs/reports/2026-10-29-scroll-speed-indexing-report.md`](./reports/2026-10-29-scroll-speed-indexing-report.md) |
| **2026-10-28** | **Mobile Lighthouse audit** — Lighthouse 12 on the production build: /services/ **32** (LCP 10.9 s, TBT 1,490 ms, 4,052 KiB) after the frame work vs **37** (21,055 KiB) with the eager loader; /download/ unscored (`NO_LCP`). Diagnosis: Style & Layout 6,189 ms and a 471 KB PDF/barcode chunk, not frames. Five prioritised next steps. | [`docs/audits/2026-10-28-mobile-lighthouse-audit.md`](./audits/2026-10-28-mobile-lighthouse-audit.md) |
| **2026-10-21** | Competitor Gap Analysis (PK + global), Responsiveness Fixes (Order page 233px mobile overflow, 3D carousel page scroll), Full Lighthouse Scores (Home Desktop 99 / Mobile 64; Order Desktop 98 / Mobile 56) with measured root causes and next-step backlog | [`docs/audits/2026-10-21-audit.md`](./audits/2026-10-21-audit.md) |

---

## 7. Consolidated Change Reports (`docs/reports/`)

| Report Date | Scope & Key Contents | File Link |
| :--- | :--- | :--- |
| **Hub** | Reports Hub — every audit, QA pass and change report in one index, with every chart committed as both SVG and PNG | [`docs/reports/README.md`](./reports/README.md) |
| **2026-10-29** | Latest mobile Lighthouse report — Home/Services 46/100 each, 67 target not met, includes GitHub-visible 2D chart | [`docs/reports/2026-10-29-mobile-lighthouse-home-services.md`](./reports/2026-10-29-mobile-lighthouse-home-services.md) |
| **2026-10-29** | Scroll animation, production response times, indexing state and operating-hours clarification, with 2D TTFB range chart | [`docs/reports/2026-10-29-scroll-speed-indexing-report.md`](./reports/2026-10-29-scroll-speed-indexing-report.md) |
| **2026-10-28** | Search Console Indexing & Visibility Report — read from the owner's Coverage + Performance exports: 14 indexed / 3 not, the two critical reasons, 1 click / 17 question-filtered impressions, five code fixes, and the items only the owner can resolve | [`docs/reports/2026-10-28-search-console-indexing-report.md`](./reports/2026-10-28-search-console-indexing-report.md) |
| **2026-10-26** | Whole Website Report — every route with its HTML weight, word count, title/description length, JSON-LD coverage, indexing state and feature status | [`docs/reports/2026-10-26-whole-website-report.md`](./reports/2026-10-26-whole-website-report.md) |
| **2026-10-26** | Every website change from `6dfe8ed` → `18db378`: app version sync, performance (113.9 → 28.5 kB gzip entry JS), Technical SEO, AEO, GEO, urgent-tier removal, FAQ overlap bug, order stepper responsiveness, truthfulness audit and open items | [`docs/reports/2026-10-26-website-changes-report.md`](./reports/2026-10-26-website-changes-report.md) |

---

## 8. Quality Assurance (`docs/qa/`)

| Report Date | Scope & Score | File Link |
| :--- | :--- | :--- |
| **2026-10-26** | Full manual + automated QA of all 17 routes with Mermaid score charts (Security 98, AEO 92, GEO 90, SEO tech 95, Build 87, Mobile 82, Perf 78, A11y 75, Trust 55 — overall 81/100) | [`docs/qa/2026-10-26-full-qa-report.md`](./qa/2026-10-26-full-qa-report.md) |

---

## 9. Search Engine Operations Playbooks (`docs/seo/`)

Owner-only steps that no script or agent can perform on the owner's behalf, written as exact clicks with the expected result at each stage.

| Date | Scope | File Link |
| :--- | :--- | :--- |
| **2026-10-31** | **Visual click-by-click walkthrough** for requesting indexing of `/services/`, `/download/` and `/order/`: 4 annotated interface diagrams (URL Inspection live test, Request Indexing, Pages → Validate Fix, Bing URL Submission), expected result at every step, failure table, copy-paste checklist and a realistic 6-week timeline | [`docs/seo/2026-10-31-request-indexing-walkthrough.md`](./seo/2026-10-31-request-indexing-walkthrough.md) |
| **2026-10-28** | **Search Console & Bing Webmaster playbook for the 3 un-indexed URLs** (`/services/`, `/download/`, `/order/`): pre-flight proof table (all 3 return 200, index/follow, self-canonical, sitemap 19 URLs, key file 200 `text/plain`), GSC 7 steps with the Reason-column decision table and Live Test acceptance criteria, Bing 6 steps incl. the `msvalidate.01` verification that clears the IndexNow `403 UserForbiddedToAccessSite`, expected timeline, 14-day decision tree, and the list of what no code change can fix | [`docs/seo/2026-10-28-search-console-bing-indexing-playbook.md`](./seo/2026-10-28-search-console-bing-indexing-playbook.md) |
| **2026-10-28** | **90-day backlink & Google Business Profile plan for Lahore**: domain-first sequencing rule, SAB setup with the 17 real service areas and the exact hours/pricing that match the permanent rules, video-verification shot list, NAP canonical strings, 9-platform citation build order with costs, platforms to avoid (incl. Facebook Marketplace's flammable-goods ban and bulk directory services), the review engine with Whitespark factor rankings, GBP services/posts priority, 8–12 genuine link tactics, weekly measurement routine and 30/60/90 checkpoints | [`docs/seo/2026-10-28-backlink-and-gbp-90-day-plan.md`](./seo/2026-10-28-backlink-and-gbp-90-day-plan.md) |
