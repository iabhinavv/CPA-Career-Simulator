# E2E Test Infrastructure & Verification Specification
## The CPA — Certified Public Accountant Career Simulator

**Document Version**: 1.0.0  
**Author**: Worker 1 (E2E Testing Track Specialist)  
**Target System**: The CPA — Certified Public Accountant Career Simulator  
**Repository**: `/Users/abhinavverma/Downloads/Claude/CPA-Game`  
**Execution Environment**: Python 3 Standard Library (Zero External Dependencies)

---

## 1. E2E Testing Philosophy & Core Principles

The testing framework for "The CPA — Certified Public Accountant Career Simulator" is engineered around five fundamental principles:

1. **Requirements-Driven & Opaque-Box Validation**:
   Tests treat the game as an integrated system, validating behavior against authoritative accounting standards (US GAAP, AICPA GAAS, PCAOB AS, IRC, GASB, SSAE) and engine specifications without coupling to internal private implementation details.

2. **Zero External Dependencies**:
   The entire test harness runs out of the box with standard Python 3 (`unittest` runner, standard library modules `json`, `re`, `html`, `os`, `sys`, `time`). No external test runners, virtual environments, or package managers (`npm`, `pip`, `pytest`) are required.

3. **Multi-Tiered Verification Depth**:
   Tests are partitioned into 4 distinct verification tiers spanning breadth (Tier 1: Feature Coverage), robustness (Tier 2: Boundary & Corner Cases), multi-system interaction (Tier 3: Cross-Feature Combinations), and end-to-end user journeys (Tier 4: Real-World Scenarios).

4. **Forensic Integrity & Non-Fabrication**:
   Tests execute genuine evaluations, parse real files, simulate authentic state transitions, calculate exact mathematical assertions, and verify real accounting logic. Hardcoded pass flags, dummy assertions, or artificial test facades are strictly forbidden.

5. **Self-Contained & Deterministic**:
   All tests are 100% deterministic, operate completely offline, and can be executed repeatedly in any order without side-effects or state pollution.

---

## 2. Feature Inventory

The test infrastructure covers the complete feature matrix of the application:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          CPA SIMULATOR FEATURE INVENTORY                     │
├──────────────────────────┬──────────────────────────────────────────────────┤
│ Category                 │ Features & Capabilities                          │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 1. CPA Evolution         │ • AUD (Auditing & Attestation — AICPA AU-C/PCAOB)│
│    Curriculum            │ • FAR (Financial Accounting & Reporting — ASC)   │
│    (6 Subjects)          │ • REG (Taxation & Regulation — IRC / Cir. 230)   │
│                          │ • BAR (Business Analysis & Reporting — GASB/Cost)│
│                          │ • ISC (Information Systems & Controls — SOC/ITGC)│
│                          │ • TCP (Tax Compliance & Planning — SALT/GILTI)   │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 2. Career Progression    │ • Act I: Staff Accountant / Audit Associate      │
│    (3-Act Campaign Arc)  │ • Act II: Senior Associate / Accounting Manager  │
│                          │ • Act III: Audit Partner / MD / CFO Specialization│
│                          │ • Act Transition Locks & Unlocks                 │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 3. Standing Meters       │ • Audit Quality (0 - 100, Clamped)               │
│    & Stats Engine        │ • Ethics & Independence (0 - 100, Clamped)       │
│                          │ • Client Trust & Board Confidence (0 - 100)      │
│                          │ • Risk Exposure (0 - 100, Clamped, Inverse)      │
│                          │ • Realization / Billable P&L ($K, Unbounded +/-) │
│                          │ • Knowledge XP (Monotonically Increasing)        │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 4. Crisis Engine         │ • Risk Breach Trigger (`risk > 90`)              │
│                          │ • Ethics Breach Trigger (`ethics < 20`)          │
│                          │ • Dynamic Queue Splicing                         │
│                          │ • Historical Scandals (Enron, WorldCom, Wirecard)│
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 5. CPA Pedia             │ • Knowledge Concept Cards Catalog                │
│                          │ • Subject & Category Taxonomy                    │
│                          │ • Statutory / Codification Rule Citations        │
│                          │ • Persistent Concept Unlocking (`localStorage`)  │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 6. Free Play / Drill     │ • Unrestricted Subject & Act Filtering           │
│    Mode                  │ • Independent Sandboxed State                    │
│                          │ • Instant Answer Feedback & Solution Explanations│
├──────────────────────────┼──────────────────────────────────────────────────┤
│ 7. Terminal UI & SPA     │ • Bloomberg/FactSet-Inspired Dark Aesthetic      │
│    Shell                 │ • Live Market/Audit Wire Ticker                  │
│                          │ • Interactive Financial Exhibits & Workpapers    │
│                          │ • Formula Scratchpad & Calculator                │
│                          │ • Performance Debrief Modal & Letter Grading     │
│                          │ • 100% Standalone Offline Operation (Zero CDN)   │
└──────────────────────────┴──────────────────────────────────────────────────┘
```

---

## 3. 4-Tier Testing Methodology

```
                   ▲
                  / \
                 /   \
                /  4  \      Tier 4: Real-World Scenarios & Full Lifecycles
               /───────\
              /    3    \    Tier 3: Cross-Feature Combinations & Crisis Injections
             /───────────\
            /      2      \  Tier 2: Boundary, Extreme Limits & Corner Cases
           /───────────────\
          /        1        \ Tier 1: Feature Coverage Across All 6 CPA Subjects
         /───────────────────\
```

### Tier 1: Feature Coverage (Breadth & Baseline Functionality)
- **Scope**: Verifies that every subject area, game mode, screen, and knowledge catalog item functions correctly under nominal conditions.
- **Requirements**:
  - Minimum of $\ge 5$ distinct test validations per CPA Evolution subject (AUD, FAR, REG, BAR, ISC, TCP).
  - Act I, Act II, Act III queue construction and sequence ordering.
  - Free Play mode filtering by subject and act.
  - CPA Pedia catalog structure, card definitions, and lookup mechanics.
  - Scenario schema compliance (title, prompt, exhibits, 4 options, worked solutions, citations).

### Tier 2: Boundary & Corner Cases (Limits & Extremities)
- **Scope**: Stress-tests all arithmetic, stat update engines, boundary conditions, and invalid inputs.
- **Requirements**:
  - Clamping mechanics for `auditQuality`, `ethics`, `clientTrust`, and `risk` at boundaries ($0$ and $100$).
  - Negative P&L and massive deficit accumulation (e.g. $-\$500,000$).
  - Zero stat handling (ensures no division by zero or NaN rendering).
  - Extreme positive/negative stat delta application in a single turn (e.g., $\Delta \text{ethics} = -50$, $\Delta \text{risk} = +60$).
  - Single-option edge cases, empty input guards, and malformed data protection.

### Tier 3: Cross-Feature Combinations (Inter-System Interactions)
- **Scope**: Validates interactions between independent subsystems.
- **Requirements**:
  - Dynamic Crisis Triggering: Crisis injected into queue if and only if `risk > 90` or `ethics < 20`.
  - Act Transition Locks: Player cannot advance to next Act until current Act queue is completed and minimum score threshold is satisfied.
  - Discipline Branch Selection in Act III: Dynamic queue instantiation based on chosen track (`BAR`, `ISC`, or `TCP`).
  - CPA Pedia unlock integration: Scenario resolution triggers corresponding card unlock via `conceptKey` without duplicate entries.
  - Campaign vs Free Play state isolation: Free play actions do not mutate active campaign save files.

### Tier 4: Real-World Scenarios (Full Lifecycle End-to-End Simulation)
- **Scope**: End-to-end simulation of multi-turn user career journeys.
- **Requirements**:
  - Complete 3-Act campaign playthrough from Staff Accountant to Managing Partner.
  - High-risk / low-ethics path triggering historical crisis, followed by survival path recovery.
  - Catastrophic failure path leading to regulatory collapse / game over.
  - Accurate calculation of final performance debrief metrics, letter grades (A/B/C/D/F), and topic mastery percentages.

---

## 4. Acceptance Criteria Matrix

| ID | Criterion | Validation Method | Target Status |
| :--- | :--- | :--- | :--- |
| **AC-01** | Zero External Dependencies | Pure Python 3 standard library execution (`python3 tests/run_tests.py`) | MANDATORY |
| **AC-02** | 6 CPA Subjects Validated | Schema, formula, and solution checks across AUD, FAR, REG, BAR, ISC, TCP | MANDATORY |
| **AC-03** | 4-Option MCQ Compliance | Every scenario contains exactly 4 options (A, B, C, D) with valid deltas | MANDATORY |
| **AC-04** | Authoritative Citations | Every scenario references valid GAAP (ASC), GAAS (AU-C/PCAOB), IRC, or SOC codes | MANDATORY |
| **AC-05** | Standing Meter Clamping | Engine clamps stats strictly within $[0, 100]$; unbounded P&L arithmetic | MANDATORY |
| **AC-06** | Dynamic Crisis Injections | Engine triggers crises dynamically on `risk > 90` or `ethics < 20` | MANDATORY |
| **AC-07** | CPA Pedia Persistence | Concept cards unlock on scenario completion and support serialization | MANDATORY |
| **AC-08** | DOM & UI Verification | `index.html` contains all necessary terminal containers, meters, and zero CDN tags | MANDATORY |
| **AC-09** | 100% Test Pass Rate | All tests across Tiers 1-4 execute cleanly with exit code 0 | MANDATORY |

---

## 5. Test Suite File Organization

```
/Users/abhinavverma/Downloads/Claude/CPA-Game/
├── TEST_INFRA.md              # Test Philosophy, Architecture & Acceptance Criteria
├── TEST_READY.md              # Test Execution Guide & Test Count Inventory
└── tests/
    ├── run_tests.py           # Master CLI Test Runner with Rich ANSI Terminal UI
    ├── test_scenarios.py      # Scenario Content & Schema Validation (AUD, FAR, REG, BAR, ISC, TCP, Crises)
    ├── test_engine.py         # State Machine, Progression, Clamping & Crisis Trigger Simulation
    ├── test_pedia.py          # CPA Pedia Concept Cards, Taxonomy & Unlock Validation
    └── test_web_app.py        # Web Application Shell, DOM Elements & Offline CDN Audit
```

---

## 6. Execution Command

```bash
python3 tests/run_tests.py
```

Optional Flags:
- `--tier 1 | 2 | 3 | 4`: Filter execution to a specific testing tier.
- `--module <name>`: Run a specific test module (e.g., `scenarios`, `engine`, `pedia`, `web_app`).
- `--verbose`: Enable detailed per-test output and step logging.
