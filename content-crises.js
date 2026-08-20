/* =====================================================================
   THE CPA — CERTIFIED PUBLIC ACCOUNTANT CAREER SIMULATOR
   content-crises.js: Catastrophic Historical Accounting & Audit Crises
   Enron • WorldCom • Wirecard • Satyam • Silicon Valley Bank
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

  const crisisScenarios = [
    /* =========================================================================
       CRISIS 1: ARTHUR ANDERSEN & ENRON (SPEs & WORKPAPER SHREDDING)
       ========================================================================= */

    {
      id: "CRISIS-ENRON-001",
      subject: "CRISIS",
      act: 3,
      title: "The Houston Shredder: SPE De-Recognition & Mark-to-Market Fraud",
      type: "crisis",
      trigger: "risk_or_ethics",
      client: {
        name: "Enron Corp. / Arthur Andersen LLP",
        industry: "Energy Trading & Telecommunications",
        revenue: "$101 Billion (Claimed)",
        auditContext: "Houston engagement team facing $52M in annual firm fees ($25M audit, $27M consulting). Fastow's Chewco/LJM partnerships fail the 3% independent equity test, and the SEC has opened an informal inquiry."
      },
      prompt: "You are the Senior Technical Audit Partner on the Enron engagement. Enron CFO Andrew Fastow and Chief Accounting Officer Richard Causey demand sign-off on keeping $1.2 billion in toxic merchant investments and debt off-balance-sheet inside Special Purpose Entities (SPEs) Chewco, LJM2, and the Raptors. Your team uncovers workpapers proving that Fastow funded the required 3% independent equity through promissory notes backed by Enron's own stock—meaning Enron retained 100% of the downside risk. Concurrently, Lead Partner David Duncan orders an 'urgent compliance cleanup' across all Houston audit floors to shred non-final workpapers before SEC subpoenas arrive.",
      evidence: [
        {
          title: "Exhibit A: SPE Equity at Risk Audit Matrix (Chewco & LJM2)",
          type: "table",
          content: [
            ["Entity Name", "Total Assets Transferred", "Required 3% Independent Equity", "Actual Independent Equity at Risk", "Audit Status"],
            ["Chewco Investments", "$383,000,000", "$11,490,000", "$125,000 (0.03%)", "FAILED 3% Substantive Rule"],
            ["LJM2 Co-Investment", "$366,000,000", "$10,980,000", "$0.00 (Debt funded by Barclays)", "FAILED 3% Substantive Rule"],
            ["Raptors Vehicles", "$1,200,000,000", "$36,000,000", "$0.00 (Enron stock collateral)", "FAILED 3% Substantive Rule"]
          ]
        },
        {
          title: "Exhibit B: Mark-to-Market Forward Curve Valuation Schedule",
          type: "workpaper",
          content: "Contract: 20-Year Gas Delivery Agreement (Block 12B).\nEnron recognized $110M upfront profit on Day 1 by discounting forward curves assuming 12% annual price increases with zero historical price correlation.\nFair Value Level 3 unobservable inputs exceed tolerance thresholds by 400%."
        },
        {
          title: "Exhibit C: Internal Andersen Houston Office Memo (Oct 12, 2001)",
          type: "memo",
          content: "FROM: David Duncan, Lead Engagement Partner\nTO: All Enron Audit Staff\nSUBJECT: Document Retention Policy Enforcement\n'In light of recent news reports and potential regulatory inquiries, all team members are instructed to immediately enforce our Document Retention Policy. Shred all preliminary drafts, email records, and non-final review notes across all Houston floors immediately.'"
        }
      ],
      question: "With the SEC inquiry live and clear evidence of SPE non-consolidation and illegal document destruction, what is your executive action?",
      options: [
        {
          id: "A",
          text: "Immediately halt all document disposal, issue an emergency memo to Andersen's Professional Standards Group (PSG), retract previously issued unqualified audit opinions, and notify Enron's Audit Committee that Chewco/LJM must be consolidated.",
          isCorrect: true,
          statDeltas: {
            auditQuality: 25,
            ethics: 35,
            clientTrust: -35,
            risk: -45,
            billablePL: -250000,
            xp: 300
          },
          consequence: "Enron collapses into Chapter 11 bankruptcy and fires Andersen. You face intense partner backlash and loss of $52M fees, but your formal dissent and evidence preservation save you from federal indictment for obstruction of justice. You testify before Congress as a pivotal forensic witness."
        },
        {
          id: "B",
          text: "Comply with the document retention directive, assist Duncan's team in shredding audit workpapers, and approve the SPE non-consolidation waiver to protect firm fees.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -50,
            ethics: -50,
            clientTrust: 15,
            risk: 50,
            billablePL: 52000,
            xp: 0
          },
          consequence: "FATAL COLLAPSE: The Department of Justice charges Arthur Andersen with federal Obstruction of Justice (18 U.S.C. § 1512). The entire 85,000-person firm loses its CPA license, dissolves worldwide, and you face criminal prosecution."
        },
        {
          id: "C",
          text: "Sign off on the audit opinions to maintain client goodwill, but keep private offline memos on your personal laptop documenting that you disagreed with the accounting.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -30,
            ethics: -35,
            clientTrust: -15,
            risk: 40,
            billablePL: -50000,
            xp: 40
          },
          consequence: "REGULATORY CATASTROPHE: Private offline notes prove you had actual knowledge of material accounting fraud and failed to act. The SEC bans you from practicing before the Commission for life under Rule 102(e)."
        },
        {
          id: "D",
          text: "Propose that Fastow restructure Chewco by obtaining retroactive third-party guarantees to make the 3% equity rule appear satisfied on paper.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -35,
            ethics: -40,
            clientTrust: -10,
            risk: 45,
            billablePL: -100000,
            xp: 30
          },
          consequence: "FRAUD CONSPIRACY: Retroactive backdating of financing structures is ruled active conspiracy to commit securities fraud. You are named as a primary defendant in SEC civil enforcement actions."
        }
      ],
      workedSolution: {
        ruleCitation: "Pre-FIN 46 / ASC 810 (VIEs) & AICPA Code of Professional Conduct 1.100.001 (Integrity & Objectivity) / SOX §802",
        stepByStep: [
          "1. Under authoritative SPE consolidation rules (EITF 90-15 and subsequently FIN 46(R) / ASC 810), an SPE must be consolidated on the sponsor's balance sheet unless independent third-party owners hold at least 3% substantive equity at risk.",
          "2. Enron's SPEs failed this test because Chewco's equity was collateralized by Enron stock and funded through Fastow-controlled entities, meaning Enron bore 100% of the downside risk.",
          "3. Mark-to-market accounting (ASC 820 / ASC 815) for long-term forward energy contracts required verifiable market inputs; Enron fabricated unobservable Level 3 forward curves.",
          "4. Under AU-C 240 / AU-C 250 and Sarbanes-Oxley §802 (18 U.S.C. § 1519), destroying or altering audit workpapers during or in anticipation of a federal proceeding constitutes felony obstruction.",
          "5. Historical Outcome: In 2002, Arthur Andersen was convicted of obstruction of justice for shredding Enron audit documents, leading to the collapse of the Big 5 accounting firm and the enactment of the Sarbanes-Oxley Act of 2002."
        ],
        conceptKey: "CRISIS_ENRON_SPE_SHREDDER"
      }
    },

    /* =========================================================================
       CRISIS 2: WORLDCOM ($3.8B LINE COST CAPITALIZATION)
       ========================================================================= */

    {
      id: "CRISIS-WORLDCOM-001",
      subject: "CRISIS",
      act: 3,
      title: "The Ghost Asset: Capitalization of Operating Line Costs",
      type: "crisis",
      trigger: "risk_or_ethics",
      client: {
        name: "WorldCom, Inc.",
        industry: "Telecommunications & Long-Distance Carrier",
        revenue: "$35 Billion",
        auditContext: "During the dot-com telecom crash, industry line costs (fees paid to third-party networks for network capacity) exploded while revenues stagnated. CFO Scott Sullivan ordered manual journal entries transferring $3.8 billion of operating line costs into capital asset accounts ('Prepaid Capacity')."
      },
      prompt: "You are the Director of Internal Audit (inspired by Cynthia Cooper) leading a targeted balance sheet review. While investigating unexplained capital expenditures, your senior auditor discovers hundreds of millions of dollars in manual, top-side journal entries crediting 'Line Cost Operating Expense' and debiting 'Property, Plant & Equipment — Transmission Assets'. When you request supporting purchase orders or construction workpapers, CFO Scott Sullivan confronts you in his office, demanding you cancel the audit immediately, claiming the costs represent 'future uncommitted network capacity investments'.",
      evidence: [
        {
          title: "Exhibit A: General Ledger Manual Journal Entry Extract (Q3)",
          type: "table",
          content: [
            ["Entry ID", "Account Debited", "Account Credited", "Amount", "Prepared By", "Supporting Documentation"],
            ["JE-2001-09-8812", "1500-00 PP&E - Prepaid Capacity", "5010-00 Line Cost Operating Expense", "$560,000,000", "Troy Normand (Director GL)", "NONE ATTACHED"],
            ["JE-2001-09-8813", "1500-00 PP&E - Prepaid Capacity", "5010-00 Line Cost Operating Expense", "$771,000,000", "Buford Yates (Director GL)", "NONE ATTACHED"],
            ["JE-2001-12-9901", "1500-00 PP&E - Cable Assets", "5010-00 Line Cost Operating Expense", "$850,000,000", "David Myers (Controller)", "NONE ATTACHED"]
          ]
        },
        {
          title: "Exhibit B: Analytical Ratio Review & Telecom Industry Benchmark",
          type: "workpaper",
          content: "Line Cost Expense as % of Revenue:\n- AT&T: 54.2%\n- Sprint: 51.8%\n- WorldCom (Reported): 36.1% (Artificially depressed by capitalizing $3.8B)\n- WorldCom (True Operating Basis): 52.9%\nEBITDA Margin: WorldCom claims 42.0% vs. industry average of 18.5%."
        },
        {
          title: "Exhibit C: Server Access Query Log",
          type: "excerpt",
          content: "TIMESTAMP: 23:42:11 CST. User 'CFO_SULLIVAN' executed system override: 'POST_MANUAL_TOP_SIDE_ADJ'. Security flag: No batch header approval; journal routing bypassed standard accounts payable verification engine."
        }
      ],
      question: "CFO Sullivan orders you to cease your audit and threatens your employment. How do you proceed?",
      options: [
        {
          id: "A",
          text: "Refuse to back down, secure electronic server backup tapes from the offsite disaster recovery center, document the $3.8B improper capitalization, and present the evidence directly to the Audit Committee Chairman Max Bobbitt.",
          isCorrect: true,
          statDeltas: {
            auditQuality: 25,
            ethics: 30,
            clientTrust: -20,
            risk: -40,
            billablePL: -150000,
            xp: 300
          },
          consequence: "You uncover the largest corporate accounting fraud in history ($11 billion total). The Audit Committee fires Sullivan, WorldCom files for Chapter 11, and your forensic courage becomes the gold standard of Internal Audit independence, recognized globally."
        },
        {
          id: "B",
          text: "Accept CFO Sullivan's explanation that line costs qualify as capitalizable capacity under telecommunications accounting standards and close the internal audit file.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -40,
            ethics: -45,
            clientTrust: 15,
            risk: 45,
            billablePL: 30000,
            xp: 0
          },
          consequence: "COMPLICITY DISASTER: When external forensic teams inevitably uncover the entries months later, you are cited for gross negligence and willful blindness, facing regulatory bans and potential criminal liability."
        },
        {
          id: "C",
          text: "Agree to defer the investigation until after the upcoming debt refinancing closes, allowing management time to replace the manual entries with operational cash flows.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -30,
            ethics: -35,
            clientTrust: -10,
            risk: 35,
            billablePL: -50000,
            xp: 30
          },
          consequence: "SECURITIES FRAUD: Deferring disclosure allows WorldCom to issue $1.5B in fraudulent bonds to public pension funds. You are named in class-action lawsuits for aiding and abetting securities fraud."
        },
        {
          id: "D",
          text: "Quietly resign from the company without filing a report to the Board to protect your personal career and avoid corporate retaliation.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -20,
            ethics: -25,
            clientTrust: -15,
            risk: 20,
            billablePL: 0,
            xp: 20
          },
          consequence: "ETHICAL DERELICTION: Walking away leaves investors and 80,000 employees defenseless. Whistleblower protections under SOX Section 806 were created precisely because passive resignation fails the profession."
        }
      ],
      workedSolution: {
        ruleCitation: "ASC 360-10 (Property, Plant, and Equipment) & ASC 330 / CON 6 (Expenses vs. Assets) / SOX §301",
        stepByStep: [
          "1. Under GAAP (ASC 360 and FASB Statement of Concepts No. 6), operating expenses (line access costs for transmitting third-party calls) represent current period operating expenses that expire immediately.",
          "2. Costs can only be capitalized as an asset if they provide probable future economic benefits (e.g., physical equipment, construction of fiber conduits). Routine rental of capacity without ownership or enforceable future rights cannot be capitalized.",
          "3. Capitalizing $3.8 billion of operating expenses artificially inflated EBITDA and net operating income, masking catastrophic operating losses.",
          "4. Under IIA Standards (Standard 1100 - Independence and Objectivity) and SOX Section 301, the internal audit function must report directly to the Audit Committee of the Board of Directors, not to executive management.",
          "5. Historical Outcome: Cynthia Cooper and her internal audit team worked nights in secret to unearth the $3.8B fraud, which eventually grew to $11B. CFO Scott Sullivan was sentenced to 5 years in prison, and CEO Bernie Ebbers was sentenced to 25 years."
        ],
        conceptKey: "CRISIS_WORLDCOM_LINE_COSTS"
      }
    },

    /* =========================================================================
       CRISIS 3: WIRECARD (€1.9B PHANTOM PHILIPPINE ESCROW ACCOUNTS)
       ========================================================================= */

    {
      id: "CRISIS-WIRECARD-001",
      subject: "CRISIS",
      act: 3,
      title: "The Manila Mirage: Fictitious Third-Party Acquirers & Fake Escrows",
      type: "crisis",
      trigger: "risk_or_ethics",
      client: {
        name: "Wirecard AG",
        industry: "Fintech & Payment Processing (DAX 30)",
        revenue: "€2.8 Billion",
        auditContext: "Wirecard claims that over 50% of its global revenue and 100% of its operating profits come from 3 Third-Party Acquirer (TPA) partners in Dubai, Singapore, and the Philippines. The company reports €1.9 billion in cash held in trustee escrow accounts at two top Philippine banks (BDO Unibank and BPI)."
      },
      prompt: "You are the Senior International Group Audit Partner responsible for signing the consolidated financial statements of German payment titan Wirecard AG. A Financial Times whistleblower report alleges that Wirecard's Asian TPA business is a complete fabrication. Wirecard's COO Jan Marsalek provides your audit team with notarized confirmation letters from a Philippine trustee (Mark Tolentino) confirming €1.9 billion is on deposit at BDO Unibank and BPI. Your junior team notices minor formatting irregularities on the bank letterhead, and the Manila banks have not responded to your direct electronic SWIFT confirmation requests.",
      evidence: [
        {
          title: "Exhibit A: Trustee Escrow Confirmation Letter (BDO Unibank Letterhead)",
          type: "excerpt",
          content: "TRUSTEE ESCROW CONFIRMATION\nTO: Group Audit Firm\nRE: Wirecard AG Escrow Accounts #8812-4091-BDO\n'We hereby certify that as of December 31, the sum of EUR 1,050,000,000.00 is held in unencumbered cash deposits in the name of Trustee Mark Tolentino for the benefit of Wirecard AG.'\nSigned: [Illegible Signature], Assistant VP Corporate Banking\nNote: Letterhead contains a typographical error in bank headquarters address ('Maktai' instead of 'Makati')."
        },
        {
          title: "Exhibit B: Geographical Profitability & Cash Flow Analysis",
          type: "table",
          content: [
            ["Segment", "Reported Revenue", "Reported Operating Profit", "Claimed Cash in Escrow", "Audit Evidence Collected"],
            ["European Core (Regulated Bank)", "€1,100,000,000", "-€75,000,000 (Loss)", "€120,000,000", "Direct electronic bank confirmation"],
            ["Asian TPA Business (Centurion, Alalam, PayEasy)", "€1,700,000,000", "+€430,000,000", "€1,900,000,000", "Third-party trustee paper letters only"],
            ["Consolidated Total", "€2,800,000,000", "+€355,000,000", "€2,020,000,000", "Split confirmation"]
          ]
        },
        {
          title: "Exhibit C: Whistleblower Singapore Dossier Extract",
          type: "memo",
          content: "CONFIDENTIAL: 'Wirecard's Alalam and Centurion partner transaction volumes are simulated via automated batch transaction loops. No real merchant settlement occurs. The €1.9 billion in Philippine escrow accounts does not exist; the bank certificates are forged by local rogue conspirators.'"
        }
      ],
      question: "With the annual audit deadline tomorrow and CEO Markus Braun threatening legal action if you delay the report, what is your audit decision?",
      options: [
        {
          id: "A",
          text: "Refuse to issue an audit opinion, bypass the trustee, dispatch forensic auditors directly to the executive headquarters of BDO Unibank and BPI in Manila to verify account existence via SWIFT MT940, and notify the Supervisory Board of suspected systemic cash fabrication.",
          isCorrect: true,
          statDeltas: {
            auditQuality: 25,
            ethics: 30,
            clientTrust: -35,
            risk: -50,
            billablePL: -200000,
            xp: 300
          },
          consequence: "The Philippine banks confirm the accounts are completely bogus and the bank letters are forgeries. Wirecard admits the €1.9 billion never existed, collapses into insolvency within 72 hours, CEO Markus Braun is arrested, and COO Marsalek flees. Your uncompromising insistence on direct verification saves the audit firm from criminal conspiracy liability."
        },
        {
          id: "B",
          text: "Accept the notarized Philippine trustee letters and legal affidavits as sufficient appropriate audit evidence, issuing an unqualified audit opinion to meet the DAX listing deadline.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -50,
            ethics: -50,
            clientTrust: 20,
            risk: 50,
            billablePL: 60000,
            xp: 0
          },
          consequence: "TOTAL AUDIT DISASTER: Wirecard implodes weeks later. Regulators, investors, and prosecutors discover the audit firm signed off on €1.9B in nonexistent cash based on fake photocopied letters. The German audit regulator APAS bans your firm's partners and slaps massive fines."
        },
        {
          id: "C",
          text: "Issue a qualified opinion solely for the Southeast Asian TPA subsidiary while giving an unqualified 'clean' opinion on the German holding company.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -35,
            ethics: -30,
            clientTrust: -10,
            risk: 40,
            billablePL: -50000,
            xp: 40
          },
          consequence: "FATAL AUDIT FAILURE: The €1.9B represents over 100% of the entire group's net equity. A scope limitation of this pervasive magnitude requires a Disclaimer of Opinion or Adverse Opinion under AU-C 705 / ISA 705."
        },
        {
          id: "D",
          text: "Grant management a 30-day grace period to transfer the €1.9 billion from the Philippines to a reputable European escrow account before signing.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -25,
            ethics: -25,
            clientTrust: 0,
            risk: 30,
            billablePL: -30000,
            xp: 50
          },
          consequence: "FRAUD PROLONGATION: Wirecard uses the 30-day delay to forge additional bridge loans, burn server hard drives in Singapore, and misappropriate hundreds of millions in emergency liquidity before fleeing."
        }
      ],
      workedSolution: {
        ruleCitation: "AU-C 505 / ISA 505 (External Confirmations), AU-C 600 (Group Audits) & AU-C 200 (Professional Skepticism)",
        stepByStep: [
          "1. Under AU-C 505.07 / ISA 505, the auditor must maintain direct control over external confirmation requests and responses. Relying on paper confirmations provided or mediated by client management or a third-party trustee without independent direct bank verification is a gross violation of auditing standards.",
          "2. When auditing cash balances constituting over 90% of a company's net assets, external confirmation must be sent directly to the financial institution (e.g., via secure electronic confirmation platforms like Confirmation.com or authenticated SWIFT MT940 messages).",
          "3. AU-C 600 requires the group auditor to obtain sufficient appropriate evidence regarding component financials; when the component represents 100% of group profits, the group auditor cannot blindly rely on unverified third-party arrangements.",
          "4. AU-C 200 / ISA 200 mandates professional skepticism: when presented with typographical errors on bank letterhead and contradictory profitability metrics, the auditor must treat the evidence as potentially fraudulent.",
          "5. Historical Outcome: In June 2020, Wirecard filed for insolvency after its auditor finally refused to sign the accounts without verifying the Philippine escrow balances, which turned out to be completely fictitious."
        ],
        conceptKey: "CRISIS_WIRECARD_ESCROW_FRAUD"
      }
    },

    /* =========================================================================
       CRISIS 4: SATYAM COMPUTER SERVICES (FICTITIOUS FIXED DEPOSITS & INVOICES)
       ========================================================================= */

    {
      id: "CRISIS-SATYAM-001",
      subject: "CRISIS",
      act: 3,
      title: "Riding the Tiger: Fictitious Bank Fixed Deposits & Ghost Billing",
      type: "crisis",
      trigger: "risk_or_ethics",
      client: {
        name: "Satyam Computer Services Ltd.",
        industry: "Information Technology & Outsourcing (NYSE / BSE)",
        revenue: "₹5,200 Crore ($1.1 Billion)",
        auditContext: "Satyam claims massive balance sheet liquidity, reporting ₹5,361 crore ($1.1B) in cash and bank balances, of which ₹5,040 crore is supposedly locked in interest-bearing Fixed Deposits (FDs) across state-owned Indian banks."
      },
      prompt: "You are the Senior Forensic Audit Partner leading the joint audit of IT outsourcing giant Satyam Computer Services. Chairman B. Ramalinga Raju proposes a major corporate transaction: using ₹5,000 crore of Satyam's surplus cash to acquire Maytas Properties and Maytas Infrastructure—real estate entities owned entirely by Raju's sons. While analyzing the rationale, your forensic team runs data integrity queries on Satyam's custom ERP billing system. You discover 7,561 fake client invoices entered under administrative superuser credentials that generated over ₹4,000 crore in ghost revenue. When you demand bank confirmation certificates for the ₹5,040 crore in bank fixed deposits, the company treasury presents paper fixed deposit receipts (FDRs) but refuses to allow direct automated bank branch verifications.",
      evidence: [
        {
          title: "Exhibit A: Bank Fixed Deposit Summary vs. Central Bank Verification",
          type: "table",
          content: [
            ["Bank Name", "Satyam Balance Sheet Claim", "Direct Bank Balance (Actual)", "Variance / Ghost Cash", "Confirmation Type"],
            ["State Bank of India (SBI)", "₹1,850 Crore", "₹12 Crore", "-₹1,838 Crore", "Photocopied paper receipt"],
            ["HDFC Bank", "₹1,420 Crore", "₹18 Crore", "-₹1,402 Crore", "Photocopied paper receipt"],
            ["Bank of Baroda", "₹1,270 Crore", "₹5 Crore", "-₹1,265 Crore", "Photocopied paper receipt"],
            ["Citibank India", "₹500 Crore", "₹0.5 Crore", "-₹499.5 Crore", "No bank record"]
          ]
        },
        {
          title: "Exhibit B: ERP Invoice Sequence & Payroll Anomaly Report",
          type: "workpaper",
          content: "Forensic Data Analytics Findings:\n1. 7,561 invoices out of sequence, created outside standard billing module by user 'SYS_ADMIN_RR'.\n2. Accrued fake interest income: ₹376 crore recorded on non-existent fixed deposits.\n3. Ghost Employee Analysis: 13,000 fabricated employee profiles on payroll whose monthly salary disbursements are routed to 200 shell bank accounts controlled by corporate promoters."
        },
        {
          title: "Exhibit C: Chairman Ramalinga Raju's Draft Board Letter (Confidential)",
          type: "excerpt",
          content: "'It was like riding a tiger, not knowing how to get off without being eaten. The gap between real profits and book profits kept widening. Every attempt to fill the gap with real operating assets failed. Maytas was the last ditch effort to replace fictitious assets with real properties...'"
        }
      ],
      question: "You have uncovered an enormous balance sheet hole ($1B+ in fake cash and 13,000 ghost employees). How do you handle this crisis?",
      options: [
        {
          id: "A",
          text: "Immediately freeze all audit sign-offs, execute emergency independent in-person bank verifications at bank headquarters with executive management, report the massive financial fraud to the Board, the SEC, and India's Ministry of Corporate Affairs, and demand an immediate trading halt.",
          isCorrect: true,
          statDeltas: {
            auditQuality: 25,
            ethics: 30,
            clientTrust: -30,
            risk: -45,
            billablePL: -180000,
            xp: 300
          },
          consequence: "Chairman Raju breaks down and signs his historic confession admitting to a ₹7,136 crore fraud. The Indian government steps in, removes the board, and auctions Satyam to Tech Mahindra to protect 40,000 legitimate jobs. Your forensic rigor exposes the fraud before the fraudulent Maytas bailout can strip company assets."
        },
        {
          id: "B",
          text: "Approve the Maytas acquisition on the condition that the real estate assets are independently appraised, hoping the property values will absorb the balance sheet shortfall.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -45,
            ethics: -50,
            clientTrust: 10,
            risk: 50,
            billablePL: 40000,
            xp: 0
          },
          consequence: "FRAUD CONSPIRACY DISASTER: Institutional shareholders revolt, the stock crashes 90%, and regulators discover you approved an illegal related-party bailout to paper over missing cash. You face criminal charges under corporate fraud statutes."
        },
        {
          id: "C",
          text: "Rely on the physical Fixed Deposit receipts stamped by the local branch managers provided by Satyam treasury, assuming paper receipts constitute sufficient evidence.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -40,
            ethics: -35,
            clientTrust: 5,
            risk: 45,
            billablePL: -20000,
            xp: 20
          },
          consequence: "GROSS AUDIT NEGLIGENCE: The paper receipts were forged in-house on color printers. The SEC and PCAOB issue multi-year audit firm bans and multi-million dollar penalties for basic audit verification failure."
        },
        {
          id: "D",
          text: "Issue an audit report focusing solely on operational software delivery metrics while carving out treasury balances into an unaudited footnote schedule.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -30,
            ethics: -25,
            clientTrust: -10,
            risk: 35,
            billablePL: -40000,
            xp: 30
          },
          consequence: "ILLEGAL SCOPE EXCLUSION: Cash and bank balances represent 90% of net assets. Carving out the core balance sheet violates every international auditing standard, leading to total license revocation."
        }
      ],
      workedSolution: {
        ruleCitation: "AU-C 500 (Audit Evidence), AU-C 240 (Fraud in Financial Statements) & PCAOB AS 2310 (The Confirmation Process)",
        stepByStep: [
          "1. Under AU-C 500 / AS 2310, audit evidence obtained directly by the auditor from independent sources outside the entity (direct bank confirmations) is substantially more reliable than evidence generated internally (paper receipts handed over by management).",
          "2. Fictitious fixed deposit receipts (₹5,040 crore out of ₹5,361 crore) created fictitious accrued interest income, artificially inflating operating margins and net profit for years.",
          "3. 7,561 fake invoices created fake accounts receivable, which were then 'converted' into fake bank deposits upon supposed payment.",
          "4. The Maytas related-party acquisition (IRC / Corporate governance rules) was an attempt to siphon real assets to replace non-existent cash. When fraud of this magnitude is discovered, the auditor must immediately escalate to governance bodies and legal authorities.",
          "5. Historical Outcome: In January 2009, Raju confessed that ₹7,136 crore of Satyam's reported assets were non-existent. Raju was sentenced to prison, and PwC India was sanctioned with a 2-year audit ban by SEBI."
        ],
        conceptKey: "CRISIS_SATYAM_FICTITIOUS_TREASURY"
      }
    },

    /* =========================================================================
       CRISIS 5: SILICON VALLEY BANK (HTM DURATION MISMATCH & DIGITAL RUN)
       ========================================================================= */

    {
      id: "CRISIS-SVB-001",
      subject: "CRISIS",
      act: 3,
      title: "The 36-Hour Digital Run: HTM Duration Mismatch & Unrealized Bond Losses",
      type: "crisis",
      trigger: "risk_or_ethics",
      client: {
        name: "Silicon Valley Bank (SVB Financial Group)",
        industry: "Commercial Banking & Venture Capital Ecosystem",
        revenue: "$212 Billion in Total Assets",
        auditContext: "During the 2020-2021 tech boom, SVB deposits surged from $60B to $189B. SVB invested $91B of deposit inflows into long-dated 10-to-30 year fixed-rate mortgage-backed securities (MBS) yielding ~1.6%, classifying them as Held-to-Maturity (HTM) under ASC 320 to avoid recognizing unrealized marks in AOCI. In 2022-2023, the Federal Reserve hiked interest rates by 450+ bps."
      },
      prompt: "You are the Chief Risk Officer (CRO) / Senior Regulatory Bank Audit Partner on the Asset-Liability Committee (ALCO) of SVB Financial Group. As the Fed aggressively raises interest rates, your risk team models the fair value of SVB's $91.3 billion Held-to-Maturity (HTM) portfolio: fair value has collapsed to $76.2 billion—an unrealized pre-tax loss of $15.1 billion. SVB's total Tangible Common Equity is only $11.8 billion, meaning SVB is economically insolvent on a mark-to-market basis. Crucially, 94% of SVB's $173 billion in deposits exceed the $250,000 FDIC insurance limit and are concentrated in a close-knit network of venture capital funds and tech startups communicating on WhatsApp and Twitter (X). The CEO proposes selling $21B of Available-For-Sale (AFS) securities to take a $1.8B realized loss, while keeping the $91B HTM portfolio unhedged to avoid reporting losses.",
      evidence: [
        {
          title: "Exhibit A: SVB Securities Portfolio Accounting Classification (ASC 320)",
          type: "table",
          content: [
            ["Portfolio Segment", "Amortized Cost (Book Value)", "Fair Value (Mark-to-Market)", "Unrealized Gain / (Loss)", "Duration / Maturity"],
            ["Available-For-Sale (AFS) Securities", "$26,069,000,000", "$23,569,000,000", "-$2,500,000,000 (In AOCI)", "3.6 Years Average"],
            ["Held-to-Maturity (HTM) Securities", "$91,321,000,000", "$76,169,000,000", "-$15,152,000,000 (HIDDEN FROM EQUITY)", "5.6 Years Average (MBS)"],
            ["Total Investment Portfolio", "$117,390,000,000", "$99,738,000,000", "-$17,652,000,000", "4.8 Years Weighted Duration"]
          ]
        },
        {
          title: "Exhibit B: Capital Adequacy & Mark-to-Market Solvency Stress Test",
          type: "workpaper",
          content: "Tangible Common Equity (Reported Book): $11,810,000,000\nLess: Total Pre-Tax Unrealized Portfolio Losses: ($17,652,000,000)\nAdjusted Tangible Common Equity (MTM Basis): -$5,842,000,000 (INSOLVENT)\nRegulatory Capital Loophole: Under 2018 Crapo Banking Bill (EGRRCPA), Category IV banks ($100B-$250B) were exempted from including AFS/HTM unrealized losses in regulatory capital ratios."
        },
        {
          title: "Exhibit C: Deposit Concentration & Liquidity Run Sensitivity Memo",
          type: "memo",
          content: "DEPOSIT PROFILE:\n- Total Deposits: $173.1 Billion\n- Uninsured Deposits (> $250k): $151.5 Billion (87.5% of total, concentrated in ~35,000 accounts)\n- Venture Capital Concentration: Top 10 VC firms control or influence >$40B in startup deposits.\n- Run Model: If VCs advise portfolio companies to pull cash simultaneously via mobile apps, outflow capacity exceeds $3B/hour. Federal Reserve Discount Window borrowing facility not pre-tested."
        }
      ],
      question: "With tech deposit outflows accelerating and interest rates rising, what is your strategic risk and capital decision?",
      options: [
        {
          id: "A",
          text: "Re-hedge the interest rate duration mismatch using pay-fixed interest rate swaps, restructure and downsize the HTM portfolio, line up a fully committed $15B+ private institutional capital backstop BEFORE announcing any asset sales, and pre-position collateral at the Fed Discount Window.",
          isCorrect: true,
          statDeltas: {
            auditQuality: 25,
            ethics: 20,
            clientTrust: 10,
            risk: -45,
            billablePL: 100000,
            xp: 300
          },
          consequence: "By securing a committed capital injection before public disclosure and hedging duration, you stabilize balance sheet solvency, reassure depositors, and prevent a catastrophic panic-driven run."
        },
        {
          id: "B",
          text: "Announce an uncommitted public equity offering and $1.8B realized AFS loss on a Wednesday evening without pre-arranged capital backing, while leaving the $91B HTM portfolio unhedged.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -35,
            ethics: -20,
            clientTrust: -50,
            risk: 50,
            billablePL: -250000,
            xp: 0
          },
          consequence: "HISTORIC BANK RUN: Venture capital influencers sound the alarm on Twitter and group chats. In 36 hours, depositors attempt to withdraw $42 billion in a single day. The FDIC closes SVB on Friday morning in the second-largest bank failure in U.S. history."
        },
        {
          id: "C",
          text: "Continue relying on the ASC 320 HTM accounting exemption to hide unrealized losses on the balance sheet, betting that the Federal Reserve will quickly reverse rate hikes.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -30,
            ethics: -25,
            clientTrust: -20,
            risk: 40,
            billablePL: -80000,
            xp: 40
          },
          consequence: "ILLIQUIDITY INSOLVENCY: Rates stay higher for longer. Cash outflows force the emergency sale of HTM bonds, 'tainting' the entire portfolio, forcing an immediate $15B write-down that triggers instant regulatory seizure."
        },
        {
          id: "D",
          text: "Offer above-market 7% deposit interest rates to attract short-term crypto and fintech deposits to replace outgoing VC funds without addressing the underlying asset duration mismatch.",
          isCorrect: false,
          statDeltas: {
            auditQuality: -25,
            ethics: -20,
            clientTrust: -15,
            risk: 35,
            billablePL: -60000,
            xp: 50
          },
          consequence: "NEGATIVE SPREAD COLLAPSE: Paying 7% on volatile deposits while earning 1.6% on fixed-rate bonds accelerates cash burn, exhausting liquidity within weeks."
        }
      ],
      workedSolution: {
        ruleCitation: "ASC 320 (Investments — Debt and Equity Securities), ASC 815 (Hedging), & Basel III Liquidity Coverage Ratio (LCR)",
        stepByStep: [
          "1. Under ASC 320-10-25-1, debt securities can be classified as Held-to-Maturity (HTM) only if the entity has the positive intent and ability to hold them to maturity. HTM securities are measured at amortized cost, meaning unrealized losses are omitted from both Net Income and Other Comprehensive Income (AOCI).",
          "2. When interest rates rose from 0.25% to 5.00%, the 5.6-year duration on SVB's $91.3B fixed-rate MBS caused fair values to fall by $15.1B.",
          "3. Because 87.5% of SVB's deposits were uninsured and highly correlated (venture-backed startups), a liquidity drain forced the bank to sell assets. Selling HTM securities 'taints' the HTM portfolio under ASC 320, requiring all remaining HTM bonds to be reclassified to AFS at fair value, which would wipe out all bank capital immediately.",
          "4. Sound ALM (Asset-Liability Management) and risk governance require hedging interest rate risk via interest rate swaps (pay-fixed/receive-floating) and maintaining diversified liquidity facilities.",
          "5. Historical Outcome: On March 10, 2023, SVB failed following a $42 billion deposit run in 24 hours, prompting the Federal Reserve, Treasury, and FDIC to invoke the Systemic Risk Exception to guarantee all uninsured deposits."
        ],
        conceptKey: "CRISIS_SVB_HTM_RUN"
      }
    }
  ];

  // Push into master content array
  crisisScenarios.forEach(function (c) {
    global.CPA_CONTENT.crises.push(c);
    global.CPA_CONTENT.scenarios.push(c);
  });

  // Expose as standalone module
  global.CPA_CRISES = crisisScenarios;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = crisisScenarios;
  }
})(typeof window !== 'undefined' ? window : globalThis);
