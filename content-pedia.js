/* =====================================================================
   THE CPA — CERTIFIED PUBLIC ACCOUNTANT CAREER SIMULATOR
   content-pedia.js: Master CPA Pedia Concept Database
   Comprehensive Reference Cards Across AUD, FAR, REG, BAR, ISC, TCP & Crises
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
    acts: {},
    scenarios: [],
    crises: [],
    pedia: []
  };

  const pediaCards = [
    /* =========================================================================
       AUDITING & ATTESTATION (AUD) CONCEPT CARDS
       ========================================================================= */

    {
      id: "AUD_INVENTORY_OBSERVATION",
      subject: "AUD",
      title: "Physical Inventory Observation & Roll-Forward",
      category: "Audit Evidence & Fieldwork",
      codification: "AICPA AU-C 501 / PCAOB AS 2510",
      summary: "Mandatory audit procedure requiring the auditor to be physically present during management's inventory count to evaluate count controls and test-count items.",
      coreRule: "Observation of inventory is a required GAAS procedure unless impracticable or impossible. When counts occur at an interim date, the auditor must perform roll-forward substantive procedures testing purchases, sales, and gross margins to balance sheet date.",
      formula: "Ending Inventory (YE) = Physical Count (Interim) + Purchases Incurred - Cost of Goods Sold (Sales × [1 - GM%]) - Vendor Returns",
      mnemonic: "T-R-A-C-E (Test counts, Receiving cutoff, Accuracy of tags, Consignment exclusions, Evaluation of condition)",
      examTip: "If inventory observation is omitted without alternative procedures, the auditor faces a scope limitation requiring Qualified or Disclaimer of Opinion.",
      applicationNotes: [
        "Auditor does not count all inventory; the auditor observes client personnel and performs dual-direction test counts (Sheet-to-Floor for Existence, Floor-to-Sheet for Completeness).",
        "Observe shipping and receiving cutoffs to verify goods received during the count are segregated.",
        "Consigned goods belonging to third parties must be excluded from client inventory."
      ]
    },

    {
      id: "AUD_BANK_CONFIRMATIONS",
      subject: "AUD",
      title: "Standard External Bank Confirmations",
      category: "Audit Evidence & Substantive Testing",
      codification: "AICPA AU-C 505 / PCAOB AS 2310",
      summary: "Direct electronic or written confirmation from financial institutions verifying cash deposits, loans, lines of credit, and contingent liabilities.",
      coreRule: "The auditor must maintain direct control over external confirmation requests and responses. Client management cannot handle, mediate, or deliver responses.",
      formula: "True Adjusted Cash = Bank Confirmed Balance + Deposits in Transit - Outstanding Checks ± Bank Errors",
      mnemonic: "C-O-N-F-I-R-M (Control directly, Obtain electronic auth, Note liabilities/guarantees, Follow-up non-responses, Investigate exceptions, Reconcile books, Maintain skepticism)",
      examTip: "Standard bank confirmations confirm BOTH deposit balances and outstanding debt/credit facilities/guarantees with that institution.",
      applicationNotes: [
        "Third-party confirmation platforms (e.g., Confirmation.com) provide authenticated electronic confirmations meeting AU-C 505 standards.",
        "Direct bank confirmations provide high-reliability evidence for the Existence assertion of cash and Completeness assertion of bank debt.",
        "Exceptions on confirmations must be investigated for unrecorded bank charges, direct deposits, or cutoff errors."
      ]
    },

    {
      id: "AUD_SEARCH_UNRECORDED_LIABILITIES",
      subject: "AUD",
      title: "Search for Unrecorded Liabilities",
      category: "Substantive Audit Procedures",
      codification: "AICPA AU-C 500.A14 / FASB ASC 210-10",
      summary: "Core audit procedure designed to test the Completeness assertion for Accounts Payable and accrued liabilities by examining post-year-end disbursements.",
      coreRule: "Auditors examine cash disbursements, unpaid vendor invoices, and receiving reports in the subsequent period (January/February) to verify obligations incurred before December 31 are accrued.",
      formula: "Obligation Date < Balance Sheet Date + FOB Terms Title Transfer -> Accrue in AP at Year-End",
      mnemonic: "F-O-B Rule: FOB Shipping Point -> Buyer's asset/liability when shipped; FOB Destination -> Buyer's asset/liability when delivered.",
      examTip: "The search for unrecorded liabilities tests the COMPLETENESS assertion (understatement risk), unlike accounts receivable testing which tests EXISTENCE (overstatement risk).",
      applicationNotes: [
        "Examine January disbursements above a sample threshold.",
        "Match check date, invoice date, receiving report date, and bill of lading shipping terms.",
        "Verify professional fees (legal, accounting) by examining January/February statements for pre-year-end services."
      ]
    },

    {
      id: "AUD_AUDIT_RISK_MODEL",
      subject: "AUD",
      title: "The Audit Risk Model (ARM)",
      category: "Audit Planning & Risk Assessment",
      codification: "AICPA AU-C 200.14 / PCAOB AS 1101",
      summary: "Mathematical framework governing the relationship between acceptable audit risk, risk of material misstatement, and planned detection risk.",
      coreRule: "Audit Risk (AR) is the risk that the auditor expresses an unmodified opinion when financial statements are materially misstated. The auditor assesses RMM (IR × CR) and solves for Planned Detection Risk (PDR).",
      formula: "AR = IR × CR × DR  |  RMM = IR × CR  |  Planned DR = Acceptable Audit Risk / RMM",
      mnemonic: "A-R-I-C-D (Audit Risk = Inherent Risk × Control Risk × Detection Risk)",
      examTip: "Inherent Risk and Control Risk exist independently of the audit; the auditor cannot change them, only assess them. Detection Risk is the only component the auditor controls via testing scope.",
      applicationNotes: [
        "When RMM is assessed as HIGH, Planned Detection Risk must be set LOW, requiring larger sample sizes, more reliable external evidence, and year-end testing.",
        "When tests of controls demonstrate effective internal controls, Control Risk drops, allowing Detection Risk to increase and reducing substantive sample sizes.",
        "Substantive procedures can NEVER be eliminated completely for material account balances (AU-C 330.18)."
      ]
    },

    {
      id: "AUD_AUDIT_SAMPLING_MUS",
      subject: "AUD",
      title: "Monetary Unit Sampling (MUS) & Dollar-Unit Sampling",
      category: "Audit Sampling & Statistical Methods",
      codification: "AICPA AU-C 530 / PCAOB AS 2315",
      summary: "Statistical attribute sampling method that treats each individual dollar in a population as a separate sampling unit, automatically stratifying the population.",
      coreRule: "MUS gives larger dollar balances a proportionally higher probability of selection while maintaining statistical validity for overstatement testing.",
      formula: "Sampling Interval (SI) = Population Book Value / Sample Size (n) | Tainting % = (Book Value - Audit Value) / Book Value | Projected Error = Tainting % × SI",
      mnemonic: "M-U-S (Monetary Unit Selection: Sample Interval, Tainting %, Basic Precision)",
      examTip: "MUS is ideal for testing OVERSTATEMENT of assets (A/R, Inventory). It is ineffective for testing understatement or zero/negative balances.",
      applicationNotes: [
        "Items with book value >= Sampling Interval are selected 100% and evaluated individually without sampling risk projection.",
        "Basic Precision represents the allowance for sampling risk when zero errors are found (Reliability Factor × Sampling Interval).",
        "If Upper Error Limit (Basic Precision + Projected Errors + Incremental Risk) <= Tolerable Misstatement, the population is accepted."
      ]
    },

    {
      id: "AUD_MATERIALITY_BENCHMARKS",
      subject: "AUD",
      title: "Materiality Thresholds & Tolerable Misstatement",
      category: "Audit Planning & Evaluation",
      codification: "AICPA AU-C 320 / PCAOB AS 2105",
      summary: "Guidelines for setting Overall Financial Statement Materiality, Performance Materiality (Tolerable Misstatement), and Clearly Trivial thresholds.",
      coreRule: "Materiality is based on professional judgment and user needs. Benchmarks: 5% of Pre-Tax Income (for-profit public entities), 0.5%-1.0% of Total Assets or Revenues (asset-intensive or non-profit entities).",
      formula: "Overall Materiality = Benchmark × % | Performance Materiality = 50%-75% of Overall | Clearly Trivial = 3%-5% of Overall",
      mnemonic: "M-P-T (Materiality Overall, Performance Materiality, Trivial De Minimis)",
      examTip: "Performance Materiality (Tolerable Misstatement) is set lower than Overall Materiality to reduce to an appropriately low level the probability that uncorrected/undetected misstatements aggregate to exceed Overall Materiality.",
      applicationNotes: [
        "Clearly Trivial (De Minimis) misstatements (<3-5% of materiality) are not accumulated on the Summary of Unadjusted Audit Differences (SUAD).",
        "Qualitative materiality: Misstatements that mask a change in earnings trend or cause a loan covenant breach are material even if quantitatively small."
      ]
    },

    {
      id: "AUD_ANALYTICAL_PROCEDURES",
      subject: "AUD",
      title: "Substantive Analytical Procedures & Ratio Analysis",
      category: "Audit Evidence & Testing",
      codification: "AICPA AU-C 520 / PCAOB AS 2305",
      summary: "Evaluations of financial information through analysis of plausible relationships among both financial and non-financial data.",
      coreRule: "Analytical procedures are MANDATORY during Planning (risk assessment) and Final Review (overall conclusion). They are OPTIONAL as substantive tests of details.",
      formula: "DSO = (Ending AR / Sales) × 365 | Inventory Turnover = COGS / Avg Inventory | Quick Ratio = (Cash + Marketable Sec + Net AR) / Current Liab",
      mnemonic: "P-S-F (Planning - Mandatory, Substantive - Discretionary, Final - Mandatory)",
      examTip: "To rely on substantive analytics, the auditor MUST establish an independent expectation BEFORE looking at client numbers and determine an acceptable difference threshold.",
      applicationNotes: [
        "Substantive analytics are most effective for predictable relationships (e.g., interest expense relative to average debt balances, rental income relative to leased square footage).",
        "Significant variances exceeding the threshold require inquiry of management AND corroboration with audit evidence."
      ]
    },

    {
      id: "AUD_AUDIT_OPINIONS_MODIFICATIONS",
      subject: "AUD",
      title: "Audit Opinion Formulations & Report Modifications",
      category: "Reporting & Auditor Opinions",
      codification: "AICPA AU-C 700 / 705 / 706 / PCAOB AS 3101",
      summary: "The decision hierarchy governing Unmodified, Qualified ('Except for'), Adverse, and Disclaimer of Opinion audit reports.",
      coreRule: "Audit reports are modified based on the Nature of the Issue (GAAP Departure vs. Scope Limitation) and the Degree of Pervasiveness (Material vs. Material & Pervasive).",
      formula: "GAAP Departure: Material -> Qualified | Material & Pervasive -> Adverse. Scope Limitation: Material -> Qualified | Material & Pervasive -> Disclaimer.",
      mnemonic: "U-Q-A-D (Unmodified, Qualified 'Except for', Adverse 'Do not present fairly', Disclaimer 'No opinion expressed')",
      examTip: "Lack of Auditor Independence MANDATES a 1-paragraph Disclaimer of Opinion stating lack of independence, without stating the reasons.",
      applicationNotes: [
        "Qualified Opinion ('Except for'): Used when misstatement or scope limitation is material but NOT pervasive (isolated to specific line items).",
        "Adverse Opinion: Issued when GAAP departures undermine the financial statements as a whole (pervasive).",
        "Emphasis-of-Matter Paragraph: Added to an UNMODIFIED opinion to highlight a significant matter properly disclosed under GAAP (e.g., substantial doubt about going concern, major subsequent event)."
      ]
    },

    {
      id: "AUD_INDEPENDENCE_CODE_CONDUCT",
      subject: "AUD",
      title: "AICPA Code of Conduct & Auditor Independence",
      category: "Ethics & Professional Conduct",
      codification: "AICPA ET Section 1.200 / SOX Section 201 / PCAOB Rule 3520",
      summary: "Ethical rules prohibiting direct financial interests, material indirect financial interests, and conflicting business relationships with attest clients.",
      coreRule: "Independence of mind and appearance is required for all attest engagements. A covered member or immediate family member (spouse/dependent) holding ANY direct financial interest (even $1) immediately impairs independence.",
      formula: "Direct Financial Interest -> Materiality Irrelevant -> Independence Impaired. Indirect Interest -> Impaired only if Material to Member Net Worth.",
      mnemonic: "7 THREATS: Self-Review, Advocacy, Familiarity, Undue Influence, Financial Self-Interest, Management Participation, Adverse Interest",
      examTip: "Management Participation Threat CANNOT be reduced to an acceptable level by any safeguard; auditors cannot make management decisions.",
      applicationNotes: [
        "Covered Member: Engagement team, individuals in position to influence the audit, partners in the same office, partners providing >10 hours of non-attest services.",
        "SOX 201 prohibits audit firms from providing internal audit outsourcing, bookkeeping, financial info systems design, or appraisal services to public audit clients.",
        "1-Year Cooling Off Period: SOX 206 mandates 1 year before an audit team member can take a financial oversight role (CFO/Controller) at a public audit client."
      ]
    },

    {
      id: "AUD_INTERNAL_CONTROL_DEFICIENCIES",
      subject: "AUD",
      title: "Internal Control Deficiency Classification",
      category: "Internal Control & ICFR",
      codification: "AICPA AU-C 265 / PCAOB AS 2201 / SOX 404",
      summary: "The 3-tier severity classification for internal control weaknesses over financial reporting.",
      coreRule: "Deficiencies are graded based on Magnitude (could a material misstatement occur?) and Likelihood (is there a reasonable possibility?).",
      formula: "Control Deficiency < Significant Deficiency (Merits Audit Committee attention) < Material Weakness (Reasonable possibility of Material Misstatement)",
      mnemonic: "C-S-M (Control Deficiency, Significant Deficiency, Material Weakness)",
      examTip: "The presence of a single Material Weakness requires an ADVERSE opinion on ICFR under PCAOB AS 2201 (SOX 404), even if financial statements are unmodified.",
      applicationNotes: [
        "Control Deficiency: Design or operation fails to prevent or detect misstatements on a timely basis.",
        "Significant Deficiency: Less severe than a material weakness, yet important enough to merit attention by those charged with governance.",
        "Material Weakness: Reasonable possibility that a material financial misstatement will not be prevented or detected on a timely basis. Must be communicated in writing to the Audit Committee and Management."
      ]
    },

    /* =========================================================================
       FINANCIAL ACCOUNTING & REPORTING (FAR) CONCEPT CARDS
       ========================================================================= */

    {
      id: "FAR_BANK_RECONCILIATIONS",
      subject: "FAR",
      title: "Bank Reconciliations & Journal Adjustments",
      category: "Cash & Current Assets",
      codification: "FASB ASC 210-10 / ASC 305",
      summary: "Dual-sided reconciliation balancing the Bank Statement ending balance and General Ledger Book balance to True Adjusted Cash.",
      coreRule: "Adjustments to the Book side require general ledger adjusting journal entries. Adjustments to the Bank side reflect timing differences clearing in the next bank cycle.",
      formula: "Bank Adj = Bank Bal + Deposits in Transit - Outstanding Checks ± Bank Errors = Book Adj = Book Bal + Collections - NSF Checks - Service Charges ± Book Errors",
      mnemonic: "B-A-N-K vs B-O-O-K (Bank adjusts for in-transit/outstanding; Book adjusts for fees/collections/NSF)",
      examTip: "Only BOOK adjustments generate journal entries on the company's ledger; bank timing items do not.",
      applicationNotes: [
        "Deposits in transit and outstanding checks are bank timing items.",
        "NSF customer checks, bank service fees, and direct customer wire collections require journal entries debiting/crediting Cash and Receivables/Expenses."
      ]
    },

    {
      id: "FAR_INVENTORY_FIFO_LIFO_CECL",
      subject: "FAR",
      title: "Inventory Costing & Valuation (LCNRV vs LCM)",
      category: "Inventory & Cost of Sales",
      codification: "FASB ASC 330-10-30 / ASC 326",
      summary: "Periodic/Perpetual inventory layering (FIFO, LIFO, Weighted Average) and lower of cost valuation models.",
      coreRule: "FIFO and Weighted Average use Lower of Cost and Net Realizable Value (LCNRV). LIFO and Retail methods use Lower of Cost or Market (LCM).",
      formula: "NRV = Selling Price - Costs to Complete/Dispose | Market (LCM) = Middle value of [Replacement Cost, Ceiling (NRV), Floor (NRV - Profit Margin)]",
      mnemonic: "F-N-L-M (FIFO uses NRV; LIFO uses Market)",
      examTip: "During periods of rising prices: FIFO produces HIGHEST Ending Inventory, LOWEST COGS, HIGHEST Net Income. LIFO produces LOWEST Ending Inventory, HIGHEST COGS, LOWEST Taxes.",
      applicationNotes: [
        "LIFO Conformity Rule (IRC §472): If LIFO is used for federal tax returns, it MUST also be used for GAAP financial reporting.",
        "Inventory write-downs to NRV or Market cannot be reversed under US GAAP once written down."
      ]
    },

    {
      id: "FAR_DEPRECIATION_METHODS",
      subject: "FAR",
      title: "Depreciation Methods & Fixed Asset Accounting",
      category: "PP&E & Depreciation",
      codification: "FASB ASC 360-10-35",
      summary: "Systematic and rational allocation of depreciable fixed asset costs over useful economic life.",
      coreRule: "Straight-Line allocates evenly over life net of salvage. Accelerated Double Declining Balance (DDB) applies double straight-line rate to beginning book value (ignoring salvage initially, but respecting salvage floor).",
      formula: "Straight-Line = (Cost - Salvage) / Useful Life | DDB Rate = (2 / Life) | DDB Expense = Beginning Book Value × DDB Rate",
      mnemonic: "S-L vs D-D-B (Straight Line subtracts salvage upfront; DDB applies to gross BV then stops at salvage)",
      examTip: "DDB ignores salvage value when computing annual depreciation, but depreciation stops once Book Value reaches the Salvage Value floor.",
      applicationNotes: [
        "Sum-of-the-Years'-Digits (SYD): (Cost - Salvage) × [Remaining Life / (n(n+1)/2)].",
        "Changes in useful life or salvage value are Changes in Accounting Estimate accounted for PROSPECTIVELY under ASC 250."
      ]
    },

    {
      id: "FAR_ASC606_REVENUE_RECOGNITION",
      subject: "FAR",
      title: "ASC 606 5-Step Revenue Recognition Model",
      category: "Revenue Recognition",
      codification: "FASB ASC 606-10",
      summary: "Comprehensive standard governing revenue from contracts with customers based on the transfer of control.",
      coreRule: "Revenue is recognized when a customer obtains control of promised goods or services in an amount reflecting the consideration expected.",
      formula: "Allocated Price = Transaction Price × (Standalone Selling Price of PO_i / Total Standalone Selling Prices)",
      mnemonic: "S-P-I-D-E-R (Step 1: Specify contract, Step 2: Performance obligations, Step 3: Identify price, Step 4: Divide/allocate price, Step 5: Earn/recognize revenue)",
      examTip: "When allocating discounts across bundled performance obligations, allocate proportionally based on relative Standalone Selling Prices (SSP).",
      applicationNotes: [
        "Performance obligation satisfied Over Time: Customer consumes benefit as performed, asset created with no alternative use + enforceable right to payment.",
        "Input Method (Cost-to-Cost): Cumulative Revenue = (Total Costs Incurred to Date / Estimated Total Costs) × Total Contract Price.",
        "Loss Contracts: When total estimated costs exceed contract price, recognize the entire anticipated loss IMMEDIATELY."
      ]
    },

    {
      id: "FAR_ASC842_LEASES",
      subject: "FAR",
      title: "ASC 842 Lease Accounting (Finance vs Operating)",
      category: "Leases & Liabilities",
      codification: "FASB ASC 842-10 / 842-20",
      summary: "Mandatory balance sheet capitalization of all leases >12 months as Right-of-Use (ROU) Assets and Lease Liabilities.",
      coreRule: "Lessee classifies lease as Finance Lease if ANY ONE of the 5 'OWNES' criteria is met; otherwise, Operating Lease. Both record ROU Asset and Lease Liability on Day 1.",
      formula: "Initial Lease Liability = PV of Lease Payments discounted at Rate | Initial ROU Asset = Lease Liability + Initial Direct Costs + Prepayments - Incentives",
      mnemonic: "O-W-N-E-S (Ownership transfers, Written purchase option, Net PV >= 90% FV, Economic life >= 75%, Specialized asset with no alternative use)",
      examTip: "Finance Leases show front-loaded expenses (Amortization + Interest); Operating Leases show a Single Straight-Line Lease Expense.",
      applicationNotes: [
        "Finance Lease Balance Sheet: ROU asset amortized straight-line; liability amortized via effective interest.",
        "Operating Lease Balance Sheet: ROU asset reduced by (Single Lease Cost - Interest Expense); liability amortized via effective interest.",
        "Short-Term Lease Exemption: Leases <= 12 months with no purchase option can be expensed straight-line off-balance-sheet."
      ]
    },

    {
      id: "FAR_ASC740_INCOME_TAXES",
      subject: "FAR",
      title: "ASC 740 Accounting for Income Taxes (DTA/DTL)",
      category: "Income Taxes & Deferred Taxes",
      codification: "FASB ASC 740-10",
      summary: "Asset and liability method measuring current and deferred tax consequences of taxable and financial reporting events.",
      coreRule: "Temporary differences create Deferred Tax Assets (future deductible amounts) or Deferred Tax Liabilities (future taxable amounts). Permanent differences impact the Effective Tax Rate with no deferred tax.",
      formula: "Total Tax Expense = Current Tax Expense + ΔDTL - ΔDTA + ΔValuation Allowance | DTA/DTL = Temporary Diff × Enacted Future Tax Rate",
      mnemonic: "P-E-R-M vs T-E-M-P (Perm = Muni interest, Fines, Life Insurance; Temp = Depreciation DTL, Warranty DTA, CECL DTA)",
      examTip: "Valuation Allowance is required if evidence shows it is MORE LIKELY THAN NOT (>50% probability) that some or all DTAs will not be realized.",
      applicationNotes: [
        "Always use the ENACTED future tax rate, not anticipated or proposed tax rate changes.",
        "Balance sheet presentation: All DTAs and DTLs must be netted and presented as a single NONCURRENT net asset or net liability."
      ]
    },

    {
      id: "FAR_ASC260_EARNINGS_PER_SHARE",
      subject: "FAR",
      title: "ASC 260 Earnings Per Share (Basic & Diluted)",
      category: "Equity & Capital Structure",
      codification: "FASB ASC 260-10",
      summary: "Calculation of Basic EPS and Diluted EPS for complex capital structures with convertible debt, options, and preferred shares.",
      coreRule: "Basic EPS measures historical performance. Diluted EPS reflects the potential dilution that would occur if potential common shares were exercised or converted.",
      formula: "Basic EPS = (Net Income - Preferred Divs) / WACSO | Treasury Stock Method: Incremental Shares = Options - ([Options × Strike] / Avg Market Price)",
      mnemonic: "B-A-S-I-C vs D-I-L-U-T-E-D (If-Converted: Add interest net of tax [I×(1-t)]; Treasury Stock: repurchase at average market price)",
      examTip: "Antidilutive securities (securities that INCREASE EPS or decrease loss per share upon conversion) are STRICTLY EXCLUDED from Diluted EPS.",
      applicationNotes: [
        "Preferred Dividends: Deduct declared non-cumulative preferred dividends, or cumulative preferred dividends declared or undeclared.",
        "Convertible Bonds: If-Converted method adds back interest expense net of tax: +Bond Interest × (1 - Tax Rate) in numerator, +Converted Shares in denominator."
      ]
    },

    {
      id: "FAR_ASC360_ASSET_IMPAIRMENT",
      subject: "FAR",
      title: "ASC 360 Long-Lived Asset Impairment (Held and Used)",
      category: "PP&E & Asset Impairment",
      codification: "FASB ASC 360-10-35",
      summary: "Two-step impairment test for property, plant, and equipment and finite-lived intangible assets held for use.",
      coreRule: "Step 1: Test recoverability by comparing Carrying Value to Undiscounted Future Cash Flows. If unrecoverable, Step 2 measures Impairment Loss as Carrying Value minus Fair Value.",
      formula: "Step 1: Is Σ Undiscounted Cash Flows < Carrying Value? (If YES -> Impaired) | Step 2: Impairment Loss = Carrying Value - Fair Value",
      mnemonic: "2-STEP RULE: Step 1 uses Undiscounted CF (trigger); Step 2 uses Fair Value / Discounted CF (measurement)",
      examTip: "Restoration or reversal of previously recognized impairment loss is STRICTLY PROHIBITED under US GAAP for assets held and used.",
      applicationNotes: [
        "Impairment test is performed only when triggering events occur (e.g., significant adverse change in legal factors, operational decline, physical damage).",
        "Assets held for sale are measured at Lower of Carrying Value or Fair Value less Cost to Sell (reversal permitted up to initial loss)."
      ]
    },

    {
      id: "FAR_ASC855_SUBSEQUENT_EVENTS",
      subject: "FAR",
      title: "ASC 855 Subsequent Events (Type I vs Type II)",
      category: "Financial Statement Presentation",
      codification: "FASB ASC 855-10 / AICPA AU-C 560",
      summary: "Classification of events occurring between balance sheet date and financial statement issuance date.",
      coreRule: "Type I Recognized Subsequent Events reflect conditions existing on or before balance sheet date (require balance sheet adjusting entries). Type II Nonrecognized Subsequent Events reflect conditions arising after balance sheet date (require footnote disclosure only).",
      formula: "Pre-existing condition (e.g., litigation settled, customer bankruptcy from existing decline) -> Adjust. New condition (e.g., fire, stock split, M&A) -> Disclose.",
      mnemonic: "TYPE 1 = RECOGNIZE (Existed at YE -> Accrue/Adjust) | TYPE 2 = DISCLOSE (Arose post-YE -> Footnote only)",
      examTip: "A customer bankruptcy resulting from a post-year-end catastrophic fire is Type II (disclose only), whereas bankruptcy from ongoing pre-year-end insolvency is Type I (adjust allowance).",
      applicationNotes: [
        "Subsequent events period runs through the date financial statements are ISSUED (public registrants) or AVAILABLE TO BE ISSUED (private entities).",
        "Failure to adjust for material Type I events causes GAAP departure requiring Qualified or Adverse audit opinion."
      ]
    },

    /* =========================================================================
       TAXATION & REGULATION (REG) CONCEPT CARDS
       ========================================================================= */

    {
      id: "REG_INDIVIDUAL_GROSS_INCOME_AGI",
      subject: "REG",
      title: "Form 1040 Gross Income & Above-the-Line Deductions",
      category: "Individual Taxation",
      codification: "IRC §§ 61, 62, 102, 103, 104, 219, 221",
      summary: "The individual income tax computation formula from Gross Income to Adjusted Gross Income (AGI).",
      coreRule: "Gross Income includes all income from whatever source derived unless specifically excluded by statute. Adjustments to Income (Above-the-Line) reduce gross income directly to AGI.",
      formula: "AGI = Gross Income - Adjustments (Traditional IRA, Student Loan Interest capped at $2,500, 50% SE Tax, HSA contributions, Educator Expenses)",
      mnemonic: "E-X-C-L-U-D-E (Exclusions: Muni bond interest §103, Gifts/Inheritances §102, Workers Comp §104, Life Insurance Proceeds §101)",
      examTip: "Above-the-line deductions are more valuable than itemized deductions because they reduce AGI directly, which in turn reduces AGI phaseout floors.",
      applicationNotes: [
        "Unemployment compensation is 100% TAXABLE; Worker's compensation is 100% NONTAXABLE.",
        "Cash gifts received are excluded from the recipient's gross income (donor may be subject to gift tax on Form 709)."
      ]
    },

    {
      id: "REG_ITEMIZED_DEDUCTIONS_SCHEDULE_A",
      subject: "REG",
      title: "Schedule A Itemized Deductions & Limits",
      category: "Individual Taxation",
      codification: "IRC §§ 163, 164, 170, 213",
      summary: "Below-the-line deductions taken on Schedule A Form 1040 if total exceeds the Standard Deduction.",
      coreRule: "Itemized deductions include medical expenses exceeding 7.5% of AGI, State and Local Taxes (SALT capped at $10,000), qualified acquisition mortgage interest (up to $750k debt), and charitable contributions.",
      formula: "Deductible Medical = Medical Paid - (7.5% × AGI) | SALT = min($10,000, State Income/Sales + Real Estate + Personal Property Taxes)",
      mnemonic: "M-A-T-C-H (Medical > 7.5%, Acquisition Mortgage Interest, Taxes SALT $10k cap, Charitable Gifts, Harm/Casualty in disaster)",
      examTip: "State and Local Taxes (SALT) are strictly capped at $10,000 ($5,000 MFS) for combined income, property, and sales taxes under TCJA.",
      applicationNotes: [
        "Charitable cash gifts to public 501(c)(3) charities are deductible up to 60% of AGI; non-cash property up to 30% or 50% of AGI.",
        "Political contributions, personal credit card interest, and federal income taxes are 100% NONDEDUCTIBLE."
      ]
    },

    {
      id: "REG_SELF_EMPLOYMENT_TAX",
      subject: "REG",
      title: "Self-Employment Tax & Schedule SE Calculation",
      category: "Sole Proprietorships & Pass-Through",
      codification: "IRC §§ 1401, 1402(a), 164(f)",
      summary: "FICA tax equivalent for self-employed sole proprietors, general partners, and single-member LLCs.",
      coreRule: "Net Schedule C profit is adjusted by multiplying by 92.35% (0.9235) to determine Net Earnings from Self-Employment, subject to 15.3% SE tax (12.4% OASDI + 2.9% Medicare). 50% of SE tax is deductible above-the-line.",
      formula: "Net SE Earnings = Schedule C Net Profit × 92.35% | SE Tax = Net SE Earnings × 15.3% | Above-the-Line Deduction = 50% × SE Tax",
      mnemonic: "92.35% -> 15.3% -> 50% Deduction (The 3 Golden Numbers of Schedule SE)",
      examTip: "Remember to apply the 92.35% statutory factor FIRST before multiplying by 15.3%. Failing to multiply by 92.35% overstates SE tax.",
      applicationNotes: [
        "Social Security portion (12.4%) is capped at the annual wage base limit; Medicare portion (2.9%) has NO income cap.",
        "Additional Medicare Tax of 0.9% applies to self-employment income over $200,000 (Single) / $250,000 (MFJ)."
      ]
    },

    {
      id: "REG_IRC351_CORPORATE_FORMATION",
      subject: "REG",
      title: "IRC §351 Corporate Formations, Boot & §357(c)",
      category: "Corporate Taxation (Subchapter C)",
      codification: "IRC §§ 351, 357, 358, 362",
      summary: "Tax-free corporate formation rules, boot recognition, and basis calculations for shareholders and corporations.",
      coreRule: "No gain/loss recognized on transfer of property to a corporation solely for stock IF transferors hold Control (>= 80% voting and total stock) immediately after exchange. Boot triggers gain.",
      formula: "Gain Recognized = min(Realized Gain, Boot Received) | §357(c) Gain = Liabilities Assumed - Total Adjusted Basis | Shareholder Basis §358 = Basis Transferred + Gain Recognized - Boot - Debt Assumed",
      mnemonic: "80% CONTROL GROUP: Must contribute PROPERTY (services do not count towards 80% control unless transferring substantial property >=10% of services).",
      examTip: "Under IRC §357(c), if liabilities assumed by the corporation exceed the total adjusted basis of property transferred, the excess is AUTOMATICALLY taxable gain.",
      applicationNotes: [
        "Shareholder Stock Basis (IRC §358): Transferor Adjusted Basis + Gain Recognized - Cash Boot Received - Liabilities Assumed by Corporation.",
        "Corporate Asset Basis (IRC §362(a)): Transferor Adjusted Basis + Transferor Gain Recognized.",
        "Contributing services only results in ordinary wage income equal to FMV of stock received."
      ]
    },

    {
      id: "REG_IRC1031_LIKE_KIND_EXCHANGE",
      subject: "REG",
      title: "IRC §1031 Like-Kind Exchanges (Real Property)",
      category: "Property Transactions",
      codification: "IRC § 1031 / Treas. Reg. § 1.1031",
      summary: "Non-recognition of gain/loss on exchange of real property held for productive use in trade/business or investment.",
      coreRule: "Real property for real property qualifies for §1031 non-recognition. Receipt of boot (cash, net debt relief, non-like-kind property) triggers recognized gain up to realized gain.",
      formula: "Amount Realized = FMV New Property + Boot Received (Cash + Net Debt Relief) | Recognized Gain = min(Realized Gain, Boot Received) | New Basis = FMV New - Deferred Gain",
      mnemonic: "B-O-O-T triggers T-A-X (Net debt relief = cash boot received; boot given up reduces boot received)",
      examTip: "TCJA restricted Section 1031 EXCLUSIVELY to real property. Personal property (machinery, vehicles, equipment) no longer qualifies for like-kind exchange treatment.",
      applicationNotes: [
        "Identification Window: Replacement property must be identified within 45 days of transfer.",
        "Closing Window: Replacement property must be acquired within the earlier of 180 days or the tax return due date.",
        "Substituted Basis Formula: Adjusted Basis Old + Gain Recognized + Boot Paid - Boot Received."
      ]
    },

    {
      id: "REG_PARTNERSHIP_BASIS_LOSS_WATERFALL",
      subject: "REG",
      title: "Partnership Outside Basis & 4-Tier Loss Limitations",
      category: "Partnership Taxation (Subchapter K)",
      codification: "IRC §§ 704(d), 705, 465, 469, 461(l)",
      summary: "Ordering rules for partner tax basis adjustments and the 4 statutory hurdles required to deduct partnership losses.",
      coreRule: "Partner outside basis is adjusted for income FIRST, distributions SECOND, nondeductibles THIRD, and losses FOURTH. Basis can never be reduced below zero.",
      formula: "Ending Basis = Beginning Basis + Contributions + Taxable & Tax-Exempt Income + Debt Increases - Cash/Property Distributions - Nondeductibles - Deductible Losses",
      mnemonic: "4 LOSS HURDLES: 1. Tax Basis §704(d) -> 2. At-Risk §465 -> 3. Passive Activity Loss §469 -> 4. Excess Business Loss §461(l)",
      examTip: "Distributions take priority over losses! Reduce outside basis for cash distributions BEFORE determining how much loss is deductible under §704(d).",
      applicationNotes: [
        "Tax-exempt income (e.g., muni bond interest) INCREASES outside basis under IRC §705(a)(1)(B).",
        "Losses suspended under §704(d) carry forward indefinitely until the partner restores positive tax basis."
      ]
    },

    {
      id: "REG_CIRCULAR_230_PREPARER_STANDARDS",
      subject: "REG",
      title: "Circular 230 & Tax Return Preparer Penalties",
      category: "Ethics, Conduct & Circular 230",
      codification: "Treasury Dept. Circular 230 / IRC §§ 6694, 6662",
      summary: "Federal regulations governing practice before the IRS and statutory confidence standards for taking tax positions.",
      coreRule: "Tax return positions must satisfy statutory confidence standards: Reasonable Basis (~20-25% + Form 8275 disclosure), Substantial Authority (~40%), or More Likely Than Not (>50% for tax shelters/reportable transactions).",
      formula: "Tax Shelter / Listed Transaction -> MUST satisfy 'More Likely Than Not' (>50%) + Form 8886 disclosure",
      mnemonic: "R-S-M (Reasonable Basis 20-25% with disclosure, Substantial Authority 40% undisclosed, More Likely Than Not >50% for shelters)",
      examTip: "A CPA cannot advise or sign a return taking a position lacking substantial authority unless it has a reasonable basis AND is adequately disclosed on Form 8275.",
      applicationNotes: [
        "Circular 230 §10.34: Preparer cannot rely on client information without inquiry if the information appears incorrect, inconsistent, or incomplete.",
        "Understatement Penalties (IRC §6694): Greater of $1,000 or 50% of preparer fee for unreasonable positions; greater of $5,000 or 75% of fee for willful/reckless conduct."
      ]
    },

    /* =========================================================================
       BUSINESS ANALYSIS & REPORTING (BAR) CONCEPT CARDS
       ========================================================================= */

    {
      id: "BAR_GASB34_FUND_ACCOUNTING",
      subject: "BAR",
      title: "GASB 34 Governmental Fund Accounting & 60-Day Rule",
      category: "Governmental Accounting",
      codification: "GASB Statement No. 34 / GASB 33",
      summary: "Dual measurement focus of state and local governments: Modified Accrual (Governmental Funds) vs. Full Accrual (Government-Wide).",
      coreRule: "Governmental Funds use Current Financial Resources focus and Modified Accrual (revenues recognized when measurable and available within 60 days of fiscal year-end). Proprietary & Fiduciary funds use Full Accrual.",
      formula: "11 Fund Types: GRaSPP (Governmental - Modified Accrual) | SE (Proprietary - Full Accrual) | CIPP (Fiduciary - Full Accrual)",
      mnemonic: "G-R-a-S-P-P (General, Special Revenue, Debt Service, Capital Projects, Permanent) | S-E (Internal Service, Enterprise) | C-I-P-P (Custodial, Investment Trust, Private-Purpose, Pension)",
      examTip: "Property taxes collected more than 60 days after fiscal year-end cannot be recognized as revenue under modified accrual and must be reported as Deferred Inflows of Resources.",
      applicationNotes: [
        "Reconciliation from Fund Balance to Government-Wide Net Position: +Capital Assets - Long-Term Debt - Accrued Interest + Internal Service Fund Net Position (BART G. OSH).",
        "Reconciliation of Net Change in Fund Balance to Change in Net Position: +Capital Outlays - Debt Principal Payments - Depreciation + Earned Uncollected Revenues (CPAS RIDES)."
      ]
    },

    {
      id: "BAR_FASB_ASC958_NONPROFIT",
      subject: "BAR",
      title: "FASB ASC 958 Non-Profit Accounting & Net Assets",
      category: "Non-Profit Accounting",
      codification: "FASB ASC 958-205 / ASC 958-605",
      summary: "Financial reporting for not-for-profit entities presenting Net Assets With Donor Restrictions and Net Assets Without Donor Restrictions.",
      coreRule: "Unconditional promises to give (pledges) are recognized as contribution revenue in the period pledged. Conditional promises with measurable barriers are not recognized until the barrier is met.",
      formula: "Net Assets = Net Assets Without Donor Restrictions + Net Assets With Donor Restrictions",
      mnemonic: "WITH vs WITHOUT RESTRICTIONS (Donor-imposed time, purpose, or perpetual endowment stipulations = With Restrictions)",
      examTip: "All non-profit operating expenses (program services, management & general, fundraising) are reported EXCLUSIVELY as decreases in Net Assets Without Donor Restrictions.",
      applicationNotes: [
        "When donor restrictions are satisfied (time elapsed or purpose fulfilled), net assets are released from restriction via a reclassification entry.",
        "Statement of Functional Expenses: Non-profits must report expenses categorized by both nature (salaries, rent, supplies) and function (program, support)."
      ]
    },

    {
      id: "BAR_ASC815_DERIVATIVES_HEDGING",
      subject: "BAR",
      title: "ASC 815 Derivatives & Hedge Accounting",
      category: "Derivatives & Risk Management",
      codification: "FASB ASC 815-10 / ASU 2017-12",
      summary: "Recognition and measurement of derivative instruments as Fair Value Hedges, Cash Flow Hedges, or Undesignated Trading Derivatives.",
      coreRule: "All derivatives are recognized on the balance sheet at Fair Value. Fair Value Hedges record gains/losses in P&L offsetting hedged item marks. Cash Flow Hedges record gains/losses in OCI (AOCI).",
      formula: "Fair Value Hedge -> P&L (offsetting asset/liability mark). Cash Flow Hedge -> OCI (reclassified to P&L as forecasted cash flow affects earnings).",
      mnemonic: "4 DERIVATIVE TRAITS: 1 or more Underlyings, 1 or more Notionals, No/Minimal Initial Net Investment, Net Settlement",
      examTip: "An interest rate swap hedging floating-rate debt cash flows is a Cash Flow Hedge (OCI). A swap hedging fixed-rate debt fair value is a Fair Value Hedge (P&L).",
      applicationNotes: [
        "ASU 2017-12 eliminated the separate recognition of hedge ineffectiveness in P&L for qualifying hedges.",
        "Undesignated / speculative derivatives must mark to market directly in Net Income (P&L)."
      ]
    },

    {
      id: "BAR_ASC805_BUSINESS_COMBINATIONS",
      subject: "BAR",
      title: "ASC 805 Business Combinations & Purchase Price Allocation",
      category: "Mergers & Acquisitions",
      codification: "FASB ASC 805-10 / ASC 810",
      summary: "The acquisition method for business combinations, purchase price measurement, step-ups to fair value, and goodwill calculation.",
      coreRule: "Acquirer measures consideration transferred at Fair Value (cash, stock, contingent consideration earnouts). Identifiable tangible and intangible assets acquired and liabilities assumed are recorded at acquisition-date Fair Value. Acquisition fees are expensed.",
      formula: "Goodwill = Total Consideration Transferred + NCI Fair Value - Fair Value of Net Identifiable Assets Acquired",
      mnemonic: "C-A-R I-N B-I-G (Eliminate: Common stock, APIC, Retained earnings; Create: Investment in sub, NCI; Adjust: Balance sheet step-ups, Identifiables, Goodwill)",
      examTip: "Acquisition advisory, accounting, legal, and appraisal fees MUST BE EXPENSED as incurred (ASC 805-10-25-23). They are NEVER capitalized into goodwill.",
      applicationNotes: [
        "Intangible assets are recognized if they meet the Separability Criterion OR the Contractual-Legal Criterion.",
        "Bargain Purchase Gain: If Fair Value of Net Identifiable Assets exceeds Consideration Transferred, the excess is recognized immediately as a Gain in P&L."
      ]
    },

    {
      id: "BAR_MANAGERIAL_VARIANCE_ANALYSIS",
      subject: "BAR",
      title: "Standard Costing & 4-Way Overhead Variance Analysis",
      category: "Managerial & Cost Accounting",
      codification: "Managerial Accounting / CAS 407",
      summary: "Isolating direct materials, direct labor, variable overhead, and fixed overhead price/rate and quantity/efficiency variances.",
      coreRule: "Variances isolate differences between actual costs incurred and standard flexible budget allowances for actual units produced.",
      formula: "VOH Spending = Actual VOH - (Actual DLH × Std Rate) | FOH Volume = (Denominator Capacity DLH - Standard DLH Allowed) × Std FOH Rate",
      mnemonic: "P-U-R-E (Price, Usage, Rate, Efficiency) | D-A-S-H (Actual Quantity × Actual Price vs. Actual Quantity × Standard Price vs. Standard Quantity × Standard Price)",
      examTip: "Fixed Overhead Production Volume Variance is solely driven by producing more or less than denominator capacity. It is UNFAVORABLE if actual output is below budgeted capacity.",
      applicationNotes: [
        "Direct Materials Price Variance = Actual Quantity Purchased × (Actual Price - Standard Price).",
        "Direct Materials Usage Variance = Standard Price × (Actual Quantity Used - Standard Quantity Allowed).",
        "Direct Labor Rate Variance = Actual Hours × (Actual Rate - Standard Rate); Efficiency = Standard Rate × (Actual Hours - Standard Hours Allowed)."
      ]
    },

    {
      id: "BAR_DUPONT_RATIO_ANALYSIS",
      subject: "BAR",
      title: "5-Stage DuPont ROE Decomposition & Cash Conversion Cycle",
      category: "Financial Statement Analysis",
      codification: "Financial Analysis Framework",
      summary: "Deconstructing Return on Equity (ROE) into operating, tax, interest, asset utilization, and financial leverage drivers.",
      coreRule: "5-Stage DuPont isolates operational efficiency from tax and financing decisions to explain changes in shareholder return.",
      formula: "ROE = (NI / EBT) × (EBT / EBIT) × (EBIT / Revenue) × (Revenue / Assets) × (Assets / Equity) = Tax Burden × Interest Burden × EBIT Margin × Asset Turnover × Leverage",
      mnemonic: "T-I-O-A-L (Tax Burden, Interest Burden, Operating Margin, Asset Turnover, Leverage)",
      examTip: "Cash Conversion Cycle (CCC) = Days Sales Outstanding (DSO) + Days Inventory Outstanding (DIO) - Days Payables Outstanding (DPO). A lower or negative CCC reflects superior working capital efficiency.",
      applicationNotes: [
        "Tax Burden = Net Income / EBT (higher percentage means lower tax rate).",
        "Interest Burden = EBT / EBIT (lower percentage indicates higher debt interest drag).",
        "Operating Margin = EBIT / Sales (core operating profitability)."
      ]
    },

    /* =========================================================================
       INFORMATION SYSTEMS & CONTROLS (ISC) CONCEPT CARDS
       ========================================================================= */

    {
      id: "ISC_SOC_REPORTS_FRAMEWORK",
      subject: "ISC",
      title: "SOC 1 vs SOC 2 (Type I vs Type II) Engagements",
      category: "Attestation & Service Organizations",
      codification: "SSAE 18 / AT-C 105, 205, 320",
      summary: "Attestation reporting frameworks evaluating controls at third-party service organizations relevant to user financial reporting (SOC 1) or Trust Services Criteria (SOC 2).",
      coreRule: "Type I reports evaluate design suitability as of a specific point in time (no operating tests). Type II reports test operating effectiveness over a minimum 6-month period. User auditors can rely ONLY on Type II to reduce control risk.",
      formula: "SOC 1 = Financial Reporting (ICFR) | SOC 2 = 5 TSC (Security, Availability, Processing Integrity, Confidentiality, Privacy) | Type II = Operating Tests (6-12 mos)",
      mnemonic: "1 = ICFR, 2 = TECH/SECURITY, TYPE I = ONE DAY (Design), TYPE II = TIME PERIOD (Operating Effectiveness)",
      examTip: "A user auditor CANNOT reduce substantive testing based on a Type I report because Type I reports do not test operating effectiveness.",
      applicationNotes: [
        "Complementary User Entity Controls (CUECs): Controls that user organizations must implement to achieve the control objectives in the SOC report.",
        "Carve-Out Method: Subservice organization controls are excluded from the report scope, and CSOCs are specified."
      ]
    },

    {
      id: "ISC_ITGC_FOUR_DOMAINS",
      subject: "ISC",
      title: "IT General Controls (ITGC) 4 Pillars",
      category: "Information Technology & Controls",
      codification: "ISACA COBIT / PCAOB AS 2201 / COSO Principle 11",
      summary: "Foundational infrastructure controls governing logical security, program changes, computer operations, and system development.",
      coreRule: "Effective ITGCs provide the foundation enabling reliance on automated application controls and automated business logic.",
      formula: "ITGC 4 Domains = Logical Access + Change Management + Computer Operations + Program Development",
      mnemonic: "A-C-O-D (Access to programs/data, Change management, Operations batch/backups, Development SDLC)",
      examTip: "If ITGCs fail (e.g., developers have direct deploy access to production or terminated users retain access), the auditor CANNOT rely on automated application controls and must perform extensive substantive testing.",
      applicationNotes: [
        "Logical Access: Multi-Factor Authentication (MFA), Privileged Access Management (PAM), quarterly User Access Reviews (UAR), timely deprovisioning.",
        "Change Management: Segregation of Dev/QA/Prod environments, CAB approvals, automated CI/CD branch protection, zero developer write-access to Prod.",
        "Computer Operations: Automated batch scheduling, error alerting, immutable air-gapped backups, failover recovery testing (RTO/RPO)."
      ]
    },

    {
      id: "ISC_COSO_INTERNAL_CONTROL_2013",
      subject: "ISC",
      title: "COSO 2013 Internal Control Integrated Framework",
      category: "Internal Control Frameworks",
      codification: "COSO Framework (2013) / PCAOB AS 2201",
      summary: "The definitive internal control framework consisting of 5 components and 17 principles required for effective internal control over financial reporting.",
      coreRule: "An effective system of internal control requires that all 5 components and 17 principles be present, functioning, and operating together in an integrated manner.",
      formula: "5 Components = Control Environment + Risk Assessment + Control Activities + Information & Communication + Monitoring Activities",
      mnemonic: "C-R-I-M-E (Control Environment, Risk Assessment, Information & Communication, Monitoring, Existing Control Activities)",
      examTip: "The Control Environment is the foundation ('Tone at the Top'). A major deficiency in the Control Environment (e.g., management override) permeates all other components.",
      applicationNotes: [
        "Control Environment (5 Principles): Commitment to integrity, Board oversight, organizational structure, competent personnel, accountability.",
        "Risk Assessment (4 Principles): Clear objectives, fraud risk assessment, change identification.",
        "Control Activities (3 Principles): Risk mitigation controls, IT general controls, policy deployment.",
        "Information & Communication (3 Principles): Quality information, internal communication, external communication.",
        "Monitoring (2 Principles): Ongoing and separate evaluations, communicating deficiencies."
      ]
    },

    {
      id: "ISC_ASC450_CYBER_LOSS_CONTINGENCIES",
      subject: "ISC",
      title: "ASC 450 Cyber Loss Contingencies & SEC 4-Day Rule",
      category: "Cybersecurity & Financial Reporting",
      codification: "FASB ASC 450-20 / SEC Form 8-K Item 1.05",
      summary: "Accounting accruals for data breaches, ransomware incidents, and regulatory disclosure mandates under SEC Item 1.05.",
      coreRule: "Probable and reasonably estimable loss contingencies must be accrued on the balance sheet. When a range of probable loss exists and no point is better, accrue the MINIMUM of the range and disclose the exposure range in footnotes.",
      formula: "Probable + Estimable -> Accrue Minimum | Probable + Not Estimable -> Disclose | Reasonably Possible -> Disclose | Remote -> No Accrual/Disclosure",
      mnemonic: "P-E-R (Probable & Estimable -> Record; Reasonably Possible -> Footnote; Remote -> Ignore)",
      examTip: "Under SEC cybersecurity disclosure rules, public registrants must file a Form 8-K Item 1.05 within FOUR (4) BUSINESS DAYS of determining that a cyber incident is material.",
      applicationNotes: [
        "US GAAP accrues the minimum in a range; IFRS (IAS 37) accrues the expected value / midpoint.",
        "Form 10-K Item 106 requires annual disclosure of board cybersecurity oversight and management cyber risk expertise."
      ]
    },

    {
      id: "ISC_NIST_CYBERSECURITY_FRAMEWORK",
      subject: "ISC",
      title: "NIST Cybersecurity Framework 2.0 (CSF 2.0)",
      category: "Cybersecurity Frameworks",
      codification: "NIST CSF 2.0 (2024)",
      summary: "Standardized risk-based cybersecurity framework across 6 core functions for enterprise security governance and resilience.",
      coreRule: "NIST CSF 2.0 expanded the original 5 functions to 6 by establishing 'Govern' as the overarching umbrella guiding security strategy.",
      formula: "6 Core Functions = Govern (GV) + Identify (ID) + Protect (PR) + Detect (DE) + Respond (RS) + Recover (RC)",
      mnemonic: "G-I-P-D-R-R (Govern, Identify, Protect, Detect, Respond, Recover)",
      examTip: "'Govern' (GV) was added in NIST CSF 2.0 to emphasize organizational context, cybersecurity supply chain risk management, and executive oversight.",
      applicationNotes: [
        "Identify: Asset management, risk assessment, supply chain risk.",
        "Protect: Access control (PR.AA), data security encryption (PR.DS), awareness training.",
        "Detect: Continuous security monitoring, anomaly detection, threat hunting.",
        "Respond & Recover: Incident mitigation, stakeholder communication, business continuity plan restoration."
      ]
    },

    /* =========================================================================
       TAX COMPLIANCE & PLANNING (TCP) CONCEPT CARDS
       ========================================================================= */

    {
      id: "TCP_SCHEDULE_M3_BOOK_TAX",
      subject: "TCP",
      title: "Form 1120 Schedule M-3 Book-Tax Reconciliation & DRD",
      category: "Corporate Tax Compliance",
      codification: "Form 1120 Schedule M-3 / IRC §§ 162, 168, 243, 274",
      summary: "Detailed reconciliation between GAAP financial statement net income and taxable income for corporations with assets >= $10M.",
      coreRule: "Permanent differences affect the Effective Tax Rate permanently (e.g., muni interest, fines, 50% meals, DRD). Temporary differences reflect timing variances giving rise to DTAs and DTLs under ASC 740.",
      formula: "Taxable Income = Pre-Tax Book Income ± Permanent Differences ± Temporary Differences - Dividends Received Deduction (DRD)",
      mnemonic: "DRD TIERS (§243): Own < 20% -> 50% DRD | Own 20% to <80% -> 65% DRD | Own >= 80% (Affiliated) -> 100% DRD",
      examTip: "Executive compensation exceeding $1,000,000 paid to covered employees in public companies is nondeductible under IRC §162(m) (Permanent Difference).",
      applicationNotes: [
        "Permanent Inclusions: Nondeductible fines (§162(f)), 50% disallowed meals (§274), key-man officer life insurance premiums (§264).",
        "Permanent Exclusions: Municipal bond interest (§103), life insurance proceeds on officer death (§101), DRD (§243).",
        "Temporary Adjustments: Excess MACRS over book depreciation (DTL), accrued warranty reserves (DTA), bad debt direct write-off vs CECL (DTA)."
      ]
    },

    {
      id: "TCP_INTERNATIONAL_GILTI_FDII_BEAT",
      subject: "TCP",
      title: "International Tax: GILTI, FDII & BEAT Anti-Abuse Rules",
      category: "International Taxation (TCJA)",
      codification: "IRC §§ 951A, 250, 59A",
      summary: "The US international tax regime taxing foreign low-taxed earnings (GILTI), incentivizing domestic exports (FDII), and preventing base erosion (BEAT).",
      coreRule: "GILTI taxes foreign CFC earnings exceeding a 10% routine return on tangible depreciable assets (QBAI). US corporate shareholders receive a 50% Section 250 deduction and an 80% deemed Foreign Tax Credit.",
      formula: "GILTI Inclusion = Tested Income - (10% × QBAI) | Taxable GILTI = GILTI Inclusion - (50% Sec 250 Deduction) = 50% Inclusion @ 21% = 10.5% Effective Rate",
      mnemonic: "G-I-L-T-I (Global Intangible Low-Taxed Income) | F-D-I-I (Foreign-Derived Intangible Income - 37.5% deduction) | B-E-A-T (Base Erosion Anti-Abuse Tax - 10% min tax)",
      examTip: "Foreign Tax Credits (FTCs) for GILTI are restricted to 80% of foreign taxes paid and MUST be kept in a separate GILTI limitation basket with NO carryback or carryforward.",
      applicationNotes: [
        "QBAI: Qualified Business Asset Investment = quarterly average adjusted basis in depreciable tangible property used in trade/business.",
        "BEAT applies to large corporations ($500M+ gross receipts) with a base erosion percentage >= 3% paying deductible fees/royalties to foreign related parties."
      ]
    },

    {
      id: "TCP_MULTISTATE_APPORTIONMENT_WAYFAIR",
      subject: "TCP",
      title: "Multi-State Apportionment, Nexus & *South Dakota v. Wayfair*",
      category: "State and Local Tax (SALT)",
      codification: "South Dakota v. Wayfair (2018) / PL 86-272 / UDITPA",
      summary: "State taxation standards governing economic sales tax nexus, income tax apportionment formulas, and federal safe harbor protections.",
      coreRule: "Post-*Wayfair*, states can require remote sellers with no physical presence to collect sales tax if economic activity exceeds thresholds (typically $100k gross sales or 200 transactions). Income tax is apportioned via state statutory formulas.",
      formula: "Single Sales Factor Apportionment = State Sales / Total Everywhere Sales | Double-Weighted Sales = (Property + Payroll + 2×Sales) / 4",
      mnemonic: "W-A-Y-F-A-I-R ($100,000 or 200 transactions creates economic nexus) | PL 86-272 (Protects ONLY solicitation of tangible personal property)",
      examTip: "Public Law 86-272 protects ONLY tangible goods shipped from out of state; it does NOT protect digital goods, services, SaaS, or software licenses.",
      applicationNotes: [
        "Throwback Rule: Sales shipped from a state to a destination where the seller is not taxable or immune under PL 86-272 are 'thrown back' to the origin state's sales factor numerator.",
        "Market-Based Sourcing: Services and intangibles are apportioned to the state where the customer receives the benefit."
      ]
    },

    {
      id: "TCP_FORM1041_TRUST_ESTATE_DNI",
      subject: "TCP",
      title: "Form 1041 Trust Taxation & Distributable Net Income (DNI)",
      category: "Trust & Estate Taxation",
      codification: "IRC Subchapter J §§ 641, 643, 651, 661",
      summary: "Fiduciary income taxation for estates and trusts operating as pass-through entities via the Income Distribution Deduction.",
      coreRule: "Trust taxable income distributed to beneficiaries is deducted by the trust and taxed to beneficiaries on Schedule K-1. Distributable Net Income (DNI) caps both the trust's distribution deduction and the beneficiary's taxable income.",
      formula: "DNI = Taxable Income before Dist Deduction + Personal Exemption + Net Tax-Exempt Income - Capital Gains Allocated to Corpus",
      mnemonic: "D-N-I CAPS TAX: Capital gains stay in corpus (taxed at trust level) unless distributed; Net tax-exempt income is in DNI but excluded from distribution deduction.",
      examTip: "Trust tax brackets are extremely compressed, hitting the top 37% marginal rate at just ~$15,650 of accumulated taxable income.",
      applicationNotes: [
        "Income Distribution Deduction = Lesser of Actual Cash Distributed (less tax-exempt income distributed) OR DNI (less net tax-exempt income).",
        "Simple Trust: Must distribute all income currently, cannot distribute principal/corpus, no charitable contributions ($300 exemption).",
        "Complex Trust: Can accumulate income, distribute corpus, or make charitable contributions ($100 exemption)."
      ]
    },

    {
      id: "TCP_EXECUTIVE_COMP_409A_83B",
      subject: "TCP",
      title: "Executive Compensation: IRC §83(b) & §409A",
      category: "Executive Compensation & Equity Plans",
      codification: "IRC §§ 83(a), 83(b), 409A, 422",
      summary: "Tax planning for restricted stock, nonqualified deferred compensation, incentive stock options (ISOs), and nonqualified stock options (NQSOs).",
      coreRule: "Section 83(b) allows restricted stock recipients to elect within 30 days of grant to pay ordinary income tax on grant-date FMV, converting all future appreciation into capital gains.",
      formula: "83(b) Election: Taxed at Grant on (Grant FMV - Cost) @ Ordinary Rate; Zero tax at vesting; Capital Gain on (Sale Price - Grant FMV) upon sale.",
      mnemonic: "30-DAY CLOCK: Section 83(b) election MUST be filed in writing with the IRS within exactly 30 days of the stock transfer date (irrevocable).",
      examTip: "IRC §409A non-compliance triggers immediate income inclusion of all deferred amounts PLUS a punitive 20% federal excise tax penalty.",
      applicationNotes: [
        "ISOs (§422): No regular tax at grant or exercise; spread at exercise is an AMT preference item; long-term capital gain if held >= 2 years from grant and >= 1 year from exercise.",
        "NQSOs: Spread at exercise (FMV - Strike) is taxed as ordinary W-2 compensation subject to employment withholding."
      ]
    },

    /* =========================================================================
       HISTORICAL CRISIS CONCEPT CARDS
       ========================================================================= */

    {
      id: "CRISIS_ENRON_SPE_SHREDDER",
      subject: "CRISIS",
      title: "Enron & Arthur Andersen: SPEs & Document Shredding",
      category: "Historical Audit Failures & SOX",
      codification: "Pre-FIN 46 / FASB ASC 810 (VIEs) / SOX §§ 201, 802",
      summary: "Off-balance-sheet Special Purpose Entities (Chewco, LJM), mark-to-market Level 3 valuation abuse, and the Arthur Andersen document shredding scandal.",
      coreRule: "Entities must be consolidated on the sponsor's balance sheet unless independent third parties hold at least 3% (subsequently 10%+ under VIE rules) substantive equity at risk.",
      formula: "SPE Non-Consolidation = Independent Third-Party Substantive Equity at Risk >= 3% (FAILED at Enron due to stock-backed notes)",
      mnemonic: "S-O-X ORIGIN: Enron's collapse led directly to the Sarbanes-Oxley Act of 2002, creating the PCAOB and banning audit/consulting cross-selling.",
      examTip: "Under SOX Section 802 (18 U.S.C. § 1519), knowingly destroying, altering, or concealing audit workpapers carries up to 20 years in federal prison.",
      applicationNotes: [
        "Enron used Chewco and LJM to hide over $1.2B in debt and toxic merchant assets.",
        "Arthur Andersen was convicted of federal obstruction of justice for shredding tons of audit workpapers, dissolving the firm."
      ]
    },

    {
      id: "CRISIS_WORLDCOM_LINE_COSTS",
      subject: "CRISIS",
      title: "WorldCom: $3.8B Operating Line Cost Capitalization",
      category: "Historical Financial Fraud",
      codification: "FASB ASC 360 / FASB Statement of Concepts No. 6 / SOX §301",
      summary: "Improper capitalization of routine operating telecommunication line costs into PP&E asset accounts to inflate EBITDA and net income.",
      coreRule: "Operating expenses representing consumed current-period services cannot be capitalized as assets without probable future economic benefits.",
      formula: "Improper Accounting = Dr. PP&E ('Prepaid Capacity') $3.8B, Cr. Line Cost Operating Expense $3.8B (Artificially inflating EBITDA by $3.8B)",
      mnemonic: "C-O-O-P-E-R COURAGE: Internal auditor Cynthia Cooper bypassed executive management and reported directly to the Audit Committee under SOX 301 principles.",
      examTip: "Capitalizing operating expenses understates expenses, overstates assets, overstates net income, and improperly shifts cash outflows from Operating Cash Flow to Investing Cash Flow.",
      applicationNotes: [
        "WorldCom concealed over $11 billion in total accounting misstatements before filing for Chapter 11 bankruptcy.",
        "Top-side manual journal entries posted without purchase orders or batch controls represent a primary fraud indicator under AU-C 240."
      ]
    },

    {
      id: "CRISIS_WIRECARD_ESCROW_FRAUD",
      subject: "CRISIS",
      title: "Wirecard: €1.9B Phantom Philippine Escrow Accounts",
      category: "Historical Audit Failures",
      codification: "AICPA AU-C 505 / ISA 505 / AU-C 600",
      summary: "Fabrication of €1.9B in cash escrow accounts in Philippine banks and reliance on fake trustee letters without independent confirmation.",
      coreRule: "Auditors must maintain direct control over bank confirmations via independent channels (SWIFT MT940 / secure electronic platforms). Relying on client-provided paper confirmations violates GAAS.",
      formula: "Auditor Verification Rule: Direct independent bank confirmation != Notarized trustee letter mediated by management",
      mnemonic: "D-I-R-E-C-T CONFIRMATION: Never accept client-mediated or third-party trustee paper letters for material cash balances.",
      examTip: "When cash represents >90% of net equity, failure to obtain direct external bank confirmation constitutes gross audit negligence and a pervasive scope limitation.",
      applicationNotes: [
        "Wirecard claimed €1.9B in cash was held in escrow at BDO Unibank and BPI in Manila; both banks confirmed the accounts never existed.",
        "Group auditors cannot accept uncorroborated third-party acquirer (TPA) revenue loops in foreign jurisdictions without substantive testing."
      ]
    },

    {
      id: "CRISIS_SATYAM_FICTITIOUS_TREASURY",
      subject: "CRISIS",
      title: "Satyam: Fictitious Bank Fixed Deposits & Ghost Payroll",
      category: "Historical Financial Fraud",
      codification: "AICPA AU-C 500 / AU-C 240 / PCAOB AS 2310",
      summary: "Fabrication of ₹5,040 crore ($1B+) in non-existent bank fixed deposits, 7,561 fake client invoices, and 13,000 ghost employees.",
      coreRule: "Internal bank receipts provided by management are internal evidence with low reliability. External confirmation directly from bank branch headquarters is mandatory.",
      formula: "Fraud Mechanics = Fake ERP Invoices -> Fake Receivables -> Fake Bank Fixed Deposits -> Fake Accrued Interest Income",
      mnemonic: "R-I-D-I-N-G THE TIGER: Raju's confession that inflating profits created an ever-widening gap that could only be sustained through escalating fraud.",
      examTip: "ERP administrative superuser access allowing manual creation of out-of-sequence invoices without segregation of duties is a critical fraud risk factor under AU-C 240.",
      applicationNotes: [
        "Satyam generated 7,561 fake invoices outside the automated billing engine to book $1B+ in phantom revenue.",
        "Monthly payroll checks were generated for 13,000 ghost employees and siphoned into shell accounts controlled by promoters."
      ]
    },

    {
      id: "CRISIS_SVB_HTM_RUN",
      subject: "CRISIS",
      title: "Silicon Valley Bank: HTM Duration Mismatch & Digital Run",
      category: "Banking, Investments & ALM",
      codification: "FASB ASC 320-10 / ASC 815 / Basel III LCR",
      summary: "Held-to-Maturity (HTM) accounting classification hiding $15B+ in unrealized bond losses, interest rate duration mismatch, and $42B 24-hour digital run.",
      coreRule: "Held-to-Maturity debt securities are reported at amortized cost (unrealized marks omitted from Net Income and OCI/AOCI). Selling HTM securities 'taints' the portfolio, requiring reclassification to Fair Value.",
      formula: "Duration Mismatch: 5.6-Year Duration on $91B Fixed MBS + 450 bps Fed Rate Hike -> $15.1B Unrealized Loss > $11.8B Tangible Common Equity",
      mnemonic: "H-T-M TAINTING: Selling or transferring HTM securities before maturity calls into question the entity's ability/intent to hold all remaining HTM bonds.",
      examTip: "While ASC 320 allows HTM securities to omit unrealized losses from equity, economic solvency requires mark-to-market evaluation and interest rate swap hedging.",
      applicationNotes: [
        "SVB had 87.5% uninsured deposits concentrated in venture-backed tech startups communicating via digital networks.",
        "A $42 billion deposit withdrawal in a single day forced regulatory closure and emergency invocation of the Systemic Risk Exception."
      ]
    }
  ];

  // Push into master content array
  pediaCards.forEach(function (card) {
    global.CPA_CONTENT.pedia.push(card);
  });

  // Expose as standalone module
  global.CPA_PEDIA = pediaCards;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = pediaCards;
  }
})(typeof window !== 'undefined' ? window : globalThis);
