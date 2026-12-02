const SECTIONS = [
  { id: 1, title: "Ownership, Approvals & Version Control" },
  { id: 2, title: "Policy Objectives, Scope, Purpose & Review" },
  { id: 3, title: "Bank's Business, Risk Culture & Products" },
  { id: 4, title: "Organization Structure, Roles & Responsibilities" },
  { id: 5, title: "Credit Risk Management (Lists, Insiders & Limits)" },
  { id: 6, title: "Credit Risk Management Process & Approval Grids" },
  { id: 7, title: "Credit Risk Mitigation & Collateral Management" },
  { id: 8, title: "Delinquency Management & Loan Workout" },
  { id: 9, title: "Portfolio Management & Risk Reporting" },
  { id: 10, title: "Specialized Lending Policy" },
  { id: 11, title: "ESRM, Appendices & Risk Identification Matrix" },
  { id: 12, title: "Digital Lending, Risk Appetite & Abbreviations" }
];

const QUESTIONS = [
  // ==================== SECTION 1 ====================
  {
    id: "s1-q1",
    section: 1,
    diff: "EXPERT",
    q: "Under ABP.CRM.1113.019 (July 2023), how is policy ownership divided between the Policy Owner in Section 1.2 and the Document Owner in the Document Information table?",
    o: [
      "The Chief Risk Officer (CRO) is the Policy Owner; Gregory Jobome (ED, Risk Management Division) is listed as the Document Owner",
      "Gregory Jobome is the Policy Owner; Adeola Orimoloye is listed as the Document Owner",
      "The Board Credit Committee is the Policy Owner; Roosevelt Ogbonna is listed as the Document Owner",
      "The Management Credit Committee is the Policy Owner; Adesoji Olasoko is listed as the Document Owner"
    ],
    a: 0,
    e: "Section 1.2 (p. 12) vests ownership of the Credit Risk Management Policy Guide (CPG) in the Chief Risk Officer (CRO), whereas the Document Information table (p. 13) designates Gregory Jobome (ED, Risk Management Division) as the Document Owner responsible for ensuring policy review."
  },
  {
    id: "s1-q2",
    section: 1,
    diff: "HARD",
    q: "Which version of the Credit Risk Management Policy Guide specifically consolidated the Access Bank and Diamond Bank credit policies, and who prepared it?",
    o: [
      "Version 5.0 in June 2018, prepared by Samuel Oladimeji",
      "Version 6.0 in February 2019, prepared by Jumoke Akande",
      "Version 8.0 in August 2020, prepared by Benjamin Uzoka",
      "Version 7.0 in September 2019, prepared by Inyang Nsikan"
    ],
    a: 1,
    e: "According to the Revision History table (p. 13), Version 6.0 (February 2019), prepared by Jumoke Akande, executed the consolidation of Access and Diamond Credit policies."
  },
  {
    id: "s1-q3",
    section: 1,
    diff: "HARD",
    q: "In the Revision History table, which two major structural/regulatory milestones occurred in Version 10.0 (October 2021) and Version 11.0 (May 2022) respectively?",
    o: [
      "BOFIA 2020 alignment (v10.0) and IFRS 9 impairment update (v11.0)",
      "Basel 3 requirements update (v10.0) and changes arising from the new Holding Company structure (v11.0)",
      "Basel 2 IRB transition (v10.0) and CBN Prudential Guidelines consolidation (v11.0)",
      "Digital Lending framework addition (v10.0) and ESRM Equator Principles adoption (v11.0)"
    ],
    a: 1,
    e: "Page 13 shows Version 10.0 (October 2021, Benjamin Uzoka) updated the policy with Basel 3 requirements, while Version 11.0 (May 2022, Adeola Orimoloye) incorporated changes arising from the new Holding Company structure."
  },
  {
    id: "s1-q4",
    section: 1,
    diff: "EXPERT",
    q: "Among the Document Reviewers listed on page 14, which pairing of Name and exact Designation is completely accurate?",
    o: [
      "Babatunde Aro — Unit Head, Global Advisory Compliance",
      "Joseph Osogbue — Head, Head Office Compliance",
      "Paul Asiemo — Group Head, Market Risk & Analytics",
      "Femi Jaiyeola — Head, Credit Governance"
    ],
    a: 2,
    e: "On page 14, Paul Asiemo is designated Group Head, Market Risk & Analytics. Joseph Osogbue is Unit Head, Global Advisory Compliance; Babatunde Aro is Head, Head Office Compliance; Femi Jaiyeola is Group Head, Conduct & Compliance; and Edmund Otaigbe is Head, Credit Governance."
  },
  {
    id: "s1-q5",
    section: 1,
    diff: "HARD",
    q: "What was the exact title assigned to Volume 4.0 in October 2015, and who prepared it?",
    o: [
      "'Credit Risk Management Policy Guide', prepared by Samuel Oladimeji",
      "'Credit Risk Management Policy and Portfolio Plan', prepared by Inyang Nsikan",
      "'Enterprise Credit Risk Framework', prepared by Jumoke Akande",
      "'Consolidated Credit Policy Manual', prepared by Benjamin Uzoka"
    ],
    a: 1,
    e: "The Revision History (p. 13) records Version 4.0 (October 2015) as 'Credit Risk Management Policy and Portfolio Plan', prepared by Inyang Nsikan."
  },
  {
    id: "s1-q6",
    section: 1,
    diff: "EXPERT",
    q: "In the Policy Approval, Attestation and Engagement Document (pp. 300–301), what role did Gregory Jobome perform in the Approval Log on 2023-08-17 prior to Roosevelt Ogbonna's final sign-off?",
    o: [
      "Reviewed By",
      "Unit Head Approval",
      "Concurred By",
      "Requested By"
    ],
    a: 2,
    e: "Page 301 shows Gregory Jobome (ED, Risk Management) signed off as 'Concurred By' on 2023-08-17 10:29:15, immediately preceding Roosevelt Ogbonna (MD/CEO) under 'Approved By' on 2023-08-17 15:35:17."
  },
  {
    id: "s1-q7",
    section: 1,
    diff: "HARD",
    q: "According to Section 1.1 (Introduction), all personnel with lending responsibilities must acquaint themselves with the Credit Policy of the Bank as well as which three specific external regulatory domains?",
    o: [
      "Nigerian banking, accounting, and tax regulations",
      "Nigerian corporate, securities, and labour regulations",
      "Basel III, IFRS, and CBN foreign exchange regulations",
      "BOFIA 2020, CAMA, and EFCC anti-money laundering regulations"
    ],
    a: 0,
    e: "Section 1.1 (p. 12) explicitly instructs all personnel with lending responsibilities to acquaint themselves with the Credit Policy of the Bank as well as 'the Nigerian banking, accounting and tax regulations.'"
  },
  {
    id: "s1-q8",
    section: 1,
    diff: "EXPERT",
    q: "Which of the following combinations accurately matches the Document Reviewer with their exact title on page 14?",
    o: [
      "Virginie Nowak — Group Head, Corporate Counsel",
      "Robert Imowo — Group Head, Customer Experience",
      "Adesoji Olasoko — Group Head, Credit Risk Management",
      "Christiana Akinde — Head, Group Internal Audit"
    ],
    a: 2,
    e: "Page 14 lists Adesoji Olasoko as Group Head, Credit Risk Management. Virginie Nowak is Group Head, Customer Experience; Robert Imowo is Group Head, Corporate Counsel; Christiana Akinde is Unit Head, Operational Risk Management; and Omobola Faleye is Head, Group Internal Audit."
  },
  {
    id: "s1-q9",
    section: 1,
    diff: "HARD",
    q: "Which two individuals appear in the Policy Approval, Attestation and Engagement Log on page 300 as 'Unit Head Approval' and 'Reviewed By' respectively in August 2023?",
    o: [
      "Adeyinka Jones (Unit Head Approval) and Kazeem Mohammed (Reviewed By)",
      "Adeola Orimoloye (Unit Head Approval) and Edmund Otaigbe (Reviewed By)",
      "David Enilolobo (Unit Head Approval) and Omobola Faleye (Reviewed By)",
      "Adesoji Olasoko (Unit Head Approval) and Femi Jaiyeola (Reviewed By)"
    ],
    a: 0,
    e: "On page 300, the Approval Log records Requested By: Adeola Orimoloye (2023-08-04), Unit Head Approval: Adeyinka Jones (2023-08-09), and Reviewed By: Kazeem Mohammed (2023-08-10)."
  },
  {
    id: "s1-q10",
    section: 1,
    diff: "HARD",
    q: "Who prepared Versions 8.0, 9.0, and 10.0 consecutively between August 2020 and October 2021, and what was the Version 12.0 Risk Rating assigned on page 299?",
    o: [
      "Jumoke Akande; Risk Rating: Medium",
      "Benjamin Uzoka; Risk Rating: High",
      "Adeola Orimoloye; Risk Rating: Critical",
      "Samuel Oladimeji; Risk Rating: Moderate"
    ],
    a: 1,
    e: "Page 13 shows Benjamin Uzoka prepared Versions 8.0 (Aug 2020), 9.0 (June 2021), and 10.0 (Oct 2021). Page 299 assigns the Credit Risk Management Policy a Risk Rating of 'High'."
  },

  // ==================== SECTION 2 ====================
  {
    id: "s2-q1",
    section: 2,
    diff: "HARD",
    q: "How does Section 2.1 define the Core Objective of the Credit Risk Management Policy Guide?",
    o: [
      "Eliminating all non-performing loans across both the Banking Book and Trading Book",
      "Enabling maximization of returns on the credit risk portfolio from a risk-adjusted perspective in the Banking Book",
      "Standardizing loan pricing across subsidiaries to ensure uniform net interest margin",
      "Ensuring zero regulatory breaches across CBN, Basel, and SEC capital frameworks"
    ],
    a: 1,
    e: "Section 2.1 (p. 15) states that the core objective is to enable maximization of returns on the bank's credit risk portfolio from a risk-adjusted perspective by putting in place robust CRM systems in the Banking Book."
  },
  {
    id: "s2-q2",
    section: 2,
    diff: "EXPERT",
    q: "Which specific category of exposures is explicitly EXCLUDED from the coverage of the Credit Risk Policy under Section 2.4?",
    o: [
      "Off-balance sheet contingent exposures to sovereign entities",
      "Counterparty credit risk exposures in the Banking Book",
      "Exposures in the Trading Book that are subject to market risk capital charge under the Market Risk Policy",
      "Specialized lending exposures originated by Corporate & Investment Banking"
    ],
    a: 2,
    e: "Section 2.4 (p. 16) explicitly states that the Credit Risk Policy will NOT cover exposures in the Trading Book that are subject to market risk capital charge under the Market Risk Policy of the Bank (whereas Banking Book on/off-balance sheet and Counterparty Credit Risk are covered)."
  },
  {
    id: "s2-q3",
    section: 2,
    diff: "HARD",
    q: "Which four Strategic Business Units (SBUs) are explicitly enumerated under Coverage in Section 2.4?",
    o: [
      "Corporate Banking, Institutional Banking, Commercial Banking, and Private Banking",
      "Corporate & Investment Banking, Commercial Banking, Retail Banking North, and Retail Banking South",
      "Treasury, Corporate Banking, SME Banking, and African Subsidiaries",
      "Wholesale Banking, Public Sector, Digital Banking, and Retail Banking"
    ],
    a: 1,
    e: "Section 2.4 (p. 15) specifies that the policy covers all credit risk exposures in the Banking Book under Corporate & Investment Banking, Commercial Banking, Retail Banking North, and Retail Banking South."
  },
  {
    id: "s2-q4",
    section: 2,
    diff: "EXPERT",
    q: "According to Section 2.6, what dual written evidence is required to validate the Board of Directors' approval of credit risk management policies?",
    o: [
      "Minutes of the Management Credit Committee and endorsement by the Chief Risk Officer",
      "A Board Extract and the signature of the Managing Director",
      "A resolution signed by the Chairman of BCC and the Company Secretary",
      "A Board Extract countersigned by the Head, Risk Quality Assurance and the External Auditors"
    ],
    a: 1,
    e: "Section 2.6 (p. 17) mandates that the Board of Directors approves risk management policies and 'such approval shall be evidenced in writing through a Board Extract and by the signature of the Managing Director.'"
  },
  {
    id: "s2-q5",
    section: 2,
    diff: "EXPERT",
    q: "If a subsidiary country institutes a local credit policy that is AT VARIANCE with Head Office policies, what approval rule applies under Section 2.6?",
    o: [
      "It only requires Country MD and Regional Head of Risk approval provided local regulators consent",
      "It is strictly prohibited under all circumstances; no variance from Head Office policy is permitted",
      "It must be approved at the same level required for Head Office policies",
      "It must be endorsed by the Country Board and ratified annually by the MCC"
    ],
    a: 2,
    e: "Section 2.6 (p. 17) states that countries may institute local policies adapted to their peculiarities without variance, and 'Any local policy that is at variance to Head Office policies must be approved at the same level for the Head Office policies.'"
  },
  {
    id: "s2-q6",
    section: 2,
    diff: "EXPERT",
    q: "For an independent local policy originated by a subsidiary country (addressing issues NOT specifically covered in Head Office policies), what complete approval chain is mandated?",
    o: [
      "Country Head of CRM and Country MD approval only",
      "Country Head of CRM + Country MD approval, endorsement by Credit Risk Management (Group Office), and approval by the MD",
      "Endorsement by MCC and final approval by the Country Board Credit Committee",
      "Approval by the Head, Risk Quality Assurance and ratification by the Subsidiary Audit Committee"
    ],
    a: 1,
    e: "Section 2.6 (p. 17) specifies that independent local policies require approval by the Country Head of Credit Risk Management and Country MD, plus endorsement by Credit Risk Management, Group Office, and approval by the MD."
  },
  {
    id: "s2-q7",
    section: 2,
    diff: "HARD",
    q: "Under Section 2.8, when an initiating officer proposes an addition or modification to any section of the CPG, to whom must the written proposal first be presented to ensure due process and evaluate the revisions?",
    o: [
      "The Group Head, Corporate Counsel",
      "The Head, Risk Quality Assurance",
      "The Chairman of the Board Credit Committee",
      "The Head, Group Internal Audit"
    ],
    a: 1,
    e: "Section 2.8 (p. 18) stipulates that written proposals for additions or modifications must be documented by the initiating officer and 'presented to the Head, Risk Quality Assurance to ensure due process and evaluate the proposed revisions' before proceeding to MCC, BCC, and BOD."
  },
  {
    id: "s2-q8",
    section: 2,
    diff: "HARD",
    q: "What is the minimum mandatory frequency for reviewing the Credit Risk Management Policy Guide under Sections 2.7 and 2.8?",
    o: [
      "Semi-annually",
      "Quarterly",
      "At least on an annual basis",
      "Every two years unless triggered by CBN circular"
    ],
    a: 2,
    e: "Sections 2.7 and 2.8 (pp. 17–18) state that credit risk management policies shall be reviewed on an ongoing basis, 'at least on an annual basis'."
  },
  {
    id: "s2-q9",
    section: 2,
    diff: "HARD",
    q: "Throughout the Credit Risk Management Policy Guide, unless stated otherwise, how must any reference to the 'Head of Credit Risk Management' be interpreted (Section 2.6)?",
    o: [
      "The Group Head, Credit Risk Management at the relevant SBU",
      "The Chief Risk Officer at the Head Office",
      "The Executive Director supervising Credit Administration",
      "The Chairman of the Management Credit Committee"
    ],
    a: 1,
    e: "Section 2.6 (p. 17) explicitly establishes that 'Throughout this Guide, any reference to the Head of Credit Risk Management shall be interpreted to mean the Chief Risk Officer at the Head Office except stated otherwise.'"
  },
  {
    id: "s2-q10",
    section: 2,
    diff: "HARD",
    q: "Under Section 2.8.1 ('Others'), what formal requirements apply whenever an approval under the Guide is given by a designee rather than the primary authority?",
    o: [
      "Verbal confirmation in MCC minutes suffices if ratified within 30 days",
      "The designation must be in writing and state the terms, such as the period covered and any restrictions on the designee's powers",
      "Only Executive Directors may appoint designees, and only for exposures below N100 million",
      "A designee may only act if the primary authority is outside the country for more than 14 days"
    ],
    a: 1,
    e: "Section 2.8.1 (p. 18) mandates that wherever approval is given by a designee, 'the designation must be in writing and must state the terms of the designation e.g. the period covered, any restrictions on the powers of the designee etc.'"
  },

  // ==================== SECTION 3 ====================
  {
    id: "s3-q1",
    section: 3,
    diff: "HARD",
    q: "In Access Bank's Strategic Intent and Corporate Objectives (Section 3.1), what market share target is specified for 'Top Corporates', and what is the stated Risk Management philosophy in Section 3.2?",
    o: [
      "30% market share; 'aggressive yet hedged risk appetite'",
      "25% market share; 'moderate and guarded risk attitude'",
      "20% market share; 'zero-tolerance risk posture'",
      "35% market share; 'opportunistic risk-return balance'"
    ],
    a: 1,
    e: "Section 3.1 (p. 19) sets the goal to be the Bank of choice for Top Corporates controlling 25% of market share, while Section 3.2 (p. 19) defines the Bank's philosophy as a 'moderate and guarded risk attitude'."
  },
  {
    id: "s3-q2",
    section: 3,
    diff: "EXPERT",
    q: "Regarding the Credit Officer Risk Rating (CORR) in Section 3.4, which two core components derive the rating, and which carries a higher weight?",
    o: [
      "Credit Origination and Collateral Perfection; Origination carries a higher weight",
      "Administration (including Limit Management) and Monitoring; Monitoring carries a higher weight",
      "Portfolio Yield and NPL Ratio; NPL Ratio carries a higher weight",
      "Documentation Completeness and Recovery Rate; Documentation carries a higher weight"
    ],
    a: 1,
    e: "Pages 21–22 state that CORR is derived from Credit Administration (with Limit Management as a sub-sector) and Monitoring, and explicitly notes that Monitoring 'is assigned a higher weight in order to ensure that performance on facilities assist to reduce impairment charges thereby preserving profitability.'"
  },
  {
    id: "s3-q3",
    section: 3,
    diff: "EXPERT",
    q: "Which CORR Grid threshold and risk classification mapping is accurately stated in Section 3.4?",
    o: [
      "CORR 1: 10% (Low Risk); CORR 2: 25% (Moderate Risk); CORR 3: 50% (High Risk)",
      "CORR 1: 5% (Low Risk); CORR 2: 20% (Moderate Risk); CORR 3: 45% (Above average Risk); CORR 4: >45% (High Risk)",
      "CORR 1: 5% (Low Risk); CORR 2: 15% (Moderate Risk); CORR 3: 35% (Above average Risk); CORR 4: >35% (High Risk)",
      "CORR 1: <10% (Low Risk); CORR 2: 20% (Moderate Risk); CORR 3: 40% (High Risk); CORR 4: >60% (Critical Risk)"
    ],
    a: 1,
    e: "The CORR Grid on page 22 classifies Lending Officers as: CORR 1 = 5% (Low Risk), CORR 2 = 20% (Moderate Risk), CORR 3 = 45% (Above average Risk), and CORR 4 = >45% (High Risk)."
  },
  {
    id: "s3-q4",
    section: 3,
    diff: "EXPERT",
    q: "Who are the mandatory target participants and faculty for the Risk Appreciation Programme (RAP) under Section 3.4.1?",
    o: [
      "Only Relationship Managers with CORR 4; Faculty consists solely of External Consultants",
      "All Group Heads, Senior Lending Officers scoring 'Above Average' or 'High' CORR, Senior Officers running 'Complex' products/processes, Subsidiary MDs; Faculty is ED Risk, Head Group HR, MD, and External Resource",
      "All Credit Analysts below AGM; Faculty is Chief Risk Officer and Head of Internal Audit",
      "Only Subsidiary MDs and Zonal Heads; conducted semi-annually on a mandatory calendar"
    ],
    a: 1,
    e: "Section 3.4.1 (p. 23) lists those exact five target participant groups, specifies the Faculty as ED Risk, Head Group HR, Managing Director, and External Resource (e.g., Senior Regulators/Consultants), and states the program is held on a need basis."
  },
  {
    id: "s3-q5",
    section: 3,
    diff: "HARD",
    q: "What minimum regulatory/internal thresholds must Access Bank maintain at all times for its Leverage Ratio (Section 3.5.4) and Liquidity Coverage Ratio (Section 3.5.9)?",
    o: [
      "Minimum Leverage Ratio of 3% and LCR of at least 80%",
      "Minimum Leverage Ratio of 4% and LCR of at least 100%",
      "Minimum Leverage Ratio of 5% and LCR of at least 110%",
      "Minimum Leverage Ratio of 6% and LCR of at least 120%"
    ],
    a: 1,
    e: "Section 3.5.4 (p. 25) mandates a minimum leverage ratio of 4% at all times, and Section 3.5.9 (p. 25) mandates holding High-Quality Liquid Assets (HQLA) at least equal to total net cash outflows, maintaining an LCR of at least 100% on an ongoing basis."
  },
  {
    id: "s3-q6",
    section: 3,
    diff: "EXPERT",
    q: "How does Section 3.5 precisely distinguish between Settlement Risk (3.5.5) and Clearing Risk (3.5.6)?",
    o: [
      "Settlement risk occurs only in FX forwards, while Clearing risk occurs only in securities lending",
      "Settlement risk arises in a simultaneous exchange of value on the same value date without prior verification of receipt; Clearing risk arises when funds are transferred on a customer's instruction before receiving reimbursement or funding of the customer's account",
      "Settlement risk is borne by the clearing house, while Clearing risk is borne by the counterparty bank",
      "Settlement risk lasts 30 days post-maturity, while Clearing risk occurs strictly pre-settlement"
    ],
    a: 1,
    e: "Pages 25 defines Settlement Risk as occurring during a simultaneous exchange of value for the same value date when payment receipt is not verified until after the bank pays/delivers, whereas Clearing Risk occurs when funds are transferred on customer instructions before reimbursement or funding, risking non-reimbursement on the same value date."
  },
  {
    id: "s3-q7",
    section: 3,
    diff: "HARD",
    q: "Which statement accurately reflects the tenor limits for Time Loans, Revolving Credits, Overdrafts, and Temporary Overdrafts in Section 3.6?",
    o: [
      "Time Loan ≤ 1 year; Revolving Credit ≤ 3 years; Overdraft max 12 months; Temporary Overdraft max 30 days per request",
      "Time Loan ≤ 2 years; Revolving Credit ≤ 5 years; Overdraft max 24 months; Temporary Overdraft max 60 days",
      "Time Loan ≤ 6 months; Revolving Credit ≤ 2 years; Overdraft max 12 months; Temporary Overdraft max 15 days",
      "Time Loan ≤ 1 year; Revolving Credit ≤ 3 years; Overdraft max 18 months; Temporary Overdraft max 45 days"
    ],
    a: 0,
    e: "Sections 3.6.1–3.6.3 (pp. 28–29) establish: Time loan ≤ 1 year (Term loan > 1 year), Revolving credit must not exceed 3 years, Overdraft max tenor is 12 months, and Temporary Overdraft accommodation ≤ 30 days per request (stand-alone, liquidated by clear funds)."
  },
  {
    id: "s3-q8",
    section: 3,
    diff: "EXPERT",
    q: "Under Section 3.6.5 (Warehouse Financing), which combination of governance and operational conditions is strictly required?",
    o: [
      "Agent approved by Head of Credit Admin; slow-moving capital goods; max tenor 24 months; LIFO stock release",
      "Agent approved by MCC on CRO/ED Risk recommendation; fast-moving consumer goods; max tenor 12 months; FIFO stock release",
      "Agent approved by Business ED; any agricultural or industrial goods; max tenor 18 months; periodic annual stock-take",
      "Agent approved by Board Credit Committee; goods insured at 50% forced sale value; max tenor 12 months; FIFO release"
    ],
    a: 1,
    e: "Section 3.6.5 (p. 30) mandates: independent warehousing agent approved by MCC based on CRO/ED Risk recommendation; goods must be fast moving consumer goods; max tenor 12 months; FIFO release; periodic stock taking; and forced sale value adequate to cover exposure at all times."
  },
  {
    id: "s3-q9",
    section: 3,
    diff: "EXPERT",
    q: "Which two rules govern Off-Balance Sheet Credit Facilities under Section 3.6.12 regarding Federal Government MDAs and offshore guarantees?",
    o: [
      "FGN/MDA contingent exposures must still have a fixed 12-month expiry; offshore guarantees may be approved at the normal grid level",
      "Contingent exposures for Federal Government and its MDAs may be open-ended until returned/discharged; guarantees supporting offshore facilities are strongly discouraged and require approval at the next higher level than the Credit Facilities Approval grid",
      "Every contingent facility may omit a backup direct facility if 50% cash-covered; offshore guarantees require CBN Governor approval only",
      "FGN/MDA guarantees require 100% cash cover; offshore guarantees are permitted at RM + Head of Risk level"
    ],
    a: 1,
    e: "Section 3.6.12 (pp. 33–34) provides an exception allowing contingent exposures for Federal Government and its MDAs to be open-ended until returned/discharged, mandates a simultaneous backup direct facility, and states that guarantees supporting offshore facilities are strongly discouraged and must be approved at the next higher level above the Credit Facilities Approval grid."
  },
  {
    id: "s3-q10",
    section: 3,
    diff: "HARD",
    q: "When Access Bank participates in a Commercial Paper (CP) issuance WITHOUT providing a bank guarantee (Section 3.6.13), what is the Bank's risk and tenor profile?",
    o: [
      "Tenors are 180–365 days, and the Bank takes a 50% contingent credit exposure",
      "Typical CP tenors are 30–180 days; without a guarantee, the Bank performs an agency role earning a fee without direct exposure, though it remains exposed to reputation risk",
      "Typical CP tenors are 90–270 days; the Bank incurs issuer risk equal to 100% of the notional",
      "Typical CP tenors are 30–180 days; unguaranteed CPs eliminate all reputation and operational risks"
    ],
    a: 1,
    e: "Section 3.6.13 (p. 35) states CPs typically have tenors between 30–180 days; guaranteed CPs are direct exposures, whereas without the bank's guarantee, the bank performs an agency role earning a fee without direct exposure, though exposed to reputation risk on all CPs it intermediates."
  },

  // ==================== SECTION 4 ====================
  {
    id: "s4-q1",
    section: 4,
    diff: "HARD",
    q: "How are Credit Risk Roles and Responsibilities structured across the three organizational levels in Section 4.2 (p. 36)?",
    o: [
      "Strategic (BCC), Tactical (CRO), and Execution (Relationship Managers)",
      "Policy (BOD), Monitoring (MCC & Criticized Assets Committee), and Operational (Credit Risk Management department)",
      "Governance (Internal Audit), Underwriting (MCC), and Recovery (Remedial Assets Unit)",
      "Oversight (CBN), Approval (MD/CEO), and Origination (Market-Facing SBUs)"
    ],
    a: 1,
    e: "Section 4.2 (p. 36) defines the three levels as Policy (BOD), Monitoring (Management Credit Committee and Criticized Assets Committee assisting BOD and BCC), and Operational (Credit Risk Management department, overseen by the CRO)."
  },
  {
    id: "s4-q2",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.1.1, how frequently must the Board of Directors review (1) the Bank's credit risk strategy/policy, and (2) the Bank's overall credit risk exposure against available capital?",
    o: [
      "Both are reviewed semi-annually",
      "Strategy/policy is reviewed at least annually; overall credit risk exposure against available capital is reviewed quarterly",
      "Strategy/policy is reviewed every two years; exposure against capital is reviewed monthly",
      "Both are reviewed quarterly at Board Credit Committee meetings"
    ],
    a: 1,
    e: "Page 37 specifies that the Board periodically (at least annually) reviews the credit risk strategy and credit risk policy, and ensures overall credit risk exposure is maintained at prudent levels consistent with available capital through quarterly reviews."
  },
  {
    id: "s4-q3",
    section: 4,
    diff: "EXPERT",
    q: "Under what specific condition may the Board Credit Committee (BCC), by virtue of powers delegated by the BOD, approve changes to credit risk policy guidelines during the currency of a BOD-approved policy (Section 4.2.1.2)?",
    o: [
      "Whenever an SBU requests higher yield targets",
      "Only for genuine reasons, namely regulatory changes and unexpected changes in business scenario",
      "Only for Retail Credit Product Programs below N5 million",
      "Whenever the Management Credit Committee is unable to reach a quorum"
    ],
    a: 1,
    e: "Section 4.2.1.2 (p. 38) permits BCC to approve policy guideline changes during the currency of the BOD-approved policy only 'due to genuine reasons viz. regulatory changes and unexpected changes in business scenario.' BCC meets at least once quarterly."
  },
  {
    id: "s4-q4",
    section: 4,
    diff: "HARD",
    q: "What are the mandated meeting frequencies of the Management Credit Committee (MCC) for (a) CPG policy review/direction setting and (b) facility requests (Section 4.2.1.4)?",
    o: [
      "Quarterly for policy review; weekly for facility requests",
      "At least once a year for CPG policy review/direction setting; bi-weekly to review and consider facility requests",
      "Semi-annually for policy review; monthly for facility requests",
      "Bi-annually for policy review; daily by circulation for facility requests"
    ],
    a: 1,
    e: "Section 4.2.1.4 (p. 41) states the MCC meets for CPG policy review and direction setting at least once a year, and meets bi-weekly to review and consider facility requests (with special meetings or video/written approvals in exceptional circumstances)."
  },
  {
    id: "s4-q5",
    section: 4,
    diff: "EXPERT",
    q: "Which combination accurately defines a valid quorum for a Management Credit Committee (MCC) meeting under Section 4.2.1.4?",
    o: [
      "Chairman/Vice Chairman, Head of Internal Audit, and any three Group Heads",
      "Chairman/Vice Chairman, Secretary (Credit Governance Team), Legal Dept representative, at least two other Group/Zonal/Sector Heads not below AGM level, and a Group Head/Head of Risk in CRM",
      "MD/CEO, ED Risk Management, Group Treasurer, and all SBU Executive Directors",
      "Chairman/Vice Chairman, Chief Compliance Officer, and at least one Senior Manager from CRM"
    ],
    a: 1,
    e: "Page 41 specifies that an MCC quorum comprises: the Chairman or Vice Chairman, the Secretary (Credit Governance Team), a representative from Legal Department, at least two other Group/Zonal/Sector Heads not below the level of AGM, and a Group Head/Head of Risk in CRM."
  },
  {
    id: "s4-q6",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.1.5, what arrears window defines delinquent facilities ('Criticized Assets') reviewed by the CAC, what early-warning activity trigger applies, and how often does CAC convene?",
    o: [
      "Arrears >60 to <180 days; 15 days no movement; meets monthly",
      "Arrears >90 days but <360 days; little or no movement within 30 days reviewed for early warning signs; convenes at least once every quarter",
      "Arrears >30 to <90 days; 60 days no movement; meets bi-weekly",
      "Arrears >=360 days only; 90 days no movement; meets semi-annually"
    ],
    a: 1,
    e: "Sections 4.2.1.5–4.2.1.6 (pp. 41–42) define Criticized Assets as facilities where principal and/or interest is in arrears for more than 90 days but less than 360 days, note that facilities with little/no movement within 30 days are reviewed for early warning signs, and require CAC to convene at least once every quarter."
  },
  {
    id: "s4-q7",
    section: 4,
    diff: "EXPERT",
    q: "Under Credit Administration and Documentation (Section 4.2.2.2), how often are breaches in collateral-related policies reported to MCC, and which function audits custody of security documents at least semi-annually?",
    o: [
      "Reported quarterly to BCC; audited annually by Group Internal Audit",
      "Reported monthly to MCC; audited at least semi-annually by the Conduct and Compliance function",
      "Reported weekly to CRO; audited quarterly by Legal Department",
      "Reported monthly to CAC; audited semi-annually by External Auditors"
    ],
    a: 1,
    e: "Page 44 states Credit Admin & Documentation reports breaches in collateral-related policies to MCC on a monthly basis, and that 'At least semi-annually, the Conduct and Compliance function will audit the adequacy of these records.'"
  },
  {
    id: "s4-q8",
    section: 4,
    diff: "HARD",
    q: "Which operational monitoring cadence is specifically mandated for the Loan Monitoring unit under Section 4.2.2.4?",
    o: [
      "Weekly review of sanctioned transactions and monthly review of overdrawn OD accounts",
      "Daily review of all sanctioned transactions and review of over-line/status of overdrawn accounts every morning",
      "Monthly review of sanctioned transactions and quarterly review of OD swings",
      "Bi-weekly review of restructured accounts only"
    ],
    a: 1,
    e: "Section 4.2.2.4 (p. 45) requires Loan Monitoring to carry out a daily review of all sanctioned transactions and review debit/credit swings and over-line/status of overdrawn OD accounts every morning."
  },
  {
    id: "s4-q9",
    section: 4,
    diff: "HARD",
    q: "What specific responsibility does the Project Monitoring Unit hold for challenged object/project-financed facilities where the borrower lacks competence to complete the project or manage the asset (Section 4.2.2.7)?",
    o: [
      "Immediate transfer to Remedial Assets Management Unit and forced liquidation",
      "Providing a structured project management approach where repayment is premised on expected cash flows from the use of the asset",
      "Requiring the Relationship Manager to assume direct operational management of the SPV",
      "Converting the debt into equity without MCC approval"
    ],
    a: 1,
    e: "Section 4.2.2.7 (p. 47) assigns the Project Monitoring Unit responsibility for providing a structured project management approach for challenged object/project-financed facilities where the borrower lacks competence but repayment depends on expected asset cash flows."
  },
  {
    id: "s4-q10",
    section: 4,
    diff: "HARD",
    q: "Which specialized unit is tasked with monitoring CBN and DFI-sourced on-lending facilities and performing regulatory reporting to regulators and stakeholders (Section 4.2.2.8)?",
    o: [
      "Credit Portfolio Management Unit",
      "On-Lending Schemes Risk Management Unit",
      "Remedial Assets Management Unit",
      "Global Advisory Compliance Unit"
    ],
    a: 1,
    e: "Section 4.2.2.8 (p. 47) assigns surveillance, covenant monitoring, and regulatory reporting for all on-lending facilities sourced from CBN and other local/foreign development institutions to the On-Lending Schemes Risk Management Unit."
  },

  // ==================== SECTION 5 ====================
  {
    id: "s5-q1",
    section: 5,
    diff: "EXPERT",
    q: "Which approval triad correctly matches Access Bank's policies for (1) Negative List exceptions, (2) Restricted List loans, and (3) Policy Loans (Sections 5.2.2–5.2.4)?",
    o: [
      "Negative List: BCC; Restricted List: CRO + MD; Policy Loans: Business ED",
      "Negative List: CRO and MD (+ grid); Restricted List: Board of Directors; Policy Loans: MD irrespective of amount and tenor (+ grid)",
      "Negative List: MCC; Restricted List: MD + CRO; Policy Loans: BCC",
      "Negative List: Prohibited outright; Restricted List: MCC; Policy Loans: CRO"
    ],
    a: 1,
    e: "Section 5.2.2 (p. 51) requires Negative List requests to be signed off by the CRO and MD (plus applicable grid authorities); Section 5.2.3 (p. 52) requires Board of Directors approval for Restricted List sectors; and Section 5.2.4 (p. 52) mandates MD approval for all Policy Loans irrespective of amount and tenor (plus MCC/BCC/Board per grid)."
  },
  {
    id: "s5-q2",
    section: 5,
    diff: "EXPERT",
    q: "Which PEP/FEP Tier and minimum risk concurrence mapping is completely accurate under Section 5.2.5?",
    o: [
      "Tier 1 (≥ N1B): CRO; Tier 2 (N100m to N1B): DGM in Risk Management Division; Tier 3 (≤ N100m): CRM, Head of Risk",
      "Tier 1 (≥ N5B): MD/CEO; Tier 2 (N500m to N5B): CRO; Tier 3 (≤ N500m): Business Group Head",
      "Tier 1 (≥ N1B): BCC; Tier 2 (N100m to N1B): Head of Risk; Tier 3 (≤ N100m): Senior Manager CRM",
      "Tier 1 (≥ N2B): CRO; Tier 2 (N250m to N2B): ED Risk; Tier 3 (≤ N250m): Unit Head CRM"
    ],
    a: 0,
    e: "Pages 52–53 define: Tier 1 (Executives & all PEP/FEP requests ≥ N1B) = minimum concurrence CRO; Tier 2 (Federal legislators/Ministers/Deputy Governors & N100m–N1B) = minimum concurrence DGM in Risk Management Division; Tier 3 (State officials & ≤ N100m) = minimum concurrence CRM, Head of Risk."
  },
  {
    id: "s5-q3",
    section: 5,
    diff: "EXPERT",
    q: "Under Insider Related Exposures (Section 5.2.6), what are (a) the significant shareholder threshold, (b) the BOFIA unsecured director advance ceiling without CBN approval, and (c) the aggregate insider lending cap as a % of paid-up capital?",
    o: [
      "10% shareholding; N5,000,000 unsecured limit; 50% of paid-up capital",
      "5% shareholding; N1,000,000 unsecured limit; 60% of paid-up capital",
      "5% shareholding; N2,000,000 unsecured limit; 40% of paid-up capital",
      "3% shareholding; N1,000,000 unsecured limit; 20% of paid-up capital"
    ],
    a: 1,
    e: "Section 5.2.6.1 (p. 53) defines a significant shareholder as holding ≥5%; Section 5.2.6.4 (p. 56, citing BOFIA 2020 Sec 19(3ai)) bars unsecured director advances exceeding N1,000,000 aggregate without prior written CBN approval; and Section 5.2.6.5 point 9 (p. 58) caps total loans to all insiders at 60% of paid-up capital (and 10% per director/significant shareholder without CBN approval)."
  },
  {
    id: "s5-q4",
    section: 5,
    diff: "EXPERT",
    q: "What quorum is required at a Board meeting to approve an Insider-Related credit (5.2.6.11), and what happens if a Director directly or indirectly enjoys a facility that remains non-performing for more than 12 months (5.2.6.7)?",
    o: [
      "Simple majority of directors; director is suspended for 6 months",
      "Not less than three-quarters (3/4) of all directors present (approved by all other directors); director must vacate office or cease to be a Director",
      "Two-thirds (2/3) of all directors present; director pays a 5% penal fine only",
      "100% of all directors present; director forfeits 50% of annual sitting fees"
    ],
    a: 1,
    e: "Section 5.2.6.11 (p. 61) requires approval by all other directors at a duly constituted meeting where not less than three-quarters of all directors are present. Section 5.2.6.7 IV (p. 58) mandates that a related Director shall vacate office or cease to be a Director if a facility remains non-performing for more than 12 months."
  },
  {
    id: "s5-q5",
    section: 5,
    diff: "HARD",
    q: "According to Section 5.2.6.10, which conditions must ALL be satisfied before writing off a fully provided Insider-Related credit facility?",
    o: [
      "6 months after full provision, MCC approval, and notification to external auditors",
      "In the bank's book for at least 1 year after full provision, Board approval, CBN approval, and disclosure in audited financial statements",
      "In the bank's book for 2 years after full provision, BCC approval only, and internal register logging",
      "Immediate write-off upon full provision if approved by MD and CRO"
    ],
    a: 1,
    e: "Section 5.2.6.10 (p. 61, citing Prudential Guidelines 3.21) requires: (a) fully provided and in the book for at least 1 year after full provision, (b) Board approval, (c) CBN approval, and (d) appropriate disclosure in the audited financial statement."
  },
  {
    id: "s5-q6",
    section: 5,
    diff: "HARD",
    q: "How are Guidance Limits (Section 5.2.7) defined and capped when exercised by Relationship Management in conjunction with Credit Risk Management?",
    o: [
      "Advised standby lines capped at 25% of Total Facilities",
      "Preapproved exposure limits NOT advised to the customer, designated as Direct exposure unless specified, exercisable up to a maximum of 10% of the approved advised credit facility",
      "Unsecured emergency overdrafts capped at N50 million and excluded from Total Facilities",
      "Contingent guarantees advised in writing up to 15% of the customer's annual turnover"
    ],
    a: 1,
    e: "Section 5.2.7 (p. 62) states guidance limits are preapproved exposure limits not advised to the customer, included in Total Facilities as Direct exposure, and exercisable by RM + CRM up to a maximum of 10% of the approved credit facility advised to the customer."
  },
  {
    id: "s5-q7",
    section: 5,
    diff: "EXPERT",
    q: "Which approval escalation applies to Temporary Extensions of credit facilities under Section 5.2.10?",
    o: [
      "Up to 30 days: Business ED + Head of Risk; Up to 60 days: DMD; >60 to 180 days: Approval grid up to ED, others by MD; max 2 consecutive extensions encouraged",
      "Up to 30 days: Group Head + CRM; Up to 90 days: CRO; >90 to 180 days: BCC; max 3 consecutive extensions",
      "Up to 15 days: RM + Unit Head; Up to 45 days: Business ED; >45 to 120 days: MCC; unlimited extensions",
      "Up to 30 days: DMD; Up to 60 days: MD; >60 to 180 days: Board of Directors; max 1 extension"
    ],
    a: 0,
    e: "Section 5.2.10 (p. 63) specifies: up to 30 days = Business ED + Head of Risk; up to 60 days = DMD; beyond 60 up to 180 days = approval grid up to ED, others by MD. The bank does not encourage more than 2 consecutive extensions."
  },
  {
    id: "s5-q8",
    section: 5,
    diff: "EXPERT",
    q: "Under Prudential and Large Exposure Limits (Sections 5.3.3.2–5.3.3.7), which set of regulatory thresholds is completely accurate?",
    o: [
      "Single obligor ≤ 20% of shareholders' funds (with 33⅓% of OBS applied); All tiers of government ≤ 10% of total credit portfolio; Large exposure ≥ 10% of shareholders' funds; Aggregate Large Exposure ≤ 8x Shareholders' Fund",
      "Single obligor ≤ 25% of shareholders' funds (with 50% of OBS applied); Government ≤ 15% of portfolio; Large exposure ≥ 5% of shareholders' funds; Aggregate Large Exposure ≤ 6x Shareholders' Fund",
      "Single obligor ≤ 20% of total assets; Government ≤ 20% of portfolio; Large exposure ≥ 10% of paid-up capital; Aggregate Large Exposure ≤ 10x Shareholders' Fund",
      "Single obligor ≤ 15% of shareholders' funds (with 25% of OBS applied); Government ≤ 10% of shareholders' funds; Large exposure ≥ 15% of shareholders' funds; Aggregate Large Exposure ≤ 4x Shareholders' Fund"
    ],
    a: 0,
    e: "Pages 67–68 state: single obligor limit = 20% of shareholders' funds unimpaired by losses (with 33⅓% of OBS engagements applied for statutory single obligor determination); total exposure to all tiers of government/agencies ≤ 10% of total credit portfolio; large exposure ≥ 10% of shareholders' funds; and aggregate large exposure ≤ 8 times Shareholders' Fund."
  },
  {
    id: "s5-q9",
    section: 5,
    diff: "EXPERT",
    q: "How are Risk Rating Limit Exceptions (RRLEs) classified and approved under Sections 5.3.5.3–5.3.5.6?",
    o: [
      "Immaterial exceptions (up to 15% overage) and Passive exceptions require preapproval by MCC",
      "Immaterial exceptions (overages up to 10% of Risk Rating Limit), Cash exceptions, and Passive exceptions (valuation changes/rating downgrade) require Line ED + CRO approval; Passive exceptions need not be preapproved; all other ('Long Term and Continuing') RRLEs require MCC approval",
      "Only Cash exceptions are approved by Line ED + CRO; Passive and Immaterial exceptions require BCC approval",
      "All RRLEs regardless of type must be preapproved by the Board Credit Committee"
    ],
    a: 1,
    e: "Page 74 defines Immaterial exceptions as overages up to 10% of Risk Rating Limit, Passive exceptions as caused by valuation changes or obligor rating downgrade (not preapproved, action plan approved by next quarterly review), and assigns Cash/Immaterial/Passive approvals to Line ED + CRO, and all other ('Long Term and Continuing') RRLEs to MCC."
  },
  {
    id: "s5-q10",
    section: 5,
    diff: "HARD",
    q: "When establishing Total Facilities for a relationship (Section 5.3.6), which affiliates must be included, and who jointly approves marketing/proposal letters that disclaim commitment?",
    o: [
      "Only ≥50% subsidiaries; marketing letters approved solely by Relationship Manager",
      "Majority-owned/controlled entities plus affiliates (up to 20% but <50% owned) with effective control, support, or material economic relationship; marketing letters jointly approved by business head or ED and Head of Risk",
      "Only 100% owned subsidiaries; marketing letters approved by MCC",
      "Affiliates ≥10% owned regardless of economic link; marketing letters approved by Corporate Counsel"
    ],
    a: 1,
    e: "Section 5.3.6 (p. 75) requires Total Facilities to include affiliates (up to 20% but less than 50% owned) where the borrower effectively controls/supports or has a material economic relationship, and mandates marketing letters be jointly approved by the business head or ED and the Head of Risk."
  },

  // ==================== SECTION 6 ====================
  {
    id: "s6-q1",
    section: 6,
    diff: "EXPERT",
    q: "In the General Corporate Target Market Screen (pp. 83–85), what are the Minimum Sales, Maximum Tenor, and Minimum Return on Risk (Yield) for Tier I, Tier II, and Tier III obligors respectively?",
    o: [
      "Sales: N20bn/N10bn/N5bn; Tenor: 10/7/5 yrs; Yield: 4%/6%/8%",
      "Sales: N10bn/N5.0bn/N1bn; Tenor: 7/5/3 yrs; Yield: 5%/8%/10%",
      "Sales: N10bn/N2.5bn/N500mm; Tenor: 5/3/2 yrs; Yield: 5%/7%/9%",
      "Sales: N15bn/N5.0bn/N1bn; Tenor: 7/4/2 yrs; Yield: 6%/9%/12%"
    ],
    a: 1,
    e: "Pages 83–85 specify: Minimum Sales = N10bn (Tier I), N5.0bn (Tier II), N1bn (Tier III; <N1bn defaults to Tier IV); Maximum Tenor = 7, 5, 3 years; and Return on Risk (Yield) = 5%, 8%, 10%."
  },
  {
    id: "s6-q2",
    section: 6,
    diff: "EXPERT",
    q: "Which rule applies to TM deviations and Non-TM approvals for General Corporate obligors under Sections 6.1.5–6.1.6?",
    o: [
      "Maximum 2 TM exceptions allowed; obligor must pass criteria 1 & 2; Non-TM approved by MCC",
      "Maximum 3 TM exceptions allowed in any Tier (otherwise Non-TM); obligor must pass TM criteria 3 & 4 (Risk Rating & Min Sales) to qualify for the Tier; Non-TM requires Supervising ED + CRO + MD approval",
      "Maximum 4 TM exceptions allowed; obligor must pass criteria 6 & 7; Non-TM approved by BCC",
      "Maximum 3 TM exceptions allowed; start-ups affiliated to an existing Access Bank group in a related industry are automatically Non-TM"
    ],
    a: 1,
    e: "Pages 85, 86, and 90 state: any name must pass TM criteria 3 & 4 to qualify for the respective Tier; >3 TM deviations downgrades/makes it Non-TM (max 3 allowed); dealing with a Non-TM name requires approval of Supervising ED + CRO + MD. (Note: affiliated start-ups in a related industry are considered TM regardless of deviations)."
  },
  {
    id: "s6-q3",
    section: 6,
    diff: "EXPERT",
    q: "In the Financial Institutions (Banks) TM/RAC screen (Section 6.1.6.2, pp. 91–92), what are the Capital Adequacy Ratio (CAR), Liquidity Ratio, and Clean Placement exposure caps/tenors across Tiers I, II, and III?",
    o: [
      "CAR: 25%/20%/15%; Liquidity Ratio: 40%; Clean Placement Cap: 10%/5%/1% of Total Net Worth (Tenors: 90/60/14 days)",
      "CAR: 20%/15%/10%; Liquidity Ratio: 30%; Clean Placement Cap: 15%/10%/5% of Total Net Worth (Tenors: 180/90/30 days)",
      "CAR: 25%/20%/15%; Liquidity Ratio: 35%; Clean Placement Cap: 20%/10%/2% of Total Net Worth (Tenors: 90/45/7 days)",
      "CAR: 30%/20%/15%; Liquidity Ratio: 40%; Clean Placement Cap: 10%/5%/1% of Total Assets (Tenors: 60/30/14 days)"
    ],
    a: 0,
    e: "Pages 91–92 set FI Bank criteria: CAR min = 25% (Tier I), 20% (Tier II), 15% (Tier III); Liquidity ratio min = 40%; Clean placements cap = 10%, 5%, 1% of Total Net Worth with max tenors of 90, 60, and 14 days respectively."
  },
  {
    id: "s6-q4",
    section: 6,
    diff: "HARD",
    q: "What are the mandated Turnaround Times (TAT) for (a) preliminary credit screening and (b) detailed credit analysis of facility requests (Sections 6.2.1 & 6.2.8)?",
    o: [
      "Preliminary screening within 2 working days; detailed credit analysis within 5 working days",
      "Preliminary screening within 1 working day; detailed credit analysis within 2 to 3 working days",
      "Preliminary screening within 48 hours; detailed credit analysis within 7 working days",
      "Preliminary screening same day; detailed credit analysis within 10 working days"
    ],
    a: 1,
    e: "Section 6.2.1 (p. 98) requires preliminary screening within 1 working day of receipt, and Section 6.2.8 (p. 106) requires detailed credit analysis within 2 and 3 working days of receipt of the request and complete up-to-date information."
  },
  {
    id: "s6-q5",
    section: 6,
    diff: "EXPERT",
    q: "What minimum Reference Data Set (RDS) historical lengths are required under Sections 6.2.8.3 and 6.2.8.4 for estimating credit risk parameters?",
    o: [
      "Non-retail: 3 yrs PD, 5 yrs LGD/EAD; Retail: 3 yrs PD/LGD/EAD",
      "Non-retail: 5 yrs PD and 7 yrs LGD & EAD (2 yrs PD permissible under FIRB transition); Retail: 5 yrs PD, LGD & EAD (2 yrs under AIRB transition with CBN approval)",
      "Non-retail: 7 yrs PD, LGD & EAD; Retail: 7 yrs PD, LGD & EAD",
      "Non-retail: 5 yrs PD, LGD & EAD; Retail: 3 yrs PD and 5 yrs LGD & EAD"
    ],
    a: 1,
    e: "Pages 106–107 specify Non-Retail RDS must be at least 5 years for PD and 7 years for LGD & EAD (2 years PD under FIRB transition), while Retail RDS must be at least 5 years for PD, LGD & EAD (2 years under AIRB transition with CBN approval)."
  },
  {
    id: "s6-q6",
    section: 6,
    diff: "EXPERT",
    q: "Under the Approval Grids (pp. 119–122), which statement is TRUE regarding Group EXCO limits, Temporary Overdrafts (TOD), and Cash-Backed Facilities?",
    o: [
      "MD/CEO limit is N1,000MM for new Investment Grade credits; TOD for new obligors (<6 months) is approved by ED up to N250Mn; Near-cash collateral requires 120% same currency",
      "MD/CEO limits are N800MM (New Standard), N900MM (New IG), N1,000MM (Renewal); TOD for new obligors (<6 months relationship) requires MCC approval irrespective of amount; Near-cash facilities (T-Bills/Bonds) require 140% same currency / 150% cross currency",
      "DMD limit is N500MM across all grades; TOD for new obligors (<12 months) requires BCC approval; Fully cash-backed requires 100% same currency",
      "ED limit is N300MM for New Standard credits; TOD >N5bn goes to MD; Near-cash requires 110% same currency"
    ],
    a: 1,
    e: "Pages 119, 121, and 122 show: MD/CEO EXCO limits = 800 / 900 / 1,000 N'MM; any TOD request for new obligors with <6 months banking relationship requires MCC approval irrespective of amount; and Near-cash backed facilities (T-Bills, Bonds) require 140% same-currency / 150% cross-currency collateral."
  },
  {
    id: "s6-q7",
    section: 6,
    diff: "HARD",
    q: "Under Section 6.2.11 (Credit Offer and Acceptance), what exact timeline governs offer communication, acceptance, conditions fulfilment, lapse, and total invalidity?",
    o: [
      "Offer within 14 days; acceptance 14 days; conditions 60 days; lapses 90 days; invalid 6 months",
      "Offer within 30 days; acceptance 30 days; conditions met within 90 days of offer; lapses 120 days after approval (deviation by Heads of Risk); invalid 12 months after approval (new FAM required)",
      "Offer within 30 days; acceptance 60 days; conditions 120 days; lapses 180 days; invalid 24 months",
      "Offer within 7 days; acceptance 30 days; conditions 90 days; lapses 150 days; invalid 12 months"
    ],
    a: 1,
    e: "Page 123 specifies: offer communicated within 30 days; acceptance within 30 days of offer; conditions met within 90 days of offer; lapses if no disbursement within 120 days after approval (deviations approved by Heads of Risk); and deemed invalid if no disbursement 12 months after approval (new FAM required)."
  },
  {
    id: "s6-q8",
    section: 6,
    diff: "EXPERT",
    q: "Which combination of covenants and monitoring thresholds in Sections 6.3–6.4 is accurately stated?",
    o: [
      "Standard financial covenants permit up to 25% negative variance on projected sales/profitability and DSCR; overdue repayment >7 days attracts a penalty; 80% limit utilization triggers management warning level",
      "Standard financial covenants permit up to 15% negative variance; overdue repayment >3 days attracts a penalty; 90% limit utilization triggers management warning level",
      "Standard financial covenants permit up to 30% negative variance; overdue repayment >14 days attracts a penalty; 75% limit utilization triggers management warning level",
      "Standard financial covenants permit up to 25% negative variance; overdue repayment >7 days triggers automatic default; 85% utilization triggers warning"
    ],
    a: 0,
    e: "Section 6.3.15.1–6.3.15.2 (p. 128) sets max 25% negative variance between projected and actual sales, profitability, and DSCR, and a 7-day grace window before late payment penalty; Section 6.4.16 (p. 132) sets 80% of exposure/risk limits as the management warning level."
  },
  {
    id: "s6-q9",
    section: 6,
    diff: "EXPERT",
    q: "How does Section 6.4.21 treat (1) Temporary Overdrafts past 30 days, (2) Overdrafts with no credits for 90 days, and (3) Cross Default for Retail vs. Non-Retail exposures?",
    o: [
      "TOD >30 days is immediately Lost; 90 days no credits is Watch List; Cross Default applies to both Retail and Non-Retail",
      "TOD >30 days is classified as a Past Due Loan; Overdraft with limit break uncured or no credits (or insufficient to cover interest) for 90 days is defaulted; Cross Default applies at obligor level for Non-Retail but is NOT applicable to Retail Exposures",
      "TOD >30 days is Substandard; 60 days no credits is defaulted; Cross Default applies at obligor level for Retail",
      "TOD >60 days is Past Due; 180 days no credits is defaulted; Cross Default applies only to Corporate Tier I"
    ],
    a: 1,
    e: "Page 135 specifies: a TOD outstanding >30 days is a Past Due Loan; uncured limit breaks >90 days or 90 days without credits sufficient to cover debited interest triggers default; and Cross Default is applied at obligor level for non-retail exposures, whereas for retail exposures it is applied at facility level (Cross Default NOT applicable)."
  },
  {
    id: "s6-q10",
    section: 6,
    diff: "EXPERT",
    q: "Which rule distinguishes Credit Audits (6.8), Abbreviated Annual Reviews (6.8.1.1), and Full Credit Reviews (6.8.1.2)?",
    o: [
      "Credit Audit covers accounts ≥N50m; Abbreviated Review allowed up to N20m; Full Review required for rating 6 and below",
      "Credit Audit covers standard accounts ≥N10m rated 5 or better (and ≥50% of fresh approvals); Abbreviated Review allowed for Total Facilities ≤N5MM (under Credit Program, TM/RAC compliant, no classified) or cash-collateralized; Full Review required for accounts rated 4 and below, manual overrides, concessional pricing, or >60 days past due within 6 months",
      "Credit Audit covers accounts ≥N10m rated 3 or better; Abbreviated Review allowed up to N10MM; Full Review required only for classified assets",
      "Credit Audit covers 100% of all loans; Abbreviated Review prohibited for cash-collateralized facilities; Full Review triggered at 30 days past due"
    ],
    a: 1,
    e: "Pages 145–147 detail these exact thresholds: Credit Audit covers standard accounts ≥N10m with rating 5 or better (plus ≥50% of last FY fresh approvals); Abbreviated Review applies to ≤N5MM under Credit Programs (or fully cash-collateralized); Full Review is mandatory for accounts rated 4 and below, manual rating overrides, concessional pricing, or >60 days past due within 6 months."
  },

  // ==================== SECTION 7 ====================
  {
    id: "s7-q1",
    section: 7,
    diff: "EXPERT",
    q: "Under Section 7.7.2, all credit extensions to corporate obligors must be secured by an All Assets Debenture EXCEPT for which specific category of customers?",
    o: [
      "Tier I corporate customers with annual turnover exceeding N20 billion",
      "Customers in Risk Rating 1 to 2- with no history of credit default in the last 5 years (confirmed by Credit Bureau or acceptable Rating Agency)",
      "Customers borrowing exclusively for working capital below N500 million",
      "Multinational subsidiaries backed by a parent comfort letter"
    ],
    a: 1,
    e: "Section 7.7.2 (pp. 159–160) mandates that all corporate credit extensions be secured by an all assets debenture, with exceptions for customers in Risk Rating 1 to 2- who have had no history of credit default in the last five years as confirmed from a Credit Bureau or Rating Agency."
  },
  {
    id: "s7-q2",
    section: 7,
    diff: "EXPERT",
    q: "Under Section 7.7.2.3.1 (Mortgage on Landed Property), what is the minimum remaining ground lease acceptable, what is the minimum EFSV coverage, and above what facility amount must a bank-retained professional estate valuer determine EFSV?",
    o: [
      "10 years ground lease; 100% of loan + 6 months' interest; facilities over N20 million",
      "15 years ground lease; 120% of loan amount + minimum 12 months' interest; facilities over N50 million",
      "25 years ground lease; 150% of loan amount + 12 months' interest; facilities over N100 million",
      "15 years ground lease; 110% of loan amount + 12 months' interest; facilities over N25 million"
    ],
    a: 1,
    e: "Pages 162–163 specify: properties with <15 years remaining ground lease are unacceptable; EFSV must cover at least 120% of loan amount plus minimum 12 months' interest; and for facilities over N50 million, EFSV must be determined by a professional estate valuer retained by the bank (paid by the customer)."
  },
  {
    id: "s7-q3",
    section: 7,
    diff: "HARD",
    q: "According to the Minimum Collateral Coverage table in Section 7.7.2.11 (p. 170), what minimum coverage percentages apply to (1) Cash Deposit, (2) Quoted Shares, (3) All Assets Debenture, and (4) Mortgage on Landed Properties?",
    o: [
      "Cash 100%; Quoted Shares 150%; All Assets Debenture 120%; Landed Property 110%",
      "Cash 110%; Quoted Shares 200% of MV; All Assets Debenture 150% incl. 12 months' interest; Landed Property 120% + min 12 months' interest",
      "Cash 110%; Quoted Shares 150% of MV; All Assets Debenture 200%; Landed Property 125%",
      "Cash 105%; Quoted Shares 200% of MV; All Assets Debenture 130%; Landed Property 120%"
    ],
    a: 1,
    e: "The table on page 170 mandates: Cash Deposit = 110% of facility amount; Lien on quoted highly liquid shares/stock = 200% of Market Value (and facility ≤ 1-month average NSE trading turnover); All assets debenture = 150% of facility amount including 12 months' interest; Mortgage on landed properties = 120% of loan amount and minimum of 12 months' interest."
  },
  {
    id: "s7-q4",
    section: 7,
    diff: "EXPERT",
    q: "Who must approve a request to allow another bank a pari-passu share in security held by Access Bank Plc (Section 7.7.2.10), and what condition is required to recognize third-party collateral as CRM (Section 7.7.2.6)?",
    o: [
      "Approved by MCC; third-party collateral requires only a Board Resolution from the borrower",
      "Approved by Corporate Counsel and DMD/MD; third-party collateral requires obtaining a guarantee from the individual or entity offering the security",
      "Approved by Head of Risk and Legal Officer; third-party collateral requires 200% insurance cover",
      "Approved by BCC; third-party collateral is strictly prohibited for CRM"
    ],
    a: 1,
    e: "Section 7.7.2.10 (p. 170) requires consent to share pari-passu security to be approved by Corporate Counsel and DMD/MD. Section 7.7.2.6 (p. 168) states that without a guarantee from the third party offering the security, such collateral shall not be considered for Credit Risk Mitigation."
  },
  {
    id: "s7-q5",
    section: 7,
    diff: "EXPERT",
    q: "After a credit commitment or exposure is cancelled or repaid, whose approval is required to release collateral, and what is the highest approving authority for Collateral Substitution (Sections 7.7.2.13 & 7.7.2.15)?",
    o: [
      "Relationship Manager and Credit Admin officer; highest authority for substitution is MD/CEO",
      "A credit officer, the line/affected Head of Risk, and Head of Legal (via ADM Security Release); highest authority for substitution is MCC",
      "Head of Risk only; highest authority for substitution is BCC",
      "Corporate Counsel and Internal Audit; highest authority for substitution is CRO"
    ],
    a: 1,
    e: "Page 172 requires approval from a credit officer, the line/affected Head of Risk, and Head of Legal after verification of cancellation/repayment (and Head of Risk, Legal, and Line ED for bonds/guarantees with Letter of Discharge). Page 173 designates MCC as the highest approving authority for collateral substitution."
  },
  {
    id: "s7-q6",
    section: 7,
    diff: "EXPERT",
    q: "How do Collateral Inspection/Visitation frequencies (7.7.2.16.1) differ from External Valuation frequencies (7.7.2.17.7)?",
    o: [
      "Inspections are every 3 years for land and annual for ABS; Valuations are annual for all assets",
      "Inspections: Land/Properties/Aircraft/Vessels & Equipment/Plant/Machinery are Annual, while Asset-backed securities are once in 3 months; Valuations: Land/Properties/Equipment/Plant/Machinery are every 3 years, while Specialised Assets (Aircraft & Vessels) are every 5 years",
      "Inspections: Semi-annual for all assets; Valuations: Every 2 years for real estate and every 3 years for vessels",
      "Inspections: Annual for ABS and quarterly for machinery; Valuations: Every 5 years for all collateral"
    ],
    a: 1,
    e: "Table 7.7.2.16.1 (p. 174) sets Inspection frequency as Annual for Land/Properties/Aircraft/Vessels and Equipment/Plant/Machinery, and Once in three months for Asset-backed securities. Table 7.7.2.17.7 (p. 179) sets Valuation frequency as Every 3 years for Land/Properties/Equipment/Plant/Machinery and Every 5 years for Specialised Assets like Aircraft and Vessels."
  },
  {
    id: "s7-q7",
    section: 7,
    diff: "HARD",
    q: "Which statement accurately reflects Access Bank's collateral valuation basis and triggers for out-of-cycle revaluation (Sections 7.7.2.17.1–7.7.2.17.2)?",
    o: [
      "Collateral is valued at open market value; revaluation is strictly every 5 years without exception",
      "Collateral should be valued at forced sale value; immediate revaluation is required upon an impairment trigger or significant increase in facility amount even if the last valuation is under 3 years old",
      "Collateral is valued at net realizable value plus carrying costs; only impaired loans are revalued",
      "Collateral is valued at historical purchase cost; annual internal review replaces external revaluation"
    ],
    a: 1,
    e: "Page 175 mandates valuing collateral at forced sale value (less than net realizable value), conducting full revaluation every 3 years (with annual RM review), and performing immediate revaluation upon an impairment trigger or significant increase in facility amount even if <3 years old."
  },
  {
    id: "s7-q8",
    section: 7,
    diff: "EXPERT",
    q: "In the Maturity Mismatch Haircut formula Pa = P × (t − 0.25) / (T − 0.25) under Sections 7.7.2.17.6 and 7.7.3.6, how is T defined, and what is the volatility haircut for Cash?",
    o: [
      "T = 10 years or residual maturity of collateral, whichever is higher; Cash haircut = 5%",
      "T = 5 years or residual maturity of the exposure expressed in years, whichever is lower; Cash volatility haircut = Nil",
      "T = 3 years or original maturity of exposure, whichever is lower; Cash volatility haircut = 10%",
      "T = residual maturity of the exposure with no cap; Cash volatility haircut = Nil"
    ],
    a: 1,
    e: "Page 178 defines T as '5 years or residual maturity of the exposure expressed in years, whichever is lower', t as 'T or residual maturity of the collateral/guarantee, whichever is lower', and Table 7.7.2.17.5 sets Cash volatility haircut to Nil."
  },
  {
    id: "s7-q9",
    section: 7,
    diff: "HARD",
    q: "Within what timeframe must collateral possessed by Access Bank in satisfaction of dues be liquidated (Section 7.7.2.18), and what happens if it is held longer?",
    o: [
      "Within 12 months; otherwise written down to zero",
      "Not later than 18 months after acquisition (or CBN-approved period); otherwise the Bank must include the assets in its exposure computation deeming them as owned by the bank",
      "Within 24 months; otherwise transferred to AMCON",
      "Within 6 months; otherwise penalized at 100% risk weight"
    ],
    a: 1,
    e: "Section 7.7.2.18 (pp. 179–180) mandates disposal not later than 18 months after acquisition (or CBN-approved extension); otherwise, the Bank must include the assets in its exposure computation as owned assets due to price risk."
  },
  {
    id: "s7-q10",
    section: 7,
    diff: "EXPERT",
    q: "Which rule applies to (a) ongoing guarantee revalidation (7.7.3.2), (b) Parent Comfort Letters (7.7.3.7), and (c) First-to-Default Basket Credit Derivatives (7.7.4.4.1)?",
    o: [
      "Guarantees revalidated every 5 years; Comfort letters require >25% ownership; First-to-default recognizes highest EAD asset",
      "Guarantees revalidated every 3 years (rating reviewed annually); Comfort letters require parent to own >50% (majority) and inability to issue a normal debt guarantee; First-to-default recognizes CRM for the asset with the lowest EAD (if ≤ notional amount)",
      "Guarantees revalidated annually; Comfort letters accepted even for 10% affiliates; First-to-default recognizes all assets proportionally",
      "Guarantees revalidated every 3 years; Comfort letters replace financial analysis; First-to-default recognizes second lowest EAD asset"
    ],
    a: 1,
    e: "Page 181 requires 3-year guarantee revalidation (annual rating review); page 184 limits comfort letters to >50%-owned subsidiaries where the parent cannot issue a normal debt guarantee; and pages 186–187 recognize CRM for the lowest-EAD asset in a first-to-default basket (if ≤ notional)."
  },

  // ==================== SECTION 8 ====================
  {
    id: "s8-q1",
    section: 8,
    diff: "EXPERT",
    q: "Under Section 8.1.1, what exact past-due window defines Watch List Accounts, and which set of quantitative triggers indicates potential weakness?",
    o: [
      "Past due >30 to <60 days; LC devolvement >7 days, production below 70%, stock statements delayed 1 month",
      "Past due >60 days but <91 days; LC/DPG devolvement unpaid >15 days, Bills overdue >10%, production decline below 60%, delayed stock statements for 2 months continuously, unreviewed accounts >90 days",
      "Past due >90 to <120 days; LC devolvement >30 days, production decline below 50%, delayed stock statements 3 months",
      "Past due >45 to <90 days; interest default >15 days, excess OD >15 days, unreviewed accounts >60 days"
    ],
    a: 1,
    e: "Pages 189–190 define Watch List Accounts as past due >60 days but <91 days, and list potential weakness symptoms including LC/DPG devolvement unpaid >15 days, Bills overdue >10%, interest/instalment default >30 days, production below 60%, delayed stock statements for 2 consecutive months, and unreviewed accounts >90 days."
  },
  {
    id: "s8-q2",
    section: 8,
    diff: "HARD",
    q: "Under CBN Prudential Guidelines (Sections 8.1.2 & 8.2.1), what specific provisioning percentages apply to principal repayments NOT YET DUE on Sub-Standard, Doubtful, and Lost credit facilities?",
    o: [
      "Sub-Standard (>90–<180 days): 20%; Doubtful (180–<360 days): 50%; Lost (≥360 days): 100%",
      "Sub-Standard (>90–<180 days): 10%; Doubtful (180–<360 days): 50%; Lost (≥360 days): 100%",
      "Sub-Standard (>60–<180 days): 10%; Doubtful (180–<360 days): 75%; Lost (≥360 days): 100%",
      "Sub-Standard (>90–<180 days): 5%; Doubtful (180–<360 days): 25%; Lost (≥360 days): 100%"
    ],
    a: 1,
    e: "Pages 191–193 classify NPLs as Sub-Standard (>90 to <180 days), Doubtful (180 to <360 days), and Lost (≥360 days), requiring specific provisions on principal not yet due of 10%, 50%, and 100% respectively (while principal/interest overdue >90 days is fully provided/suspended)."
  },
  {
    id: "s8-q3",
    section: 8,
    diff: "EXPERT",
    q: "Under Section 8.2.1, how does CBN Prudential provisioning treat collateral when principal is in arrears for (a) >6 months and (b) >1 year, and what is the minimum General Provision rate?",
    o: [
      ">6 months: unprovided principal ≤75% of NRV; >1 year: ≤25% of NRV; General provision: 1%",
      ">6 months: unprovided principal ≤50% of estimated NRV; >1 year: zero unprovided portion regardless of collateral NRV; Floating/unperfected charges treated as unsecured; General provision: at least 2%",
      ">6 months: unprovided principal ≤50% of forced sale value; >1 year: ≤10% of NRV; General provision: 2%",
      ">6 months: 100% provided; >1 year: written off automatically; General provision: 5%"
    ],
    a: 1,
    e: "Page 193 specifies: if principal is in arrears >6 months, unprovided principal must not exceed 50% of estimated NRV; if >1 year, there should be NO unprovided portion regardless of NRV; floating/unperfected/equitable charges are treated as unsecured; and a general provision of at least 2% applies."
  },
  {
    id: "s8-q4",
    section: 8,
    diff: "EXPERT",
    q: "Under the IFRS 9 Loan Loss Impairment Policy (Section 8.2.2), how do Stages 1, 2, and 3 differ in ECL horizon, interest revenue calculation base, and past-due presumptions?",
    o: [
      "Stage 1: 12-month ECL, net carrying amount; Stage 2: Lifetime ECL, net carrying amount (30 DPD); Stage 3: Lifetime ECL, gross carrying amount (90 DPD)",
      "Stage 1: 12-month ECL, gross carrying amount; Stage 2: Lifetime ECL, gross carrying amount (30 DPD rebuttable presumption); Stage 3: Lifetime ECL, net carrying amount (90 DPD except specialized loans where rebutted)",
      "Stage 1: Lifetime ECL, gross carrying amount; Stage 2: Lifetime ECL, net carrying amount (60 DPD); Stage 3: 100% provision, non-accrual (180 DPD)",
      "Stage 1: 12-month ECL, gross carrying amount; Stage 2: 24-month ECL, gross carrying amount (30 DPD); Stage 3: Lifetime ECL, net carrying amount (90 DPD)"
    ],
    a: 1,
    e: "Pages 194–195 specify: Stage 1 uses 12-month ECL and interest on gross carrying amount; Stage 2 uses Lifetime ECL and interest on gross carrying amount (with 30 days past due rebuttable presumption); Stage 3 uses Lifetime ECL and interest on net carrying amount (credit-impaired, including 90 days past due)."
  },
  {
    id: "s8-q5",
    section: 8,
    diff: "EXPERT",
    q: "For Modified Financial Assets under Section 8.2.3, what minimum probation period must be observed before upgrading to an earlier IFRS 9 stage, and who must approve a management override of this probation period?",
    o: [
      "30 days probation; override approved by Managing Director",
      "90 days probation; override to upgrade from Stage 2 and/or Stage 3 must be approved by the Executive Director, Risk Management",
      "180 days probation; override approved by the Board Credit Committee",
      "60 days probation; override approved by the Group Head, Credit Risk Management"
    ],
    a: 1,
    e: "Pages 196–197 stipulate a minimum probation period of 90 days when credit risk significantly reduces, and mandate that any management override to upgrade from Stage 2 and/or Stage 3 contrary to the probationary period must be approved by the Executive Director, Risk Management."
  },
  {
    id: "s8-q6",
    section: 8,
    diff: "EXPERT",
    q: "Which statement accurately describes the scope of the Global Standing Instruction (GSI) trigger and its qualifying accounts under Section 8.3.1?",
    o: [
      "Recovers Principal, Accrued Interest, and Penal Charges; excludes Electronic Wallets and Joint accounts",
      "Recovers Principal and Accrued Interest only (excluding Penal Charges); qualifying accounts include Individual Savings/Current/Domiciliary, Investment/Deposit (N & FCY), Electronic Wallets, and Joint account(s)",
      "Recovers Principal only; limited exclusively to Individual Savings and Current accounts",
      "Recovers Principal, Accrued Interest, and Legal Costs; includes Corporate Current accounts and Electronic Wallets"
    ],
    a: 1,
    e: "Pages 197–198 state that GSI recovers past due obligations (Principal and Accrued Interest only, excluding any Penal Charges), and explicitly lists Individual Savings, Individual Current, Individual Domiciliary, Investment/Deposit (N & FCY), Electronic Wallets, and Joint account(s) as qualifying accounts."
  },
  {
    id: "s8-q7",
    section: 8,
    diff: "HARD",
    q: "Who holds approval authority for (a) waivers of interest and charges (8.3.2/8.3.7) and (b) reversals of erroneous interest or charges (8.3.4)?",
    o: [
      "Chief Risk Officer for waivers; Head of Credit Admin for erroneous reversals",
      "Managing Director (MD) for both interest/charge waivers and reversals of erroneous interest/charges",
      "Management Credit Committee for waivers; Business ED for erroneous reversals",
      "Board Credit Committee for waivers; CFO for erroneous reversals"
    ],
    a: 1,
    e: "Section 8.3.2 (p. 198) states all waivers of interest and charges require approval of the MD (and 8.3.7 adds new facilities to prior-waiver borrowers require exceptional MD approval), while Section 8.3.4 (p. 199) states reversals of erroneous interest and charges shall also be approved by the MD."
  },
  {
    id: "s8-q8",
    section: 8,
    diff: "HARD",
    q: "Who must approve Bad Debt Write-offs under Section 8.3.3, and how are recoveries on previously written-off exposures treated under Section 8.3.5?",
    o: [
      "Approved by MCC; recoveries recognized on accrual basis over 12 months",
      "Approved by the Board of Directors (and Central Bank where relevant); recovered facilities are reclassified as performing and amounts recovered are recognized on a cash basis only",
      "Approved by CRO and MD; recoveries are credited to an interest suspense reserve",
      "Approved by CAC; recoveries remain classified as Sub-Standard for 90 days"
    ],
    a: 1,
    e: "Section 8.3.3 (p. 198) requires write-off approval by the Board of Directors and CBN where relevant, and Section 8.3.5 (p. 199) states recovered written-off exposures are reclassified as performing and recognized on a cash basis only."
  },
  {
    id: "s8-q9",
    section: 8,
    diff: "EXPERT",
    q: "Under Section 8.3.6 (Declassification), what approval chain and non-accrual/rescheduling rules apply before an account can be upgraded?",
    o: [
      "Recommended by RM, supported by Group Head, approved by CRO; past due interest on non-accrual principal ≤90 days; provisioning on a rescheduled classified loan continues for minimum 90 days",
      "Recommended by Remedial Assets Unit, approved by MD; past due interest ≤30 days; provisioning stops immediately upon restructuring",
      "Recommended by Credit Admin, approved by MCC; past due interest ≤60 days; provisioning continues for 180 days",
      "Recommended by Internal Audit, approved by BCC; past due interest = 0 days; provisioning continues for 360 days"
    ],
    a: 0,
    e: "Section 8.3.6 (p. 199) requires past due interest on non-accrual principal not to exceed 90 days, recommendation by RM supported by Group Head, and approval by the CRO; for rescheduled classified loans, provisioning continues until rescheduling works for a minimum of 90 days."
  },
  {
    id: "s8-q10",
    section: 8,
    diff: "HARD",
    q: "How is the transfer of NPLs to the Remedial Assets Management Unit authorized (8.4.2), and which asset category is strictly ineligible for rescheduling or restructuring (8.4.2.1)?",
    o: [
      "Authorized by the Business ED; 'Doubtful' assets are ineligible",
      "Decided at the Criticized Assets Committee (CAC) under the Chairmanship of the DMD (or CRO); assets classified as 'loss' are ineligible for rescheduling or restructuring",
      "Authorized automatically by Credit Admin at 90 DPD; 'Sub-Standard' assets are ineligible",
      "Authorized by BCC; all NPLs over N100 million are ineligible"
    ],
    a: 1,
    e: "Section 8.4.2 (pp. 200–201) states the transfer decision is taken at the CAC meeting under the Chairmanship of the DMD (or CRO), and Section 8.4.2.1 (p. 201) states 'assets classified as \"loss\" are not eligible for rescheduling or restructuring.'"
  },

  // ==================== SECTION 9 ====================
  {
    id: "s9-q1",
    section: 9,
    diff: "HARD",
    q: "Under Section 9.1.3 (Migration Analysis), how often is rating migration analysis performed on standard accounts, and which risk rating category receives greater emphasis to prune down exposures?",
    o: [
      "Quarterly on all accounts; emphasis on rating 6 and below",
      "Annually on all standard accounts; more emphasis on accounts rated 4 and below",
      "Semi-annually on corporate accounts only; emphasis on rating 3 and below",
      "Monthly on Watch List accounts; emphasis on rating 2- and below"
    ],
    a: 1,
    e: "Section 9.1.3 (p. 205) requires annual migration analysis on credit ratings for all standard accounts, with more emphasis given to accounts rated under the 4 and below category to prune down exposures."
  },
  {
    id: "s9-q2",
    section: 9,
    diff: "HARD",
    q: "Under Portfolio Review guidelines (Section 9.1.4), how frequently is Individual and Group borrower concentration reviewed, and what cut-off limit triggers ongoing high-value asset review?",
    o: [
      "Quarterly; cut-off limit of N50 million",
      "Monthly; cut-off limit of N10 million and above (aggregate of fund and non-fund based limits)",
      "Weekly; cut-off limit of N100 million",
      "Annually; cut-off limit of N5 million"
    ],
    a: 1,
    e: "Section 9.1.4 (p. 206) mandates monthly review of Individual and Group borrower concentration and ongoing review of all accounts at or above the cut-off limit of N10 million (aggregate fund and non-fund based limits)."
  },
  {
    id: "s9-q3",
    section: 9,
    diff: "EXPERT",
    q: "In Table 1 (Categorization Exposures into Banking Book, p. 209), what distinguishes the generator and periodicity of 'Banking Book Positions' vs. 'Trading Book Exposures transferred to the Banking Book'?",
    o: [
      "Both generated by Market Risk quarterly to CRO",
      "Banking Book Positions: Risk Analytics/Portfolio Management -> CRO, Half Yearly; Trading Book transferred to Banking Book: Market Risk -> CRO, Quarterly",
      "Banking Book Positions: Portfolio Management -> BCC, Quarterly; Trading Book transfers: Treasury -> MD, Monthly",
      "Banking Book Positions: SBU CRM -> MCC, Monthly; Trading Book transfers: Risk Analytics -> ERMC, Half Yearly"
    ],
    a: 1,
    e: "Table 1 (p. 209) lists: (1) Banking Book Positions generated by Risk Analytics/Portfolio Management for CRO Half Yearly; and (2) Trading Book Exposures transferred to the Banking Book generated by Market Risk for CRO Quarterly."
  },
  {
    id: "s9-q4",
    section: 9,
    diff: "EXPERT",
    q: "In Table 2 (Risk Measurement, pp. 210–212), which report is generated by Credit Documentation and sent Quarterly to EXCO, CEO, and CRO?",
    o: [
      "Take Over Loans approved",
      "Existing Borrowers that fall into Negative List as per latest Credit Risk Policy",
      "Approvals with Breaches in Acceptance Criteria",
      "Risk Based Pricing deviations"
    ],
    a: 1,
    e: "Table 2 (p. 210) assigns 'Existing Borrowers that fall into Negative List as per latest Credit risk Policy' (including business unit exit strategies) to Credit Documentation, sent Quarterly to EXCO, CEO, and CRO."
  },
  {
    id: "s9-q5",
    section: 9,
    diff: "EXPERT",
    q: "In Table 2 (pp. 211–212), which exact Function/Division, Recipient, and Periodicity apply to (a) Credit Facilities with TEV Study, (b) Risk Based Pricing, and (c) Syndicated Loans?",
    o: [
      "TEV: Risk Analytics -> MCC (Monthly); RBP: Portfolio Mgmt -> CRO (Quarterly); Syndicated: Legal -> BCC (Annual)",
      "TEV: Project Monitoring Unit -> CRO (Yearly); RBP: Risk Analytics -> MCC (Monthly); Syndicated: SBU-based CRM reporting -> EXCO, CRO, CEO (Half Yearly)",
      "TEV: SBU CRM -> Head of Risk (Quarterly); RBP: Risk Analytics -> ERMC (Quarterly); Syndicated: Corporate Banking -> MD (Monthly)",
      "TEV: Project Monitoring Unit -> BCC (Half Yearly); RBP: Treasury -> MCC (Quarterly); Syndicated: Portfolio Mgmt -> CRO (Yearly)"
    ],
    a: 1,
    e: "Pages 211–212 specify: (4) TEV Study -> Project Monitoring Unit to CRO, Yearly; (5) Risk Based Pricing -> Risk Analytics to MCC, Monthly; (6) Syndicated Loans -> SBU-based CRM reporting to EXCO, CRO, CEO, Half Yearly."
  },
  {
    id: "s9-q6",
    section: 9,
    diff: "EXPERT",
    q: "What common Generator, Recipient, and Periodicity apply to all four reports in Table 3 (Risk Rating: Risk Migration, Historical Default, Below Acceptable Grades, and Manual Override of Model Output, pp. 212–214)?",
    o: [
      "Risk Analytics -> MCC -> Quarterly",
      "Portfolio Management -> CRO -> Half Yearly",
      "Credit Monitoring -> BCC -> Monthly",
      "SBU-based CRM -> ERMC -> Annual"
    ],
    a: 1,
    e: "Table 3 (pp. 212–214) assigns all four Risk Rating reports (covering the reporting quarter) to Portfolio Management, submitted to the CRO on a Half Yearly basis (noting Manual Override applies only to Non-Retail Credit Facilities)."
  },
  {
    id: "s9-q7",
    section: 9,
    diff: "EXPERT",
    q: "In Table 4 (p. 214) and Table 5 (pp. 215–217), which recipient receives the Monthly Large Exposures report, and which recipient receives the Quarterly Delinquent Credit Facilities report?",
    o: [
      "Large Exposures -> CRO; Delinquent Credit Facilities -> MCC",
      "Large Exposures -> ERMC (Monthly); Delinquent Credit Facilities -> CAC (Quarterly)",
      "Large Exposures -> BCC (Quarterly); Delinquent Credit Facilities -> CRO (Monthly)",
      "Large Exposures -> CBN only (Monthly); Delinquent Credit Facilities -> Remedial Assets Unit (Quarterly)"
    ],
    a: 1,
    e: "Table 4 (p. 214) routes Large Exposures (generated by Portfolio Management) Monthly to ERMC, while Table 5 row 4 (p. 216) routes Delinquent Credit Facilities (generated by Portfolio Management) Quarterly to CAC."
  },
  {
    id: "s9-q8",
    section: 9,
    diff: "EXPERT",
    q: "In Table 5 (Risk Monitoring, pp. 215–217), which pairing of Report, Generator, Recipient, and Periodicity is INCORRECT?",
    o: [
      "End Use of Funds -> CRM SBUs (with RMs/consultants) -> Head of Risk -> Monthly",
      "Recovery Performance -> Remedial Assets Management Unit -> CRO, CFO -> Monthly",
      "Restructured Facilities -> Risk Analytics -> CRO / BCC -> Quarterly",
      "Asset Classification Status of all Credit Facilities -> Risk Analytics -> ERMC -> Monthly"
    ],
    a: 3,
    e: "Table 5 row 5 (p. 216) specifies that 'Asset Classification Status of all Credit Facilities' is generated by Portfolio Management, sent to CRO and Policy MCC, on a Quarterly basis—not Risk Analytics to ERMC Monthly."
  },
  {
    id: "s9-q9",
    section: 9,
    diff: "HARD",
    q: "According to Table 6 (Stress Testing, p. 217) and Table 7 (Validation, p. 218), what distinguishes their recipients and periodicities?",
    o: [
      "Both are Annual and sent solely to BCC",
      "Stress Testing (Plausible Scenarios): Risk Analytics -> CRO / ED Risk / BRMC (Quarterly); Validation of Credit Risk Models: Risk Analytics -> CRO / ED Risk (Annual)",
      "Stress Testing: Portfolio Mgmt -> MCC (Monthly); Validation: Internal Audit -> BOD (Semi-annual)",
      "Stress Testing: Market Risk -> ERMC (Half Yearly); Validation: Risk Analytics -> CBN (Quarterly)"
    ],
    a: 1,
    e: "Table 6 (p. 217) routes Plausible Scenarios for stress testing Quarterly from Risk Analytics to CRO / ED Risk / BRMC; Table 7 (p. 218) routes Validation of credit risk models Annually from Risk Analytics to CRO / ED Risk."
  },
  {
    id: "s9-q10",
    section: 9,
    diff: "EXPERT",
    q: "In the Operational Level Reports tables (Section 9.2.4, pp. 218–219), which set of frequencies is accurately matched?",
    o: [
      "Expired Facilities: Monthly; Expiring Facilities: Weekly; Portfolio Review Report: Annual; Reserve & Write-offs: Quarterly",
      "Expired Facilities: Weekly; Expiring Facilities: Monthly; Portfolio Review Report: Quarterly (to Policy MCC, CRO); Reserve & Write-offs: Annual (to BCC)",
      "Unauthorized Overdraft: Weekly; Risk Asset Report: Monthly; Recovery Status Report: Quarterly (to CFO)",
      "Collateral Report: Quarterly (to CAC); Maturing Obligations: Weekly; Collateral Review: Monthly (to CRO)"
    ],
    a: 1,
    e: "Pages 218–219 specify: Daily = Unauthorized overdraft, Excess over approved limit, Risk Asset report; Weekly = Expired Facilities; Monthly = Expiring Facilities, Maturing obligations, Recovery Status Report (GCRO, MD); Quarterly = Portfolio Review Report (Policy MCC, CRO); Annual = Collateral Report (Policy MCC), Collateral Review (MCC), Reserve & Write-offs (BCC)."
  },

  // ==================== SECTION 10 ====================
  {
    id: "s10-q1",
    section: 10,
    diff: "EXPERT",
    q: "Under the Agricultural Finance Policy (Section 10.3, pp. 221–224), which combination of eligibility, equity, and monitoring rules is correct?",
    o: [
      "Customer account ≥3 months; machinery equity ≥20%; annual farm visitation; sales record ≥150% of loan",
      "Customer account ≥6 months (concession by Head of Risk); tree crops tenor ≥8 years; machinery/equipment equity ≥30%; post-disbursement visitation semi-annually; verified off-taker/sales record ≥200% of requested loan",
      "Customer account ≥12 months; tree crops max 5 years; machinery equity ≥10%; quarterly farm visitation; sales record ≥100% of loan",
      "Start-ups in first cycle prioritized; interest moratorium automatic; collateral insurance optional"
    ],
    a: 1,
    e: "Pages 221–224 stipulate: ≥6 months account operation (concessions by Head of Risk), ≥8 years tenor allowed for tree crops, minimum 30% equity for machinery/equipment, semi-annual post-disbursement farm visitation (report to Head of Risk), and verified off-taker contracts or sales record ≥200% of requested loan."
  },
  {
    id: "s10-q2",
    section: 10,
    diff: "EXPERT",
    q: "Which CBN Agricultural/Real Sector scheme terms in Section 10.3.5 (pp. 224–226) are completely accurate?",
    o: [
      "CACS: N5bn SOL at 5%; RSSF-DCRR: N2bn max, 5 yrs min tenor; PAS: 12 mos at 9%; MSMEDF: N100m max",
      "CACS: N2bn SOL, max 9%; RSSF-DCRR: N10bn max, min 7 yrs tenor, 2 yrs moratorium, 9% p.a. (refinancing prohibited); NIRSAL CRG: 30–75% guarantee at 1% cost; PAS & RDF: 5% p.a. all-in",
      "NESF: 100% project cost, N10bn SOL, 5%; EFI: N5bn SOL, max 5 yrs; MAS: 24 mos at 5%",
      "RSSF-DCRR: refinancing allowed, 5% p.a.; MSMEDF: N50m max at 5%; RDF: N2bn SOL"
    ],
    a: 1,
    e: "Pages 224–226 specify: CACS (N2bn SOL, max 9%), RSSF-DCRR (N10bn max, min 7 yrs, 2 yrs moratorium, 9%, refinancing prohibited), NIRSAL CRG (30–75% guarantee at 1% cost), NESF (≤70% cost, N5bn SOL, 9%), MSMEDF (N50m max, 9%), PAS (24 mos, 5%), RDF (N1bn SOL, 12 mos, 5%), EFI (N10bn SOL, max 10 yrs, 9%), MAS (N2bn SOL, 12 mos, 9%)."
  },
  {
    id: "s10-q3",
    section: 10,
    diff: "EXPERT",
    q: "Under Project Finance Facility rules (Section 10.4, pp. 229–234), which statement regarding equity, DSRA, and subordinated syndication is true?",
    o: [
      "Early Generation Revenues (EGRs) count toward the 20% sponsor equity; DSRA is 3 months; subordinated loans approved by ED",
      "Bank never finances 100% (min 20% sponsor contribution); EGRs shall NOT be counted as equity; DSRA must be at least 6 months plus Maintenance Reserve Account; entering syndication to provide a subordinated loan requires MCC approval",
      "Min sponsor equity is 10%; DSRA is 12 months; subordinated loans strictly prohibited",
      "Min sponsor equity is 30%; EGRs count if escrowed; subordinated loans approved by Project Monitoring Unit"
    ],
    a: 1,
    e: "Pages 229, 231, 233, and 234 mandate: minimum 20% sponsor contribution (never 100% financed), EGRs must not be counted as equity, DSRA of at least 6 months plus appropriately sized Maintenance Reserve Account, and MCC approval to enter syndication and provide a subordinated loan."
  },
  {
    id: "s10-q4",
    section: 10,
    diff: "HARD",
    q: "How frequently are construction development status reports required under Project Finance (Section 10.4.10 IV, p. 236) based on project risk classification?",
    o: [
      "Low Risk — Quarterly; Moderate/Above Average Risk — Monthly; High Risk — Bi-weekly",
      "Low Risk — Yearly; Moderate/Above Average Risk — Quarterly; High Risk — Monthly",
      "Low Risk — Semi-annually; Moderate Risk — Quarterly; High Risk — Weekly",
      "All risk classifications require Monthly status reports during construction"
    ],
    a: 1,
    e: "Section 10.4.10 IV (p. 236) prescribes construction development status reports according to project risk classification: Low Risk — Yearly, Moderate/Above Average Risk — Quarterly, and High Risk — Monthly."
  },
  {
    id: "s10-q5",
    section: 10,
    diff: "EXPERT",
    q: "Which set of Reserve Based Lending (RBL) controls under Section 10.5 (pp. 238–241) is completely accurate?",
    o: [
      "Lending restricted to 2P reserves; redetermination annually; over-advance cured in 30 days; independent reserve audit every 2 years",
      "Lending restricted to Proven, Developed, and Producing (PDP) reserves (PUD requires sponsor corporate guarantee until DPR technical completion test); borrowing base redetermined normally every 6 months; over-advance cured within 60 days; independent reserve audit every 4 years; price forecast reset quarterly at 70%–95% of Brent",
      "Lending restricted to 3P reserves; redetermination quarterly; over-advance cured within 90 days; support collateral required if amortization exceeds 7 years",
      "Lending allowed against exploration assets; redetermination every 6 months; reserve audit every 5 years"
    ],
    a: 1,
    e: "Pages 238–241 specify: PDP restriction (PUD needs sponsor guarantee until DPR completion test), support collateral if amortization >4–5 years, borrowing base redetermination every 6 months, 60-day cure for over-advances, independent reserve audit every 4 years, and quarterly oil/gas price forecast reset at 70%–95% below/of Brent."
  },
  {
    id: "s10-q6",
    section: 10,
    diff: "EXPERT",
    q: "Under Object Finance Policy (Section 10.6, pp. 242–251), what vessel/aircraft eligibility and oversight requirements apply?",
    o: [
      "Certificate of class expiration ≥12 months; Spot market contracts accepted; customer min 2 years contract experience; Aircraft logs submitted annually",
      "Certificate of class expiration ≥24 months; multi-year time charter required (not Spot/Call off); customer min 5 years proven contract experience; Aircraft borrowers deposit Log books, Airworthiness Directives & Service bulletins bi-annually",
      "Certificate of class expiration ≥36 months; LOI sufficient without firm contract; Aircraft logs submitted quarterly",
      "Used vessels exempted from marine surveyor reports; customer min 3 years experience; limit = 30% of shareholders' funds"
    ],
    a: 1,
    e: "Pages 242–243 and 250 require: class certificate expiration ≥24 months, multi-year time charter (not Spot Market/Call off; LOI/LOC discouraged unless firm contract within 6 months), min 5 years proven contract experience (2 years cognate knowledge in performance table), and bi-annual deposit of Aircraft Log books, Airworthiness Directives, and Service bulletins."
  },
  {
    id: "s10-q7",
    section: 10,
    diff: "EXPERT",
    q: "How do Pre-payment Penalties and Exposure Caps compare between Object Finance (Section 10.6) and Real Estate Finance (Section 10.7)?",
    o: [
      "Both impose a 3 months' interest pre-payment penalty and cap lending at 80% of total cost",
      "Both cap single-obligor/project exposure at the lower of 20% of shareholders' funds or 70% of total cost; however, Object Finance pre-payment attracts NO penalty, whereas Real Estate Finance pre-payment attracts 3 months' interest on the outstanding balance",
      "Object Finance attracts 3 months' interest pre-payment penalty, while Real Estate Finance attracts no penalty",
      "Object Finance caps lending at 50% of object cost; Real Estate caps lending at 60% of project cost"
    ],
    a: 1,
    e: "Pages 251 & 267–268 both cap exposure at the lower of 20% of shareholders' funds or 70% of total cost. Crucially, Section 10.6.14 iv (p. 253) states Object Finance pre-payment 'will attract no penalty', whereas Section 10.7.16 V (p. 270) states Real Estate pre-payment 'will attract 3 months' interest payment on the outstanding balance'."
  },
  {
    id: "s10-q8",
    section: 10,
    diff: "EXPERT",
    q: "Which items are strictly EXCLUDED from Access Bank financing under the Real Estate Finance Policy (Sections 10.7.5, 10.7.7, 10.7.13)?",
    o: [
      "Construction materials and contractor mobilization",
      "Land procurement, scheme design development phase, and professional/other fees (and projects where borrower is also contractor unless an established developer with one-up approval)",
      "Housing estate infrastructure and rental office buildings",
      "Projects located in Abuja, Victoria Island, and Lekki"
    ],
    a: 1,
    e: "Pages 260, 262, and 268 explicitly prohibit funding land procurement (land title must already be perfected and unencumbered), the scheme design development phase (funded by sponsors), and professional/other fees; borrowing contractors require established developer status plus one-up approval."
  },
  {
    id: "s10-q9",
    section: 10,
    diff: "HARD",
    q: "Under Real Estate Finance (Sections 10.7.13–10.7.18, pp. 268–271), what are the minimum borrower equity (including land), maximum direct housing-estate loan tenor, maximum grace period, and quarterly progress report deadline?",
    o: [
      "Equity ≥20%; direct loan ≤7 years; grace period max 3 years; report within 15 days",
      "Equity ≥30% (including unencumbered land); direct loan ≤5 years (including moratorium; short-term ≤2 yrs); grace period max 2 years (principal only); progress report due within 30 days after quarter-end",
      "Equity ≥30%; direct loan ≤10 years; grace period max 2 years (principal & interest); report within 45 days",
      "Equity ≥25%; direct loan ≤5 years (excluding moratorium); grace period max 1 year; report within 30 days"
    ],
    a: 1,
    e: "Pages 268, 270, and 271 specify: borrower equity ≥30% of total cost including unencumbered land; direct loans to housing estate developers ordinarily ≤5 years including moratorium (short-term ≤2 years); grace period max 2 years applying only to principal; and progress reports required not later than 30 days after quarter-end."
  },
  {
    id: "s10-q10",
    section: 10,
    diff: "HARD",
    q: "In Access Bank's Mining Framework (Sections 10.8–10.12, pp. 275–276), which subsidiary team serves as the Center of Excellence, and which specialized unit conducts the group-level risk review before approvals?",
    o: [
      "Ghana Corporate Banking team; reviewed by Domestic Credit Risk Management",
      "South Africa Corporate Banking team; reviewed by Credit Risk Management International (CRMI)",
      "Zambia Corporate Banking team; reviewed by Project Monitoring Unit",
      "Nigeria CIBD team; reviewed by On-Lending Schemes Risk Management"
    ],
    a: 1,
    e: "Sections 10.10 and 10.8.4 (pp. 275–276) designate the Corporate Banking team in South Africa as the Center of Excellence coordinating mining lending, with full FAMs reviewed by the technical team and passed to Credit Risk Management International (CRMI) for comprehensive risk review and approvals."
  },

  // ==================== SECTION 11 ====================
  {
    id: "s11-q1",
    section: 11,
    diff: "HARD",
    q: "Under Section 11.1 (Environmental and Social Risk Management, p. 278), for which E&S risk tiers must ESRM conduct independent audits/due diligence, and what global benchmark is cited?",
    o: [
      "High E&S risks only; World Trade Organization standards",
      "High and moderate E&S risks; International Finance Corporation (IFC) standards and the ESRM Manual exclusion list",
      "All retail and corporate credits regardless of risk; Basel III Pillar 2 only",
      "Low and moderate E&S risks; Equator Principles only"
    ],
    a: 1,
    e: "Section 11.1 (p. 278) requires compliance with requisite regulatory/global standards (IFC), prohibits financing activities on the ESRM Manual exclusion list, and tasks ESRM with conducting independent audits/due diligence on facilities with high and moderate E&S risks."
  },
  {
    id: "s11-q2",
    section: 11,
    diff: "HARD",
    q: "In Appendix 1 (Financial Product Type List, p. 281), which newly highlighted product category—including Green Bonds and Green Funds—is governed in conjunction with a dedicated Bank framework?",
    o: [
      "ESG Derivatives",
      "Green Debts",
      "Carbon Offset Credits",
      "Climate Syndications"
    ],
    a: 1,
    e: "Appendix 1 (p. 281) lists 'Green Debts', with footnote 'a' specifying that Green Debts (including Green Bonds, Green Funds, and other bank-determined categories) are governed in conjunction with the Bank's Green Bond Framework."
  },
  {
    id: "s11-q3",
    section: 11,
    diff: "EXPERT",
    q: "In the Risk Identification Matrix (pp. 282–284), what is the key risk-profile difference between Funded Overdrafts/Term Loans (items 1–2) and Funded Revolving/Non-revolving Loans & Discounting (items 3–4)?",
    o: [
      "Overdrafts carry Pre-settlement Risk = Yes, while Discounting does not",
      "Overdrafts & Term Loans show Market Risk = No, whereas Loans/Facilities (Revolving/Non-revolving) and Discounting show Market Risk = Yes (alongside Credit Risk and IRRBB)",
      "Term Loans carry Interest Rate Risk in the Banking Book = No, while Overdrafts carry Yes",
      "Discounting carries Settlement Risk = Yes, while Term Loans carry No"
    ],
    a: 1,
    e: "Pages 282–284 show that items 1 (Overdraft) and 2 (Term Loans) have Credit Risk = Yes, Settlement = No, Pre-Settlement = No, Market Risk = No, IRRBB = Yes; whereas items 3 (Loans/Facilities) and 4 (Discounting) have Market Risk = Yes as well."
  },
  {
    id: "s11-q4",
    section: 11,
    diff: "EXPERT",
    q: "According to the Risk Identification Matrix for Investments (Item 10: Quoted Equities, Private Equities, Bonds, Fixed Rate Notes, p. 285), how do Exchange Traded (ET) and Over The Counter (OTC) positions differ?",
    o: [
      "ET carries Market Risk = Yes; OTC carries Market Risk = No",
      "ET carries Settlement Risk = No and Pre-Settlement Risk = No, whereas OTC carries Settlement Risk = Yes and Pre-Settlement Risk = Yes (with Market Risk = No and IRRBB = Yes for both)",
      "ET carries Credit Risk = No; OTC carries Credit Risk = Yes",
      "OTC carries IRRBB = No, while ET carries IRRBB = Yes"
    ],
    a: 1,
    e: "Page 285 records that for Quoted Equities, Private Equities, Bonds, and Fixed Rate Notes, ET has Credit Risk = Yes, Settlement = No, Pre-Settlement = No, Market Risk = No, IRRBB = Yes; whereas OTC flips Settlement Risk and Pre-Settlement Risk to Yes."
  },
  {
    id: "s11-q5",
    section: 11,
    diff: "EXPERT",
    q: "How are Hedge Funds (Item 10c) and Factoring/Structured Notes (Items 7 & 9) classified in the Risk Identification Matrix (p. 285)?",
    o: [
      "Hedge Funds are both ET and OTC with Market Risk = Yes; Structured Notes have Market Risk = No",
      "Hedge Funds are strictly OTC (Settlement = Yes, Pre-Settlement = Yes, Market Risk = No, IRRBB = Yes); Factoring and Structured Notes have Market Risk = Yes and Settlement/Pre-Settlement = No",
      "Hedge Funds have Credit Risk = No; Factoring has Pre-Settlement Risk = Yes",
      "All three carry Settlement Risk = Yes and IRRBB = No"
    ],
    a: 1,
    e: "Page 285 lists Hedge Funds (10c) solely as OTC (Credit = Yes, Settlement = Yes, Pre-Settlement = Yes, Market = No, IRRBB = Yes), while Factoring (7), Placements With Banks (8), and Structured Notes (9) are NA for ET/OTC with Credit = Yes, Settlement = No, Pre-Settlement = No, Market = Yes, IRRBB = Yes."
  },
  {
    id: "s11-q6",
    section: 11,
    diff: "HARD",
    q: "In the Risk Identification Matrix (pp. 286–287), which risks apply to Non-Funded Import Letters of Credit, Acceptances, and Letters of Guarantee (Items II.1–6)?",
    o: [
      "Credit Risk = Yes, IRRBB = Yes, all others = No",
      "Credit Risk/Counterparty = Yes ONLY; Settlement, Pre-Settlement, Market Risk, and IRRBB are all No",
      "Credit Risk = Yes, Settlement Risk = Yes, Pre-Settlement = Yes, Market Risk = No",
      "Credit Risk = Yes, Market Risk = Yes, IRRBB = No"
    ],
    a: 1,
    e: "Pages 286–287 show that Non-Funded Import LCs (Sight, Usance, Mixed), Import/Export LC Acceptances, Avalized Inward Bills, Letters of Guarantee, and Export LC Confirmations are exposed ONLY to Credit Risk/Counterparty = Yes, with No in every other column."
  },
  {
    id: "s11-q7",
    section: 11,
    diff: "EXPERT",
    q: "For FX Contracts (Item 7) and Options & Futures (Item 9) in the Risk Identification Matrix (pp. 287–288), which risk profile is assigned to Exchange Traded (ET) contracts?",
    o: [
      "Credit Risk = Yes, Settlement = No, Pre-Settlement = No, Market Risk = Yes, IRRBB = No",
      "Credit Risk = No, Settlement = No, Pre-Settlement = No, Market Risk = No, IRRBB = Yes",
      "Credit Risk = No, Settlement = Yes, Pre-Settlement = Yes, Market Risk = No, IRRBB = Yes",
      "Credit Risk = Yes, Settlement = Yes, Pre-Settlement = Yes, Market Risk = Yes, IRRBB = Yes"
    ],
    a: 1,
    e: "Pages 287–288 assign Exchange Traded (ET) FX Contracts and Options & Futures (Call/Put, Exotic, Barrier/Path dependent) Credit Risk = No, Settlement = No, Pre-Settlement = No, Market Risk = No, and IRRBB = Yes (whereas OTC carries Yes for Credit, Settlement, Pre-Settlement, and IRRBB)."
  },
  {
    id: "s11-q8",
    section: 11,
    diff: "EXPERT",
    q: "How are Interest Rate Swaps/Structures & FRAs (Item 8: Range Accrual, Plain Vanilla, Inverse Floaters, Asset Swaps, Step-ups, p. 287) classified in the Matrix?",
    o: [
      "ET only, with Credit Risk = No and Market Risk = Yes",
      "OTC, with Credit Risk = Yes, Settlement = Yes, Pre-Settlement = Yes, Market Risk = No, and IRRBB = Yes",
      "OTC, with Market Risk = Yes and IRRBB = No",
      "Both ET and OTC, with Settlement = No and Pre-Settlement = Yes"
    ],
    a: 1,
    e: "Item 8 on page 287 classifies all Interest Rates WAPS/Structures & FRAs under OTC with Credit Risk = Yes, Settlement Risk = Yes, Pre-Settlement Risk = Yes, Market Risk = No, and Interest Rate Risk in the Banking Book = Yes."
  },
  {
    id: "s11-q9",
    section: 11,
    diff: "HARD",
    q: "What overarching rule does the Note at the end of the Risk Identification Matrix (p. 288) add regarding Foreign Exchange Risk and Gold?",
    o: [
      "Only Trading Book FX derivatives are exposed to Foreign Exchange Risk",
      "All assets and liabilities of the bank (on and off balance sheet) denominated in currencies other than the reporting currency are exposed to Foreign Exchange Risk (including gold) in addition to the matrix risks",
      "Gold is excluded from Foreign Exchange Risk and treated purely under Equity Risk",
      "Off-balance sheet items denominated in foreign currency are exempt from Foreign Exchange Risk"
    ],
    a: 1,
    e: "The Note on page 288 states: 'Foreign Exchange Risk (including gold) - All assets and liabilities of the bank (on and off balance sheet) that are denominated in currencies other than reporting currency are exposed to foreign exchange risk in addition to the risks identified above.'"
  },
  {
    {
    id: "s11-q10",
    section: 11,
    diff: "HARD",
    q: "In the Risk Identification Matrix (p. 285), which columns are marked 'Yes' for Leveraged Finance (Item 11) and Syndicated Lending (Item 12)?",
    o: [
      "Credit Risk, Market Risk, and IRRBB",
      "Credit Risk and IRRBB only (Settlement, Pre-Settlement, and Market Risk are No)",
      "Credit Risk and Settlement Risk only",
      "Credit Risk, Pre-Settlement Risk, and Market Risk"
    ],
    a: 1,
    e: "Items 11 and 12 on page 285 show that Leveraged Finance and Syndicated Lending carry Credit Risk/Counterparty = Yes and Interest Rate Risk in the Banking Book (IRRBB) = Yes, while Settlement Risk, Pre-Settlement Risk, and Market Risk are all marked No."
  },

  // ==================== SECTION 12 ====================
  {
    id: "s12-q1",
    section: 12,
    diff: "HARD",
    q: "Under Section 12.1 (Digital Lending, p. 279), which six central objectives define Access Bank's digital lending process, and which two companion frameworks govern it?",
    o: [
      "Zero collateral, instant write-off, automated FX, agency fees, staff loans, and SME scaling; governed by CBN Microfinance Policy",
      "Increased operational efficiency, driving scale with existing customers, reaching new customers, improving customer experience, addressing operational risk issues, and ensuring cyber security/safety; governed with the Digital Lending Framework and Digital Risk Management Framework",
      "Eliminating credit bureaus, bypassing KYC, lowering CAR, increasing TODs, automating restructuring, and hedging oil prices; governed by Market Risk Policy",
      "Paperless offer letters, open-ended guarantees, and automated GSI waivers; governed by Basel II Pillar 3"
    ],
    a: 1,
    e: "Section 12.1 (p. 279) lists those exact six central objectives for loans applied for, disbursed, and managed through digital channels, and directs staff to the Digital Lending Framework and Digital Risk Management Framework."
  },
  {
    id: "s12-q2",
    section: 12,
    diff: "EXPERT",
    q: "In the Setting of Exposure and Risk Limits note (p. 290), what fundamental distinction separates an Exposure Limit (EL) from a Risk Limit (RL), and what is their typical review horizon?",
    o: [
      "EL applies only to Trading Book; RL applies only to Banking Book; both set for 5 years",
      "EL sets a ceiling across books/dimensions to avoid concentration risk, whereas RL considers sensitivity and volatility of risk factors (potential losses); both are typically set for one year",
      "EL measures expected loss; RL measures unexpected loss; both set quarterly",
      "EL applies to retail loans; RL applies to corporate loans; both set monthly"
    ],
    a: 1,
    e: "Page 290 explains that Exposure Limits (EL) cap concentration across dimensions (industry, geography, sector, counterparty), whereas Risk Limits (RL) capture sensitivity and volatility of risk factors because two equal-sized exposures can carry totally different potential losses. Both are typically set for one year."
  },
  {
    id: "s12-q3",
    section: 12,
    diff: "EXPERT",
    q: "Under 'Defining Risk Appetite' (Section 5.2.20, p. 292), which quantitative examples illustrate Access Bank's solvency-based and rating-based risk tolerance themes?",
    o: [
      "Not risking more than 10% of regulatory capital; not allowing external rating to fall by more than 1 notch",
      "Not risking more than 25% of regulatory capital; not allowing external rating to fall by more than 2 notches",
      "Not risking more than 40% of regulatory capital; not allowing external rating to fall by more than 3 notches",
      "Not risking more than 15% of total assets; maintaining an internal rating of 1 only"
    ],
    a: 1,
    e: "Section 5.2.20 (p. 292) gives the exact illustrative tolerance examples: a solvency-based theme of not risking more than 25% of regulatory capital, and a rating-based theme of not allowing external rating to fall by more than 2 notches."
  },
  {
    id: "s12-q4",
    section: 12,
    diff: "EXPERT",
    q: "According to Sections 5.2.23–5.2.24 (p. 293), how do (a) product complexity and (b) liquidity/tradability of risk-transfer instruments affect the Bank's Risk Appetite?",
    o: [
      "Higher product complexity increases risk appetite; higher liquidity lowers risk tolerance",
      "Higher product complexity lowers the ability to measure risks due to model risks (limiting risk tolerance); higher liquidity/tradability of risk-transfer instruments increases the ability to tolerate risks",
      "Both higher product complexity and higher liquidity reduce risk appetite equally",
      "Neither product complexity nor market liquidity affects risk tolerance once BOD sets limits"
    ],
    a: 1,
    e: "Sections 5.2.23–5.2.24 (p. 293) state that higher product complexity reduces risk measurability due to model risks (limiting risk tolerance), while higher liquidity of risk-transfer instruments improves the bank's ability to tolerate more risks."
  },
  {
    id: "s12-q5",
    section: 12,
    diff: "EXPERT",
    q: "How does correlation among risks influence Risk Appetite under Section 5.2.25 (p. 293)?",
    o: [
      "Higher possibility of concurrent losses across credit, market, and operational risks increases risk tolerance",
      "Lower correlation between corporate and retail credit risks leads to a higher risk appetite for credit risk, whereas higher possibility of concurrent losses across risk types lowers risk tolerance",
      "Intra-risk correlation has no impact on risk appetite, only cross-border correlation matters",
      "Lower correlation between corporate and retail credit risks reduces risk appetite for credit risk"
    ],
    a: 1,
    e: "Section 5.2.25 (p. 293) explains that higher possibility of concurrent losses across credit, market, and operational risks lowers risk tolerance, while lower intra-risk correlation (e.g., between corporate and retail credit risks) supports a higher risk appetite for credit risk."
  },
  {
    id: "s12-q6",
    section: 12,
    diff: "HARD",
    q: "Under Acceptable Standards in Setting Risk Appetite (Section 5.2.26, p. 293), why must Risk Appetite NOT be set unilaterally by either business or risk functions?",
    o: [
      "Because CBN requires external auditors to draft the Risk Appetite statement",
      "Because unilaterally set risk appetite will be biased either toward business (more risk taking) or risk (less risk taking), instead of balancing risk-return trade-offs through dialogue",
      "Because only the Subsidiary MDs are authorized to determine Risk Appetite",
      "Because Risk Appetite must be set solely by the Funds Transfer Pricing engine"
    ],
    a: 1,
    e: "Section 5.2.26 (p. 293) mandates setting Risk Appetite through a dialogue between risk-taking and business functions after carefully considering the risk-return trade-off, warning that unilateral setting introduces bias."
  },
  {
    id: "s12-q7",
    section: 12,
    diff: "EXPERT",
    q: "In the List of Abbreviations (pp. 294–295), what do DAUD, DAUE, and DPG stand for respectively?",
    o: [
      "Direct Advance Under Default, Direct Asset Under Escrow, Deferred Principal Guarantee",
      "Drawings Against Uncleared Drafts, Drawings Against Uncleared Effects, Deferred Payment Guarantee",
      "Daily Audit Underwriting Data, Default Asset Unsecured Exposure, Direct Performance Guarantee",
      "Debt Amortization Under Distress, Deferred Asset Utilization Entry, Domestic Payment Guarantee"
    ],
    a: 1,
    e: "Pages 294–295 expand: DAUD = Drawings Against Uncleared Drafts; DAUE = Drawings Against Uncleared Effects; and DPG = Deferred Payment Guarantee."
  },
  {
    id: "s12-q8",
    section: 12,
    diff: "HARD",
    q: "According to pages 295–296, which set of expansions for EFSV, OSUC, RDS, and SEDOL is completely accurate?",
    o: [
      "Effective Fair Sale Value; Outstanding Secured Unpaid Credits; Risk Data System; Securities Exchange Daily Official List",
      "Expected Forced Sale Value; Outstanding and Unused Commitments; Reference Data Set; Stock Exchange Daily Official List",
      "Estimated Financial Salvage Value; Overdue Short-term Unsecured Credit; Regulatory Default Standard; Sovereign Equity Daily Official List",
      "Expected Future Sale Value; Obligor Single Unimpaired Ceiling; Risk Rating Data Source; Secondary Exchange Daily Official List"
    ],
    a: 1,
    e: "Pages 295–296 define: EFSV = Expected Forced Sale Value, OSUC = Outstanding and Unused Commitments, RDS = Reference Data Set, and SEDOL = Stock Exchange Daily Official List."
  },
  {
    id: "s12-q9",
    section: 12,
    diff: "HARD",
    q: "In the List of Abbreviations and Acronyms (pp. 294–298), what do AIRB, FIRB, RRLE, and RRS stand for?",
    o: [
      "Automated Internal Risk Benchmark, Fixed Internal Risk Base, Risk Review Limit Exception, Rapid Risk System",
      "Advanced Internal Rating Based, Foundation Internal Rating Based, Risk Rating Limit Exceptions, Rapid Risk Screen",
      "Annual Internal Review Board, Federal Internal Risk Bureau, Regulatory Risk Limit Exposure, Risk Reporting Standard",
      "Advanced Interest Rate Basis, Floating Interest Rate Benchmark, Residual Risk Loss Estimate, Retail Risk Scorecard"
    ],
    a: 1,
    e: "Pages 294–296 expand: AIRB = Advanced Internal Rating Based; FIRB = Foundation Internal Rating Based; RRLE = Risk Rating Limit Exceptions; and RRS = Rapid Risk Screen."
  },
  {
    id: "s12-q10",
    section: 12,
    diff: "HARD",
    q: "In the List of Abbreviations (pp. 294–297), what do CIBD, CBD, PF, and TCC stand for?",
    o: [
      "Central Investment Banking Desk, Commercial Business Desk, Portfolio Fund, Total Credit Ceiling",
      "Corporate and Investment Banking Division, Commercial Banking Division, Provident Fund, Tax Clearance Certificate",
      "Credit Information Bureau Department, Central Bank Directive, Project Finance, Total Collateral Coverage",
      "Corporate Institutional Banking Division, Consumer Banking Division, Pension Fund, Trade Credit Certificate"
    ],
    a: 1,
    e: "Pages 294, 296, and 297 expand: CIBD = Corporate and Investment Banking Division; CBD = Commercial Banking Division; PF = Provident Fund; and TCC = Tax Clearance Certificate."
  }
];
