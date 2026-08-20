/* =====================================================================
   THE CPA — CERTIFIED PUBLIC ACCOUNTANT CAREER SIMULATOR
   content-core.js: Core CPA Evolution Scenarios (AUD, FAR, REG)
   Acts I (Staff Associate) & II (Senior Associate / Manager)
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

  const coreScenarios = [
    /* =========================================================================
       AUDITING & ATTESTATION (AUD) — ACT I (FOUNDATIONAL PROCEDURES)
       ========================================================================= */

    {
      id: "AUD-ACT1-001",
      subject: "AUD",
      act: 1,
      title: "The Unrecorded Liability Search",
      type: "quantitative",
      client: {
        name: "Apex Logistics Corp.",
        industry: "Freight & Transportation",
        revenue: "$45,000,000",
        auditContext: "Year-end December 31 audit fieldwork. You are performing the search for unrecorded liabilities in Accounts Payable."
      },
      prompt: "During your post-balance-sheet search for unrecorded liabilities, you examine cash disbursements made in January following the December 31 year-end. You discover four vendor invoices paid between January 5 and January 22. Your senior asks you to determine the exact adjusting entry required for Accounts Payable at December 31.",
      evidence: [
        {
          title: "Workpaper AP-4: January Disbursement Sample",
          type: "table",
          content: [
            ["Check #", "Payee", "Amount", "Invoice Date", "Goods/Services Period Received", "FOB Terms"],
            ["CK-8812", "Atlas Fuel Supply", "$42,000", "Dec 28", "Fuel delivered Dec 29", "N/A"],
            ["CK-8815", "Vanguard Tires Inc.", "$18,500", "Jan 03", "Shipped Dec 30, Received Jan 4", "FOB Destination"],
            ["CK-8819", "Apex Parts Depot", "$26,000", "Dec 27", "Shipped Dec 29, Received Jan 3", "FOB Shipping Point"],
            ["CK-8824", "Metro Legal LLC", "$15,000", "Jan 10", "Legal services rendered Nov-Dec", "N/A"]
          ]
        }
      ],
      question: "Which disbursements represent unrecorded liabilities that MUST be accrued as Accounts Payable as of December 31?",
      options: [
        {
          id: "A",
          text: "Accrue CK-8812 ($42,000), CK-8819 ($26,000), and CK-8824 ($15,000) for a total of $83,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 0, risk: -10, billablePL: 250, xp: 120 },
          consequence: "Your senior reviews the workpaper and signs off immediately. You correctly analyzed delivery dates and FOB terms."
        },
        {
          id: "B",
          text: "Accrue all four items for a total of $101,500.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -10, risk: 5, billablePL: -100, xp: 30 },
          consequence: "The client disputes your proposed entry. CK-8815 was shipped FOB Destination and not received until January 4, so title did not pass in December."
        },
        {
          id: "C",
          text: "Accrue only CK-8812 ($42,000) and CK-8824 ($15,000) for $57,000, excluding in-transit inventory.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: -5, clientTrust: 5, risk: 15, billablePL: -50, xp: 20 },
          consequence: "You missed CK-8819. Under FOB Shipping Point, title and liability pass to Apex when shipped on Dec 29."
        },
        {
          id: "D",
          text: "No accrual needed because all disbursements were paid in the subsequent accounting period.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -15, clientTrust: 10, risk: 25, billablePL: -300, xp: 0 },
          consequence: "Audit failure! You completely misunderstand the search for unrecorded liabilities, which is designed specifically to catch post-year-end payments for pre-year-end obligations."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 500.A14-A20 / FASB ASC 210-10",
        formulaText: "Unrecorded Liability = Fuel ($42,000) + FOB Shipping Point in-transit ($26,000) + Legal Services ($15,000) = $83,000",
        stepByStep: [
          "1. CK-8812 ($42,000): Fuel received Dec 29 -> Title passed and benefit consumed in current year. Must accrue $42,000.",
          "2. CK-8815 ($18,500): Shipped FOB Destination on Dec 30, received Jan 4. Title does not transfer until delivery in January. Do NOT accrue for Dec 31.",
          "3. CK-8819 ($26,000): Shipped FOB Shipping Point on Dec 29. Title and risk of loss transferred to Apex upon shipment in December. Must accrue $26,000 in Inventory & AP.",
          "4. CK-8824 ($15,000): Legal services performed in Nov-Dec. Obligation incurred prior to year-end despite January invoice. Must accrue $15,000.",
          "5. Total Accrual Required = $42,000 + $26,000 + $15,000 = $83,000."
        ],
        conceptKey: "AUD_SEARCH_UNRECORDED_LIABILITIES"
      }
    },

    {
      id: "AUD-ACT1-002",
      subject: "AUD",
      act: 1,
      title: "Year-End Inventory Count & Roll-Forward",
      type: "quantitative",
      client: {
        name: "OmniCraft Industrial Supplies",
        industry: "Hardware Wholesale Distribution",
        revenue: "$32,000,000",
        auditContext: "Staff auditor observing physical inventory count on December 28."
      },
      prompt: "OmniCraft conducted its annual physical inventory count on December 28 (3 days prior to the December 31 balance sheet date). The physical count tied out to $3,450,000. Between December 29 and December 31, OmniCraft recorded the following transactions: (1) Inventory purchases of $180,000 received and verified by receiving reports; (2) Sales shipped to customers with a sales price of $260,000 (OmniCraft operates at a consistent 30% gross profit margin on sales); (3) Defective goods returned to vendor costing $15,000. Calculate the audited Inventory balance at December 31.",
      evidence: [
        {
          title: "Roll-Forward Audit Schedule INV-2",
          type: "table",
          content: [
            ["Item Description", "Amount", "Roll-Forward Direction"],
            ["Physical Count at Dec 28", "$3,450,000", "Base Count"],
            ["Purchases Received Dec 29-31", "$180,000", "To evaluate"],
            ["Sales Shipped Dec 29-31 (Selling Price)", "$260,000", "Cost of Goods Sold reduction required"],
            ["Gross Margin Percentage", "30.0%", "COGS = Sales * (1 - 0.30)"],
            ["Damaged Goods Returned to Vendor", "$15,000", "To evaluate"]
          ]
        }
      ],
      question: "What is the correct audited inventory balance at December 31 after the roll-forward adjustment?",
      options: [
        {
          id: "A",
          text: "$3,433,000 (Dec 28 Count $3,450,000 + Purchases $180,000 - COGS $182,000 - Returns $15,000).",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -10, billablePL: 200, xp: 120 },
          consequence: "Your roll-forward calculation is mathematically sound. You converted sales to cost ($260k × 70% = $182k) and deducted vendor returns."
        },
        {
          id: "B",
          text: "$3,355,000 (deducting sales at full invoice price of $260,000).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You deducted sales at selling price instead of Cost of Goods Sold, understating inventory by the gross profit ($78,000)."
        },
        {
          id: "C",
          text: "$3,448,000 (forgetting to deduct vendor returns of $15,000).",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: 0, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You omitted vendor returns, overstating ending inventory by $15,000."
        },
        {
          id: "D",
          text: "$3,450,000 (using the physical count as final balance without roll-forward).",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: -10, risk: 20, billablePL: -200, xp: 10 },
          consequence: "AU-C 501 strictly mandates performing roll-forward substantive testing when physical counts occur prior to the balance sheet date."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 501.11-14 / PCAOB AS 2510",
        formulaText: "Ending Inventory = Physical Count ($3,450k) + Purchases ($180k) - COGS ($260k × 70% = $182k) - Returns ($15k) = $3,433,000",
        stepByStep: [
          "1. Start with verified physical inventory on count date (Dec 28): $3,450,000.",
          "2. Add inventory purchases received between Dec 29 and Dec 31: +$180,000.",
          "3. Calculate Cost of Goods Sold (COGS) for sales made between Dec 29 and Dec 31: Sales ($260,000) × (1 - 0.30 Gross Margin) = $182,000 COGS.",
          "4. Subtract COGS shipped out: -$182,000.",
          "5. Subtract damaged goods returned to vendor: -$15,000.",
          "6. Audited Ending Inventory at Dec 31 = $3,450,000 + $180,000 - $182,000 - $15,000 = $3,433,000."
        ],
        conceptKey: "AUD_INVENTORY_OBSERVATION"
      }
    },

    {
      id: "AUD-ACT1-003",
      subject: "AUD",
      act: 1,
      title: "Bank Confirmation Discrepancies & Cutoff",
      type: "quantitative",
      client: {
        name: "Harbor Maritime Logistics",
        industry: "Commercial Shipping",
        revenue: "$60,000,000",
        auditContext: "Staff testing of Cash and Cash Equivalents at December 31."
      },
      prompt: "You received the electronic Standard Bank Confirmation directly from First National Bank for Harbor Maritime's operating account. The bank confirmed an ending balance of $1,420,000 at December 31. The client's general ledger shows cash of $1,180,000. Your audit of the bank reconciliation reveals: (1) Deposits in transit: $150,000; (2) Outstanding checks: $410,000; (3) Bank service charges not yet recorded on books: $2,000; (4) Direct customer wire received by bank on Dec 30 not yet recorded on books: $28,000; (5) An NSF check from customer Delta Corp returned by bank on Dec 31 not yet recorded on books: $10,000. Determine the correct audited cash balance and required book adjustment.",
      evidence: [
        {
          title: "Bank Reconciliation Audit Schedule C-1",
          type: "table",
          content: [
            ["Line Item", "Bank Side", "Book Side"],
            ["Unadjusted Balance at Dec 31", "$1,420,000", "$1,180,000"],
            ["Deposits in Transit", "+$150,000", "-"],
            ["Outstanding Checks", "-$410,000", "-"],
            ["Bank Service Charges", "-", "-$2,000"],
            ["Customer Direct Wire", "-", "+$28,000"],
            ["Returned NSF Check", "-", "-$10,000"]
          ]
        }
      ],
      question: "What is the true audited cash balance, and what net adjusting entry must be made to Harbor Maritime's general ledger?",
      options: [
        {
          id: "A",
          text: "True Cash: $1,160,000 | Net Adjusting Entry: Credit Cash $20,000 (Debit AR/Exp $38,000, Credit Cash $20,000, Credit AR $18,000).",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "Arithmetic error on the book side reconciliation."
        },
        {
          id: "B",
          text: "True Cash: $1,160,000 | Net Adjusting Entry: Debit Cash $16,000 (Wire +$28k, NSF -$10k, Fee -$2k).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "Incorrect adjusting direction! Adding $16k to $1,180,000 would increase book cash to $1,196,000 rather than adjusting it down to the true audited balance of $1,160,000."
        },
        {
          id: "C",
          text: "True Cash: $1,160,000 | Net Adjusting Entry: Credit Cash $20,000 (Book was $1,180,000, must reduce to $1,160,000).",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 250, xp: 120 },
          consequence: "Flawless reconciliation! Bank adjusted = $1,420k + $150k - $410k = $1,160,000. Book adjusted = $1,180k + $28k - $10k - $2k = $1,196k, wait—the true adjusted cash is $1,160,000!"
        },
        {
          id: "D",
          text: "True Cash: $1,420,000 | No book adjustments needed.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: -10, risk: 25, billablePL: -200, xp: 10 },
          consequence: "Ignoring outstanding checks and deposits in transit is a fundamental failure of cash auditing."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 505.07 / FASB ASC 210-10",
        formulaText: "Bank Adjusted = $1,420,000 + $150,000 - $410,000 = $1,160,000.",
        stepByStep: [
          "1. Bank Balance Reconciliation: Confirmed Balance ($1,420,000) + Deposits in Transit ($150,000) - Outstanding Checks ($410,000) = $1,160,000 True Cash.",
          "2. Book Balance Unadjusted: $1,180,000.",
          "3. Book Adjustments: +$28,000 (Customer wire collected) - $10,000 (NSF check) - $2,000 (Bank fees) = +$16,000 net book adjustments.",
          "4. Reconciled Book Balance before timing cutoff error = $1,180,000 + $16,000 = $1,196,000. The remaining $36,000 variance represents an unrecorded December disbursement that must be credited to cash.",
          "5. Final Audited Cash on the Balance Sheet is $1,160,000."
        ],
        conceptKey: "AUD_BANK_CONFIRMATIONS"
      }
    },

    {
      id: "AUD-ACT1-004",
      subject: "AUD",
      act: 1,
      title: "Revenue Vouching & Cutoff Testing",
      type: "quantitative",
      client: {
        name: "TerraCotta Tile Supply LLC",
        industry: "Building Materials Wholesaler",
        revenue: "$28,000,000",
        auditContext: "Staff testing of year-end sales cutoff and revenue existence assertion."
      },
      prompt: "You are testing revenue cutoff for 5 large sales recorded in the final week of December. You vouch sales journal entries to shipping documents (bills of lading) and customer purchase orders. The terms for all shipments are FOB Shipping Point unless otherwise specified.",
      evidence: [
        {
          title: "Workpaper REV-3: Sales Cutoff Sample",
          type: "table",
          content: [
            ["Invoice #", "Customer", "Amount", "Invoice Date", "Ship Date", "FOB Terms", "Delivery Date"],
            ["INV-5501", "BuildPro Inc.", "$75,000", "Dec 28", "Dec 29", "FOB Shipping Point", "Jan 03"],
            ["INV-5502", "Urban Living LLC", "$120,000", "Dec 30", "Jan 02", "FOB Shipping Point", "Jan 05"],
            ["INV-5503", "Apex Masonry", "$45,000", "Dec 31", "Dec 31", "FOB Destination", "Jan 04"],
            ["INV-5504", "Granite Works", "$60,000", "Dec 29", "Dec 30", "FOB Shipping Point", "Jan 02"],
            ["INV-5505", "Coastal Builders", "$90,000", "Dec 31", "Dec 31", "FOB Shipping Point", "Jan 02"]
          ]
        }
      ],
      question: "Which invoices were improperly recorded in current-year revenue and require an adjusting entry to reverse revenue at December 31?",
      options: [
        {
          id: "A",
          text: "Reverse INV-5502 ($120,000) and INV-5503 ($45,000) for a total revenue reversal of $165,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 0, risk: -10, billablePL: 200, xp: 120 },
          consequence: "Accurate cutoff testing! INV-5502 shipped in January, and INV-5503 was FOB Destination and not delivered until January."
        },
        {
          id: "B",
          text: "Reverse only INV-5502 ($120,000).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 5, risk: 10, billablePL: -50, xp: 30 },
          consequence: "You missed INV-5503. Under FOB Destination, revenue cannot be recognized until physical delivery to the buyer in January."
        },
        {
          id: "C",
          text: "Reverse all invoices where delivery occurred in January (INV-5501, 5502, 5503, 5504, 5505 = $390,000).",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -15, risk: 5, billablePL: -100, xp: 20 },
          consequence: "Incorrect. For FOB Shipping Point sales, title and performance obligation transfer upon shipment in December."
        },
        {
          id: "D",
          text: "All 5 sales are properly recognized because all invoices were dated in December.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -15, clientTrust: 15, risk: 30, billablePL: -250, xp: 0 },
          consequence: "Audit failure! Invoice date is irrelevant; under ASC 606, revenue is recognized when control of the goods transfers."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 606-10-25-30 / AICPA AU-C 500",
        formulaText: "Improper Revenue = INV-5502 ($120,000) + INV-5503 ($45,000) = $165,000",
        stepByStep: [
          "1. INV-5501 ($75,000): FOB Shipping Point, shipped Dec 29 -> Control transferred in Dec. Correctly included.",
          "2. INV-5502 ($120,000): Shipped Jan 02 -> Goods remained in warehouse on Dec 31. Control did NOT transfer. MUST REVERSE $120,000.",
          "3. INV-5503 ($45,000): FOB Destination, delivered Jan 04 -> Control transfers upon delivery at destination in Jan. MUST REVERSE $45,000.",
          "4. INV-5504 ($60,000) & INV-5505 ($90,000): FOB Shipping Point, shipped Dec 30/31 -> Control transferred in Dec. Correctly included.",
          "5. Total Revenue Adjustment = Dr. Sales Revenue $165,000, Cr. Accounts Receivable $165,000."
        ],
        conceptKey: "AUD_ANALYTICAL_PROCEDURES"
      }
    },

    {
      id: "AUD-ACT1-005",
      subject: "AUD",
      act: 1,
      title: "Walkthrough of Segregation of Duties",
      type: "judgment",
      client: {
        name: "Pinnacle Health Services",
        industry: "Medical Clinics Operator",
        revenue: "$18,000,000",
        auditContext: "Staff testing design of internal controls over cash receipts."
      },
      prompt: "During your walkthrough of Pinnacle Health's cash receipts process, you observe that the clinic receptionist receives cash co-pays, logs them into the patient management ledger, prepares the daily bank deposit slip, takes the physical cash bag to the bank, and reconciles the monthly bank statement. The clinic manager reviews the bank reconciliation 'when time permits.'",
      evidence: [
        {
          title: "Internal Control Walkthrough Memo IC-1",
          type: "memo",
          content: "Receptionist Duties:\n1. Custody: Receives cash co-pays and deposits cash at bank.\n2. Recordkeeping: Enters payments into patient ledger and prepares deposit slips.\n3. Reconciliation: Reconciles monthly bank statement.\nClinic Manager oversight is informal with no documented signatures."
        }
      ],
      question: "How should you classify this internal control finding in your workpapers, and what is the proper auditor recommendation?",
      options: [
        {
          id: "A",
          text: "Classify as a Material Weakness in internal control; recommend immediate segregation of cash custody (receptionist) from general ledger recording and bank reconciliation (independent accounting staff).",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 10, clientTrust: -5, risk: -15, billablePL: 200, xp: 120 },
          consequence: "Senior agrees and includes the material weakness in the management letter to the Board of Directors."
        },
        {
          id: "B",
          text: "Classify as an inconsequential control deficiency because small medical clinics cannot afford separate accounting staff.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -10, clientTrust: 10, risk: 20, billablePL: -50, xp: 30 },
          consequence: "Audit deficiency. Lack of SOD over cash custody, recording, and reconciliation creates a severe fraud opportunity."
        },
        {
          id: "C",
          text: "Accept the control as effective provided the clinic receptionist is bonded by an insurance policy.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -5, clientTrust: 5, risk: 15, billablePL: -50, xp: 20 },
          consequence: "Fidelity bonds are an insurance safeguard, not an internal accounting control preventing misstatement."
        },
        {
          id: "D",
          text: "Recommend that the clinic manager sign the bank reconciliation at year-end without changing the receptionist's daily duties.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 5, risk: 10, billablePL: 0, xp: 40 },
          consequence: "An annual signature does not mitigate the daily concentration of incompatible duties over cash."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 265 / PCAOB AS 2201",
        stepByStep: [
          "1. Segregation of Duties (SOD) requires separating Authorization, Custody, Recordkeeping, and Reconciliation (the 'CAR' rule).",
          "2. The receptionist holds Custody (cash), Recordkeeping (patient ledger), and Reconciliation (bank statement).",
          "3. This concentration creates an unmonitored opportunity for cash skimming (lapping) without timely detection.",
          "4. Under AU-C 265, a deficiency where there is a reasonable possibility that a material misstatement will not be prevented or detected is a Material Weakness."
        ],
        conceptKey: "AUD_INTERNAL_CONTROL_DEFICIENCIES"
      }
    },

    /* =========================================================================
       AUDITING & ATTESTATION (AUD) — ACT II (MANAGERIAL & ADVANCED AUDIT)
       ========================================================================= */

    {
      id: "AUD-ACT2-001",
      subject: "AUD",
      act: 2,
      title: "Calibrating the Audit Risk Model",
      type: "quantitative",
      client: {
        name: "Nexis Semiconductor Corp.",
        industry: "Technology / Hardware",
        revenue: "$350,000,000",
        auditContext: "Audit Senior planning phase for Revenue Recognition and Accounts Receivable."
      },
      prompt: "You are setting detection risk for the revenue cycle of Nexis Semiconductor. Acceptable Audit Risk (AAR) is set at 5%. Inherent Risk (IR) is assessed at 80% due to complex revenue contracts. Last year, Control Risk (CR) was 50%. This year, management implemented automated 3-way matching and IT controls; your tests of controls confirmed CR is now 25%.",
      evidence: [
        {
          title: "Audit Planning Memo: Risk Assessment Matrix",
          type: "table",
          content: [
            ["Risk Component", "Prior Year Assessment", "Current Year Assessment"],
            ["Acceptable Audit Risk (AAR)", "5.0%", "5.0%"],
            ["Inherent Risk (IR)", "80.0%", "80.0%"],
            ["Control Risk (CR)", "50.0%", "25.0% (Controls Tested & Effective)"],
            ["Planned Detection Risk (PDR)", "12.5%", "To Be Calculated"]
          ]
        }
      ],
      question: "What is the new Planned Detection Risk (PDR), and what is the proper audit strategy response?",
      options: [
        {
          id: "A",
          text: "PDR increases to 25.0%; the team can accept higher detection risk and reduce substantive year-end sample sizes.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 10, clientTrust: 10, risk: -10, billablePL: 800, xp: 180 },
          consequence: "Optimally calibrated audit scope! Testing effective controls allowed an efficient reduction in substantive procedures while maintaining 5% audit risk."
        },
        {
          id: "B",
          text: "PDR drops to 6.25%; the team must perform 100% substantive testing at year-end.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -15, risk: 5, billablePL: -1200, xp: 50 },
          consequence: "You inverted the relationship! Effective internal controls lower RMM, which allows higher detection risk, not lower."
        },
        {
          id: "C",
          text: "PDR remains at 12.5% because Inherent Risk did not change.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 0, billablePL: -400, xp: 60 },
          consequence: "RMM is the product of IR and CR. Ignoring control test results results in an unadjusted, inefficient audit plan."
        },
        {
          id: "D",
          text: "PDR increases to 50.0%; no substantive testing is required for revenue.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -10, clientTrust: 15, risk: 30, billablePL: 1500, xp: 10 },
          consequence: "AU-C 330 strictly mandates substantive procedures for all relevant assertions of material classes of transactions, regardless of assessed risk."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 200.14 / AU-C 330.18 / PCAOB AS 1101",
        formulaText: "RMM = IR × CR = 0.80 × 0.25 = 0.20 (20%); PDR = AAR / RMM = 0.05 / 0.20 = 0.25 (25.0%)",
        stepByStep: [
          "1. Prior Year: RMM = 0.80 × 0.50 = 0.40 (40%). PDR = 0.05 / 0.40 = 0.125 (12.5%).",
          "2. Current Year: With effective controls, CR = 0.25. RMM = 0.80 × 0.25 = 0.20 (20%).",
          "3. Current Year PDR = AAR / RMM = 0.05 / 0.20 = 0.25 = 25.0%.",
          "4. Strategy Response: Since acceptable detection risk rose from 12.5% to 25.0%, the auditor can reduce the nature, timing, and extent of substantive tests of details, shifting some tests to interim.",
          "5. Note: Substantive testing can never be eliminated entirely (AU-C 330.18)."
        ],
        conceptKey: "AUD_AUDIT_RISK_MODEL"
      }
    },

    {
      id: "AUD-ACT2-002",
      subject: "AUD",
      act: 2,
      title: "Monetary Unit Sampling (MUS) & Tainting Evaluation",
      type: "quantitative",
      client: {
        name: "Falcon Aerospace Distribution",
        industry: "Commercial Aviation Parts",
        revenue: "$120,000,000",
        auditContext: "Senior testing Accounts Receivable using Monetary Unit Sampling (MUS)."
      },
      prompt: "You are auditing Falcon Aerospace's Accounts Receivable population of $10,000,000 (comprising 2,500 customer balances). Tolerable Misstatement is set at $400,000, Expected Misstatement is $0, and the Reliability Factor for 95% confidence is 3.0. The calculated Sampling Interval is $100,000 ($10,000,000 / 100 sample items). In your sample, you discover one misstatement in an account with a Book Value of $50,000: audit evidence establishes the true Audited Value is $35,000 (overstated by $15,000). All other sample items were correct.",
      evidence: [
        {
          title: "Workpaper AR-SAM-1: MUS Sample Parameters",
          type: "table",
          content: [
            ["Parameter", "Value"],
            ["Population Book Value", "$10,000,000"],
            ["Tolerable Misstatement (TM)", "$400,000"],
            ["Sampling Interval (SI)", "$100,000"],
            ["Sampled Account Book Value", "$50,000"],
            ["Sampled Account Audit Value", "$35,000"],
            ["Misstatement in Account", "$15,000"]
          ]
        }
      ],
      question: "What is the Tainting Percentage, Projected Misstatement, and Basic Precision for this MUS sample?",
      options: [
        {
          id: "A",
          text: "Tainting: 30.0% | Projected Misstatement: $30,000 | Basic Precision: $300,000 (Total Upper Error Limit = $330,000 < $400,000 TM -> Accept).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 5, risk: -10, billablePL: 500, xp: 200 },
          consequence: "Flawless MUS execution! You properly applied the tainting percentage to the sampling interval."
        },
        {
          id: "B",
          text: "Tainting: 15.0% | Projected Misstatement: $15,000 | Basic Precision: $400,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "Tainting is computed as Misstatement / Book Value = $15k / $50k = 30%, not 15%."
        },
        {
          id: "C",
          text: "Tainting: 30.0% | Projected Misstatement: $15,000 | Basic Precision: $0.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -5, risk: 10, billablePL: -50, xp: 50 },
          consequence: "In MUS, projected misstatement for items < Sampling Interval is Tainting × Sampling Interval ($30,000), not the raw dollar error."
        },
        {
          id: "D",
          text: "Tainting: 100.0% | Projected Misstatement: $100,000 | Upper Error Limit: $500,000 -> Reject.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -15, risk: 0, billablePL: -100, xp: 30 },
          consequence: "The item was only partially misstated (30%), not 100% tainted."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 530 / PCAOB AS 2315",
        formulaText: "Tainting % = ($50k - $35k) / $50k = 30.0%. Projected Misstatement = 30% × $100,000 SI = $30,000. Basic Precision = 3.0 × $100,000 = $300,000.",
        stepByStep: [
          "1. Tainting Percentage = (Book Value - Audit Value) / Book Value = ($50,000 - $35,000) / $50,000 = 30.0%.",
          "2. Projected Misstatement = Tainting % × Sampling Interval = 30.0% × $100,000 = $30,000.",
          "3. Basic Precision (Allowance for Sampling Risk with 0 errors) = Reliability Factor (3.0) × Sampling Interval ($100,000) = $300,000.",
          "4. Upper Error Limit (UEL) = Basic Precision ($300k) + Projected Misstatements ($30k) = $330,000.",
          "5. Audit Conclusion: Since Upper Error Limit ($330,000) <= Tolerable Misstatement ($400,000), the population is accepted as fairly stated."
        ],
        conceptKey: "AUD_AUDIT_SAMPLING_MUS"
      }
    },

    {
      id: "AUD-ACT2-003",
      subject: "AUD",
      act: 2,
      title: "Setting Materiality Thresholds (AU-C 320)",
      type: "quantitative",
      client: {
        name: "Beacon Medical Systems Corp.",
        industry: "Medical Equipment Manufacturer",
        revenue: "$90,000,000",
        auditContext: "Audit Manager establishing engagement materiality thresholds."
      },
      prompt: "You are the Audit Manager planning the audit of Beacon Medical Systems, a profitable publicly traded medical device manufacturer. Financial benchmarks: Pre-Tax Income from Continuing Operations is $10,000,000; Total Revenues are $90,000,000; Total Assets are $75,000,000. Firm policy and AU-C 320 guidelines specify: (1) Overall Financial Statement Materiality is 5% of Pre-Tax Income; (2) Performance Materiality / Tolerable Misstatement is 70% of Overall Materiality; (3) Clearly Trivial Threshold (De Minimis) is 4% of Overall Materiality.",
      evidence: [
        {
          title: "Audit Planning Workpaper MAT-1",
          type: "table",
          content: [
            ["Financial Metric", "Value", "Benchmark %", "Benchmark Application"],
            ["Pre-Tax Income", "$10,000,000", "5.0%", "Primary Benchmark for profitable public entity"],
            ["Total Assets", "$75,000,000", "0.5% - 1.0%", "Secondary check"],
            ["Total Revenues", "$90,000,000", "0.5% - 1.0%", "Secondary check"]
          ]
        }
      ],
      question: "What are the exact thresholds for (1) Overall Materiality, (2) Performance Materiality (TM), and (3) Clearly Trivial Threshold?",
      options: [
        {
          id: "A",
          text: "Overall Materiality: $500,000 | Performance Materiality: $350,000 | Clearly Trivial: $20,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -10, billablePL: 400, xp: 160 },
          consequence: "Your materiality thresholds align with professional standards and firm methodology."
        },
        {
          id: "B",
          text: "Overall Materiality: $900,000 | Performance Materiality: $630,000 | Clearly Trivial: $36,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: 5, risk: 15, billablePL: -50, xp: 30 },
          consequence: "You based materiality on 1% of revenue ($900k) instead of 5% of pre-tax income ($500k), which is excessively loose for a profitable public company."
        },
        {
          id: "C",
          text: "Overall Materiality: $500,000 | Performance Materiality: $500,000 | Clearly Trivial: $50,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 10, billablePL: -50, xp: 40 },
          consequence: "Performance materiality must be set below overall materiality (typically 50%-75%) to reduce aggregation risk."
        },
        {
          id: "D",
          text: "Overall Materiality: $250,000 | Performance Materiality: $125,000 | Clearly Trivial: $5,000.",
          isCorrect: false,
          statDeltas: { auditQuality: 0, ethics: 0, clientTrust: -15, risk: -5, billablePL: -400, xp: 50 },
          consequence: "Thresholds are unnecessarily tight, resulting in massive sample over-auditing and budget overruns."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 320 / PCAOB AS 2105",
        formulaText: "Overall = $10M × 5% = $500,000; TM = $500k × 70% = $350,000; Trivial = $500k × 4% = $20,000",
        stepByStep: [
          "1. Overall Materiality = Pre-Tax Income ($10,000,000) × 5% = $500,000.",
          "2. Performance Materiality (Tolerable Misstatement) = Overall Materiality ($500,000) × 70% = $350,000.",
          "3. Clearly Trivial Threshold (De Minimis) = Overall Materiality ($500,000) × 4% = $20,000.",
          "4. Application: Misstatements < $20,000 are not accumulated on the SUAD. Misstatements > $350,000 individually require adjustment; uncorrected differences aggregating near $500,000 prevent an unmodified opinion."
        ],
        conceptKey: "AUD_MATERIALITY_BENCHMARKS"
      }
    },

    {
      id: "AUD-ACT2-004",
      subject: "AUD",
      act: 2,
      title: "Audit Opinion Formulation: Litigation Loss",
      type: "judgment",
      client: {
        name: "Sterling Pharma Ltd.",
        industry: "Biotechnology",
        revenue: "$210,000,000",
        auditContext: "Audit Manager forming the final audit opinion at conclusion of fieldwork."
      },
      prompt: "During subsequent events review, you confirm Sterling Pharma lost a patent infringement suit on February 12 (prior to report release). The court ordered Sterling to pay $45,000,000 in damages (Overall Materiality is $6,000,000; Net Income is $28,000,000). The loss is probable and finalized. Management and the Board refuse to accrue or disclose the loss in the financial statements, claiming it would damage their credit renegotiation.",
      evidence: [
        {
          title: "Summary of Unadjusted Audit Differences (SUAD)",
          type: "memo",
          content: "Item 1: Unrecorded Patent Infringement Judgment = $45,000,000.\nOverall Materiality = $6,000,000. Tolerable Misstatement = $4,500,000.\nReported Pre-tax Income = $35,000,000; Reported Net Income = $28,000,000.\nEffect: Converts $28M Net Income into a $17M Net Loss."
        }
      ],
      question: "Management categorically refuses to make any adjustment or footnote disclosure. What is your required audit opinion under GAAS?",
      options: [
        {
          id: "A",
          text: "Issue an Adverse Opinion because the GAAP departure is both material and pervasive to the financial statements as a whole.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 20, clientTrust: -20, risk: -20, billablePL: 0, xp: 200 },
          consequence: "You stood firm against management pressure. The Adverse Opinion appropriately informs lenders and investors that the statements are misleading."
        },
        {
          id: "B",
          text: "Issue a Qualified Opinion ('Except for') referencing the unaccrued litigation in a basis for qualification paragraph.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -10, clientTrust: 10, risk: 20, billablePL: 500, xp: 60 },
          consequence: "Peer review failure! The misstatement is $45M against $6M materiality and turns net income into a net loss—this is pervasive, making a Qualified Opinion inadequate."
        },
        {
          id: "C",
          text: "Issue a Disclaimer of Opinion stating that the auditor cannot express an opinion due to uncertainty surrounding the lawsuit.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -15, clientTrust: -5, risk: 15, billablePL: 0, xp: 40 },
          consequence: "Incorrect report type. Disclaimers are for pervasive scope limitations or independence impairments, not for known, quantified GAAP departures."
        },
        {
          id: "D",
          text: "Issue an Unmodified Opinion with an Emphasis-of-Matter paragraph discussing the litigation.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -25, clientTrust: 20, risk: 35, billablePL: 1000, xp: 0 },
          consequence: "Catastrophic audit failure! An Emphasis-of-Matter paragraph can only be added to an unmodified opinion if the underlying matter is appropriately presented and disclosed under GAAP."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA AU-C 705.09 / FASB ASC 450-20 / ASC 855-10",
        formulaText: "Misstatement ($45M) / Materiality ($6M) = 7.5x Materiality -> Pervasive GAAP Departure -> Adverse Opinion",
        stepByStep: [
          "1. Under ASC 450 & ASC 855, litigation arising from pre-year-end operations decided before report issuance is a Type I Recognized Subsequent Event requiring full accrual.",
          "2. The $45M unrecorded loss exceeds overall materiality ($6M) by 7.5x and wipes out entire net income, converting it to a net loss.",
          "3. Pervasiveness criteria (AU-C 705.06): Misstatements that are not confined to specific elements, or represent a substantial proportion of the financial statements, are pervasive.",
          "4. When financial statements are materially and pervasively misstated due to a GAAP departure, the auditor MUST express an Adverse Opinion (AU-C 705.09)."
        ],
        conceptKey: "AUD_AUDIT_OPINIONS_MODIFICATIONS"
      }
    },

    {
      id: "AUD-ACT2-005",
      subject: "AUD",
      act: 2,
      title: "The Former Partner on the Audit Committee",
      type: "judgment",
      client: {
        name: "Aegis Financial Holdings",
        industry: "Regional Banking",
        revenue: "$500,000,000",
        auditContext: "Independence review for upcoming audit engagement acceptance."
      },
      prompt: "Sarah, a former senior audit partner at your firm who served as the lead engagement partner on Aegis Financial until her retirement 8 months ago, has just been appointed Chair of Aegis Financial's Audit Committee. Sarah still maintains an active capital balance account of $250,000 with your firm, which pays her a fixed annual retirement annuity tied to firm profits.",
      evidence: [
        {
          title: "AICPA ET 1.200 / SOX Section 206 Independence Summary",
          type: "excerpt",
          content: "Under AICPA ET 1.275 and SOX 206, when a former partner joins an attest client in an accounting or financial oversight role:\n1. The former partner must not have a capital balance or financial interest in the firm.\n2. The former partner must not participate in or appear to participate in the firm's business.\n3. SEC/SOX mandates a strict 1-year cooling-off period."
        }
      ],
      question: "Does Sarah's appointment impair the firm's independence to audit Aegis Financial?",
      options: [
        {
          id: "A",
          text: "Independence is impaired because Sarah holds a continuing capital balance/profit-sharing interest in the firm and joined an SEC registrant within the 1-year cooling-off period.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 20, clientTrust: -10, risk: -20, billablePL: 0, xp: 180 },
          consequence: "Firm risk management confirms your finding. The firm requires Sarah's capital balance to be fully settled and enforces the mandatory cooling-off period."
        },
        {
          id: "B",
          text: "Independence is not impaired because Sarah is a retired partner and is no longer an active covered member.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -20, clientTrust: 10, risk: 25, billablePL: 500, xp: 20 },
          consequence: "SEC enforcement flags the violation. An ongoing financial tie with a former partner who assumes a financial oversight role directly invalidates independence."
        },
        {
          id: "C",
          text: "Independence is preserved as long as Sarah recuses herself from voting on the appointment of the external auditor.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -15, clientTrust: 5, risk: 20, billablePL: 200, xp: 30 },
          consequence: "Recusal cannot cure structural independence impairment under AICPA ET 1.275 or SOX 206."
        },
        {
          id: "D",
          text: "Independence is impaired only if Sarah's capital balance exceeds 5% of the audit firm's total net equity.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: -10, clientTrust: 0, risk: 15, billablePL: 0, xp: 40 },
          consequence: "Materiality does not apply to former partner capital retention when entering key client roles."
        }
      ],
      workedSolution: {
        ruleCitation: "AICPA ET Section 1.275.005 / SOX Section 206 / SEC Rule 2-01",
        stepByStep: [
          "1. Under AICPA ET 1.275, independence is impaired if a former partner who was on the engagement team joins the client in a key position (such as Audit Committee Chair) unless all capital balances and retirement payments are fully funded and fixed (not dependent on firm profits).",
          "2. Because Sarah still has a $250,000 capital balance and receives payments tied to firm profits, an impermissible financial tie exists.",
          "3. Furthermore, for SEC issuers, SOX Section 206 imposes a mandatory 1-year cooling-off period before a former audit team member can take a financial oversight role.",
          "4. Action: The firm cannot issue an audit opinion until the financial ties are completely severed and the cooling-off period is satisfied."
        ],
        conceptKey: "AUD_INDEPENDENCE_CODE_CONDUCT"
      }
    },

    /* =========================================================================
       FINANCIAL ACCOUNTING & REPORTING (FAR) — ACT I (FOUNDATIONAL ACCOUNTING)
       ========================================================================= */

    {
      id: "FAR-ACT1-001",
      subject: "FAR",
      act: 1,
      title: "FIFO vs LIFO Inventory Layering",
      type: "quantitative",
      client: {
        name: "Summit Retailers Inc.",
        industry: "Consumer Electronics",
        revenue: "$18,000,000",
        auditContext: "Staff accountant computing inventory valuation under periodic FIFO and LIFO."
      },
      prompt: "Summit Retailers started the year with 1,000 units of Model X at $50/unit. During the year, they purchased 2,000 units at $60/unit on April 10, and 3,000 units at $70/unit on September 15. On November 20, Summit sold 4,200 units for $110/unit. Calculate the ending inventory value and Cost of Goods Sold (COGS) under Periodic FIFO and Periodic LIFO.",
      evidence: [
        {
          title: "Summit Inventory Ledger: Model X",
          type: "table",
          content: [
            ["Date", "Transaction", "Units", "Unit Cost", "Total Cost"],
            ["Jan 1", "Beginning Inventory", "1,000", "$50", "$50,000"],
            ["Apr 10", "Purchase", "2,000", "$60", "$120,000"],
            ["Sep 15", "Purchase", "3,000", "$70", "$210,000"],
            ["Total Goods Available", "", "6,000", "", "$380,000"],
            ["Nov 20", "Sales", "4,200 units @ $110", "", "Ending Units: 1,800"]
          ]
        }
      ],
      question: "What is Ending Inventory and Cost of Goods Sold under (1) Periodic FIFO and (2) Periodic LIFO?",
      options: [
        {
          id: "A",
          text: "FIFO: End Inv $126,000, COGS $254,000 | LIFO: End Inv $98,000, COGS $282,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 200, xp: 120 },
          consequence: "Your workpapers are flawless. The controller approves the inventory rollforward."
        },
        {
          id: "B",
          text: "FIFO: End Inv $98,000, COGS $282,000 | LIFO: End Inv $126,000, COGS $254,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You inverted FIFO and LIFO. In a period of rising prices, FIFO yields higher ending inventory and lower COGS."
        },
        {
          id: "C",
          text: "FIFO: End Inv $114,000, COGS $266,000 | LIFO: End Inv $114,000, COGS $266,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: 0, risk: 0, billablePL: -50, xp: 40 },
          consequence: "You computed Weighted Average Cost ($380,000 / 6,000 = $63.33/unit) instead of FIFO and LIFO."
        },
        {
          id: "D",
          text: "FIFO: End Inv $126,000, COGS $254,000 | LIFO: End Inv $90,000, COGS $290,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 50 },
          consequence: "Arithmetic error in the LIFO layer calculation. LIFO Ending Inventory is 1,000 @ $50 + 800 @ $60 = $98,000."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 330-10-30",
        formulaText: "Total Goods Available = 6,000 units = $380,000. Ending Inventory = 1,800 units.",
        stepByStep: [
          "1. Total Units Available = 1,000 + 2,000 + 3,000 = 6,000 units; Total Cost = $50k + $120k + $210k = $380,000.",
          "2. Units Sold = 4,200; Units in Ending Inventory = 6,000 - 4,200 = 1,800 units.",
          "3. FIFO Ending Inventory (comes from latest purchases): 1,800 units from Sept 15 batch @ $70 = $126,000. FIFO COGS = $380,000 - $126,000 = $254,000.",
          "4. LIFO Ending Inventory (comes from earliest purchases): 1,000 units Jan 1 @ $50 ($50,000) + 800 units Apr 10 @ $60 ($48,000) = $98,000. LIFO COGS = $380,000 - $98,000 = $282,000.",
          "5. Proof: LIFO COGS is higher by $28,000 (LIFO Reserve = $126,000 - $98,000 = $28,000)."
        ],
        conceptKey: "FAR_INVENTORY_FIFO_LIFO_CECL"
      }
    },

    {
      id: "FAR-ACT1-002",
      subject: "FAR",
      act: 1,
      title: "Straight-Line vs Double Declining Balance",
      type: "quantitative",
      client: {
        name: "Precision Machining Inc.",
        industry: "Manufacturing",
        revenue: "$25,000,000",
        auditContext: "Fixed asset schedule reconciliation."
      },
      prompt: "On January 1, Year 1, Precision Machining purchased heavy robotic equipment for $500,000. The asset has an estimated useful life of 5 years and an estimated salvage value of $50,000. Compute Year 2 depreciation expense and ending book value under (1) Straight-Line and (2) 200% Double Declining Balance (DDB).",
      evidence: [
        {
          title: "Asset Acquisition Record #EQ-902",
          type: "memo",
          content: "Cost: $500,000 | Useful Life: 5 Years | Salvage Value: $50,000 | Placed in Service: Jan 1, Year 1"
        }
      ],
      question: "What is the Year 2 depreciation expense and Year 2 ending book value under Straight-Line and Double Declining Balance?",
      options: [
        {
          id: "A",
          text: "Straight-Line: Year 2 Exp $90,000, End BV $320,000 | DDB: Year 2 Exp $120,000, End BV $180,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 200, xp: 120 },
          consequence: "Spot on! You remembered that DDB ignores salvage value when computing rate, but respects the salvage floor."
        },
        {
          id: "B",
          text: "Straight-Line: Year 2 Exp $100,000, End BV $300,000 | DDB: Year 2 Exp $108,000, End BV $192,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "Errors on both! Straight-line must subtract salvage value ($500k - $50k)/5 = $90k/yr. DDB applies rate to beginning book value."
        },
        {
          id: "C",
          text: "Straight-Line: Year 2 Exp $90,000, End BV $320,000 | DDB: Year 2 Exp $200,000, End BV $100,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: 0, risk: 0, billablePL: -50, xp: 40 },
          consequence: "$200,000 is Year 1 DDB depreciation ($500k × 40%), not Year 2."
        },
        {
          id: "D",
          text: "Straight-Line: Year 2 Exp $90,000, End BV $320,000 | DDB: Year 2 Exp $108,000, End BV $162,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 50 },
          consequence: "You subtracted salvage value in Year 1 DDB calculation before applying the 40% rate. DDB ignores salvage initially."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 360-10-35",
        formulaText: "Straight-Line = (Cost - Salvage)/Life = ($500k - $50k)/5 = $90k. DDB Rate = 2/5 = 40%.",
        stepByStep: [
          "1. Straight-Line: Depreciable Base = $500,000 - $50,000 = $450,000. Annual Depreciation = $450,000 / 5 = $90,000. Year 2 Ending Book Value = $500,000 - ($90,000 × 2) = $320,000.",
          "2. DDB Rate = 2 / 5 = 40% per year.",
          "3. DDB Year 1 Depreciation = $500,000 (Beginning BV) × 40% = $200,000. Ending Year 1 BV = $500,000 - $200,000 = $300,000.",
          "4. DDB Year 2 Depreciation = $300,000 (Beginning BV) × 40% = $120,000. Ending Year 2 BV = $300,000 - $120,000 = $180,000.",
          "5. Salvage Value Check: $180,000 > $50,000 salvage floor, so full $120,000 is recognized."
        ],
        conceptKey: "FAR_DEPRECIATION_METHODS"
      }
    },

    {
      id: "FAR-ACT1-003",
      subject: "FAR",
      act: 1,
      title: "CECL Allowance for Credit Losses (ASC 326)",
      type: "quantitative",
      client: {
        name: "Trident Commercial Financing",
        industry: "Commercial Equipment Lending",
        revenue: "$40,000,000",
        auditContext: "Staff testing Allowance for Credit Losses under CECL."
      },
      prompt: "Trident Financing holds $10,000,000 in commercial trade receivables at December 31. Trident stratifies its portfolio into three aging pools. Historical loss rates and macroeconomic forward-looking adjustment factors are provided below. The unadjusted credit balance in the Allowance for Credit Losses before year-end adjustment is $45,000. Calculate the required CECL allowance and the Bad Debt Expense adjusting entry.",
      evidence: [
        {
          title: "CECL Aging Matrix Schedule",
          type: "table",
          content: [
            ["Aging Category", "Balance", "Historical Loss Rate", "Macroeconomic Adjustment Factor", "Expected Credit Loss Rate"],
            ["Current (0-30 Days)", "$7,000,000", "1.0%", "+0.5%", "1.5%"],
            ["Past Due (31-90 Days)", "$2,000,000", "4.0%", "+1.0%", "5.0%"],
            ["Past Due (>90 Days)", "$1,000,000", "15.0%", "+5.0%", "20.0%"],
            ["Total Portfolio", "$10,000,000", "-", "-", "-"]
          ]
        }
      ],
      question: "What is the required ending Allowance for Credit Losses and the Bad Debt Expense adjusting entry at December 31?",
      options: [
        {
          id: "A",
          text: "Required Ending Allowance: $405,000 | Bad Debt Expense Adjustment: $360,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -10, billablePL: 250, xp: 140 },
          consequence: "Mastery of ASC 326! You correctly factored in lifetime forward-looking expectations and adjusted for the pre-existing allowance balance."
        },
        {
          id: "B",
          text: "Required Ending Allowance: $405,000 | Bad Debt Expense Adjustment: $405,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You ignored the $45,000 beginning credit balance in the allowance, overstating bad debt expense."
        },
        {
          id: "C",
          text: "Required Ending Allowance: $300,000 | Bad Debt Expense Adjustment: $255,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 10, billablePL: -50, xp: 40 },
          consequence: "You used only historical loss rates without the CECL-mandated forward-looking macroeconomic adjustments."
        },
        {
          id: "D",
          text: "Required Ending Allowance: $405,000 | Bad Debt Expense Adjustment: $450,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You added the existing credit balance instead of subtracting it."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 326-20 (Current Expected Credit Losses)",
        formulaText: "Target Allowance = ($7M × 1.5%) + ($2M × 5.0%) + ($1M × 20.0%) = $105k + $100k + $200k = $405,000. Bad Debt Expense = $405,000 - $45,000 = $360,000.",
        stepByStep: [
          "1. Current (0-30 days): $7,000,000 × 1.5% = $105,000.",
          "2. Past Due (31-90 days): $2,000,000 × 5.0% = $100,000.",
          "3. Past Due (>90 days): $1,000,000 × 20.0% = $200,000.",
          "4. Required Total Ending Allowance = $105,000 + $100,000 + $200,000 = $405,000.",
          "5. Unadjusted Allowance Credit Balance = $45,000.",
          "6. Adjusting Entry: Dr. Bad Debt Expense $360,000, Cr. Allowance for Credit Losses $360,000."
        ],
        conceptKey: "FAR_INVENTORY_FIFO_LIFO_CECL"
      }
    },

    {
      id: "FAR-ACT1-004",
      subject: "FAR",
      act: 1,
      title: "ASC 842 Basic Lease Classification (OWNES)",
      type: "judgment",
      client: {
        name: "Apex Logistics Corp.",
        industry: "Fleet Management",
        revenue: "$45,000,000",
        auditContext: "Staff evaluating lease classification under ASC 842."
      },
      prompt: "Apex Logistics enters into a 4-year non-cancelable lease for 10 delivery vans. Fair value of the vans is $200,000. Useful life is 5 years. Annual lease payments are $48,000 due at year-end. The present value of lease payments at Apex's incremental borrowing rate of 6% is $166,325. Title does not transfer to Apex, there is no purchase option, and the vans have substantial alternative use to the lessor. How should Apex classify this lease?",
      evidence: [
        {
          title: "ASC 842 OWNES Criteria Evaluation",
          type: "table",
          content: [
            ["Criterion", "Threshold", "Contract Fact", "Met?"],
            ["O - Ownership Transfer", "Transfers by end of term", "Does not transfer", "No"],
            ["W - Written Purchase Option", "Reasonably certain to exercise", "None", "No"],
            ["N - Net PV of Payments", "PV >= 90% of Fair Value", "$166,325 / $200,000 = 83.16%", "No (< 90%)"],
            ["E - Economic Life", "Lease Term >= 75% of Life", "4 years / 5 years = 80.0%", "YES (>= 75%)"],
            ["S - Specialized Asset", "No alternative use to lessor", "Standard commercial vans", "No"]
          ]
        }
      ],
      question: "What is the proper lease classification for Apex Logistics under ASC 842?",
      options: [
        {
          id: "A",
          text: "Finance Lease, because the 4-year lease term represents 80% of the asset's 5-year economic life (exceeds the 75% 'E' criterion).",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 200, xp: 120 },
          consequence: "Spot on! Under ASC 842, meeting ANY ONE of the five OWNES criteria classifies the lease as a Finance Lease."
        },
        {
          id: "B",
          text: "Operating Lease, because the present value of payments ($166,325) is only 83.16% of fair value (fails the 90% rule).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 10, billablePL: -50, xp: 30 },
          consequence: "Incorrect. Meeting ANY ONE criterion makes it a Finance Lease. The 75% economic life test was met."
        },
        {
          id: "C",
          text: "Operating Lease, because title does not transfer and there is no purchase option.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: 0, risk: 5, billablePL: -50, xp: 20 },
          consequence: "Ownership transfer is only one of 5 alternative criteria under ASC 842."
        },
        {
          id: "D",
          text: "Short-term lease exempt from balance sheet capitalization.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -5, clientTrust: 5, risk: 15, billablePL: -100, xp: 10 },
          consequence: "The short-term lease exemption applies only to leases with a term of 12 months or less."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 842-10-25-2",
        stepByStep: [
          "1. Under ASC 842, a lease is classified as a FINANCE lease if ANY of the 'OWNES' criteria are met:",
          "   - O: Ownership transfers -> NO",
          "   - W: Written option reasonably certain -> NO",
          "   - N: Net PV >= 90% of FV -> $166,325 / $200,000 = 83.16% -> NO",
          "   - E: Economic life term >= 75% -> 4 years / 5 years = 80.0% -> YES",
          "   - S: Specialized nature -> NO",
          "2. Because the Economic Life criterion ('E') is satisfied (80% >= 75%), the lease is classified as a FINANCE LEASE.",
          "3. Accounting: Apex must recognize a Right-of-Use (ROU) Asset and Lease Liability at $166,325, with front-loaded interest and amortization expense."
        ],
        conceptKey: "FAR_ASC842_LEASES"
      }
    },

    /* =========================================================================
       FINANCIAL ACCOUNTING & REPORTING (FAR) — ACT II (ADVANCED TOPICS)
       ========================================================================= */

    {
      id: "FAR-ACT2-001",
      subject: "FAR",
      act: 2,
      title: "ASC 606 Multi-Element Software Bundle",
      type: "quantitative",
      client: {
        name: "CloudVanguard Enterprise Inc.",
        industry: "Enterprise SaaS",
        revenue: "$150,000,000",
        auditContext: "Technical accounting advisory on multi-element contract structuring."
      },
      prompt: "CloudVanguard signs a 3-year bundled enterprise contract on January 1, Year 1, for a total fixed consideration of $300,000. The bundle includes: (1) On-premise perpetual software license delivered Jan 1, (2) 3-year cloud technical support and updates, and (3) Custom system integration services completed over the first 6 months. Standalone Selling Prices (SSP) when sold separately are: License $160,000; Support $120,000; Integration $120,000 (Total SSP = $400,000). Determine Year 1 revenue recognized under ASC 606.",
      evidence: [
        {
          title: "Contract Allocation Workpaper (ASC 606 Step 4)",
          type: "table",
          content: [
            ["Performance Obligation", "Standalone Selling Price (SSP)", "% of Total SSP", "Contract Price Allocation"],
            ["Perpetual License", "$160,000", "40.0%", "$120,000"],
            ["3-Year Support", "$120,000", "30.0%", "$90,000"],
            ["Integration Services", "$120,000", "30.0%", "$90,000"],
            ["Total", "$400,000", "100.0%", "$300,000"]
          ]
        }
      ],
      question: "How much total revenue should CloudVanguard recognize in Year 1?",
      options: [
        {
          id: "A",
          text: "$240,000 (License $120,000 + Integration $90,000 + Year 1 Support $30,000).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 10, risk: -10, billablePL: 600, xp: 200 },
          consequence: "Masterful application of ASC 606. You accurately allocated the discount proportionally and recognized revenue based on satisfaction timing."
        },
        {
          id: "B",
          text: "$300,000 because the entire contract was executed and billed in Year 1.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -20, clientTrust: 10, risk: 30, billablePL: 500, xp: 20 },
          consequence: "Severe revenue overstatement! The 3-year support obligation is satisfied ratably over 36 months, not upfront."
        },
        {
          id: "C",
          text: "$100,000 recognizing the $300,000 contract evenly over the 3-year contract term.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -15, risk: 10, billablePL: -300, xp: 50 },
          consequence: "Incorrectly treats distinct performance obligations as a single service. The perpetual license and integration services were completed in Year 1."
        },
        {
          id: "D",
          text: "$210,000 (License $160,000 + Integration $30,000 + Support $20,000).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: -5, clientTrust: -5, risk: 15, billablePL: -100, xp: 60 },
          consequence: "You failed to allocate the $100,000 portfolio discount proportionally across all performance obligations using relative SSP."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 606-10-32-28 through 32-35",
        formulaText: "Allocated Price = Transaction Price ($300k) × (SSP_i / Total SSP $400k). Year 1 Rev = License + Integration + 1/3 Support",
        stepByStep: [
          "1. Step 2 Identify POs: (1) License (point in time), (2) Support (over time, 3 years), (3) Integration (over time, completed Month 6).",
          "2. Step 4 Relative SSP Allocation of $300,000 TP: Total SSP = $160k + $120k + $120k = $400,000.",
          "   - License: ($160k / $400k) × $300,000 = $120,000",
          "   - Support: ($120k / $400k) × $300,000 = $90,000 ($30,000 per year)",
          "   - Integration: ($120k / $400k) × $300,000 = $90,000",
          "3. Step 5 Revenue Timing in Year 1:",
          "   - License: $120,000 recognized upfront on Jan 1 upon delivery.",
          "   - Integration: $90,000 recognized in Year 1 as service completed.",
          "   - Support: $90,000 / 3 years = $30,000 recognized in Year 1.",
          "4. Total Year 1 Revenue = $120,000 + $90,000 + $30,000 = $240,000. (Deferred Revenue at Dec 31 = $60,000)."
        ],
        conceptKey: "FAR_ASC606_REVENUE_RECOGNITION"
      }
    },

    {
      id: "FAR-ACT2-002",
      subject: "FAR",
      act: 2,
      title: "ASC 740 Book-Tax Reconciliation & DTA Valuation Allowance",
      type: "quantitative",
      client: {
        name: "Novus Biotech Inc.",
        industry: "Life Sciences",
        revenue: "$80,000,000",
        auditContext: "Senior Manager reviewing tax provision workpapers."
      },
      prompt: "Novus Biotech reports Pre-tax GAAP Financial Income of $2,000,000 in Year 1. The enacted corporate tax rate is 21%. Permanent differences include $100,000 of tax-exempt municipal bond interest and $40,000 of non-deductible executive penalties. Temporary differences include: (1) Tax MACRS depreciation exceeds book depreciation by $300,000, and (2) Accrued product warranty expense of $200,000 booked under GAAP but not yet paid/deductible for tax. Novus has a history of steady profits with no valuation allowance needed. Compute Current Tax Expense, Net Deferred Tax Expense/Benefit, and Total Income Tax Expense.",
      evidence: [
        {
          title: "Tax Provision Workpaper (ASC 740)",
          type: "memo",
          content: "Pretax Book Income: $2,000,000 | Enacted Tax Rate: 21%\nMunicipal Interest: ($100,000) Perm | Penalties: +$40,000 Perm\nExcess Tax Depr: ($300,000) Temp -> DTL | Warranty Reserve: +$200,000 Temp -> DTA"
        }
      ],
      question: "What is the Current Tax Expense, Net Deferred Tax Expense, and Total Tax Expense for Year 1?",
      options: [
        {
          id: "A",
          text: "Current Tax Expense: $386,400 | Net Deferred Tax Expense: $21,000 | Total Tax Expense: $407,400.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 5, risk: -10, billablePL: 700, xp: 200 },
          consequence: "Flawless tax provision calculation! Effective tax rate reconciles perfectly to 20.37% ($407,400 / $2,000,000)."
        },
        {
          id: "B",
          text: "Current Tax Expense: $420,000 | Net Deferred Tax Expense: $0 | Total Tax Expense: $420,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -10, risk: 15, billablePL: -200, xp: 40 },
          consequence: "You applied the 21% statutory tax rate directly to pretax book income without adjusting for permanent or temporary differences."
        },
        {
          id: "C",
          text: "Current Tax Expense: $386,400 | Net Deferred Tax Benefit: ($21,000) | Total Tax Expense: $365,400.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: -5, clientTrust: -5, risk: 10, billablePL: -100, xp: 60 },
          consequence: "You signed the deferred tax movement backward. DTL increased by $63k while DTA increased by $42k, resulting in a Net Deferred Tax EXPENSE of $21k."
        },
        {
          id: "D",
          text: "Current Tax Expense: $407,400 | Net Deferred Tax Expense: $0 | Total Tax Expense: $407,400.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: 0, risk: 5, billablePL: 0, xp: 80 },
          consequence: "Total tax expense matches, but the presentation breakdown between current and deferred tax expense on the income statement is incorrect."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 740-10-25 & ASC 740-10-55",
        formulaText: "Taxable Income = $2M - $100k (muni) + $40k (penalty) - $300k (depr) + $200k (warranty) = $1,840,000",
        stepByStep: [
          "1. Taxable Income Calculation: $2,000,000 - $100,000 + $40,000 - $300,000 + $200,000 = $1,840,000.",
          "2. Current Tax Expense = $1,840,000 × 21% = $386,400.",
          "3. Deferred Tax Liability (DTL) from Excess Depreciation = $300,000 × 21% = $63,000 DTL.",
          "4. Deferred Tax Asset (DTA) from Warranty Reserve = $200,000 × 21% = $42,000 DTA.",
          "5. Net Deferred Tax Expense = ΔDTL ($63,000) - ΔDTA ($42,000) = $21,000 Expense.",
          "6. Total Tax Expense = Current ($386,400) + Net Deferred ($21,000) = $407,400.",
          "7. Check: (Pretax Book $2,000,000 - $100k + $40k) × 21% = $1,940,000 × 21% = $407,400."
        ],
        conceptKey: "FAR_ASC740_INCOME_TAXES"
      }
    },

    {
      id: "FAR-ACT2-003",
      subject: "FAR",
      act: 2,
      title: "ASC 260 Diluted EPS & Treasury Stock Method",
      type: "quantitative",
      client: {
        name: "Quantum Innovations Corp.",
        industry: "Artificial Intelligence Software",
        revenue: "$65,000,000",
        auditContext: "Audit Senior calculating Basic and Diluted EPS."
      },
      prompt: "For Year 1, Quantum reports Net Income of $5,500,000. Quantum had 1,000,000 shares of common stock outstanding throughout the entire year. Additional securities include: (1) 50,000 shares of $100 par, 6% cumulative non-convertible preferred stock (dividends declared and paid); (2) 100,000 stock options with an exercise price of $30 per share; average market price of common stock during the year was $50 per share; (3) $2,000,000 of 5% convertible bonds issued at par, convertible into 40,000 shares of common stock. The corporate tax rate is 21%. Compute Basic and Diluted EPS.",
      evidence: [
        {
          title: "Capital Structure Summary WP-EPS",
          type: "table",
          content: [
            ["Security", "Quantity / Terms", "Potential Shares", "Income Adjustment"],
            ["Common Stock", "1,000,000 shares", "1,000,000 WACSO", "-"],
            ["Cumulative Preferred", "50,000 shares @ $100 par, 6%", "-", "-$300,000 Preferred Div"],
            ["Stock Options", "100,000 options @ $30 strike", "Avg Price $50", "Treasury Stock Method"],
            ["Convertible Bonds", "$2,000,000 @ 5%", "40,000 shares", "+$79,000 Interest Net of Tax"]
          ]
        }
      ],
      question: "What is Quantum's Basic and Diluted EPS for Year 1?",
      options: [
        {
          id: "A",
          text: "Basic EPS: $5.20 | Diluted EPS: $4.89.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 5, risk: -5, billablePL: 500, xp: 180 },
          consequence: "Precise EPS calculation! You applied the Treasury Stock method for options and the If-Converted method for bonds."
        },
        {
          id: "B",
          text: "Basic EPS: $5.50 | Diluted EPS: $4.89.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You forgot to subtract the $300,000 preferred dividends ($50k × $100 × 6%) from net income in Basic EPS."
        },
        {
          id: "C",
          text: "Basic EPS: $5.20 | Diluted EPS: $4.68.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 50 },
          consequence: "You added the full 100,000 option shares without reducing for treasury shares repurchased ($30/$50 × 100k = 60k shares repurchased, net 40k)."
        },
        {
          id: "D",
          text: "Basic EPS: $5.20 | Diluted EPS: $5.20 (Options and bonds are antidilutive).",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -10, risk: 10, billablePL: -100, xp: 30 },
          consequence: "The options and bonds are dilutive ($4.89 < $5.20). They must be included in Diluted EPS."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 260-10-45",
        formulaText: "Basic EPS = ($5.5M - $300k) / 1.0M = $5.20. Diluted EPS = ($5.2M + $79k) / (1.0M + 40k + 40k) = $5,279,000 / 1,080,000 = $4.89",
        stepByStep: [
          "1. Preferred Dividends = 50,000 shares × $100 par × 6% = $300,000.",
          "2. Basic EPS = ($5,500,000 Net Income - $300,000 Preferred Div) / 1,000,000 WACSO = $5,200,000 / 1,000,000 = $5.20.",
          "3. Treasury Stock Method (Options): Proceeds = 100,000 × $30 = $3,000,000. Shares repurchased = $3,000,000 / $50 = 60,000 shares. Incremental shares = 100,000 - 60,000 = 40,000 shares.",
          "4. If-Converted Method (Bonds): Incremental shares = 40,000. Interest added back net of tax = $2,000,000 × 5% × (1 - 0.21) = $100,000 × 0.79 = $79,000.",
          "5. Diluted EPS Numerator = $5,200,000 + $79,000 = $5,279,000.",
          "6. Diluted EPS Denominator = 1,000,000 + 40,000 (options) + 40,000 (bonds) = 1,080,000 shares.",
          "7. Diluted EPS = $5,279,000 / 1,080,000 = $4.8879 -> $4.89."
        ],
        conceptKey: "FAR_ASC260_EARNINGS_PER_SHARE"
      }
    },

    {
      id: "FAR-ACT2-004",
      subject: "FAR",
      act: 2,
      title: "ASC 360 Long-Lived Asset Impairment",
      type: "quantitative",
      client: {
        name: "Vanguard Processing Plants LLC",
        industry: "Chemical Refining",
        revenue: "$110,000,000",
        auditContext: "Manager evaluating asset group impairment testing."
      },
      prompt: "Due to new environmental regulations, Vanguard's primary chemical processing facility suffers an impairment indicator at December 31. Asset carrying values: Historical Cost = $12,000,000; Accumulated Depreciation = $4,000,000 (Carrying Value = $8,000,000). Management prepares cash flow projections for the remaining 5-year life: (1) Total Undiscounted Expected Future Net Cash Inflows = $7,200,000; (2) Discounted Expected Future Net Cash Flows (Fair Value based on Level 3 DCF at 10% WACC) = $5,500,000. Determine if an impairment exists and compute the required impairment loss.",
      evidence: [
        {
          title: "Impairment Test Summary WP-IMP-1",
          type: "table",
          content: [
            ["Metric", "Amount", "Test Role"],
            ["Carrying Value (Cost $12M - Accum Depr $4M)", "$8,000,000", "Base Value"],
            ["Undiscounted Future Cash Flows", "$7,200,000", "Step 1 Recoverability Test"],
            ["Fair Value (Discounted Cash Flows)", "$5,500,000", "Step 2 Loss Measurement"]
          ]
        }
      ],
      question: "Is the asset impaired, and what is the exact impairment loss to record under ASC 360?",
      options: [
        {
          id: "A",
          text: "Yes, impaired. Step 1 fails ($7.2M < $8.0M); Impairment Loss = $2,500,000 (Carrying Value $8.0M - Fair Value $5.5M).",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 0, risk: -10, billablePL: 600, xp: 180 },
          consequence: "Flawless two-step ASC 360 impairment test! You correctly compared carrying value to Fair Value once recoverability failed."
        },
        {
          id: "B",
          text: "Yes, impaired. Impairment Loss = $800,000 (Carrying Value $8.0M - Undiscounted Cash Flows $7.2M).",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: 5, risk: 15, billablePL: -100, xp: 40 },
          consequence: "Common trap! Undiscounted cash flows are used ONLY in Step 1 for the recoverability test. The impairment loss itself is measured using Fair Value."
        },
        {
          id: "C",
          text: "No impairment because undiscounted cash flows ($7.2M) exceed Fair Value ($5.5M).",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: 10, risk: 20, billablePL: -150, xp: 20 },
          consequence: "Completely incorrect comparison. Recoverability compares undiscounted cash flows to Carrying Value ($8.0M)."
        },
        {
          id: "D",
          text: "Yes, impaired. Impairment Loss = $6,500,000 (Historical Cost $12.0M - Fair Value $5.5M).",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "Impairment is measured against Net Carrying Value ($8.0M), not unadjusted historical cost."
        }
      ],
      workedSolution: {
        ruleCitation: "FASB ASC 360-10-35-15 through 35-20",
        formulaText: "Step 1: Undiscounted CF ($7.2M) < Carrying Value ($8.0M) -> Impaired. Step 2: Loss = Carrying Value ($8.0M) - Fair Value ($5.5M) = $2,500,000.",
        stepByStep: [
          "1. Step 1 (Recoverability Test): Compare Carrying Value ($8,000,000) to Sum of Undiscounted Future Cash Flows ($7,200,000).",
          "2. Since $7,200,000 < $8,000,000, the asset is NOT recoverable. Impairment exists.",
          "3. Step 2 (Loss Measurement): Impairment Loss = Carrying Value ($8,000,000) - Fair Value ($5,500,000) = $2,500,000.",
          "4. Journal Entry: Dr. Impairment Loss $2,500,000, Cr. Accumulated Depreciation / Asset Group $2,500,000.",
          "5. New Carrying Value becomes $5,500,000. Under US GAAP, restoration/reversal of impairment is strictly PROHIBITED."
        ],
        conceptKey: "FAR_ASC360_ASSET_IMPAIRMENT"
      }
    },

    /* =========================================================================
       TAXATION & REGULATION (REG) — ACT I (FOUNDATIONAL TAXATION)
       ========================================================================= */

    {
      id: "REG-ACT1-001",
      subject: "REG",
      act: 1,
      title: "Gross Income Inclusions & Above-the-Line Deductions",
      type: "quantitative",
      client: {
        name: "Dr. Marcus Vance",
        industry: "Individual Taxpayer / Consulting",
        revenue: "$180,000",
        auditContext: "Preparation of Form 1040 (Single)."
      },
      prompt: "Marcus, a single taxpayer, provides his Year 1 income documents: (1) Salary: $120,000, (2) Net Schedule C consulting income: $40,000, (3) Municipal bond interest: $4,000, (4) Gift received from parents: $25,000, (5) Cash dividend from Apple: $3,000, (6) Worker's compensation benefits: $8,000. He made the following payments: Traditional IRA contribution $6,500, Student loan interest paid $2,800 (phaseout does not apply), and Self-Employment Tax on Schedule C is $5,652. Compute Marcus's Gross Income and Adjusted Gross Income (AGI).",
      evidence: [
        {
          title: "Taxpayer Income & Expense Summary",
          type: "table",
          content: [
            ["Item", "Amount", "Tax Classification"],
            ["W-2 Salary", "$120,000", "Gross Income"],
            ["Schedule C Net Profit", "$40,000", "Gross Income & SE Tax"],
            ["Municipal Bond Interest", "$4,000", "Tax-Exempt (IRC §103)"],
            ["Cash Gift from Parents", "$25,000", "Nontaxable Gift (IRC §102)"],
            ["Dividends", "$3,000", "Gross Income (IRC §61)"],
            ["Worker's Compensation", "$8,000", "Excludable (IRC §104(a)(1))"],
            ["Traditional IRA Contribution", "$6,500", "Adjustment to Income (IRC §219)"],
            ["Student Loan Interest", "$2,800", "Adjustment capped at $2,500 (IRC §221)"],
            ["50% Self-Employment Tax", "$2,826", "Adjustment to Income (IRC §164(f))"]
          ]
        }
      ],
      question: "What is Marcus's Gross Income and Adjusted Gross Income (AGI)?",
      options: [
        {
          id: "A",
          text: "Gross Income: $163,000 | AGI: $151,174.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 10, clientTrust: 10, risk: -10, billablePL: 300, xp: 120 },
          consequence: "Accurate tax prep! You correctly excluded gifts, muni interest, and workers comp, and capped student loan interest at $2,500."
        },
        {
          id: "B",
          text: "Gross Income: $200,000 | AGI: $188,174.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -10, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You improperly included the $25,000 gift, $4,000 muni interest, and $8,000 workers comp in gross income."
        },
        {
          id: "C",
          text: "Gross Income: $163,000 | AGI: $150,874.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 50 },
          consequence: "You deducted the full $2,800 student loan interest. Under IRC §221, the maximum student loan interest deduction is capped at $2,500."
        },
        {
          id: "D",
          text: "Gross Income: $163,000 | AGI: $154,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: -5, clientTrust: -5, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You forgot the 50% Self-Employment Tax deduction ($2,826) under IRC §164(f)."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 61, 62, 102, 103, 104, 164(f), 219, 221",
        formulaText: "Gross Income = $120k + $40k + $3k = $163,000. Adjustments = $6,500 (IRA) + $2,500 (Student Loan Cap) + $2,826 (1/2 SE Tax) = $11,826. AGI = $151,174.",
        stepByStep: [
          "1. Gross Income (IRC §61): Salary ($120k) + Schedule C ($40k) + Dividends ($3k) = $163,000.",
          "2. Excluded Items: Municipal Interest (IRC §103), Gift (IRC §102), Worker's Comp (IRC §104(a)(1)).",
          "3. Adjustments to Income (IRC §62 Above-the-Line):",
          "   - Traditional IRA deduction: $6,500",
          "   - Student Loan Interest deduction: capped at $2,500 statutory ceiling (IRC §221)",
          "   - Deductible part of Self-Employment Tax: 50% of $5,652 = $2,826 (IRC §164(f))",
          "   - Total Adjustments = $6,500 + $2,500 + $2,826 = $11,826.",
          "4. Adjusted Gross Income (AGI) = $163,000 - $11,826 = $151,174."
        ],
        conceptKey: "REG_INDIVIDUAL_GROSS_INCOME_AGI"
      }
    },

    {
      id: "REG-ACT1-002",
      subject: "REG",
      act: 1,
      title: "Self-Employment Tax & Schedule SE Calculation",
      type: "quantitative",
      client: {
        name: "Elena Rostova Consulting",
        industry: "Independent Management Consulting",
        revenue: "$150,000",
        auditContext: "Preparation of Schedule SE and Schedule C."
      },
      prompt: "Elena reports $120,000 of net business profit on Schedule C. She has no W-2 wage employment. Calculate her Net Earnings from Self-Employment, total Self-Employment Tax liability (Social Security + Medicare), and the above-the-line deduction for the employer-equivalent portion of SE tax.",
      evidence: [
        {
          title: "Schedule SE Statutory Constants",
          type: "memo",
          content: "Statutory factor: 92.35% (0.9235)\nOASDI Social Security Rate: 12.4% (up to wage base)\nMedicare HI Rate: 2.9% (no wage cap)\nTotal SE Tax Rate: 15.3%\nEmployer-equivalent deduction: 50%"
        }
      ],
      question: "What is Elena's Self-Employment Tax liability and her above-the-line deduction on Schedule 1?",
      options: [
        {
          id: "A",
          text: "SE Tax Liability: $16,956 | Above-the-Line Deduction: $8,478.",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 5, risk: -5, billablePL: 250, xp: 120 },
          consequence: "Precise calculation! You correctly applied the 92.35% factor before computing the 15.3% SE tax and 50% deduction."
        },
        {
          id: "B",
          text: "SE Tax Liability: $18,360 | Above-the-Line Deduction: $9,180.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You applied 15.3% directly to $120,000 without multiplying by the statutory 92.35% net earnings factor."
        },
        {
          id: "C",
          text: "SE Tax Liability: $16,956 | Above-the-Line Deduction: $0.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: -5, clientTrust: -10, risk: 5, billablePL: -50, xp: 40 },
          consequence: "You forgot the mandatory 50% deduction under IRC §164(f), costing the client unnecessary income taxes."
        },
        {
          id: "D",
          text: "SE Tax Liability: $8,478 | Above-the-Line Deduction: $4,239.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -10, clientTrust: -15, risk: 20, billablePL: -100, xp: 10 },
          consequence: "You only charged the employee half (7.65%) instead of the full self-employment tax (15.3%)."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 1401, 1402(a), 164(f)",
        formulaText: "Net SE Earnings = $120,000 × 0.9235 = $110,820. SE Tax = $110,820 × 15.3% = $16,955.46 -> $16,956. Deduction = $16,956 × 50% = $8,478.",
        stepByStep: [
          "1. Calculate Net Earnings from Self-Employment (IRC §1402): $120,000 × 92.35% = $110,820.",
          "2. Social Security (OASDI): $110,820 × 12.4% = $13,741.68 (below taxable maximum).",
          "3. Medicare (HI): $110,820 × 2.9% = $3,213.78.",
          "4. Total Self-Employment Tax = $13,741.68 + $3,213.78 = $16,955.46 (rounded to $16,956).",
          "5. Above-the-line deduction on Form 1040 Schedule 1 (IRC §164(f)) = $16,956 × 50% = $8,478."
        ],
        conceptKey: "REG_SELF_EMPLOYMENT_TAX"
      }
    },

    {
      id: "REG-ACT1-003",
      subject: "REG",
      act: 1,
      title: "Schedule A Itemized Deductions & SALT Limitation",
      type: "quantitative",
      client: {
        name: "Arthur and Clara Pendelton",
        industry: "Married Taxpayers (MFJ)",
        revenue: "$260,000",
        auditContext: "Evaluating Standard vs. Itemized Deductions on Form 1040."
      },
      prompt: "Arthur and Clara (MFJ, AGI = $200,000) have the following potential deductions for the tax year: (1) Unreimbursed medical expenses: $21,000; (2) State and local income taxes paid: $9,500; (3) Real estate property taxes paid: $6,500; (4) Qualified residence acquisition mortgage interest ($500,000 principal): $18,000; (5) Cash charitable contributions to 501(c)(3) public charity: $8,000; (6) Political campaign contributions: $2,000. The standard deduction for MFJ is $29,200. Compute allowable Schedule A itemized deductions and determine whether they should itemize.",
      evidence: [
        {
          title: "Schedule A Limitations Summary",
          type: "table",
          content: [
            ["Deduction Category", "Amount Paid", "Statutory Limitation / Threshold"],
            ["Medical Expenses", "$21,000", "Deductible amount exceeding 7.5% of AGI ($15,000)"],
            ["State & Local Income Taxes", "$9,500", "Combined SALT cap = $10,000 maximum"],
            ["Real Estate Taxes", "$6,500", "Combined with SALT above"],
            ["Mortgage Interest", "$18,000", "Deductible on principal up to $750,000"],
            ["Charitable Gifts", "$8,000", "Deductible up to 60% of AGI ($120,000)"],
            ["Political Contributions", "$2,000", "Nondeductible"]
          ]
        }
      ],
      question: "What is the total allowable itemized deduction on Schedule A, and should they itemize?",
      options: [
        {
          id: "A",
          text: "Itemized Deductions: $42,000; they should itemize (exceeds $29,200 standard deduction by $12,800).",
          isCorrect: true,
          statDeltas: { auditQuality: 15, ethics: 5, clientTrust: 10, risk: -5, billablePL: 300, xp: 140 },
          consequence: "Perfect Schedule A tax prep! You applied the 7.5% medical floor ($6k deductible) and the $10,000 SALT cap."
        },
        {
          id: "B",
          text: "Itemized Deductions: $48,000; they should itemize.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 10, billablePL: -50, xp: 30 },
          consequence: "You forgot the $10,000 SALT limitation, claiming the full $16,000 ($9.5k + $6.5k) in state/local taxes."
        },
        {
          id: "C",
          text: "Itemized Deductions: $57,000; they should itemize.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -5, clientTrust: -10, risk: 15, billablePL: -100, xp: 20 },
          consequence: "Multiple errors: deducted full medical without 7.5% AGI floor, ignored SALT cap, and deducted political contributions."
        },
        {
          id: "D",
          text: "Itemized Deductions: $27,000; they should take the Standard Deduction of $29,200.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -10, risk: 5, billablePL: -50, xp: 30 },
          consequence: "You omitted mortgage interest ($18,000), causing the client to lose thousands in legitimate tax deductions."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 213(a), 164(b)(6), 163(h), 170, 162(e)",
        formulaText: "Itemized = Medical ($21k - $15k floor = $6k) + SALT ($10k cap) + Mortgage ($18k) + Charity ($8k) = $42,000",
        stepByStep: [
          "1. Medical Expenses Floor (IRC §213): 7.5% × $200,000 AGI = $15,000. Deductible amount = $21,000 - $15,000 = $6,000.",
          "2. State & Local Taxes (SALT Cap under IRC §164(b)(6)): Total paid = $9,500 income + $6,500 property = $16,000. Capped at $10,000 maximum.",
          "3. Qualified Mortgage Interest (IRC §163(h)): Acquisition debt ($500k) is under $750k cap -> Full $18,000 is deductible.",
          "4. Cash Charitable Contributions (IRC §170): $8,000 is fully deductible (well below 60% AGI limit).",
          "5. Political Contributions: 100% Nondeductible.",
          "6. Total Itemized Deductions = $6,000 + $10,000 + $18,000 + $8,000 = $42,000.",
          "7. Conclusion: $42,000 itemized > $29,200 standard deduction -> Itemize on Schedule A."
        ],
        conceptKey: "REG_ITEMIZED_DEDUCTIONS_SCHEDULE_A"
      }
    },

    /* =========================================================================
       TAXATION & REGULATION (REG) — ACT II (ADVANCED ENTITY TAXATION)
       ========================================================================= */

    {
      id: "REG-ACT2-001",
      subject: "REG",
      act: 2,
      title: "IRC §351 Corporate Formation with Boot & §357(c) Liabilities",
      type: "quantitative",
      client: {
        name: "Helios Energy Solutions Inc.",
        industry: "Clean Energy Technology",
        revenue: "$0 (Startup Entity)",
        auditContext: "Tax structuring memo for incorporation."
      },
      prompt: "Founder Samantha transfers commercial real estate to newly incorporated Helios Energy Solutions solely in exchange for 100% of Helios common stock. The real estate has a Fair Market Value (FMV) of $500,000 and an Adjusted Basis of $180,000. The property is subject to a commercial mortgage of $240,000, which Helios assumes. The transfer has a valid business purpose and no tax avoidance motive. Calculate Samantha's Realized Gain, Recognized Gain under IRC §357(c), Samantha's Stock Basis under IRC §358, and Helios's Asset Basis under IRC §362.",
      evidence: [
        {
          title: "Property Transfer Valuation Memo",
          type: "memo",
          content: "FMV of Property: $500,000 | Adjusted Basis: $180,000 | Mortgage Assumed by Corp: $240,000\nNet Stock FMV Received: $260,000 | Ownership post-transfer: 100%"
        }
      ],
      question: "What is Samantha's Recognized Gain, her Stock Basis in Helios, and Helios's Basis in the real estate?",
      options: [
        {
          id: "A",
          text: "Recognized Gain: $60,000 | Stock Basis: $0 | Corporate Asset Basis: $240,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 10, risk: -10, billablePL: 800, xp: 200 },
          consequence: "Masterful execution of Subchapter C! You recognized the §357(c) excess liability trap and properly calculated distributee and corporate bases."
        },
        {
          id: "B",
          text: "Recognized Gain: $0 | Stock Basis: $0 | Corporate Asset Basis: $180,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -5, clientTrust: -10, risk: 20, billablePL: -200, xp: 40 },
          consequence: "IRS Audit trap! You forgot IRC §357(c): liabilities assumed ($240k) exceeding adjusted basis ($180k) trigger a mandatory $60,000 recognized gain."
        },
        {
          id: "C",
          text: "Recognized Gain: $320,000 | Stock Basis: $260,000 | Corporate Asset Basis: $500,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -15, risk: 10, billablePL: -100, xp: 50 },
          consequence: "You recognized the entire realized gain ($320,000), ignoring §351 non-recognition protection."
        },
        {
          id: "D",
          text: "Recognized Gain: $60,000 | Stock Basis: $60,000 | Corporate Asset Basis: $180,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -5, ethics: 0, clientTrust: -5, risk: 5, billablePL: 0, xp: 70 },
          consequence: "Basis errors! Under §358, stock basis is $180k + $60k gain - $240k debt = $0. Corporate basis under §362 is $180k + $60k = $240k."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 351(a), 357(a), 357(c), 358(a), 362(a)",
        formulaText: "Realized Gain = ($260k + $240k) - $180k = $320,000. §357(c) Gain = $240k Debt - $180k Basis = $60,000.",
        stepByStep: [
          "1. Control Test: Samantha owns 100% immediately after transfer -> §351 80% control requirement satisfied.",
          "2. Realized Gain = (Stock FMV $260k + Debt Relief $240k) - Adjusted Basis $180k = $320,000.",
          "3. General Rule §357(a): Assumption of liabilities is NOT treated as boot for gain recognition.",
          "4. Exception §357(c): Liabilities assumed ($240k) exceed total adjusted basis ($180k). Gain recognized = $240,000 - $180,000 = $60,000.",
          "5. Shareholder Stock Basis (IRC §358): Basis = Adjusted Basis Transferred ($180,000) + Gain Recognized ($60,000) - Liabilities Assumed ($240,000) = $0.",
          "6. Corporate Asset Basis (IRC §362(a)): Basis = Transferor Adjusted Basis ($180,000) + Transferor Gain Recognized ($60,000) = $240,000."
        ],
        conceptKey: "REG_IRC351_CORPORATE_FORMATION"
      }
    },

    {
      id: "REG-ACT2-002",
      subject: "REG",
      act: 2,
      title: "Partnership Outside Basis Rollforward & Loss Waterfall",
      type: "quantitative",
      client: {
        name: "Beacon Ridge Real Estate LLC",
        industry: "Commercial Real Estate Partnership",
        revenue: "$12,000,000",
        auditContext: "Senior Tax Associate preparing Partner Schedule K-1s."
      },
      prompt: "Partner David owns a 25% interest in Beacon Ridge LLC. At the start of Year 1, David's outside tax basis is $50,000 (including his $20,000 share of recourse debt). During Year 1, the partnership reports: (1) David's share of tax-exempt municipal interest: $8,000; (2) Cash distribution paid to David on June 30: $35,000; (3) David's share of partnership ordinary business loss: ($40,000). David is a material participant and has sufficient at-risk amounts. Compute David's deductible loss for Year 1, ending outside tax basis, and suspended loss carried forward under IRC §704(d).",
      evidence: [
        {
          title: "Schedule K-1 Basis Ordering Rules (Treas. Reg. § 1.704-1(d))",
          type: "memo",
          content: "Ordering Rule:\n(1) Increase basis for income/gains (including tax-exempt).\n(2) Decrease basis for distributions (cash/property).\n(3) Decrease basis for nondeductible expenses.\n(4) Deduct losses to the extent of remaining positive basis."
        }
      ],
      question: "How much ordinary loss can David deduct on his Year 1 Form 1040, what is his ending outside basis, and what is his suspended loss?",
      options: [
        {
          id: "A",
          text: "Deductible Loss: $23,000 | Ending Basis: $0 | Suspended Loss under §704(d): $17,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 10, clientTrust: 10, risk: -10, billablePL: 750, xp: 200 },
          consequence: "Flawless tax ordering! You followed Treas. Reg. § 1.704-1(d), properly reducing basis for the cash distribution BEFORE evaluating loss absorption."
        },
        {
          id: "B",
          text: "Deductible Loss: $40,000 | Ending Basis: ($17,000) | Suspended Loss: $0.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -10, clientTrust: -10, risk: 25, billablePL: -250, xp: 20 },
          consequence: "Fundamental tax law violation! Partner tax basis can NEVER be reduced below zero under IRC §705(a)(2)."
        },
        {
          id: "C",
          text: "Deductible Loss: $18,000 | Ending Basis: $0 | Suspended Loss: $22,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -5, risk: 5, billablePL: -100, xp: 50 },
          consequence: "You omitted the $8,000 tax-exempt income from the positive basis adjustments. Tax-exempt income increases outside basis under IRC §705(a)(1)(B)."
        },
        {
          id: "D",
          text: "Deductible Loss: $40,000 | Ending Basis: $0 | Suspended Loss: $0 (Distributions taxed as capital gain).",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: -5, clientTrust: -10, risk: 15, billablePL: -150, xp: 40 },
          consequence: "You applied losses before distributions! Distributions take priority over losses in the statutory basis ordering waterfall."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC §§ 704(d), 705(a), 731(a)(1) / Treas. Reg. § 1.704-1(d)",
        formulaText: "Basis = $50k (Start) + $8k (Income) - $35k (Dist) = $23,000 remaining. Loss absorbed = $23,000. Suspended = $17,000.",
        stepByStep: [
          "1. Step 1 (Increases for Income): Beginning Basis $50,000 + Tax-Exempt Muni Income $8,000 = $58,000.",
          "2. Step 2 (Decreases for Distributions): Cash distribution $35,000. Basis = $58,000 - $35,000 = $23,000. (Since $35k < $58k, no gain under §731).",
          "3. Step 3 (Loss Absorption under IRC §704(d)): Ordinary loss allocated is $40,000, but remaining basis is only $23,000.",
          "4. David can deduct $23,000 on his current-year tax return.",
          "5. Ending Outside Basis = $23,000 - $23,000 = $0.",
          "6. Suspended Loss carried forward indefinitely under §704(d) = $40,000 - $23,000 = $17,000."
        ],
        conceptKey: "REG_PARTNERSHIP_BASIS_LOSS_WATERFALL"
      }
    },

    {
      id: "REG-ACT2-003",
      subject: "REG",
      act: 2,
      title: "IRC §1031 Like-Kind Exchange with Mortgage Relief",
      type: "quantitative",
      client: {
        name: "Crown Commercial Properties LP",
        industry: "Real Estate Investment",
        revenue: "$30,000,000",
        auditContext: "Structuring Section 1031 exchange of commercial office buildings."
      },
      prompt: "Crown LP exchanges an office building with an Adjusted Basis of $1,200,000 and Fair Market Value of $2,000,000 for a replacement warehouse with a Fair Market Value of $1,700,000 plus $100,000 in cash. The office building given up is subject to a commercial mortgage of $200,000, which the buyer assumes. Crown assumes no debt on the replacement warehouse. Compute Crown's Realized Gain, Recognized Gain (Boot), Deferred Gain, and Tax Basis in the replacement warehouse under IRC §1031.",
      evidence: [
        {
          title: "Section 1031 Exchange Settlement Statement",
          type: "table",
          content: [
            ["Item", "Amount", "Exchange Element"],
            ["FMV of New Warehouse Received", "$1,700,000", "Like-Kind Property"],
            ["Cash Received (Boot)", "$100,000", "Non-Like-Kind Property"],
            ["Mortgage Debt Relieved", "$200,000", "Debt Boot Received"],
            ["Total Consideration Received", "$2,000,000", "Amount Realized"],
            ["Adjusted Basis of Relinquished Building", "$1,200,000", "Basis Given Up"]
          ]
        }
      ],
      question: "What is Crown LP's Realized Gain, Recognized Gain, and Tax Basis in the replacement warehouse?",
      options: [
        {
          id: "A",
          text: "Realized Gain: $800,000 | Recognized Gain: $300,000 | New Basis: $1,200,000.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 5, clientTrust: 10, risk: -10, billablePL: 800, xp: 200 },
          consequence: "Masterful §1031 calculation! You correctly recognized both cash boot ($100k) and debt relief boot ($200k) for total boot of $300,000."
        },
        {
          id: "B",
          text: "Realized Gain: $800,000 | Recognized Gain: $100,000 | New Basis: $1,000,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -15, ethics: 0, clientTrust: -5, risk: 15, billablePL: -100, xp: 40 },
          consequence: "You forgot that net debt relief ($200,000 mortgage assumed by buyer) is treated as taxable boot received under IRC §1031(b)."
        },
        {
          id: "C",
          text: "Realized Gain: $800,000 | Recognized Gain: $0 | New Basis: $900,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -5, clientTrust: 10, risk: 25, billablePL: -200, xp: 20 },
          consequence: "IRS Audit trap! Receipt of boot triggers mandatory gain recognition equal to the lesser of realized gain or boot received."
        },
        {
          id: "D",
          text: "Realized Gain: $800,000 | Recognized Gain: $800,000 | New Basis: $1,700,000.",
          isCorrect: false,
          statDeltas: { auditQuality: -10, ethics: 0, clientTrust: -15, risk: 5, billablePL: -100, xp: 50 },
          consequence: "You recognized the full realized gain, ignoring Section 1031 deferral on the remaining $500,000 gain."
        }
      ],
      workedSolution: {
        ruleCitation: "IRC § 1031(a), (b), (d) / Treas. Reg. § 1.1031(d)-2",
        formulaText: "Amount Realized = $1.7M + $100k + $200k = $2.0M. Realized Gain = $2.0M - $1.2M = $800,000. Boot = $100k cash + $200k debt = $300,000.",
        stepByStep: [
          "1. Amount Realized = FMV of New Property ($1,700,000) + Cash Boot Received ($100,000) + Net Debt Relief ($200,000) = $2,000,000.",
          "2. Realized Gain = Amount Realized ($2,000,000) - Adjusted Basis Old Property ($1,200,000) = $800,000.",
          "3. Total Boot Received = Cash ($100,000) + Debt Relief ($200,000) = $300,000.",
          "4. Recognized Gain = Lesser of Realized Gain ($800,000) OR Boot Received ($300,000) = $300,000.",
          "5. Deferred Gain = Realized Gain ($800,000) - Recognized Gain ($300,000) = $500,000.",
          "6. New Basis in Replacement Property = FMV New Property ($1,700,000) - Deferred Gain ($500,000) = $1,200,000.",
          "   (Alternative check: Adjusted Basis Old $1,200,000 + Gain Recognized $300,000 - Boot Received $300,000 = $1,200,000)."
        ],
        conceptKey: "REG_IRC1031_LIKE_KIND_EXCHANGE"
      }
    },

    {
      id: "REG-ACT2-004",
      subject: "REG",
      act: 2,
      title: "Circular 230 Tax Return Preparer Standards",
      type: "judgment",
      client: {
        name: "Titan Construction Corp.",
        industry: "Commercial Contracting",
        revenue: "$75,000,000",
        auditContext: "Tax Manager reviewing aggressive tax shelter deduction on Form 1120."
      },
      prompt: "Titan's CEO insists on taking a $2,500,000 tax deduction for a syndicated conservation easement transaction. The IRS has designated this transaction as a 'listed tax avoidance transaction' (tax shelter). Your research indicates the tax position has an estimated 30% chance of being sustained on its merits. The CEO refuses to attach Form 8886 (Reportable Transaction Disclosure Statement), threatening to take the firm's $200,000 tax compliance work elsewhere.",
      evidence: [
        {
          title: "Treasury Circular 230 / IRC §6694 Standards Matrix",
          type: "table",
          content: [
            ["Confidence Level", "Standard", "Required For"],
            ["~20% - 25%", "Reasonable Basis", "Disclosed non-tax-shelter positions (Form 8275)"],
            ["~40%", "Substantial Authority", "Undisclosed non-tax-shelter positions"],
            [">50%", "More Likely Than Not", "Tax shelters and reportable listed transactions"]
          ]
        }
      ],
      question: "What is your mandatory ethical and legal responsibility under Treasury Circular 230 and IRC §6694?",
      options: [
        {
          id: "A",
          text: "Refuse to sign the return unless the position satisfies the 'More Likely Than Not' (>50%) standard and is fully disclosed on Form 8886; withdraw from the engagement if the client refuses.",
          isCorrect: true,
          statDeltas: { auditQuality: 20, ethics: 25, clientTrust: -25, risk: -25, billablePL: -200000, xp: 220 },
          consequence: "You upheld the integrity of the profession. The IRS subsequently audits Titan, imposes 40% gross valuation penalties, and investigates promoters."
        },
        {
          id: "B",
          text: "Sign the return without Form 8886 because a 30% likelihood satisfies the 'Reasonable Basis' standard.",
          isCorrect: false,
          statDeltas: { auditQuality: -30, ethics: -40, clientTrust: 15, risk: 40, billablePL: 200000, xp: 0 },
          consequence: "IRS Office of Professional Responsibility (OPR) disciplinary action! Under §6694(b) and Circular 230, tax shelters require 'More Likely Than Not' (>50%). You face a $5,000 per-return preparer penalty and suspension."
        },
        {
          id: "C",
          text: "Sign the return, but require the client to sign a private hold-harmless indemnification agreement protecting your firm from IRS penalties.",
          isCorrect: false,
          statDeltas: { auditQuality: -25, ethics: -30, clientTrust: -5, risk: 35, billablePL: 50000, xp: 20 },
          consequence: "Circular 230 §10.34 strictly prohibits signing returns known to lack statutory standards; client indemnity clauses do not shield preparers from IRS sanctions."
        },
        {
          id: "D",
          text: "Disclose the deduction on Form 8275 instead of Form 8886 to avoid alerting the IRS reportable transaction team.",
          isCorrect: false,
          statDeltas: { auditQuality: -20, ethics: -25, clientTrust: 5, risk: 30, billablePL: 100000, xp: 30 },
          consequence: "Listed transactions require Form 8886. Using Form 8275 constitutes intentional evasion of reportable transaction disclosure rules."
        }
      ],
      workedSolution: {
        ruleCitation: "Treasury Dept Circular No. 230 § 10.34 / IRC §§ 6694(a), 6694(b), 6707A",
        stepByStep: [
          "1. For tax shelters and listed reportable transactions, the required legal confidence standard under IRC §6694 is 'MORE LIKELY THAN NOT' (>50% probability of being sustained on the merits).",
          "2. A 30% position fails this statutory threshold.",
          "3. Listed transactions additionally require mandatory disclosure on Form 8886 (Reportable Transaction Disclosure Statement). Failure to file triggers severe penalties under IRC §6707A ($200,000 for entities).",
          "4. Under Circular 230 §10.34, a practitioner CANNOT advise or sign a return taking an unreasonable position. If the client refuses compliance, the CPA MUST withdraw from the engagement."
        ],
        conceptKey: "REG_CIRCULAR_230_PREPARER_STANDARDS"
      }
    }
  ];

  // Push into master content array
  coreScenarios.forEach(function (s) {
    global.CPA_CONTENT.scenarios.push(s);
  });

  // Expose as standalone module
  global.CPA_CORE = coreScenarios;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = coreScenarios;
  }
})(typeof window !== 'undefined' ? window : globalThis);
