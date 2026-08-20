# The CPA — Certified Public Accountant Career Simulator

[![CPA Evolution 2024+](https://img.shields.io/badge/Curriculum-AICPA%20%26%20NASBA%20CPA%20Evolution%202024+-blue.svg)](#cpa-evolution-curriculum-mapping)
[![Tech Stack](https://img.shields.io/badge/Stack-Vanilla%20JS%20%7C%20HTML5%20%7C%20CSS3%20%7C%20Python%203-green.svg)](#architecture--runtime-model)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(100%25%20Standalone)-brightgreen.svg)](#architecture--runtime-model)

A high-density financial terminal simulation game modeling the entire career arc of a Certified Public Accountant — from a first-year **Staff Associate** ticking workpapers and footing trial balances to an **Audit Partner / CFO** defending technical GAAP opinions and navigating SEC/PCAOB crisis restatements.

Aligned with the **2024+ AICPA & NASBA CPA Evolution model**, the simulator tests candidates across **3 Core disciplines (AUD, FAR, REG)** and **3 specialized Discipline tracks (BAR, ISC, TCP)**, incorporating authentic accounting exhibits, real-world fraud scandals, step-by-step worked GAAP/GAAS/IRC solutions, dynamic crisis alerts, and a persistent **CPA Pedia** knowledge base.

---

## Table of Contents
1. [Key Features](#key-features)
2. [CPA Evolution Curriculum Mapping](#cpa-evolution-curriculum-mapping)
3. [3-Act Career Arc Progression](#3-act-career-arc-progression)
4. [Standing Meters & State Engine](#standing-meters--state-engine)
5. [Dynamic Accounting Crisis Interceptions](#dynamic-accounting-crisis-interceptions)
6. [CPA Pedia & Knowledge Catalog](#cpa-pedia--knowledge-catalog)
7. [How to Run](#how-to-run)
8. [Architecture & Runtime Model](#architecture--runtime-model)
9. [Scenario Authoring Schema](#scenario-authoring-schema)
10. [Test Suite & Forensic Verification](#test-suite--forensic-verification)

---

## Key Features

- **100% Standalone & Offline Ready**: Zero external `npm` packages, zero CDN `<script>` tags, zero build steps. Runs directly in any modern browser.
- **Bloomberg / EDGAR Terminal Aesthetic**: High-density dark financial theme (`:root` CSS variables, tabular monospace numerals, custom scrollbars, animated tickers).
- **Authentic Accounting Exhibits**: Multi-tab workpapers including Unadjusted Trial Balances, Vendor Invoice samples, Form 1040/1120 Schedule M-1s, Audit Confirmation Logs, and FASB ASC / IRC statutory excerpts.
- **No Mental Math Shortcuts**: Fixed financial data requires genuine mathematical calculations (ASC 606 revenue allocations, ASC 842 lease testing, Dollar-Unit MUS sampling, IRC §351 basis rollforwards).
- **Step-by-Step Worked Solutions**: Every decision reveals comprehensive solutions with authoritative codification citations (e.g. *ASC 606-10-25*, *AU-C 500*, *IRC §1031*, *PCAOB AS 2401*).
- **Real-World Historical Anchors**: Scenarios modeled directly on famous accounting cases (*Enron / Arthur Andersen*, *WorldCom*, *Wirecard*, *Satyam*, *Silicon Valley Bank*, *Colonial Bank*, *Toshiba*, *KPMG PCAOB Leaks*).
- **Dual Gameplay Modes**: Full **Career Campaign** (Act I → Act II → Act III with track specialization) and **Free Play Drill Bank** (targeted subject, act, and question type filtering).

---

## CPA Evolution Curriculum Mapping

Under the CPA Evolution initiative (effective 2024+), the Uniform CPA Examination tests all candidates on 3 Core sections and requires 1 specialized Discipline section:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                             CPA EVOLUTION (2024+)                           │
├──────────────────────────────────────┬──────────────────────────────────────┤
│            3 CORE SUBJECTS           │        3 DISCIPLINE SUBJECTS         │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ 1. FAR (Financial Accounting & Rep)  │ 4. BAR (Business Analysis & Rep)     │
│    - ASC 606 (Revenue Recognition)   │    - Technical Accounting (ASC 805)  │
│    - ASC 842 (Lease Accounting)      │    - Advanced Cost & Variance Analy. │
│    - ASC 326 (CECL Credit Losses)    │    - Financial Statement Ratio Deep  │
│    - Bond Amortization & Debt        │    - Managerial Capital Budgeting    │
│    - State & Local Government (GASB) │    - SEC Reporting & MD&A            │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ 2. AUD (Auditing & Attestation)      │ 5. ISC (Information Systems & Ctrl)  │
│    - Audit Risk Model (AR=IR×CR×DR)  │    - SOC 1 vs SOC 2 (Type I & II)    │
│    - PCAOB & GAAS Audit Opinions     │    - IT General Controls (ITGC)      │
│    - Audit Sampling & Confirmations  │    - COBIT & NIST Cybersecurity      │
│    - SOX 404 Internal Control Tests  │    - Data Privacy (GDPR, CCPA)       │
│    - Materiality & Tolerable Error   │    - Change Management Controls      │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ 3. REG (Taxation & Regulation)       │ 6. TCP (Tax Compliance & Planning)   │
│    - IRC Basis (Corp, S-Corp, P-Ship)│    - Advanced Flow-Through Entities  │
│    - Form 1040 Individual Tax Prep   │    - International Tax (GILTI, FDII) │
│    - Form 1120 M-1/M-3 Book vs Tax   │    - Multi-State Tax Nexus (SALT)    │
│    - Circular 230 Tax Preparer Rules │    - Estate, Gift & Trust Tax        │
│    - AICPA Code: Independence/Ethics │    - M&A Tax Structuring (338(h)(10))│
└──────────────────────────────────────┴──────────────────────────────────────┘
```

---

## 3-Act Career Arc Progression

| Act | Stage & Title | Firm / Organizational Setting | Curriculum Focus | Core Challenge & Legacy |
| :--- | :--- | :--- | :--- | :--- |
| **Act I** | **Staff Associate / Junior Accountant** | *Apex Assurance & Advisory LLP — Core Pool* | Foundational Core (AUD, FAR, REG) | Foot workpapers, verify AR confirmations, search for unrecorded liabilities, prepare Form 1040s.<br>**Legacy**: The associate whose workpapers never require re-testing. |
| **Act II** | **Senior Associate / Accounting Manager** | *Apex Technical Practice & Controller Desk* | Advanced Core & Supervisory Judgment | Technical memorandums (ASC 606, ASC 842), SOX 404 control deficiency grading, unadjusted audit differences.<br>**Legacy**: The manager who caught off-balance sheet liabilities before regulators arrived. |
| **Act III**| **Audit Partner / CFO / Managing Director** | *Executive Boardroom & Practice Leadership* | Discipline Tracks (**BAR**, **ISC**, **TCP**) + Crises | Sign audit opinions, select leadership tracks (CFO Advisory, IT Audit/Cyber, or Strategic Tax Partner), defend before SEC/PCAOB.<br>**Legacy**: The partner who stood firm when management demanded clean opinions on fabricated numbers. |

---

## Standing Meters & State Engine

The simulator tracks 6 live operational dimensions updated dynamically on every turn:

```javascript
const STATS = {
  auditQuality: 75,   // 0 to 100: Technical compliance & workpaper rigor (Starts at 75)
  ethics: 85,         // 0 to 100: AICPA Code of Conduct & SEC/PCAOB Independence (Starts at 85)
  clientTrust: 70,    // 0 to 100: Client rapport & Board confidence (Starts at 70)
  risk: 15,           // 0 to 100: Material misstatement exposure (INVERSE danger polarity)
  billablePL: 0,      // Billing Realization / Firm P&L in $K (+/-)
  xp: 0               // Cumulative CPE Knowledge points
};
```

### Polarity & Visual Mechanics
- **Risk Exposure**: Inverse polarity metric. Increases trigger red `flash-down` danger animations; decreases trigger green `flash-up` animations.
- **Audit & Market Wire**: Rolling 16-entry terminal ticker with simulated chronological timestamps (`08:30` ET market/audit desk open) recording engagement milestones and audit log deltas.
- **Realization Sparkline**: Real-time inline SVG sparkline displaying cumulative billing realization against a dashed zero-baseline.

---

## Dynamic Accounting Crisis Interceptions

Extreme stat deviations dynamically interrupt your desk queue with high-priority emergency alerts:

| Trigger Condition | Crisis Event | Historical Scandal Analogy | Required Response |
| :--- | :--- | :--- | :--- |
| **Risk Exposure > 90** | **SEC Form 8-K Restatement Emergency** | *Wirecard / Satyam* (€1.9B fake escrow) | Formally withdraw audit opinion under AU-C 560, notify SEC, and mandate immediate restatement. |
| **Ethics & Independence < 20** | **PCAOB Special Investigation & Subpoena** | *Arthur Andersen / Enron* (SOX 201 breaches) | Self-report independence violation, resign from engagement, and commission independent review. |
| **Ethics < 25 in Tax** | **IRS Circular 230 Tax Shelter Audit** | *KPMG Tax Shelters* (Son of BOSS) | Refuse to sign abusive basis shelter lacking economic substance (IRC § 7701(o)). |

---

## CPA Pedia & Knowledge Catalog

A persistent knowledge repository stored in browser `localStorage` (`cpa-sim-pedia-v1`).
- Every solved scenario unlocks corresponding **CPA Pedia Concept Cards**.
- Concept cards contain codification citations, summary explanations, and memory mnemonics (e.g., `OWNES` for ASC 842 lease classification, `CRIME` for COSO internal control framework).
- **Persistent Across Resets**: Concept cards remain unlocked across all game resets and Free Play sessions.

---

## How to Run

### Option 1: Built-in Local HTTP Server (Recommended)
Guarantees consistent `localStorage` persistence across all browser security policies:

```bash
# Navigate to project directory
cd /Users/abhinavverma/Downloads/Claude/CPA-Game

# Start Python 3 HTTP server
python3 serve.py
```

Then navigate to: **`http://127.0.0.1:8124`**

### Option 2: Direct Browser Launch
Double-click `index.html` or open directly in any browser:
```bash
open index.html
```

---

## Architecture & Runtime Model

```
/Users/abhinavverma/Downloads/Claude/CPA-Game/
├── index.html               # Master SPA: Terminal CSS, UI Screens, Core Engine State Machine
├── content-core.js          # AUD, FAR, REG Scenarios (Act I & Act II) + Worked Solutions
├── content-disciplines.js   # BAR, ISC, TCP Scenarios (Act II & Act III) + Worked Solutions
├── content-crises.js        # Historical Crises Scenarios (Enron, WorldCom, Wirecard, SVB)
├── content-pedia.js         # CPA Pedia Concept Database (Cards, Mnemonics, Formulas)
├── serve.py                 # Static development HTTP server with automatic port fallback
├── README.md                # Documentation & curriculum reference guide
└── tests/                   # Automated 4-Tier Test Suite
    ├── run_tests.py         # Master test runner
    ├── test_scenarios.py    # Schema & calculation verification
    ├── test_engine.py       # State machine, clamping, and crisis tests
    ├── test_pedia.py        # CPA Pedia persistence & unlocks verification
    └── test_web_app.py      # DOM, UI, and script integration tests
```

---

## Scenario Authoring Schema

Every scenario adheres to a strict typed interface:

```typescript
interface Scenario {
  id: string;                      // e.g. "AUD-ACT1-001"
  subject: "AUD" | "FAR" | "REG" | "BAR" | "ISC" | "TCP" | "CRISIS";
  act: 1 | 2 | 3;                  // 1 = Staff, 2 = Manager, 3 = Partner
  title: string;
  type: "quantitative" | "judgment" | "crisis";
  difficulty: "easy" | "moderate" | "hard";
  reading: string;                 // e.g. "AU-C 500 / ASC 210"
  anchor?: string;                 // Historical scandal (e.g. "Enron / SPEs")
  client: {
    name: string;
    industry: string;
    revenue?: string;
    auditContext?: string;
  };
  prompt: string;
  evidence?: Array<{
    title: string;
    type: "table" | "memo" | "workpaper" | "excerpt";
    content: any;
  }>;
  question: string;
  options: Array<{
    id: "A" | "B" | "C" | "D";
    text: string;
    isCorrect: boolean;
    statDeltas: {
      auditQuality?: number;
      ethics?: number;
      clientTrust?: number;
      risk?: number;
      billablePL?: number;
      xp?: number;
    };
    consequence: string;
  }>;
  workedSolution: {
    ruleCitation: string;
    formulaText?: string;
    stepByStep: string[];
    conceptKey: string;
  };
  conceptCard?: {
    term: string;
    subject: string;
    reading: string;
    explanation: string;
    mnemonic?: string;
  };
}
```

---

## Test Suite & Forensic Verification

The project includes an automated test runner validating the full stack across 4 tiers:

```bash
# Execute automated test suite
python3 tests/run_tests.py
```

### Coverage Tiers:
1. **Tier 1 — Feature Coverage**: Validates all 6 CPA Evolution subjects across Acts I, II, and III.
2. **Tier 2 — Boundary & Corner Cases**: Tests clamping on stat bounds [0, 100], negative realization, and invalid selections.
3. **Tier 3 — Cross-Feature Integration**: Verifies dynamic crisis injection upon Risk > 90 or Ethics < 20.
4. **Tier 4 — End-to-End Simulation**: Simulates complete playthroughs from Staff Associate to Managing Partner.

---
*The CPA Career Simulator — Built with integrity for aspiring Certified Public Accountants and audit professionals.*
