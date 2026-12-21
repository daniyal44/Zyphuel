# Multi-Agent Coordination Protocol: AITMPL Ecosystem

## Agent Architecture
This project has access to **425 specialized subagents** across 28 functional domains:
- **Architecture & Modernization**: `architecture-critic`, `scaffolder`, `legacy-analyst`, `version-delta-analyst`
- **Quality & Security**: `security-auditor`, `test-engineer`, `code-simplifier`, `accessibility-tester`
- **Domain Specialists**: Cloud (AWS, Azure, GCP), Data (Airflow, BigQuery, ClickHouse), Web (React, Next.js, Vite), AI/ML (Deep Research, Prompt Engineering)

## Coordination Rules
1. **Discovery**: Look up agent instructions in `.claude/agents/<agent-name>.md` or `.agents/agents/<agent-name>.md`.
2. **Execution**: Activate skills corresponding to agent specialties from `.agents/skills/<skill-name>/SKILL.md`.
3. **Tools**: Use MCP tools declared in `.mcp.json` when external execution is required.
4. **Automated Documentation Updates (MANDATORY)**:
   - Every single page and subpage has a dedicated `.md` documentation file in `docs/pages/` and `docs/pages/subpages/` (indexed in `docs/README.md`).
   - Whenever ANY change, refactor, styling update, pricing modification, or feature addition is made to any page, component, or data file, you **MUST ALWAYS** immediately update the corresponding `.md` file with the exact modifications, updated parameters, and changelog.
5. **GitHub Repository Synchronization & Up-to-Date Commits (MANDATORY)**:
   - Always keep the remote GitHub repository (`origin/main`) 100% up to date after every user requirement, feature, styling update, or refactor.
   - Stage all modified files (`git add .`), create a clean and descriptive commit, and immediately push (`git push origin main`).
   - Never leave local changes uncommitted or unpushed.

## Core Business Logic & Pricing Rules (Permanent Memory)
- **Refueling Targets**: Strictly 4 application targets (Car/Sedan/SUV, Motorbike/Scooter, Standby Generator, Commercial Machinery). Jerrycan / Safe Storage Drum is completely removed.
- **Minimum & Maximum Fuel Volume**: Strictly **5 Litres minimum** up to **15 Litres maximum** per doorstep delivery order (sub-5L clamped to 5L, capped at 15L max; step: +1L; chips: `[5, 7, 10, 12, 15]` with 15L Max capacity indicator).
- **Doorstep Delivery Charges**: Fixed **Rs. 300.00** nominal fee for orders up to **10 Litres** (5L–10L). For high-capacity orders between **11 Litres and 15 Litres Max**, fees are strictly scaled between **Rs. 300.00 and Rs. 400.00** with a linear +Rs. 20/L step (11L = Rs. 320, 12L = Rs. 340, 13L = Rs. 360, 14L = Rs. 380, 15L = Rs. 400). Do not display legacy `(Order <10)` or `Fixed Rate (≤10L)` tags.
- **Retail Pump Margin Markup**: Controlled margin of **+Rs. 5.00/L** (`PUMP_RATE_MARKUP = 5.00`) across Petrol, Diesel, and High-Octane over official OGRA ex-depot rates.
- **No Urgent / Express Tier (Permanent)**: Urgent priority delivery is permanently removed. There is exactly ONE delivery window and NO express surcharge. Never re-introduce an urgent tier, priority queue or priority fee.
- **Delivery Windows** (single tier only):
  - Simple Dispatch: Strictly **Within 45 Mins**
  - Urgent / express dispatch: permanently removed — do not re-add
- **Online Order Intake & Strict 10:00 PM Cutoff**:
  - **RETIRED (PERMANENT)**: The "Every day 8:00 AM – 10:00 PM" online doorstep order intake window statement and its meaning are permanently removed. Do NOT reintroduce an online ordering schedule, daily intake window, or "8:00 AM – 10:00 PM" ordering hours. There is no advertised online order intake schedule.
  - **Strict Night Cutoff (10:00 PM – 8:00 AM PKT)** (functional control, not an advertised schedule): The "Complete Order" button (`.truck-button`, `#truck-submit-btn`) is strictly hidden and never shown under any circumstances. A dedicated Night Cutoff alert card is rendered with a live PKT clock and direct 24/7 WhatsApp emergency helpline. Server-side guard (`plugins/zyphuel-order-guard/zyphuel-order-guard.php`) rejects order submissions with 403 Forbidden.
  - Customer support desk & office verification schedule (the only advertised hours):
    - Monday – Thursday: 10:00 AM – 8:00 PM
    - Friday: 10:00 AM – 1:00 PM & 2:00 PM – 4:00 PM (Friday break 1:00 PM – 2:00 PM)
    - Saturday – Sunday: 10:00 AM – 2:00 PM
    - WhatsApp emergency helpline operates 24/7 on-demand at `+92 3230-112464`.
  - WhatsApp emergency helpline operates **24/7 on-demand** at `+92 3230-112464`.
- **Startup Identity**: Single persistent transparency statement on Home hero; never duplicated on child pages.
- **Automated Dispatch & WhatsApp**: Direct WhatsApp pre-filled dispatch link to `+92 3230-112464`.
- **App Store Badges & 100% Genuine Transparency (Strictly No Fake Links)**:
  - Google Play and Apple App Store apps are currently in development and **NOT yet launched** on official stores.
  - **Google Play Badge**: Must strictly remain a non-clickable disabled badge (`span.store-badge.play-store.disabled`) labeled **"Launch Soon"** with `pointer-events: none`.
  - **Apple App Store Badge**: Must strictly remain a non-clickable disabled badge (`span.store-badge.app-store.disabled`) labeled **"Coming Soon"** with `pointer-events: none`.
  - **STRICT PROHIBITION**: NEVER create fake, deceptive, or misleading store links that redirect Google Play or App Store clicks to an APK download file or web ordering page. This damages user trust, misleads the public, and causes customer complaints.
  - **Official Android App Distribution**: Android app is exclusively and transparently distributed via the official **Direct APK Download** button (`#direct-apk-download-btn`, `.btn-download-main`, `href="/APK/Zyphuel.apk"`, `download="Zyphuel.apk"`).
- **Website Information Consistency & Truthfulness**:
  - All articles, pages, cards, and metadata must contain 100% genuine, consistent, verified information.
  - Zero discrepancies: hours, pricing, targets, and contact details must match identically across all pages.
- **No Git Graphs / Telemetry on Customer-Facing Web**:
  - Git commit activity, graphs, engineering charts, and repository telemetry must NEVER be displayed on the customer-facing website.
- **Repository Activity Graph (Permanent — Do Not Remove)**:
  - The user explicitly requires the codebase-change graph to stay in the repository. It was once purged and had to be restored; never delete it again.
  - Files: `docs/reports/charts/development-activity.svg` + `.png`, generator `scripts/make-activity-graph.mjs`. It is embedded in `README.md` and `docs/reports/README.md`.
  - Every push that changes repository history must refresh it: `node scripts/make-activity-graph.mjs` (x-axis = ISO week, left y-axis = commits, right y-axis = files changed).
  - Never draw it with Mermaid `xychart-beta` — GitHub does not render that diagram type, which is exactly why the graph looked missing. Use the committed SVG/PNG.
  - Numbers must come from `git log`, never be hand-typed, and the committed image must stay consistent with the table above it.
- **MANDATORY Language & Communication Rule (PERMANENT & HIGHEST PRIORITY)**:
  - **User ki strictly preferred language ROMAN URDU hai**.
  - **Har jawab Roman Urdu mein dena hai** (Latin script only, e.g. "Theek hai bhai, sab samajh aa gaya").
  - **Urdu script (اردو رسم الخط) bilkul use nahi karni**.
  - **English technical words aur common terms** (jaise `prompt`, `language setup`, `AI`, `server`, `build`, `API`, `commit`, `deployment`, `branch`, etc.) waise hi English mein likhe ja sakte hain.
  - **Agar user English mein bhi likhe**, tab bhi jawab strictly **Roman Urdu** mein hi dena hai, jab tak user clear na kahe ke "English mein jawab do".
  - **Jawab ka lehja hamesha simple, natural, friendly aur concise rakhna hai**.
  - **Har naye chat aur conversation turn mein isi language setup ko permanently follow karna hai**.


