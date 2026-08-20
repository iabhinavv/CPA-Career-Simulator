/* =====================================================================
   THE CPA — CERTIFIED PUBLIC ACCOUNTANT CAREER SIMULATOR
   content-disciplines.js: Discipline Scenarios (BAR, ISC, TCP)
   Acts II (Senior Associate / Manager) & III (Partner / Practice Leader)
   ===================================================================== */

(function (global) {
  'use strict';

  // Ensure global CPA_CONTENT container exists
  global.CPA_CONTENT = global.CPA_CONTENT || {
    meta: {
      title: "The CPA — Certified Public Accountant Career Simulator",
      tagline: "Master the CPA Evolution through real-world audit, reporting, tax, and advisory dilemmas.",
      version: "1.0"
    },
    acts: {
      1: {
        act: 1,
        title: "Act I: Staff Associate",
        subtitle: "Core Foundations: AUD, FAR, REG",
        role: "Staff Accountant / Audit Associate",
        firm: "Sterling & Vanguard LLP — Regional Office",
        difficulty: "Foundational",
        intro: "You join the firm as a first-year associate. Your work revolves around core testing: inventory counts, bank reconciliations, unrecorded liabilities, 1040 tax schedules, and baseline ethics.",
        challenge: "Execute substantive procedures with precision, identify discrepancies, and maintain unwavering ethical standards.",
        legacy: "The foundational auditor whose workpapers were always tie-out ready."
      },
      2: {
        act: 2,
        title: "Act II: Senior Associate / Manager",
        subtitle: "Advanced Core & Cross-Discipline Applications",
        role: "Senior Associate / Audit Manager",
        firm: "Sterling & Vanguard LLP — Assurance & Advisory Practice",
        difficulty: "Intermediate / Advanced",
        intro: "Promoted to Senior Associate and stepping into management, you supervise engagements, calculate statistical sampling intervals, resolve complex GAAP/IRC dilemmas (ASC 606, ASC 842, ASC 740, IRC §351), and defend audit positions against aggressive client executives.",
        challenge: "Balance technical rigor, engagement budgets, client relationships, and audit independence.",
        legacy: "The trusted advisor and uncompromising gatekeeper of financial integrity."
      },
      3: {
        act: 3,
        title: "Act III: Partner / Managing Director / CFO",
        subtitle: "Discipline Mastery & Executive Leadership",
        role: "Partner / Practice Leader / CFO",
        firm: "Sterling & Vanguard LLP — National Specialized Practice",
        difficulty: "Expert / Crisis",
        intro: "Reaching the pinnacle of the profession, you lead a specialized discipline practice (BAR, ISC, or TCP) while navigating catastrophic historical crises and high-stakes executive decisions.",
        challenge: "Lead through volatility, master advanced specialized codifications, and protect the public interest at all costs.",
        legacy: "A titan of the profession whose standard of excellence shaped the industry."
      }
    },
    scenarios: [],
    crises: [],
    pedia: []
  };

  const disciplineScenarios = [
    /* =========================================================================
       BUSINESS ANALYSIS & REPORTING (BAR) — ACT II & ACT III
       ========================================================================= */

    {
      id: "BAR-ACT2-001",
      subject: "BAR",
      act: 2,
      title: "GASB 34 Property Tax Revenue & 60-Day Availability Rule",
      type: "quantitative",
      client: {
        name: "City of Oakridge",
        industry: "Municipal Government",
        revenue: "$85,000,000",
        auditContext: "Audit Senior testing General Fund property tax revenue under modified accrual."
      },
      prompt: "The City of Oakridge levied $20,000,000 of property taxes for the fiscal year ended June 30, Year 1. During Year 1, the City collected $17,500,000. Between July 1 and August 29, Year 1 (within the 60-day availability period), the City collected an additional $1,200,000. Between August 30 and December 31, Year 1, $800,000 was collected. The remaining $500,000 is estimated to be uncollectible. Determine property tax revenue to recognize in the General Fund (Modified Accrual) and on the Government-Wide Statement of Activities (Full Accrual).",
      evidence: [
        {
          title: "Property Tax Collection Schedule (GASB 33 / 34)",
          type: "table",
          content: [
            ["Collection Timing", "Amount", "Modified Accrual Treatment", "Full Accrual Treatment"],
            ["Collected during Fiscal Year", "$17,500,000", "Available -> Revenue", "Earned -> Revenue"],
            ["Collected within 60 Days Post-YE (Jul-Aug)", "$1,200,000", "Available -> Revenue", "Earned -> Revenue"],
            ["Collected after 60 Days (Sep-Dec)", "$800,000", "Deferred Inflow of Resources", "Earned -> Revenue"],
            ["Estimated Uncollectible", "$500,000", "Allowance / Net Revenue", "Allowance / Net Revenue"]
          ]
        }
      ],
      question: "What is the property tax revenue recognized in (1) the General Fund and (2) the Government-Wide Statement of Activities?",
      options: [
        {
          id: "A",
          text: "General Fund: $18,700,000 | Government-Wide: $19,500,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 5, risk: -10, billablePL: 450, xp: 180 },
          consequence: "Masterful application of GASB standards! You applied the 60-day availability rule for modified accrual and net realizable levy for full accrual."
        },
        {
          id: "B",
          text: "General Fund: $17,500,000 | Government-Wide: $20,000,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You omitted the 60-day subsequent collections ($1.2M) in the General Fund and failed to deduct the $500k uncollectible allowance in government-wide."
        },
        {
          id: "C",
          text: "General Fund: $19,500,000 | Government-Wide: $19,500,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 10, billablePL: -50, xp: 40 },
          consequence: "Modified accrual cannot recognize the $800,000 collected after the 60-day window; it must be classified as a Deferred Inflow of Resources."
        },
        {
          id: "D",
          text: "General Fund: $18,700,000 | Government-Wide: $18,700,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 50 },
          consequence: "Government-wide financial statements use full accrual (economic resources focus), recognizing all earned revenues regardless of the 60-day cash window."
        }
      ],
      workedSolution: {
        ruleCitation: "GASB Statement No. 33 / GASB Codification Section P70",
        formulaText: "General Fund Rev = $17.5M + $1.2M = $18,700,000. Gov-Wide Rev = $20.0M Levy - $500k Uncollectible = $19,500,000.",
        stepByStep: [
          "1. Modified Accrual Rule (General Fund): Property taxes are recognized as revenue only if they are 'measurable and available' to finance current-period expenditures (collected within the period or within 60 days thereafter).",
          "2. General Fund Revenue = Collections in fiscal year ($17,500,000) + Collections in 60-day window ($1,200,000) = $18,700,000.",
          "3. The $800,000 collected after 60 days is recorded as a Deferred Inflow of Resources (not revenue).",
          "4. Full Accrual Rule (Government-Wide): Revenues are recognized when the enforceable legal claim arises (the levy year), net of estimated uncollectible amounts.",
          "5. Government-Wide Revenue = Total Levy ($20,000,000) - Uncollectible Allowance ($500,000) = $19,500,000."
        ],
        conceptKey: "BAR_GASB34_FUND_ACCOUNTING"
      }
    },

    {
      id: "BAR-ACT2-002",
      subject: "BAR",
      act: 2,
      title: "GASB 54 Fund Balance Classifications (NU CAR)",
      type: "judgment",
      client: {
        name: "Clearwater County",
        industry: "County Government",
        revenue: "$120,000,000",
        auditContext: "Audit Manager reviewing governmental fund balance presentation."
      },
      prompt: "Clearwater County's General Fund has total assets of $15,000,000 and total liabilities of $3,000,000 (Fund Balance = $12,000,000). The county's accounts include: (1) Prepaid insurance and inventory of supplies: $500,000; (2) Unspent state highway grant legally restricted by statute for bridge maintenance: $2,000,000; (3) County Board formal ordinance committing funds for a new county jail: $4,000,000; (4) County Administrator's documented intent to allocate funds for park renovations: $1,500,000. Classify the $12,000,000 General Fund balance under GASB 54.",
      evidence: [
        {
          title: "GASB 54 Classification Hierarchy (NU CAR)",
          type: "table",
          content: [
            ["Category", "Constraint Level", "Clearwater County Allocation"],
            ["Nonspendable", "Not in spendable form / legally required intact", "$500,000 (Prepaids & Inventory)"],
            ["Restricted", "External constraints (creditors, grantors, law)", "$2,000,000 (State Highway Grant)"],
            ["Committed", "Highest level of decision-making authority (Board Ordinance)", "$4,000,000 (County Jail Ordinance)"],
            ["Assigned", "Government's expressed intent (Administrator)", "$1,500,000 (Park Renovation Intent)"],
            ["Unassigned", "Residual positive fund balance", "Remaining Balance"]
          ]
        }
      ],
      question: "What is the correct breakdown of Clearwater County's General Fund balance under GASB 54?",
      options: [
        {
          id: "A",
          text: "Nonspendable: $500k | Restricted: $2.0M | Committed: $4.0M | Assigned: $1.5M | Unassigned: $4.0M.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 400, xp: 160 },
          consequence: "Precise fund balance categorization! Residual unassigned balance equals $12M - $500k - $2M - $4M - $1.5M = $4.0M."
        },
        {
          id: "B",
          text: "Restricted: $6.0M (including County Board commitment) | Assigned: $2.0M | Unassigned: $4.0M.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "Internal County Board ordinances are 'Committed', not 'Restricted'. Restricted requires external constraints (state/federal/creditor)."
        },
        {
          id: "C",
          text: "Nonspendable: $500k | Committed: $7.5M | Unassigned: $4.0M.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You grouped external state grants and administrator intent into committed fund balance, violating GASB 54 definitions."
        },
        {
          id: "D",
          text: "Unassigned: $12,000,000 because all resources are held inside the General Fund.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: -10, risk: 15, billablePL: -150, xp: 10 },
          consequence: "Fund balance inside the General Fund must be segregated into the 5 distinct GASB 54 tiers."
        }
      ],
      workedSolution: {
        ruleCitation: "GASB Statement No. 54 (Fund Balance Reporting)",
        formulaText: "Unassigned = Total ($12.0M) - Nonspendable ($0.5M) - Restricted ($2.0M) - Committed ($4.0M) - Assigned ($1.5M) = $4.0M",
        stepByStep: [
          "1. Nonspendable: $500,000 (prepaid insurance and inventory of supplies cannot be spent).",
          "2. Restricted: $2,000,000 (state grant with external legal constraints).",
          "3. Committed: $4,000,000 (County Board formal ordinance represents the highest local authority).",
          "4. Assigned: $1,500,000 (County Administrator's intent without formal board ordinance).",
          "5. Unassigned: $12,000,000 total fund balance - ($500k + $2M + $4M + $1.5M) = $4,000,000 residual."
        ],
        conceptKey: "BAR_GASB34_FUND_ACCOUNTING"
      }
    },

    {
      id: "BAR-ACT2-003",
      subject: "BAR",
      act: 2,
      title: "Non-Profit Net Asset Classification & Contributions (FASB ASC 958)",
      type: "quantitative",
      client: {
        name: "Hope Horizon Foundation",
        industry: "Non-Profit Charitable Organization",
        revenue: "$15,000,000",
        auditContext: "Senior Manager reviewing donor contribution agreements under ASC 958."
      },
      prompt: "Hope Horizon received the following contributions during Year 1: (1) Unrestricted cash donations: $4,000,000; (2) A $2,000,000 cash endowment with a donor stipulation that the principal be held in perpetuity and investment income be used to fund pediatric cancer research; (3) A $500,000 grant from a corporate foundation contingent on Hope Horizon raising matching funds of $500,000 (as of Dec 31, no matching funds have been raised); (4) $300,000 of pediatric research expenses incurred satisfying prior-year donor restrictions. Calculate the net change in 'Net Assets With Donor Restrictions' and 'Net Assets Without Donor Restrictions'.",
      evidence: [
        {
          title: "Donor Contribution Ledger WP-NP-1",
          type: "table",
          content: [
            ["Transaction", "Amount", "Restriction / Condition", "ASC 958 Classification"],
            ["General Public Donations", "$4,000,000", "No donor restriction", "Revenue Without Donor Restrictions"],
            ["Research Endowment", "$2,000,000", "Perpetual corpus + purpose restriction", "Contribution With Donor Restrictions"],
            ["Matching Grant", "$500,000", "Conditional promise (barrier not met)", "Refundable Advance (Liability) / Not Revenue"],
            ["Research Program Expense", "$300,000", "Reclassification of satisfied restriction", "Net Assets Released from Restriction"]
          ]
        }
      ],
      question: "What is the net change in Net Assets Without Donor Restrictions and Net Assets With Donor Restrictions for Year 1?",
      options: [
        {
          id: "A",
          text: "Without Donor Restrictions: +$4,000,000 (+$4.0M Rev + $300k Released - $300k Exp) | With Donor Restrictions: +$1,700,000 (+$2.0M Endowment - $300k Released).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 5, risk: -5, billablePL: 500, xp: 180 },
          consequence: "Spot-on non-profit accounting! You correctly treated the matching grant as a conditional barrier (liability) and executed the net asset reclassification."
        },
        {
          id: "B",
          text: "Without Donor Restrictions: +$4,300,000 | With Donor Restrictions: +$2,200,000 (including the $500k matching grant).",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -5, risk: 10, billablePL: -50, xp: 30 },
          consequence: "Under ASC 958-605, conditional contributions cannot be recognized as revenue until the measurable barrier (matching funds) is overcome."
        },
        {
          id: "C",
          text: "Without Donor Restrictions: +$3,700,000 | With Donor Restrictions: +$2,000,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You deducted program expenses without recognizing the corresponding release of restricted net assets."
        },
        {
          id: "D",
          text: "Without Donor Restrictions: +$6,000,000 | With Donor Restrictions: $0.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: -10, risk: 15, billablePL: -100, xp: 20 },
          consequence: "Ignoring donor restrictions violates ASC 958 net asset presentation rules."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 958-205 & ASC 958-605",
        formulaText: "Δ With Restrictions = +$2.0M Endowment - $300k Released = +$1,700,000. Δ Without Restrictions = $4.0M + $300k Released - $300k Exp = +$4,000,000.",
        stepByStep: [
          "1. Unrestricted Donations: +$4,000,000 recognized as Revenue Without Donor Restrictions.",
          "2. Endowment: +$2,000,000 recognized as Contribution Revenue With Donor Restrictions.",
          "3. Conditional Matching Grant: The $500k grant has a barrier (must raise $500k matching). Since the barrier was not overcome by Dec 31, no revenue is recognized (recorded as a refundable advance liability if cash received).",
          "4. Reclassification: $300,000 of qualifying research expenses releases $300,000 from Net Assets With Donor Restrictions to Net Assets Without Donor Restrictions.",
          "5. Net Change in Net Assets With Donor Restrictions = +$2,000,000 - $300,000 = +$1,700,000.",
          "6. Net Change in Net Assets Without Donor Restrictions = +$4,000,000 (contributions) + $300,000 (net assets released) - $300,000 (program expenses) = +$4,000,000."
        ],
        conceptKey: "BAR_FASB_ASC958_NONPROFIT"
      }
    },

    {
      id: "BAR-ACT2-004",
      subject: "BAR",
      act: 2,
      title: "Manufacturing 4-Way Overhead Variance Analysis",
      type: "quantitative",
      client: {
        name: "AeroTurbine Components Inc.",
        industry: "Precision Aerospace Manufacturing",
        revenue: "$55,000,000",
        auditContext: "Cost Accounting Senior Manager evaluating manufacturing variance accounts."
      },
      prompt: "AeroTurbine budgeted 10,000 direct labor hours (DLH) for normal monthly capacity to produce 5,000 turbine blades (2 DLH per unit). Standard variable overhead rate is $12/DLH; standard fixed overhead rate is $18/DLH (Budgeted Fixed Overhead = $180,000). During June, actual results were: (1) Actual units produced: 4,800 units; (2) Actual direct labor hours worked: 9,800 DLH; (3) Actual variable overhead incurred: $122,500; (4) Actual fixed overhead incurred: $185,000. Compute the Variable Overhead Spending Variance and the Fixed Overhead Production Volume Variance.",
      evidence: [
        {
          title: "Standard Cost Master Schedule",
          type: "table",
          content: [
            ["Cost Category", "Standard Rate / Unit", "Budgeted Capacity", "Actual June Activity"],
            ["Standard Output Allowed", "2 DLH per unit", "5,000 units = 10,000 DLH", "4,800 units × 2 = 9,600 Standard DLH"],
            ["Variable Overhead", "$12.00 / DLH", "$120,000", "$122,500 actual incurred (9,800 actual DLH)"],
            ["Fixed Overhead", "$18.00 / DLH", "$180,000 (Fixed Budget)", "$185,000 actual incurred"]
          ]
        }
      ],
      question: "What is the Variable Overhead Spending Variance and the Fixed Overhead Production Volume Variance for June?",
      options: [
        {
          id: "A",
          text: "Variable Overhead Spending: $4,900 Unfavorable | Fixed Overhead Volume: $7,200 Unfavorable.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 450, xp: 180 },
          consequence: "Precise standard cost variance analysis! VOH Spending = $122,500 - (9,800 × $12) = $4,900 U. FOH Volume = (10,000 - 9,600) × $18 = $7,200 U."
        },
        {
          id: "B",
          text: "Variable Overhead Spending: $2,500 Unfavorable | Fixed Overhead Volume: $5,000 Unfavorable.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You compared actual overhead directly to static budget instead of flexible budget standard hours allowed."
        },
        {
          id: "C",
          text: "Variable Overhead Spending: $4,900 Unfavorable | Fixed Overhead Volume: $7,200 Favorable.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: 0, risk: 5, billablePL: -50, xp: 40 },
          consequence: "Production volume variance is Unfavorable because actual output (9,600 std hrs) was below denominator capacity (10,000 hrs), under-applying fixed overhead."
        },
        {
          id: "D",
          text: "Variable Overhead Spending: $7,300 Unfavorable | Fixed Overhead Volume: $0.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You evaluated total variable overhead variance instead of isolating the spending component."
        }
      ],
      workedSolution: {
        ruleCitation: "Managerial Accounting / Cost Accounting Standards (CAS 407)",
        formulaText: "VOH Spending = Actual VOH - (Actual DLH × Std Rate) = $122,500 - (9,800 × $12) = +$4,900 U. FOH Volume = (Denominator DLH - Std DLH Allowed) × FOH Rate = (10,000 - 9,600) × $18 = +$7,200 U.",
        stepByStep: [
          "1. Standard hours allowed for actual production = 4,800 units × 2 DLH = 9,600 standard DLH.",
          "2. Variable Overhead Spending Variance = Actual VOH Incurred ($122,500) - (Actual Hours 9,800 × Std VOH Rate $12 = $117,600) = $4,900 Unfavorable.",
          "3. (Note: Variable Overhead Efficiency Variance = (Actual 9,800 - Std 9,600) × $12 = $2,400 Unfavorable).",
          "4. Fixed Overhead Budget (Spending) Variance = Actual FOH ($185,000) - Budgeted FOH ($180,000) = $5,000 Unfavorable.",
          "5. Fixed Overhead Production Volume Variance = (Denominator Hours 10,000 - Std Hours Allowed 9,600) × Std FOH Rate ($18) = 400 hours × $18 = $7,200 Unfavorable."
        ],
        conceptKey: "BAR_MANAGERIAL_VARIANCE_ANALYSIS"
      }
    },

    {
      id: "BAR-ACT3-001",
      subject: "BAR",
      act: 3,
      title: "ASC 815 Cash Flow Hedge Accounting for Interest Rate Swaps",
      type: "quantitative",
      client: {
        name: "Meridian Real Estate Investment Trust",
        industry: "Commercial REIT",
        revenue: "$220,000,000",
        auditContext: "Advisory Partner reviewing hedge documentation under ASC 815."
      },
      prompt: "On January 1, Year 1, Meridian REIT borrows $50,000,000 on a 5-year floating-rate credit facility at SOFR + 2.0%. To hedge cash flow risk against rising interest rates, Meridian enters into a 5-year pay-fixed, receive-floating interest rate swap with a notional amount of $50,000,000, paying a fixed rate of 4.5% and receiving SOFR. The swap qualifies as a designated cash flow hedge under ASC 815. At December 31, Year 1, SOFR has risen, and the fair value of the swap is an asset of $1,800,000. Determine the accounting entry for the change in fair value of the swap at December 31.",
      evidence: [
        {
          title: "ASC 815 Hedge Accounting Summary WP-DERIV-1",
          type: "table",
          content: [
            ["Hedge Type", "Risk Hedged", "Derivative Fair Value Movement", "Hedged Item Treatment"],
            ["Fair Value Hedge", "FV of recognized asset/liability", "Current Earnings (P&L)", "Adjust asset/liability carrying value in P&L"],
            ["Cash Flow Hedge", "Variability in forecasted cash flows", "Other Comprehensive Income (OCI)", "Reclassified to P&L as interest impacts earnings"],
            ["Undesignated / Speculative", "Trading exposure", "Current Earnings (P&L)", "No hedge accounting"]
          ]
        }
      ],
      question: "How should Meridian record the $1,800,000 increase in the fair value of the interest rate swap at December 31 under ASC 815?",
      options: [
        {
          id: "A",
          text: "Debit Interest Rate Swap Asset $1,800,000, Credit Other Comprehensive Income (OCI) $1,800,000 (accumulated in AOCI, reclassified to interest expense as quarterly interest settlements occur).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 10, risk: -10, billablePL: 800, xp: 220 },
          consequence: "Masterful application of ASC 815 hedge accounting! For a qualifying cash flow hedge, unrealized fair value gains are parked in OCI to match the future interest cash flows."
        },
        {
          id: "B",
          text: "Debit Interest Rate Swap Asset $1,800,000, Credit Derivative Gain in Net Income (P&L) $1,800,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -5, risk: 15, billablePL: -100, xp: 40 },
          consequence: "This is the treatment for a Fair Value hedge or an undesignated derivative. A Cash Flow hedge requires gains/losses to be recognized in OCI."
        },
        {
          id: "C",
          text: "Debit Interest Rate Swap Asset $1,800,000, Credit Long-Term Debt carrying value $1,800,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: 0, clientTrust: -10, risk: 15, billablePL: -150, xp: 30 },
          consequence: "Debt carrying values are adjusted only under Fair Value hedge accounting, never under Cash Flow hedge accounting."
        },
        {
          id: "D",
          text: "No balance sheet entry; disclose fair value only in footnote disclosures.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -10, clientTrust: -15, risk: 25, billablePL: -200, xp: 10 },
          consequence: "ASC 815 strictly mandates that ALL derivatives must be recognized on the balance sheet as assets or liabilities at Fair Value."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 815-20-25 & ASC 815-30-35",
        stepByStep: [
          "1. Under ASC 815, all derivatives must be recognized on the balance sheet at Fair Value.",
          "2. A pay-fixed interest rate swap hedging floating debt cash flows is classified as a CASH FLOW HEDGE.",
          "3. For a qualifying cash flow hedge, the entire change in fair value of the derivative is recognized in Other Comprehensive Income (OCI) and accumulated in Accumulated Other Comprehensive Income (AOCI).",
          "4. Amounts accumulated in AOCI are reclassified into Earnings (Interest Expense) in the same period during which the hedged interest cash flows affect earnings.",
          "5. Journal Entry at Dec 31: Dr. Derivative Asset — Interest Rate Swap $1,800,000, Cr. Other Comprehensive Income (Gain on Cash Flow Hedge) $1,800,000."
        ],
        conceptKey: "BAR_ASC815_DERIVATIVES_HEDGING"
      }
    },

    {
      id: "BAR-ACT3-002",
      subject: "BAR",
      act: 3,
      title: "ASC 805 Business Combination Purchase Price Allocation & Goodwill",
      type: "quantitative",
      client: {
        name: "Global Health Diagnostics Corp.",
        industry: "Medical Technology",
        revenue: "$380,000,000",
        auditContext: "Practice Leader advising on $100M acquisition accounting."
      },
      prompt: "On July 1, Global Health acquires 100% of BioGenix Labs for $100,000,000 in cash plus contingent consideration with an acquisition-date Fair Value of $8,000,000. Global Health pays $3,000,000 in legal, appraisal, and advisory fees. BioGenix's book value of net assets on acquisition date is $40,000,000. Due diligence appraisal reveals: (1) PP&E fair value exceeds book value by $15,000,000; (2) Unrecorded patented technology meets the contractual-legal criterion with a fair value of $25,000,000; (3) Contingent liability for pending litigation has a fair value of $4,000,000. Compute the Goodwill arising from the acquisition and the treatment of the $3M advisory fees.",
      evidence: [
        {
          title: "ASC 805 Purchase Price Allocation Schedule",
          type: "table",
          content: [
            ["Acquisition Element", "Fair Value", "Accounting Treatment"],
            ["Cash Consideration Transferred", "$100,000,000", "Part of Purchase Price"],
            ["Contingent Consideration (Earnout Liability)", "$8,000,000", "Part of Purchase Price at Fair Value"],
            ["Acquisition Advisory & Legal Fees", "$3,000,000", "Expensed as incurred (NOT capitalized)"],
            ["Book Value of Net Assets Acquired", "$40,000,000", "Base net assets"],
            ["PP&E Step-Up to Fair Value", "+$15,000,000", "Identifiable Tangible Step-up"],
            ["Patented Technology Fair Value", "+$25,000,000", "Identifiable Intangible Asset"],
            ["Assumed Litigation Contingent Liability", "-$4,000,000", "Fair Value of Assumed Liability"]
          ]
        }
      ],
      question: "What is the Goodwill to be recognized on Global Health's consolidated balance sheet, and how are the $3,000,000 advisory fees treated?",
      options: [
        {
          id: "A",
          text: "Goodwill: $32,000,000 | Advisory Fees: Expensed immediately in current period operating expenses ($3.0M).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 10, risk: -10, billablePL: 900, xp: 240 },
          consequence: "Flawless M&A accounting under ASC 805! Consideration = $108M. Fair value of net identifiable assets = $40M + $15M + $25M - $4M = $76M. Goodwill = $108M - $76M = $32M. Advisory fees expensed."
        },
        {
          id: "B",
          text: "Goodwill: $35,000,000 | Advisory Fees: Capitalized into Goodwill.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: 5, risk: 20, billablePL: -100, xp: 40 },
          consequence: "ASC 805 strictly PROHIBITS capitalizing acquisition costs into goodwill; all finder, advisory, and legal fees must be expensed as incurred."
        },
        {
          id: "C",
          text: "Goodwill: $24,000,000 | Advisory Fees: Expensed immediately.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 50 },
          consequence: "You omitted the $8,000,000 contingent consideration liability from the purchase price transferred."
        },
        {
          id: "D",
          text: "Goodwill: $57,000,000 | Patented technology treated as unidentifiable goodwill.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -10, risk: 10, billablePL: -100, xp: 30 },
          consequence: "Patented technology meets the contractual-legal criterion and MUST be recognized as a distinct identifiable intangible asset."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 805-10-25 & ASC 805-30-30",
        formulaText: "Consideration ($100M + $8M = $108M) - Net Identifiable Assets FV ($40M + $15M + $25M - $4M = $76M) = Goodwill $32,000,000",
        stepByStep: [
          "1. Total Consideration Transferred = Cash ($100,000,000) + Acquisition-date Fair Value of Contingent Consideration ($8,000,000) = $108,000,000.",
          "2. Acquisition Costs ($3,000,000) must be expensed as incurred in the current period (ASC 805-10-25-23).",
          "3. Fair Value of Identifiable Net Assets Acquired = Book Value ($40,000,000) + PP&E Step-up ($15,000,000) + Patented Technology ($25,000,000) - Assumed Litigation Liability ($4,000,000) = $76,000,000.",
          "4. Goodwill = Total Consideration ($108,000,000) - Fair Value of Identifiable Net Assets ($76,000,000) = $32,000,000.",
          "5. Eliminating entry: Dr. Identifiable Assets $76M, Dr. Goodwill $32M, Cr. Cash $100M, Cr. Contingent Liability $8M."
        ],
        conceptKey: "BAR_ASC805_BUSINESS_COMBINATIONS"
      }
    },

    /* =========================================================================
       INFORMATION SYSTEMS & CONTROLS (ISC) — ACT II & ACT III
       ========================================================================= */

    {
      id: "ISC-ACT2-001",
      subject: "ISC",
      act: 2,
      title: "SOC 1 vs SOC 2 Type I & Type II Report Evaluation",
      type: "judgment",
      client: {
        name: "FinTech Payments Cloud Corp.",
        industry: "Cloud Payment Processing",
        revenue: "$95,000,000",
        auditContext: "Senior IT Auditor evaluating third-party service organization controls for financial audit reliance."
      },
      prompt: "You are auditing the financial statements of a major retail client that outsources its entire customer billing and revenue calculation engine to FinTech Payments Cloud Corp. To reduce substantive audit testing of revenue, the audit team requests FinTech's SOC report. FinTech provides a 'SOC 2 Type I Report' dated December 31. Can the audit team rely on this report to reduce substantive testing over revenue controls?",
      evidence: [
        {
          title: "AICPA Attestation Standards Matrix (SSAE 18 / AT-C 320)",
          type: "table",
          content: [
            ["Report Type", "Standard", "Scope / Subject Matter", "Operating Effectiveness Tested?", "Can Rely to Reduce Control Risk?"],
            ["SOC 1 Type I", "SSAE 18 / AT-C 320", "Internal Controls over Financial Reporting (ICFR)", "NO (Point in time only)", "NO"],
            ["SOC 1 Type II", "SSAE 18 / AT-C 320", "Internal Controls over Financial Reporting (ICFR)", "YES (Tested over 6-12 month period)", "YES"],
            ["SOC 2 Type I", "AT-C 105 / 205 (TSC)", "Trust Services Criteria (Security, Availability, etc.)", "NO (Point in time only)", "NO"],
            ["SOC 2 Type II", "AT-C 105 / 205 (TSC)", "Trust Services Criteria (Security, Availability, etc.)", "YES (Tested over 6-12 month period)", "Indirectly / Security only"]
          ]
        }
      ],
      question: "What is your evaluation of the SOC 2 Type I report provided by FinTech Payments Cloud?",
      options: [
        {
          id: "A",
          text: "Reject reliance: A SOC 2 Type I report tests controls only as of a point in time (design only) and focuses on Trust Services Criteria rather than financial reporting (ICFR); the audit team requires a SOC 1 Type II report covering the audit period to reduce control risk.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 0, risk: -15, billablePL: 400, xp: 180 },
          consequence: "Rigorous IT audit judgment! You correctly identified that Type I reports do not test operating effectiveness and that financial transaction outsourcing requires SOC 1."
        },
        {
          id: "B",
          text: "Accept the report and reduce substantive testing by 50% because the report was issued by an independent CPA firm as of December 31.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -15, clientTrust: 10, risk: 30, billablePL: -200, xp: 20 },
          consequence: "Audit failure! Relying on a Type I report to reduce substantive testing violates AU-C 402 and SSAE 18."
        },
        {
          id: "C",
          text: "Accept the report, but require FinTech to provide written management representations confirming controls operated effectively throughout the year.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -10, clientTrust: 5, risk: 20, billablePL: -50, xp: 30 },
          consequence: "Management inquiry and reps alone cannot substitute for auditor testing of operating effectiveness."
        },
        {
          id: "D",
          text: "Demand a SOC 3 report because SOC 3 provides the highest level of assurance for financial reporting.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -10, risk: 10, billablePL: -50, xp: 30 },
          consequence: "Incorrect. SOC 3 is a general public marketing summary with no detailed test results."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 402 (Audit Considerations Relating to an Entity Using a Service Organization) / SSAE 18 AT-C 320",
        stepByStep: [
          "1. Under AU-C 402, to assess control risk below maximum and reduce substantive testing based on controls at a service organization, the user auditor must obtain a Type II report (testing OPERATING EFFECTIVENESS over a period of time).",
          "2. A Type I report evaluates only the suitability of design at a single point in time (as of a specific date) and does NOT test operating effectiveness.",
          "3. Furthermore, because billing and revenue directly impact financial statement line items, the appropriate scope is a SOC 1 report (relevant to user entity ICFR), not a general SOC 2 report.",
          "4. Action: The auditor cannot reduce substantive testing and must perform direct tests of details over outsourced revenue transactions unless a SOC 1 Type II report is obtained."
        ],
        conceptKey: "ISC_SOC_REPORTS_FRAMEWORK"
      }
    },

    {
      id: "ISC-ACT2-002",
      subject: "ISC",
      act: 2,
      title: "ITGC Logical Access & Terminated Employee Deprovisioning",
      type: "judgment",
      client: {
        name: "Vanguard Online Brokerage",
        industry: "Financial Services / FinTech",
        revenue: "$140,000,000",
        auditContext: "Senior IT Auditor testing Logical Access Controls over Core Trading and Ledger Systems."
      },
      prompt: "During testing of IT General Controls (ITGC) for Vanguard Brokerage, you pull a sample of 25 employees terminated during the fiscal year. You cross-reference HR termination dates against Active Directory, ERP, and database user access logs. You discover that 4 terminated employees retained active domain and database administrator access for between 45 and 90 days post-termination, with one former DBA logging into the production database 12 days after departure.",
      evidence: [
        {
          title: "Workpaper ITGC-ACC-3: Terminated User Access Sample",
          type: "table",
          content: [
            ["User ID", "Job Title", "HR Termination Date", "System Account Revoked Date", "Days Active Post-Term", "Post-Term Activity Detected?"],
            ["USR-401", "Sr. Database Admin", "March 15", "June 12", "89 Days", "YES — Query executed March 27"],
            ["USR-409", "Financial Analyst", "April 30", "June 15", "46 Days", "No login recorded"],
            ["USR-414", "Lead Software Dev", "August 01", "October 18", "78 Days", "No login recorded"],
            ["USR-422", "Accounts Payable Mgr", "November 10", "December 28", "48 Days", "No login recorded"]
          ]
        }
      ],
      question: "How should you classify this ITGC finding, and what impact does it have on the financial statement audit?",
      options: [
        {
          id: "A",
          text: "Classify as an ITGC Deficiency resulting in a Material Weakness over Logical Access; expand forensic query logging to test for unauthorized database modifications and withdraw reliance on automated IT application controls.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: -10, risk: -15, billablePL: 600, xp: 200 },
          consequence: "Rigorous IT audit response! A DBA with unrevoked access logging into production post-termination invalidates automated controls and requires substantive forensic review."
        },
        {
          id: "B",
          text: "Treat as an isolated administrative delay since 21 out of 25 terminations were processed correctly (84% compliance).",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: 10, risk: 25, billablePL: -100, xp: 30 },
          consequence: "A 16% failure rate with privileged DBA access logged post-termination is a critical security breakdown, not an isolated delay."
        },
        {
          id: "C",
          text: "Conclude controls are effective because the client states no financial fraud occurred during the post-termination sessions.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -15, clientTrust: 10, risk: 30, billablePL: -150, xp: 10 },
          consequence: "Absence of detected fraud does not mitigate a pervasive control breakdown over administrative access."
        },
        {
          id: "D",
          text: "Limit the finding to an informal oral comment to the IT director without documenting in audit workpapers.",
          isCorrect: false,
          statDeltas: { auditQuality: -30, ethics: -30, clientTrust: 5, risk: 40, billablePL: 0, xp: 0 },
          consequence: "Workpaper omission violates AU-C 230 and AU-C 265, exposing the audit firm to regulatory sanctions."
        }
      ],
      workedSolution: {
        ruleCitation: "PCAOB AS 2201 / AICPA AU-C 265 / COSO Principle 11",
        stepByStep: [
          "1. ITGC Logical Access controls require timely revocation of access rights upon employee termination (typically within 24 hours).",
          "2. A privileged user (Database Administrator) maintaining active access for 89 days and logging in post-termination represents a breakdown of preventative and detective controls.",
          "3. When IT General Controls fail, automated application controls (e.g., automated 3-way match, automated postings) can no longer be relied upon.",
          "4. Audit response: (1) Perform forensic audit of database audit logs during the post-termination access window; (2) Escalate finding as a Material Weakness to the Audit Committee; (3) Pivot to 100% substantive testing of financial balances."
        ],
        conceptKey: "ISC_ITGC_FOUR_DOMAINS"
      }
    },

    {
      id: "ISC-ACT3-001",
      subject: "ISC",
      act: 3,
      title: "ASC 450 Cyber Incident Contingency Accounting & SEC 4-Day Rule",
      type: "judgment",
      client: {
        name: "CyberShield Health Systems",
        industry: "Healthcare Software & Electronic Records",
        revenue: "$450,000,000",
        auditContext: "Practice Leader advising Board on ransomware disclosure and financial accruals."
      },
      prompt: "On November 10, CyberShield suffered a ransomware breach compromising 2.5 million patient medical records. Forensic counsel informs the Board that regulatory fines from HHS/OCR and class-action litigation are probable. Legal counsel estimates the loss range is between $10,000,000 and $35,000,000, with no single amount within the range being a better estimate than any other. On December 1, management formally determines the incident is material. What are the financial statement accrual (ASC 450) and SEC Form 8-K disclosure requirements?",
      evidence: [
        {
          title: "Legal & Regulatory Exposure Assessment Memo",
          type: "memo",
          content: "Loss Assessment:\n- Probability: PROBABLE (HHS mandatory penalty guidelines)\n- Estimated Loss Range: $10,000,000 to $35,000,000\n- Most likely point in range: NONE (uniform distribution)\n- SEC Form 8-K Item 1.05: Mandatory disclosure within 4 business days of material determination."
        }
      ],
      question: "What amount must be accrued on the Balance Sheet under ASC 450-20, and what is the SEC Form 8-K filing deadline?",
      options: [
        {
          id: "A",
          text: "Accrue the minimum amount of $10,000,000 on the Balance Sheet (with footnote disclosure of the $35,000,000 maximum exposure); file SEC Form 8-K Item 1.05 within 4 business days of the materiality determination.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 20, clientTrust: -5, risk: -20, billablePL: 800, xp: 250 },
          consequence: "Flawless technical execution! Under US GAAP ASC 450, when a range of probable loss exists and no point is better, accrue the minimum and disclose the range. Form 8-K must be filed within 4 business days."
        },
        {
          id: "B",
          text: "Accrue the midpoint of $22,500,000 on the Balance Sheet; file Form 8-K within 30 calendar days.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -5, clientTrust: -10, risk: 15, billablePL: -100, xp: 40 },
          consequence: "US GAAP mandates accruing the minimum, not the midpoint (unlike IFRS/IAS 37 which uses expected value/midpoint). SEC Form 8-K requires 4 business days."
        },
        {
          id: "C",
          text: "Accrue nothing because the ultimate litigation settlement is uncertain; disclose only in the annual Form 10-K.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -20, clientTrust: 10, risk: 35, billablePL: -250, xp: 10 },
          consequence: "Failure to accrue a probable, estimable loss violates ASC 450, and failing to file Form 8-K within 4 business days triggers SEC enforcement."
        },
        {
          id: "D",
          text: "Accrue the maximum amount of $35,000,000 to be conservative; file Form 8-K immediately within 24 hours.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 5, clientTrust: -20, risk: 0, billablePL: -50, xp: 50 },
          consequence: "Accruing the maximum when no point is better violates ASC 450-20-30-1, unnecessarily depressing net income."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 450-20-25 & ASC 450-20-30-1 / SEC Form 8-K Item 1.05 / Reg S-K Item 106",
        stepByStep: [
          "1. Under ASC 450-20, an estimated loss from a loss contingency is accrued if: (a) It is PROBABLE that an asset has been impaired or a liability incurred; and (b) The amount of loss is REASONABLY ESTIMABLE.",
          "2. When a range of probable loss is estimated ($10M to $35M) and NO point in the range is better than any other, US GAAP (ASC 450-20-30-1) explicitly mandates accruing the MINIMUM amount in the range ($10,000,000).",
          "3. The financial statements must disclose the additional exposure to loss (up to $35,000,000) in the footnotes.",
          "4. Under SEC rules effective 2023, public registrants must disclose material cybersecurity incidents on Form 8-K Item 1.05 within FOUR (4) BUSINESS DAYS after determining the incident is material."
        ],
        conceptKey: "ISC_ASC450_CYBER_LOSS_CONTINGENCIES"
      }
    },

    /* =========================================================================
       TAX COMPLIANCE & PLANNING (TCP) — ACT II & ACT III
       ========================================================================= */

    {
      id: "TCP-ACT2-001",
      subject: "TCP",
      act: 2,
      title: "Schedule M-3 Corporate Book-Tax Reconciliation & DRD",
      type: "quantitative",
      client: {
        name: "OmniTech Global Holdings Inc.",
        industry: "Diversified Technology",
        revenue: "$180,000,000",
        auditContext: "Senior Tax Manager preparing Form 1120 Schedule M-3."
      },
      prompt: "OmniTech Global reports Worldwide Pre-Tax Book Income of $12,000,000 on its audited financial statements. The tax department identifies the following items: (1) Dividend income of $1,000,000 received from an unaffiliated domestic C-corp in which OmniTech owns a 15% voting interest (qualifies for 50% DRD); (2) Key-man life insurance proceeds received upon death of an officer: $2,500,000; (3) Business meal expenses: $200,000 (50% disallowed under IRC §274(n)); (4) Government civil environmental penalty paid: $300,000; (5) Tax MACRS depreciation exceeds book straight-line depreciation by $1,800,000. Calculate OmniTech's Taxable Income on Form 1120.",
      evidence: [
        {
          title: "Schedule M-3 Permanent & Temporary Differences Schedule",
          type: "table",
          content: [
            ["Item", "Amount", "Classification", "Book-Tax Adjustment"],
            ["Pre-Tax Book Income", "$12,000,000", "Base Income", "$12,000,000"],
            ["Dividends Received (15% owned)", "$1,000,000", "50% DRD (IRC §243)", "Special Deduction -$500,000"],
            ["Life Insurance Proceeds", "$2,500,000", "Permanent Excluded (§101)", "-$2,500,000"],
            ["Disallowed Business Meals (50%)", "$200,000", "Permanent Disallowed (§274)", "+$100,000"],
            ["Environmental Fines/Penalties", "$300,000", "Permanent Disallowed (§162(f))", "+$300,000"],
            ["Excess Tax Depreciation", "$1,800,000", "Temporary DTL (§168)", "-$1,800,000"]
          ]
        }
      ],
      question: "What is OmniTech Global's Taxable Income before and after the Dividends Received Deduction (DRD)?",
      options: [
        {
          id: "A",
          text: "Taxable Income before DRD: $8,100,000 | Taxable Income after 50% DRD: $7,600,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 10, risk: -5, billablePL: 750, xp: 200 },
          consequence: "Flawless Form 1120 Schedule M-3 reconciliation! $12M - $2.5M (life ins) + $100k (meals) + $300k (fines) - $1.8M (depr) = $8.1M. DRD = $500k -> $7.6M Taxable Income."
        },
        {
          id: "B",
          text: "Taxable Income before DRD: $9,600,000 | Taxable Income after DRD: $8,950,000 (65% DRD).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "OmniTech owns only 15% (<20%), qualifying for the 50% DRD under IRC §243, not the 65% DRD (which requires 20% to <80% ownership)."
        },
        {
          id: "C",
          text: "Taxable Income: $12,000,000 (taxable income equals book income).",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -15, clientTrust: -15, risk: 25, billablePL: -200, xp: 0 },
          consequence: "Total failure to perform book-tax adjustments on Schedule M-3."
        },
        {
          id: "D",
          text: "Taxable Income before DRD: $8,100,000 | Taxable Income after DRD: $7,100,000 (100% DRD).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "100% DRD is reserved exclusively for affiliated corporations owning >= 80% of voting stock."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 101, 162(f), 168, 243, 274(n) / Form 1120 Schedule M-3",
        formulaText: "Taxable Income = $12M - $2.5M + $100k + $300k - $1.8M = $8,100,000. Less 50% DRD ($500k) = $7,600,000.",
        stepByStep: [
          "1. Pre-Tax Book Income = $12,000,000.",
          "2. Subtract Nontaxable Life Insurance Proceeds (IRC §101): -$2,500,000.",
          "3. Add back 50% Disallowed Business Meals (IRC §274(n)): +$100,000.",
          "4. Add back Nondeductible Environmental Fines (IRC §162(f)): +$300,000.",
          "5. Subtract Excess Tax Depreciation over Book (Temporary Timing Diff): -$1,800,000.",
          "6. Taxable Income before Special Deductions = $12,000,000 - $2,500,000 + $100,000 + $300,000 - $1,800,000 = $8,100,000.",
          "7. Dividends Received Deduction (DRD under IRC §243): Since ownership is 15% (<20%), DRD is 50% of $1,000,000 = $500,000.",
          "8. Final Taxable Income = $8,100,000 - $500,000 = $7,600,000."
        ],
        conceptKey: "TCP_SCHEDULE_M3_BOOK_TAX"
      }
    },

    {
      id: "TCP-ACT3-001",
      subject: "TCP",
      act: 3,
      title: "International Tax: GILTI Inclusion & Section 250 Deduction",
      type: "quantitative",
      client: {
        name: "Apex Global Technologies Inc.",
        industry: "Multinational SaaS & Cloud Infrastructure",
        revenue: "$600,000,000",
        auditContext: "International Tax Partner structuring GILTI compliance under IRC §951A."
      },
      prompt: "Apex Global (a domestic US C-corporation) owns 100% of Apex Ireland Ltd, a Controlled Foreign Corporation (CFC). For Year 1, Apex Ireland reports: (1) Tested Gross Income: $40,000,000; (2) Allocable Tested Deductions (including local taxes): $25,000,000 (Tested Income = $15,000,000); (3) Qualified Business Asset Investment (QBAI — average tax basis in tangible depreciable assets used in trade/business): $30,000,000; (4) Specified Interest Expense: $0; (5) Foreign taxes paid: $1,875,000 (12.5% Irish corporate tax). Calculate Apex Global's Net Deemed Tangible Income Return (NDTIR), Gross GILTI Inclusion, Section 250 Deduction (50%), and Net Taxable GILTI Inclusion.",
      evidence: [
        {
          title: "GILTI Statutory Formula Schedule (IRC §951A & §250)",
          type: "table",
          content: [
            ["Formula Component", "Statutory Rule", "Calculation"],
            ["Tested Income", "Foreign CFC Pre-Tax Earnings", "$40,000,000 - $25,000,000 = $15,000,000"],
            ["NDTIR", "10% of Tangible Depreciable Assets (QBAI)", "10% × $30,000,000 = $3,000,000"],
            ["GILTI Inclusion", "Tested Income - NDTIR", "$15,000,000 - $3,000,000 = $12,000,000"],
            ["Section 250 Deduction", "50% of GILTI Inclusion", "50% × $12,000,000 = $6,000,000"],
            ["Net US Taxable Base", "GILTI Inclusion - Sec 250 Deduction", "$12,000,000 - $6,000,000 = $6,000,000"]
          ]
        }
      ],
      question: "What is Apex Global's Gross GILTI Inclusion and Net US Taxable GILTI Inclusion after the Section 250 deduction?",
      options: [
        {
          id: "A",
          text: "Gross GILTI Inclusion: $12,000,000 | Section 250 Deduction: $6,000,000 | Net Taxable GILTI: $6,000,000 (effective US pre-credit tax = $1,260,000 at 21%).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 10, risk: -10, billablePL: 1000, xp: 250 },
          consequence: "Masterful international tax calculation! You correctly deducted the 10% routine return on QBAI ($3M) and applied the 50% Section 250 deduction."
        },
        {
          id: "B",
          text: "Gross GILTI Inclusion: $15,000,000 | Section 250 Deduction: $7,500,000 | Net Taxable: $7,500,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You forgot to subtract the Net Deemed Tangible Income Return (10% × $30M QBAI = $3,000,000) from Tested Income."
        },
        {
          id: "C",
          text: "Gross GILTI Inclusion: $12,000,000 | Section 250 Deduction: $0 | Net Taxable: $12,000,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -10, risk: 10, billablePL: -100, xp: 30 },
          consequence: "Corporate US shareholders are entitled to a mandatory 50% Section 250 deduction against GILTI inclusions."
        },
        {
          id: "D",
          text: "Gross GILTI Inclusion: $0 because Ireland is a treaty partner country with a corporate tax rate > 10%.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -5, clientTrust: -15, risk: 20, billablePL: -150, xp: 20 },
          consequence: "GILTI applies universally to all CFC tested income without an automatic treaty exemption."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 951A, 250(a)(1)(B), 960(d)",
        formulaText: "GILTI = Tested Income ($15M) - (10% × $30M QBAI) = $12,000,000. Sec 250 Deduction = 50% × $12M = $6,000,000.",
        stepByStep: [
          "1. Tested Income = Tested Gross Income ($40,000,000) - Deductions ($25,000,000) = $15,000,000.",
          "2. Net Deemed Tangible Income Return (NDTIR) = 10% × Qualified Business Asset Investment ($30,000,000 QBAI) = $3,000,000.",
          "3. GILTI Inclusion = Tested Income ($15,000,000) - NDTIR ($3,000,000) = $12,000,000.",
          "4. Section 250 Deduction for US Corporate Shareholder = 50% × $12,000,000 = $6,000,000.",
          "5. Net US Taxable GILTI = $12,000,000 - $6,000,000 = $6,000,000 (taxed at 21% = $1,260,000 before foreign tax credits)."
        ],
        conceptKey: "TCP_INTERNATIONAL_GILTI_FDII_BEAT"
      }
    },

    {
      id: "TCP-ACT3-002",
      subject: "TCP",
      act: 3,
      title: "Multi-State Nexus (*Wayfair*) & Apportionment",
      type: "quantitative",
      client: {
        name: "NorthStar Direct Retail Inc.",
        industry: "E-Commerce / Direct-to-Consumer",
        revenue: "$50,000,000",
        auditContext: "State and Local Tax (SALT) Partner evaluating state economic nexus and corporate income tax apportionment."
      },
      prompt: "NorthStar Direct operates an e-commerce platform based in State A. In State B, NorthStar has no physical offices or employees, but generates $12,000,000 in sales shipped from State A to State B customers across 25,000 separate transactions. State B has adopted the South Dakota v. Wayfair economic nexus threshold ($100k sales or 200 transactions) and uses a Single Sales Factor (SSF) income tax apportionment formula. NorthStar's total worldwide apportionable business income is $6,000,000; total everywhere sales are $50,000,000. State B's corporate income tax rate is 7.5%. Does NorthStar have tax nexus in State B, and what is its State B corporate tax liability?",
      evidence: [
        {
          title: "State B Tax Apportionment Summary",
          type: "table",
          content: [
            ["Metric", "Everywhere (Total)", "State B Sourced", "State B Factor"],
            ["Gross Sales Revenue", "$50,000,000", "$12,000,000", "$12M / $50M = 24.0%"],
            ["Property (PP&E)", "$10,000,000", "$0", "N/A (Single Sales Factor)"],
            ["Payroll", "$8,000,000", "$0", "N/A (Single Sales Factor)"],
            ["Total Apportionable Income", "$6,000,000", "-", "Apportionment base"],
            ["State B Tax Rate", "7.5%", "-", "-"]
          ]
        }
      ],
      question: "Does NorthStar have nexus in State B, and what is its State B corporate income tax liability?",
      options: [
        {
          id: "A",
          text: "Yes, economic nexus exists under *Wayfair* ($12M > $100k threshold); Apportioned Income to State B is $1,440,000 (24.0% of $6M); State B Tax Liability is $108,000 ($1,440,000 × 7.5%).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 10, risk: -10, billablePL: 850, xp: 220 },
          consequence: "Flawless multi-state SALT analysis! You applied the post-Wayfair economic nexus standard and Single Sales Factor apportionment."
        },
        {
          id: "B",
          text: "No nexus exists because Public Law 86-272 provides complete federal immunity for all out-of-state remote sellers with zero physical presence.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: 0, clientTrust: -10, risk: 25, billablePL: -100, xp: 30 },
          consequence: "PL 86-272 protects only solicitation of tangible personal property if approved and shipped from out of state; however, economic nexus for sales tax and income tax apportionment must be properly evaluated."
        },
        {
          id: "C",
          text: "Yes, nexus exists; Apportionment is based on 3 factors (Sales 24% + Property 0% + Payroll 0%)/3 = 8.0%; State B Tax is $36,000 ($480k × 7.5%).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "State B uses Single Sales Factor (SSF) apportionment (24%), not the obsolete evenly weighted 3-factor formula."
        },
        {
          id: "D",
          text: "Yes, nexus exists; State B taxes 100% of NorthStar's $6,000,000 business income ($450,000 tax).",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -15, risk: 15, billablePL: -100, xp: 20 },
          consequence: "Multi-state commerce clause prohibits unapportioned taxation of total corporate net income."
        }
      ],
      workedSolution: {
        ruleCitation: "South Dakota v. Wayfair, Inc., 138 S. Ct. 2080 (2018) / UDITPA Single Sales Factor",
        formulaText: "Sales Factor = $12M / $50M = 24.0%. Apportioned Income = $6,000,000 × 24% = $1,440,000. Tax = $1,440,000 × 7.5% = $108,000.",
        stepByStep: [
          "1. Nexus Analysis: Under South Dakota v. Wayfair, economic activity exceeding $100,000 in gross sales or 200 transactions creates economic nexus. NorthStar's $12M and 25,000 transactions far exceed the threshold.",
          "2. Apportionment Percentage (Single Sales Factor): State B Sales ($12,000,000) / Total Everywhere Sales ($50,000,000) = 24.0%.",
          "3. State B Apportioned Taxable Income = Total Business Income ($6,000,000) × 24.0% = $1,440,000.",
          "4. State B Corporate Income Tax = $1,440,000 × 7.5% statutory rate = $108,000."
        ],
        conceptKey: "TCP_MULTISTATE_APPORTIONMENT_WAYFAIR"
      }
    },

    {
      id: "TCP-ACT3-003",
      subject: "TCP",
      act: 3,
      title: "Trust & Estate Taxation: Distributable Net Income (DNI)",
      type: "quantitative",
      client: {
        name: "The Kensington Irrevocable Trust",
        industry: "Fiduciary Trust & Wealth Management",
        revenue: "$5,000,000 in Assets",
        auditContext: "Estate Planning Partner preparing Form 1041 fiduciary tax return."
      },
      prompt: "The Kensington Trust reports the following receipts for Year 1: (1) Taxable dividend income: $60,000; (2) Tax-exempt municipal bond interest: $20,000; (3) Long-term capital gains allocated to trust principal/corpus per trust agreement: $50,000; (4) Fiduciary administration fees allocable to income: $10,000 ($7,500 allocated to taxable income, $2,500 allocated to tax-exempt income). The trust terms mandate a discretionary cash distribution of $70,000 to sole beneficiary Julian. Calculate Distributable Net Income (DNI) and the Income Distribution Deduction for Form 1041.",
      evidence: [
        {
          title: "Form 1041 Fiduciary Accounting Schedule",
          type: "table",
          content: [
            ["Item", "Total Amount", "Trust Income vs Corpus", "Taxable vs Exempt"],
            ["Dividend Income", "$60,000", "Accounting Income", "Taxable"],
            ["Municipal Bond Interest", "$20,000", "Accounting Income", "Tax-Exempt"],
            ["Capital Gains", "$50,000", "Allocated to Corpus/Principal", "Excluded from DNI"],
            ["Fiduciary Fees", "$10,000", "Deductible Expense", "$7.5k Taxable / $2.5k Exempt"],
            ["Actual Cash Distributed to Beneficiary", "$70,000", "Discretionary Distribution", "-"]
          ]
        }
      ],
      question: "What is the Trust's Distributable Net Income (DNI) and the Income Distribution Deduction on Form 1041?",
      options: [
        {
          id: "A",
          text: "DNI: $70,000 (Taxable DNI $52,500 + Tax-Exempt DNI $17,500) | Income Distribution Deduction: $52,500.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 10, risk: -5, billablePL: 800, xp: 220 },
          consequence: "Flawless Subchapter J trust taxation! You correctly excluded capital gains allocated to corpus and subtracted net tax-exempt income from the distribution deduction."
        },
        {
          id: "B",
          text: "DNI: $120,000 (including capital gains) | Income Distribution Deduction: $70,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -5, risk: 10, billablePL: -50, xp: 30 },
          consequence: "Under IRC §643(a)(3), capital gains allocated to trust corpus are excluded from DNI unless distributed or required by trust terms."
        },
        {
          id: "C",
          text: "DNI: $70,000 | Income Distribution Deduction: $70,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "The Income Distribution Deduction cannot include the tax-exempt portion of DNI ($17,500), limiting the deduction to $52,500."
        },
        {
          id: "D",
          text: "DNI: $50,000 | Income Distribution Deduction: $50,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You omitted tax-exempt interest from the overall DNI calculation."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 643(a), 651, 661, 662 / Treas. Reg. § 1.643(a)-3",
        formulaText: "DNI = (Taxable Div $60k - $7.5k fee) + (Muni $20k - $2.5k fee) = $52,500 + $17,500 = $70,000. Distribution Deduction = DNI ($70k) - Net Tax-Exempt ($17.5k) = $52,500.",
        stepByStep: [
          "1. Fiduciary Accounting Income = Dividends ($60,000) + Muni Interest ($20,000) = $80,000 (Capital gains $50k allocated to corpus).",
          "2. Allocation of Fiduciary Expenses: $10,000 fee prorated across $60k taxable (75% -> $7,500) and $20k tax-exempt (25% -> $2,500).",
          "3. Net Taxable Income Component of DNI = $60,000 - $7,500 = $52,500.",
          "4. Net Tax-Exempt Income Component of DNI = $20,000 - $2,500 = $17,500.",
          "5. Total Distributable Net Income (DNI) = $52,500 + $17,500 = $70,000.",
          "6. Actual Distribution = $70,000.",
          "7. Income Distribution Deduction (IRC §661) = Lesser of Actual Distribution ($70,000) or DNI ($70,000), LESS net tax-exempt interest ($17,500) = $52,500.",
          "8. Beneficiary Julian reports $52,500 taxable dividend income and $17,500 tax-exempt interest on Schedule K-1."
        ],
        conceptKey: "TCP_FORM1041_TRUST_ESTATE_DNI"
      }
    },

    {
      id: "TCP-ACT3-004",
      subject: "TCP",
      act: 3,
      title: "Executive Compensation: IRC §83(b) Election vs §409A",
      type: "quantitative",
      client: {
        name: "VentureScale Software Inc.",
        industry: "High-Growth Tech Startup",
        revenue: "$20,000,000",
        auditContext: "Executive Compensation Tax Partner advising startup founders."
      },
      prompt: "On February 1, Year 1, VentureScale grants senior engineer Alex 100,000 shares of restricted common stock subject to a 3-year cliff vesting schedule. On the grant date, the Fair Market Value (FMV) of the restricted stock is $1.00 per share ($100,000 total FMV), and Alex pays $0 for the stock. Three years later, on February 1, Year 4, the stock fully vests when the FMV has surged to $25.00 per share ($2,500,000 total FMV). On December 1, Year 4, Alex sells all 100,000 shares at $30.00 per share ($3,000,000 total proceeds). Alex's ordinary income tax rate is 37%, and long-term capital gains tax rate is 20%. Compare Alex's total tax liability if Alex (1) Filed a timely Section 83(b) election vs (2) Did NOT file a Section 83(b) election.",
      evidence: [
        {
          title: "Restricted Stock Tax Comparison Matrix (IRC §83)",
          type: "table",
          content: [
            ["Tax Event", "With Section 83(b) Election", "Without Section 83(b) Election (Default)"],
            ["Grant Date (Yr 1)", "Taxed on Grant FMV $100k @ 37% Ordinary ($37,000)", "No tax event"],
            ["Vesting Date (Yr 4)", "No tax event ($0)", "Taxed on Vesting FMV $2.5M @ 37% Ordinary ($925,000)"],
            ["Sale Date (Yr 4)", "Capital Gain on ($3.0M - $100k) = $2.9M @ 20% ($580,000)", "Capital Gain on ($3.0M - $2.5M) = $500k @ 20% ($100,000)"],
            ["Total Combined Tax", "$37,000 + $580,000 = $617,000", "$925,000 + $100,000 = $1,025,000"]
          ]
        }
      ],
      question: "What is Alex's total tax liability under (1) Section 83(b) election vs (2) No election, and what is the tax savings?",
      options: [
        {
          id: "A",
          text: "With 83(b): $617,000 total tax | Without 83(b): $1,025,000 total tax | Net Tax Savings from 83(b) election: $408,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 15, risk: -5, billablePL: 900, xp: 240 },
          consequence: "Exceptional executive wealth advisory! Filing the timely 83(b) election within 30 days converted $2.4M of appreciation from 37% ordinary income into 20% long-term capital gains, saving $408,000 in taxes."
        },
        {
          id: "B",
          text: "With 83(b): $600,000 total tax | Without 83(b): $1,110,000 total tax | Tax Savings: $510,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "Arithmetic error in the capital gains and ordinary tax breakdown."
        },
        {
          id: "C",
          text: "With 83(b): $1,025,000 total tax | Without 83(b): $617,000 total tax (83(b) increases taxes).",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: 0, clientTrust: -15, risk: 15, billablePL: -100, xp: 20 },
          consequence: "You inverted the comparison. For high-growth appreciating assets, 83(b) substantially reduces total taxes."
        },
        {
          id: "D",
          text: "Total tax is identical ($750,000) under both approaches because the lifetime tax basis equalizes upon final sale.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -10, risk: 10, billablePL: -50, xp: 30 },
          consequence: "Rate arbitrage between ordinary income (37%) and preferential capital gains (20%) produces a permanent $408,000 tax difference."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC § 83(a), § 83(b) / Treas. Reg. § 1.83-2",
        formulaText: "83(b) Tax = ($100k × 37%) + ($2.9M × 20%) = $37k + $580k = $617,000. Default Tax = ($2.5M × 37%) + ($500k × 20%) = $925k + $100k = $1,025,000. Savings = $408,000.",
        stepByStep: [
          "1. Scenario 1 (With Section 83(b) Election filed within 30 days of grant):",
          "   - Year 1 Grant: Ordinary Income = 100,000 shares × $1.00 FMV = $100,000. Tax at 37% = $37,000. Basis = $100,000.",
          "   - Year 4 Vesting: NO tax event.",
          "   - Year 4 Sale: Capital Gain = $3,000,000 Proceeds - $100,000 Basis = $2,900,000. Long-term capital gains tax at 20% = $580,000.",
          "   - Total Tax with 83(b) = $37,000 + $580,000 = $617,000.",
          "2. Scenario 2 (Without 83(b) Election — Default IRC §83(a)):",
          "   - Year 1 Grant: NO tax event.",
          "   - Year 4 Vesting: Ordinary Wage Income = 100,000 shares × $25.00 FMV = $2,500,000. Tax at 37% = $925,000. Basis = $2,500,000.",
          "   - Year 4 Sale: Capital Gain = $3,000,000 Proceeds - $2,500,000 Basis = $500,000. Capital gains tax at 20% = $100,000.",
          "   - Total Tax without 83(b) = $925,000 + $100,000 = $1,025,000.",
          "3. Net Tax Savings = $1,025,000 - $617,000 = $408,000 (representing 17% rate arbitrage on $2,400,000 appreciation)."
        ],
        conceptKey: "TCP_EXECUTIVE_COMP_409A_83B"
      }
    }
  ];

  // Push into master content array
  disciplineScenarios.forEach(function (s) {
    global.CPA_CONTENT.scenarios.push(s);
  });

  // Expose as standalone module
  global.CPA_DISCIPLINES = disciplineScenarios;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = disciplineScenarios;
  }
})(typeof window !== 'undefined' ? window : globalThis);
