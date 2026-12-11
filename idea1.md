## PHASE 0: ABSORB
 
**Primary Users & Top Three Decision-Relevant Facts**

* **Plant Operator / QC Analyst:** First to observe departures or OOS/OOT runs; measured on output/turnaround and fears blame or "testing into compliance" accusations; loses context at shift-end transcription or scratchpad seams `[PACK:Sec2, Sec3]` `[INFERRED]`.
* **QA Investigator / Assigned SME:** Performs ~80%+ of evidence gathering and RCA drafting `[PACK:Sec2]` `[INFERRED]`; measured on 30-day SOP closure SLAs (not statute) `[PACK:Sec1]`; searches history by memory/keywords and drafts in offline Word, missing cross-category repeats `[PACK:Sec3, PP-06]`.
* **QA Reviewer / Approver & EU QP:** Holds sole non-delegable legal authority over disposition, extensions, and closure (`21 CFR § 211.22`, `EU Annex 16`) `[PACK:REQ-02]`; fears signing flawed RCAs causing recalls/483s `[PACK:Sec2]`; faces rubber-stamping risk if cycles accelerate without stronger gates `[PACK:Sec2]`.
* **Invisible Veto Holders (Validation/CSV, Document Control, LMS, ERP Planners):** Rarely modeled at intake yet block CAPA closure until IQ/OQ testing, SOP effective dates, training, and ERP holds complete `[PACK:Sec2]`.

**What Contested Hypotheses Imply for Product Design**

* **`H1` (Paper/silos) vs. `H5` (Digital integration gap) `[CONTESTED]`:** `H1` prioritizes frictionless floor/lab capture; `H5` prioritizes cross-system ERP/LIMS/CMMS lineage. The product must deliver value under both without assuming paper or full digitization `[PACK:Sec5, GAP-08]`.
* **`H2` (Intake context loss) vs. `H3` (Weak RCA rigor, `SUPPORTED on enforcement documents only`) `[CONTESTED]`:** `H2` requires structured capture at detection; `H3` requires QA gates challenging "human error" and enforcing multi-batch scope even when data is present `[PACK:Sec5, GAP-09]`.

**Hard Constraints & Defect Handling**

* Humans approve every official record; AI stays provisional until signed with re-authentication (**design choice**, stricter reading of `§ 11.200`, never a legal claim) and visible signature meaning (`PR-03`, `PR-05`) `[PACK:Sec6]`.
* Infrastructure lives on ServiceNow broadly; organizer mandates Now Assist (Summary, 5-Why, AI Search, Knowledge Generation) and tables for Sites, Equipment, Batches, Deviations, CAPAs, Effectiveness Checks `[USER-DECIDED]` `[PACK:Sec6]`.
* **Re-keyed Criteria:** `SC-04a` (`PR-02`), `SC-04b` (`PR-05`), `SC-04c` (`PR-06`), `SC-06a` (`PR-09`), `SC-06b` (`PR-10`). `AI Guardian` is **configurable** with zero factual-accuracy guarantee (`GAP-07`). `H3`, `H4`, `H6` are labeled **SUPPORTED on enforcement documents only**.
* **Additional Defects Found:** (1) 2026 FDA AI enforcement rests on one secondary blog (`Rhizome AI`) without a Warning Letter ID `[PACK:Self-Check]`; (2) ServiceNow docs warn some AI skills are unavailable in Regulated Markets (`KB2593939`) `[SEARCHED: Now Assist for Vault, Zurich Dec 2025]`.

**Missing Facts Searched & Resolved `[SEARCHED]**`

* **Process Mining:** Idle-time analysis, touchpoint analysis, Now Assist work-notes analysis `[SEARCHED:` [Process Mining RN](https://www.servicenow.com/docs/r/delta-zurich-brazil/brazil-zurich-processmining-release-notes.html)`, Zurich–Brazil Nov 2026]`.
* **Mobile Platform:** Offline mode, single/multi/grouped barcode scanning, mobile re-auth `[SEARCHED:` [Mobile Docs](https://www.servicenow.com/docs/r/zurich/mobile/offline-end-user.html)`, Zurich Jul 2025]`.
* **ATF & Decision Tables:** Automated Test Framework (active by default; Workspace Page Inspector, Code Coverage) & Decision Tables `[SEARCHED:` [ATF RN](https://www.servicenow.com/docs/r/australia/delta-zurich-australia/australia-zurich-automatedtestframework-release-notes.html)`, Zurich–Australia Nov 2026]`.
* **MCP, Zero Copy, Playbooks, Doc Extraction, Vault:** `AIAS MCP Client` + `MCP Server Console` + `AI Gateway` (Zurich P9/Aus P2) `[SEARCHED:` [Action Fabric](https://www.servicenow.com/community/servicenow-otto-articles/action-fabric-mcp-server-mcp-client-and-a2a-explained/ta-p/3557794)`, Jun 2026]`; `Zero Copy Connector for ERP` `[SEARCHED:` [ERP Canvas RN](https://www.servicenow.com/docs/r/zurich/release-notes/erp-canvas-rn.html)`, Zurich 2025]`; `Playbook Experience` & `Extract information from documents` `[SEARCHED:` [Playbook Docs](https://www.servicenow.com/docs/r/zurich/build-workflows/workflow-studio/playbook-ui.html)`, Zurich Jul 2025]`; `ServiceNow Vault` / `Security Center` `[SEARCHED:` [Vault Docs](https://www.servicenow.com/docs/r/zurich/platform-security/data-privacy-classic/configure-now-assist-data-privacy.html)`, Zurich Jul 2025]`.

## PHASE 1: TWO MAPS

### 1A. Problem-Pull Map (5 Derived Problem Territories)

1. **Territory 1 — Effortless, Complete Point-of-Event Capture (`GAP-08`, `PP-01`, `PP-02`; `H1` `[CONTESTED]`, `H2` `[CONTESTED]`):**
*Ideal user end state:* An operator or QC analyst logs an anomaly in under two minutes where it happens—with batch, equipment, calibration state, and raw context attached intact—without pocket scratchpads, shift-end transcription, or fear of blame.
2. **Territory 2 — Live Blast-Radius & Cross-Silo Visibility (`GAP-08`, `PP-01`, `PP-05`, `PP-06`; `H5` `[CONTESTED]`):**
*Ideal user end state:* The moment a deviation, OOS, or complaint opens, the investigator sees every shared-equipment lot, calibration-window batch, and prior similar failure across categories without hunting through ERP, LIMS, CMMS, or Excel release-blocker sheets.
3. **Territory 3 — Defensible, Evidence-Backed Investigation Rigor (`GAP-06`, `GAP-07`, `GAP-09`, `PP-03`, `PP-04`, `PP-07`, `PP-10`; `H3`, `H4`, `H6` `[SUPPORTED on enforcement documents only]`):**
*Ideal user end state:* Investigators draft grounded, inspector-ready RCAs inside one workspace (no offline Word redlining), unsupported "human error" or passing-end-test dismissals are challenged before sign-off, and AI drafting stays clearly provisional and source-linked until a qualified human approves it.
4. **Territory 4 — Real Recurrence Closure & Veto-Holder Alignment (`GAP-10`, `PP-03`, `PP-08`; `H3`, `H4`, `H6` `[SUPPORTED on enforcement documents only]`):**
*Ideal user end state:* CAPAs never close on paperwork alone; Validation, Document Control, and LMS dependencies are visible up front, due-date extensions are formally governed, and final closure waits until an independent QA verifier confirms pre-set quantitative criteria across sufficient real batch volume.
5. **Territory 5 — Inspection-Ready Trust, Auditability & Intended-Use Credibility (`GAP-01`, `GAP-02`, `GAP-03`, `GAP-04`, `GAP-05`, `GAP-11`, `GAP-12`, `PP-09`):**
*Ideal user end state:* QA approvers and auditors inspect a complete, un-obscured timeline—including field changes, permanent AI prompt/edit provenance, meaning-bound re-authenticated signatures, role-isolated batch data, and intended-use test evidence—without admin bypass exposure or implausible synthetic data.

### 1B. Platform-Push Map (Whole ServiceNow Platform)

| Official Name | What It Does | Release / Entitlement | What It Makes Possible for User | Gaps / Pains |
| --- | --- | --- | --- | --- |
| **Playbook Experience** (Workflow Studio + Configurable Workspace) | Visual stage-gated lifecycle orchestration in workspace `[SEARCHED:` [Playbook Docs](https://www.servicenow.com/docs/r/zurich/build-workflows/workflow-studio/playbook-ui.html)`, Zurich Jul 2025]` | Zurich+; Core Platform | Guides 6-phase Deviation & 8-phase CAPA in one workspace, killing offline Word/Excel | `PP-01, 03`, `GAP-08, 10` |
| **Decision Tables** | Auditable rule tables separating logic from flows `[SEARCHED:` [Decision Tables RN](https://www.servicenow.com/docs/r/australia/delta-zurich-australia/australia-zurich-decisiontables-release-notes.html?contentId=PBMaF2ONL0VGOcXaHBU2tA)`, Zurich–Aus Nov 2026]` | Zurich–Australia; Core | Deterministic severity triage, 3-day FAR / 15-day AE clock triggers, escalation rules | `PP-07, 10`, `GAP-08` |
| **Workflow Data Fabric — Zero Copy Connector for ERP** | Queries remote SAP ECC/S/4HANA tables without copying data `[SEARCHED:` [ERP Canvas RN](https://www.servicenow.com/docs/r/zurich/release-notes/erp-canvas-rn.html)`, Zurich 2025]` | Zurich+; WDF entitlement (`UNKNOWN` on hackathon) | Live ERP lot genealogy & quarantine-hold visibility inside QMS without manual re-entry | `PP-01, 05`, `GAP-08` (`H5`) |
| **AI Skill Kit & Now Assist** | Custom prompts, Flow/AI Search grounding, Summary, Knowledge Gen `[PACK:S-09]` | Xanadu–Brazil; Now Assist SKU | Grounded 5-Why drafting, cross-category search, SOP drafts, provisional text return | `PP-03, 06`, `GAP-06, 09` |
| **Now Assist Document Extraction** (`Extract information from documents`) | Extracts structured fields from PDFs/scans `[SEARCHED:` [Enable AI Docs](https://www.servicenow.com/docs/r/zurich/intelligent-experiences/document-intelligence/document-intelligence-landing.html)`, Zurich Jul 2025]` | Zurich+; Now Assist SKU (legacy DocIntel deprecation flagged) | Parses paper BMR pages, calibration certs, complaint PDFs into provisional intake fields | `PP-01, 02`, `GAP-08` (`H1`) |
| **AI Agent Studio + AIAS MCP Client + AI Gateway** | Multi-step agents calling external MCP servers with governance `[SEARCHED:` [MCP Client Docs](https://www.servicenow.com/docs/r/intelligent-experiences/add-mcp-client-on-ai-agent-studio.html)`, Zurich P9/Aus P2 Jun 2026]` | Zurich P9/Aus P2+; AI Agent Studio + AI Control Tower | Connects agents to LIMS/CMMS/external RAG verifiers via standard MCP without brittle glue | `GAP-07, 08, 09` |
| **AI Guardian** | Configurable SLM prompt-injection (S12) & offensiveness (S1–S11) guardrails `[PACK:S-09]` | Zurich–Australia; Now Assist SKU (OFF by default on custom skills) | Blocks prompt manipulation on custom skills (no hallucination check) | `GAP-07` |
| **Process Mining** | Maps real event transitions, idle-time wait queues, touchpoints, work-notes AI `[SEARCHED:` [Process Mining RN](https://www.servicenow.com/docs/r/delta-zurich-brazil/brazil-zurich-processmining-release-notes.html)`, Zurich–Brazil Nov 2026]` | Yokohama–Brazil; Process Mining license (`UNKNOWN` on hackathon) | Proves where investigations stall (QA vs. SME vs. LMS) and detects premature closure loops | `PP-03, 08, 10`, `H4` |
| **Managed Documents / Document Management (`ds_*`) & KM Advanced** | Versioned check-out/in, review/approval, retirement `[PACK:Atlas 2.6]` | All thru Brazil; Core / KM Advanced | Links CAPA-driven SOP revisions directly to controlled document effective dates | `PP-03`, invisible actors |
| **Mobile Agent / Now Mobile** | Offline mode, single/multi/grouped barcode scan, photo capture, mobile re-auth `[SEARCHED:` [Barcode Scanning](https://www.servicenow.com/docs/r/zurich/mobile/sg-mobile-scanning.html)`, Zurich Jul 2025]` | Zurich+; Core Mobile | Floor operators scan GS1 `AI (10)` batch/asset barcodes offline with photos—no scratchpads | `PP-01, 02`, `GAP-08` (`H1`) |
| **Platform Analytics** | Role-secured dashboards & PA time-series snapshots `[PACK:Atlas 2.8]` | Yokohama–Brazil; Core (PA Pro for snapshots) | Live severity backlog, overdue CAPAs, repeat root causes, EC pass/fail trends | `PP-06, 08`, `SC-05` |
| **Approval with e-Signature (`com.glide.e_signature_approvals`) & Security Center / Vault** | Credential re-entry approvals; Access Controls Auditor, Privileged Identity monitoring, Data Privacy `[PACK:Atlas 2.4]` `[SEARCHED:` [Vault Docs](https://www.servicenow.com/docs/r/zurich/platform-security/data-privacy-classic/configure-now-assist-data-privacy.html)`, Zurich Jul 2025]` | Xanadu–Brazil; Core Plugin / Vault SKU | Re-authenticated sign-off gates + continuous monitoring of `audit_admin` / `Admin overrides` | `GAP-01, 04, 05, 12` |
| **Automated Test Framework (ATF)** | Automated UI/Workspace/script tests + Code Coverage `[SEARCHED:` [ATF RN](https://www.servicenow.com/docs/r/australia/delta-zurich-australia/australia-zurich-automatedtestframework-release-notes.html)`, Zurich–Aus Nov 2026]` | Zurich–Australia; Active by default | Generates repeatable OQ/regression validation evidence for intended-use compliance | `GAP-11`, `PR-10`, Validation/CSV |
| **CORE™ for Life Sciences & IRM** | OOB release SDLC validation docs & Policy/Audit/Risk suite `[PACK:Atlas 2.10]` | Community (free) / IRM SKU | Anchors intended-use validation posture (no OOB pharma QMS) | `GAP-11`, `PR-10` |

### 1C. Beyond-Platform Lens (Not Commitments)

| Technology Lens | Problem Class Suited | Regulatory Risks | Attachment to ServiceNow |
| --- | --- | --- | --- |
| **External Hybrid RAG + Citation Verifier** | Cross-category semantic recall & claim-level hallucination checks (`GAP-07, 09`) | Hallucination if unverified; second index to validate under Annex 11 | Read-only MCP tool via `AIAS MCP Client` or REST; outputs land in provisional table only |
| **External Agent Frameworks** | Complex multi-system investigative reasoning | Non-determinism; opaque decision chains (`Annex 22`) | Invoked only as read-only advisor via MCP/REST; zero direct DB writes |
| **MCP Servers (LIMS/CMMS/CDS)** | Live calibration-window & instrument-log tracing (`GAP-08`, `H5`) | Service-account attribution loss; interface validation | Native `AIAS MCP Client` governed by `AI Gateway` |
| **Rule & Anomaly Detection** | Statistical OOT drift, repeat-CAPA spikes, zero-batch EC traps (`GAP-10`) | False positives/negatives; threshold governance | Scheduled script/API posting provisional alerts into ServiceNow |
| **Knowledge Graphs** | Multi-hop blast-radius lineage (`Batch <-> Equipment <-> Excipient <-> Complaint`) | Graph sync lag vs. system of record | Sidecar graph queried via MCP/REST or modeled natively via ServiceNow reference tables |
| **External Process Mining** | Cross-system (ERP+LIMS+QMS) bottleneck analysis | Exporting GxP metadata outside validated boundary | Read-only export / API if native Process Mining unavailable |
| **External Workflow Orchestration** | Cross-plant ERP/MES/WMS physical holds | Split audit trails across two engines | Integration Hub / webhooks; ServiceNow stays approval authority |
| **Speech & Vision Capture** | Hands-free cleanroom voice notes; defective-unit photo inspection (`C07`) | Transcription errors; PII/unstructured audio retention | Mobile attachment -> provisional transcript requiring human review |
| **Simulation / Synthetic Data** | Plausible multi-month pharma datasets avoiding implausibility tells (`GAP-11`) | Fake timelines/IDs destroying judge trust if unvalidated | Offline Python generator loaded via Import Sets/Transform Maps |

## PHASE 2: DIVERGE

### Family A — Point-of-Event & Frictionless Capture

**C1 — Cleanroom Barcode & Photo Intake** *(Platform-Push | Remove-a-Step)*

* **User/moment:** Night-shift Operator spotting tablet weight drift `[PACK:Sec3]`.
* **Problem:** `GAP-08`, `PP-01`, `PP-02`, `H1` `[CONTESTED]`.
* **Idea `[IDEA]`:** Scan GS1 `AI (10)` batch/equipment barcodes offline, snap HMI photo, submit 90-second intake—eliminating scratchpads and shift-end retyping.
* **ServiceNow:** Mobile Agent offline/barcode `[SEARCHED: Mobile Docs, Zurich Jul 2025]`; custom tables `[PACK:Atlas 4A]`.
* **Extra tech:** None.
* **AI vs. Human:** No AI; operator confirms scanned IDs with authorship attribution.
* **Not over-produced:** Replaces paper seams rather than reskinning a desktop ticket.
* **Biggest failure:** No cleanroom tablets or blame-driven logging delays (`H4`).

**C2 — Paper-BMR & Complaint PDF Harvester** *(Combination | Problem-Pull)*

* **User/moment:** Site QA receiving scanned BMRs or emailed complaint PDFs `[PACK:Sec3]`.
* **Problem:** `GAP-08`, `PP-01`, `PP-02`, `H1`/`H2` `[CONTESTED]`.
* **Idea `[IDEA]`:** Parse uploaded BMR scans, calibration certs, or complaint PDFs into provisional intake fields with source snippets for one-click human verification.
* **ServiceNow:** Now Assist Document Extraction `[SEARCHED: Enable AI Docs, Zurich Jul 2025]`; Configurable Workspace.
* **Extra tech:** Vision/OCR fallback if legacy DocIntel is deprecated `[SEARCHED: Community, Jan 2026]`.
* **AI vs. Human:** AI extracts provisional fields; QA verifies every value (`PR-05`).
* **Not over-produced:** Attacks paper transcription loss rather than generic summarization.
* **Biggest failure:** Poor handwriting OCR introduces silent transcription errors.

**C3 — Lab Phase-1 OOS Lockbox** *(Problem-Pull | Failure Inversion: `C01, C03, C10`)*

* **User/moment:** QC Analyst spotting a failing HPLC peak pre-retest `[PACK:Sec3]`.
* **Problem:** `GAP-08`, `PP-07`, `H3` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Logging an OOS locks retest authorization until a Phase-1 Lab Checklist (chromatograms, math, calibration) is signed by QC Supervisor—inverting "testing into compliance."
* **ServiceNow:** Playbooks `[SEARCHED: Playbook Docs, Zurich Jul 2025]`; Decision Tables `[SEARCHED: Nov 2026]`; e-Signature `[PACK:Atlas 4A]`.
* **Extra tech:** None.
* **AI vs. Human:** Optional anomaly hint; QC Supervisor signs Phase-1 outcome (`PR-03`).
* **Not over-produced:** Enforces FDA 2022 OOS gate instead of a generic status dropdown.
* **Biggest failure:** Analysts delay QMS entry to preserve informal lab freedom (`H4`).

### Family B — Blast-Radius & Organizational Memory

**C4 — Calibration-Window Blast-Radius Radar** *(Combination | Failure Inversion: `C04, C08, C11` | Data Exhaust)*

* **User/moment:** Maintenance/QA logging out-of-tolerance equipment or shared-asset residue `[PACK:Casebook C08, C11]`.
* **Problem:** `GAP-08`, `PP-05`, `H5` `[CONTESTED]`.
* **Idea `[IDEA]`:** Selecting an asset and last passing calibration automatically computes every batch processed/tested in that exposure window, pre-populating multi-batch scope.
* **ServiceNow:** Workflow Studio; `Zero Copy Connector` `[SEARCHED: Zurich 2025]`; `AIAS MCP Client` `[SEARCHED: Jun 2026]`; 6-entity tables.
* **Extra tech:** Read-only CMMS/LIMS MCP adapter for calibration/run logs.
* **AI vs. Human:** Deterministic query + AI summary; QA signs disposition (`PR-04`).
* **Not over-produced:** Automates multi-lot scoping missed in 5 WLs (`C01, 04, 06, 08, 11`).
* **Biggest failure:** Incomplete legacy asset-to-batch links yield false-empty blast radii.

**C5 — Cross-Category Repeat Hunter** *(Problem-Pull | Time)*

* **User/moment:** QA Investigator starting RCA unaware of matching "Maintenance"/"Complaint" records `[PACK:Sec3]`.
* **Problem:** `GAP-07`, `GAP-09`, `PP-06`, `H3` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Hybrid retrieval surfaces disguised historical repeats across categories, equipment classes, and complaints with verified claim-to-citation links.
* **ServiceNow:** AI Search `[PACK:S-09]`; `AIAS MCP Client` + `AI Gateway` `[SEARCHED: Jun 2026]`.
* **Extra tech:** FastMCP hybrid RAG + citation verifier (`AI Guardian` lacks hallucination checks `[PACK:S-09]`).
* **AI vs. Human:** AI scores provisional matches; investigator selects precedents (`PR-05, 06`).
* **Not over-produced:** Fixes cross-table vocabulary drift with verifiable citations.
* **Biggest failure:** External RAG triggers EU Annex 11 validation boundary pushback.

**C6 — Live Batch-Genealogy Release Board** *(Platform-Push | Boring-but-Valuable)*

* **User/moment:** QA Approver / EU QP reviewing Friday shipment holds `[PACK:Sec3]`.
* **Problem:** `GAP-08`, `PP-01`, `PP-03`, `H5` `[CONTESTED]`.
* **Idea `[IDEA]`:** One role-restricted Workspace view unites `Batch` status, ERP quarantine holds, open deviations, and CAPA blockers—killing shadow Excel "Release Blocker" sheets.
* **ServiceNow:** Configurable Workspace; Platform Analytics `[PACK:Atlas 4A]`; `Zero Copy Connector` `[SEARCHED: Zurich 2025]`.
* **Extra tech:** None.
* **AI vs. Human:** Now Assist summarizes blockers per batch; QA/QP signs release/reject (`PR-04`).
* **Not over-produced:** Replaces the #1 shadow spreadsheet rather than a cosmetic dashboard.
* **Biggest failure:** ERP hold sync lag pushes teams back to Excel.

### Family C — Skeptical Investigation & Human-Gated AI

**C7 — Red-Team "Human Error" Challenger** *(Combination | Failure Inversion: `C02, C03, C05`)*

* **User/moment:** Investigator drafting a 5-Why concluding "operator error — retrain" `[PACK:Casebook C03]`.
* **Problem:** `GAP-06`, `GAP-07`, `GAP-09`, `PP-04`, `H3` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Skeptical 5-Why skill cross-checks SOP revisions, training dates, and equipment drift, challenging unsupported "human error"/"undetermined" drafts in a provisional panel pre-QA submission.
* **ServiceNow:** AI Skill Kit + AI Guardian (ON) `[PACK:S-09]`; Playbooks `[SEARCHED: Zurich Jul 2025]`.
* **Extra tech:** MCP citation verifier ensuring challenges cite real record IDs.
* **AI vs. Human:** AI outputs provisional critique; investigator edits, QA decides (`PR-05, 06`).
* **Not over-produced:** Challenges lazy 5-Whys instead of generating textbook templates.
* **Biggest failure:** Rigid pushback annoys investigators into boilerplate gaming.

**C8 — Permanent AI Provenance Ledger** *(Problem-Pull | Regulation-as-Feature)*

* **User/moment:** QA Reviewer auditing an AI-assisted investigation 18 months later during FDA inspection `[PACK:Sec6]`.
* **Problem:** `GAP-03`, `GAP-06`, `PP-09`.
* **Idea `[IDEA]`:** Every Now Assist call logs prompt, model version, cited IDs, raw AI text, and human edit-delta into a permanent audited table (`u_gxp_ai_provenance`) retained past batch expiry.
* **ServiceNow:** Custom audited table (`audit=true`); AI Skill Kit wrapper subflow `[PACK:S-09, Atlas 4A]`.
* **Extra tech:** None.
* **AI vs. Human:** AI writes only to provisional ledger; human promotes edited text to GxP fields (`PR-02, 05`).
* **Not over-produced:** Closes ServiceNow's documented 180-day `sys_generative_ai_log` purge.
* **Biggest failure:** Copy-pasting from Now Assist Panel bypasses the wrapper if uncontrolled.

**C9 — Aviation CRM Just-Culture Playbook** *(Platform-Push | `[ANALOGY]`)*

* **User/moment:** Supervisor & Investigator interviewing a night-shift operator after a slip `[PACK:Sec2]`.
* **Problem:** `PP-04`, `PP-10`, `H4` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Modeled on **NTSB / Aviation CRM** `[ANALOGY]` (*transfers:* non-punitive human-factors taxonomy; *does not transfer:* non-binding advisories vs. binding `§ 211.22` holds). Playbook requires evaluating SOP clarity, ergonomics, and tooling before operator blame.
* **ServiceNow:** Playbooks `[SEARCHED: Zurich Jul 2025]`; Decision Tables `[SEARCHED: Nov 2026]`.
* **Extra tech:** None.
* **AI vs. Human:** AI suggests human-factors probes; human records findings, QA approves.
* **Not over-produced:** Embeds behavioral RCA rigor rather than passive fields.
* **Biggest failure:** Checklists alone cannot cure a punitive culture (`H4`).

### Family D — Time, Effectiveness & Invisible Veto Holders

**C10 — Volume-Gated Effectiveness Vault** *(Problem-Pull | Time)*

* **User/moment:** QA Verifier checking a CAPA 90 days after SOP/training finishes `[PACK:Sec1, Sec6]`.
* **Problem:** `GAP-10`, `PP-08`, `H3`/`H4` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Pre-set quantitative EC criteria lock pre-implementation. Completed CAPAs stay *Pending Effectiveness Verification* until *both* calendar window AND live subsequent `Batch` count pass, signed by independent QA (owner blocked); failure spawns reopened RCA.
* **ServiceNow:** Custom `CAPAs`/`Effectiveness Checks` tables; Workflow Studio; `task_sla`; e-Signature `[PACK:Atlas 4A]`.
* **Extra tech:** None.
* **AI vs. Human:** AI drafts recurrence summary; independent QA signs pass/fail (`PR-09`).
* **Not over-produced:** Blocks "one-click paper closure" and zero-batch false passes.
* **Biggest failure:** Seasonal low-volume products stall without a surrogate-check rule.

**C11 — Invisible-Actor Pre-Flight Check** *(Platform-Push | Invisible Actors)*

* **User/moment:** CAPA Owner submitting a CAPA plan before QA approval `[PACK:Sec2]`.
* **Problem:** `PP-03`, `GAP-10`, `H4` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Parallel pre-flight tasks route to Validation/CSV, Document Control, and LMS Training before CAPA approval so IQ/OQ, SOP effective dates, and training timelines lock into realistic due dates up front.
* **ServiceNow:** Workflow Studio parallel branches; Document Management (`ds_*`) & Knowledge Gen `[PACK:Atlas 4A, S-09]`.
* **Extra tech:** None.
* **AI vs. Human:** Now Assist drafts SOP clarifications; Doc Control/Validation/QA approve tasks (`PR-05`).
* **Not over-produced:** Surfaces hidden veto holders ignored by generic QMS demos.
* **Biggest failure:** Feels bureaucratic on minor CAPAs unless risk-tiered.

**C12 — Queue-Truth Process Miner** *(Platform-Push | Data Exhaust)*

* **User/moment:** QA Director preparing Management Review (`ICH Q10 § 2.6`) `[PACK:Sec2]`.
* **Problem:** `PP-03`, `PP-08`, `PP-10`, `H4` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Mines live deviation/CAPA transitions to expose idle-time bottlenecks (SME vs. QA vs. LMS) and flags Day-29 "human error" rush closures before inspectors notice.
* **ServiceNow:** Process Mining (idle-time, touchpoint, work-notes AI) `[SEARCHED: Process Mining RN, Nov 2026]`.
* **Extra tech:** Optional read-only Python miner if license absent.
* **AI vs. Human:** AI surfaces bottleneck highlights; QA Director decides staffing/KPI shifts.
* **Not over-produced:** Uses data exhaust to expose perverse KPIs rather than static charts.
* **Biggest failure:** Process Mining entitlement is `UNKNOWN` on hackathon instances.

### Family E — Regulation-as-Feature & WILD Paradigm Breakers

**C13 — Pre-Release Audit-Trail Diff & Validation Pack** *(Platform-Push | Regulation-as-Feature | Invisible Actors)*

* **User/moment:** QA Approver pre-disposition (`Annex 11 § 9`) and Validation Engineer pre-release (`Annex 11 § 4`) `[PACK:Sec1]`.
* **Problem:** `GAP-01`, `GAP-02`, `GAP-04`, `GAP-05`, `GAP-11`, `GAP-12`, `PP-09`.
* **Idea `[IDEA]`:** QA reviews a **Pre-Release Audit-Trail Diff** (material changes + AI deltas) paired with meaning-bound re-auth e-sign and post-sign freeze; ATF auto-runs OQ regression tests for Validation/CSV.
* **ServiceNow:** `sys_audit`; e-Signature; ACL hardening; ATF `[SEARCHED: Nov 2026]`; Security Center `[SEARCHED: Jul 2025]`.
* **Extra tech:** Optional hash-digest export (convention only, not literal Part 11).
* **AI vs. Human:** Zero AI; QA signs with meaning; Validation reviews ATF (`PR-01, 03, 04, 10`).
* **Not over-produced:** Turns Part 11/Annex 11 into usable workflows, not slideware.
* **Biggest failure:** E-sign SSO cookie behavior in Workspaces (`GAP-12`) unverified.

**C14 — WILD: Batch-Centric Living Quality Passport** *(WILD | Combination — Breaks "Deviation-as-Ticket")*

* **User/moment:** EU QP / QA Head certifying a finished batch for release `[PACK:Sec2]`.
* **Problem:** `GAP-08`, `PP-01`, `PP-05`, `H1`/`H5` `[CONTESTED]`.
* **Idea `[IDEA]`:** Abolishes standalone deviation tickets. Every `Batch` is a living **Quality Passport** where alarms, OOS checks, calibrations, and complaints attach as chronological events; disposition certifies green-state integrity.
* **ServiceNow:** Batch-centered Workspace; Playbooks; `Zero Copy Connector` `[SEARCHED: Zurich 2025]`; e-Signature.
* **Extra tech:** Sidecar knowledge graph via MCP for multi-hop genealogy.
* **AI vs. Human:** AI summarizes passport health; QA/QP signs certification (`PR-04`).
* **Not over-produced:** Flips mental model from IT tickets to GMP batch release.
* **Biggest failure:** Facility/utility deviations not tied to one batch break a batch-only model.

**C15 — WILD: Pre-Deviation Weak-Signal Interceptor** *(WILD | Data Exhaust — Breaks "Post-Failure QMS")*

* **User/moment:** Quality Compliance Lead spotting creeping dissolution (`C06`) or bioburden (`C04`) pre-breach `[PACK:Casebook C04, C06]`.
* **Problem:** `PP-06`, `PP-07`, `GAP-09`, `H3` `[SUPPORTED: enforcement only]`.
* **Idea `[IDEA]`:** Anomaly detection over OOT trends, minor equipment alarms, and early complaints triggers a *Preventive Watch* before a formal deviation or recall occurs.
* **ServiceNow:** Platform Analytics; Decision Tables `[SEARCHED: Nov 2026]`; AI Skill Kit.
* **Extra tech:** External statistical anomaly microservice via MCP/REST.
* **AI vs. Human:** Anomaly engine opens provisional watch; QA decides formal PA (`PR-05`).
* **Not over-produced:** Prevents failures upstream rather than documenting post-mortems.
* **Biggest failure:** Alert fatigue from noisy telemetry causes QA to ignore watches.

## PHASE 3: SCREEN ADVERSARIALLY

*(Scores 1–5; higher = better on all columns, including `ClaimSafe` where 5 = lowest risk of unverifiable claims.)*

| ID | Val | Gap | Rob (Branch) | Reg | Plat | Feas | Demo | Dist | ClaimSafe | Strongest Objection (QU Head + Validation Eng.) | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **C1** | 4 | 3 | 2 (`H1` only) | 4 | 4 | 3 | 3 | 4 | 4 | QU: Blame still delays logging. Val: Mobile offline sync risks duplicate/timestamp drift. | **CUT** (narrow `H1`; mobile setup risky in 10-min demo) |
| **C2** | 4 | 3 | 2 (`H1/H2`) | 3 | 3 | 2 | 3 | 3 | 3 | QU: OCR errors corrupt BMR facts. Val: Legacy DocIntel deprecation & OCR validation burden. | **CUT** (entitlement/deprecation risk; `H1`-heavy) |
| **C3** | 4 | 3 | 3 (`H3`) | 5 | 5 | 5 | 4 | 4 | 5 | QU: Covers lab OOS only, not shop floor/complaints. Val: Needs LIMS link to prevent off-system retests. | **CUT** (narrow single-scenario scope; fold as Playbook gate) |
| **C4** | 5 | 5 | 4 (`H5`+all) | 5 | 4 | 4 | 5 | 5 | 4 | QU: Missing legacy equipment links create false reassurance. Val: External MCP/Zero Copy adds interface validation. | **KEEP (#1)** |
| **C5** | 4 | 4 | 4 (`H3`+all) | 4 | 4 | 3 | 4 | 3 | 3 | QU: Similar-case search is crowded; bad matches waste time. Val: External RAG index requires Annex 11 validation. | **CUT** (stand-alone too close to saturated search; merge citation verifier into C7) |
| **C6** | 4 | 3 | 3 (`H5`) | 4 | 5 | 4 | 4 | 3 | 5 | QU: Dashboard alone doesn't fix weak RCAs. Val: ERP hold sync lag could allow premature release. | **CUT** (passive visibility; fold into Workspace view) |
| **C7** | 5 | 5 | 4 (`H2/H3`) | 5 | 5 | 5 | 5 | 5 | 4 | QU: AI pushback could become noise or rubber-stamped. Val: Must prove zero hallucination reliance on AI Guardian. | **KEEP (#2)** |
| **C8** | 4 | 4 | 5 (All) | 5 | 5 | 5 | 4 | 5 | 5 | QU: Provenance alone doesn't speed investigations. Val: Copy-paste from Panel could bypass custom table. | **KEEP (#3)** |
| **C9** | 3 | 3 | 2 (`H4`) | 4 | 4 | 5 | 3 | 4 | 3 | QU: Checklists don't fix management KPI culture. Val: Subjective human-factors scoring hard to validate. | **CUT** (unverifiable culture impact; fold checklist into C7) |
| **C10** | 5 | 5 | 5 (All) | 5 | 5 | 5 | 5 | 5 | 5 | QU: Low-volume products stall without surrogate EC rules. Val: Batch-count gate needs strict tamper-proof linkage. | **KEEP (#4)** |
| **C11** | 4 | 3 | 3 (`H3/H4`) | 4 | 5 | 4 | 3 | 4 | 4 | QU: Over-bureaucratic for Minor deviations. Val: DMS/LMS entitlements may be missing on hackathon instance. | **CUT** (DMS/LMS entitlement risk; fold risk-tiered tasks into C10) |
| **C12** | 4 | 3 | 3 (`H4`) | 4 | 4 | 2 | 3 | 4 | 4 | QU: Exposes bottlenecks but doesn't enforce gates. Val: Process Mining license `UNKNOWN`; needs deep event logs. | **CUT** (high entitlement uncertainty) |
| **C13** | 5 | 5 | 5 (All) | 5 | 5 | 4 | 5 | 5 | 5 | QU: Diff screen must not replace full record review. Val: `com.glide.e_signature_approvals` SSO/Workspace behavior unverified (`GAP-12`). | **KEEP (#5)** |
| **C14** | 4 | 4 | 4 (`H1/H5`) | 4 | 3 | 3 | 4 | 5 | 4 | QU: Facility/utility deviations don't belong to one batch. Val: Custom graph breaks standard table audit patterns. | **CUT** (breaks non-batch deviations; borrow batch-view UX into C4) |
| **C15** | 4 | 3 | 3 (`H3`) | 3 | 3 | 2 | 3 | 5 | 2 | QU: Alert fatigue on minor telemetry blips. Val: Statistical anomaly models carry heavy GxP validation burden. | **CUT** (high claim/validation risk; low feasibility) |

**Surviving Top 5:** **C4** (Blast-Radius Radar), **C7** (Red-Team "Human Error" Challenger), **C8** (Permanent AI Provenance Ledger), **C10** (Volume-Gated Effectiveness Vault), **C13** (Pre-Release Audit-Trail Diff & Validation Pack).

**High-Value Combinations Worth Making:**

* **C7 + C8 (+ C5's citation verifier):** Unites skeptical 5-Why drafting, cross-category precedent lookup, and permanent >180-day AI provenance behind one human-promotion gate (`PR-02, 05, 06, 08a/b`).
* **C4 + C13 (+ C3's OOS gate):** Unites automated multi-batch blast-radius scoping with pre-release audit-trail diff, meaning-bound e-sign, and ATF validation evidence (`PR-01, 03, 04, 07a/b, 10`).
* **C10 (+ C11's risk-tiered veto tasks):** Pairs volume-gated Effectiveness Checks with lightweight Validation/Doc Control readiness checks (`PR-09`).

## PHASE 4: CONVERGE

**Selected Product `[IDEA]`:** **BatchGuard — Evidence-Linked Deviation & CAPA Workbench**, merging three surviving concepts from Phase 3: **C4 (Calibration-Window Blast-Radius Radar)** + **C7 (Red-Team "Human Error" Challenger)** + **C10 (Volume-Gated Effectiveness Vault)**, built atop mandatory GxP table auditing, permanent AI provenance (`PR-02`), and meaning-bound re-authenticated approvals (`PR-03`).

**Justification from Screening Table:** `C4`, `C7`, and `C10` scored highest across **stakeholder value (5/5 each)**, **gap coverage (5/5 each)**, **regulatory fit (5/5 each)**, **10-minute demonstrability (5/5 each)**, and **distinctness (5/5 each)** while covering the complete deviation-to-CAPA lifecycle without relying on unverified licenses (`Process Mining`, legacy `Document Intelligence`). Together they stay robust across **all contested branches**: `C4` serves `H5` (cross-silo batch lineage) and `H1` (single relational workbench); `C7` serves `H2` (objective evidence checks) and `H3` (challenging shallow "human error", `SUPPORTED on enforcement documents only`); `C10` directly neutralizes `H4` (premature 30-day paper closure) and `H6` (weak QA gatekeeping, both `SUPPORTED on enforcement documents only`) `[PACK:Sec5]`.

**What We Gave Up:**

* Shop-floor offline mobile barcode scanning (`C1`) and OCR paper-BMR harvesting (`C2`) — cut due to `H1`-only narrowness, legacy DocIntel deprecation risk, and demo fragility.
* Process Mining (`C12`) and Weak-Signal Anomaly Interception (`C15`) — cut due to `UNKNOWN` license entitlements and heavy statistical validation burden.
* Standalone Batch Passport (`C14`) — cut because facility/utility deviations break a pure batch-only schema (though BatchGuard borrows its batch-centric release view).
* **Unused ServiceNow Capabilities & Why (Constraint 7):** `Process Mining` (entitlement `UNKNOWN`, needs deep logs), `Mobile Agent` (unnecessary for 10-min desktop walkthrough), `IRM/GRC` & `ServiceNow Vault` (separate enterprise SKUs not needed to satisfy `PR-01..10`), and `Managed Documents (dms_*)` (legacy; Knowledge Gen suffices for SOP draft output).

**Runner-Up:** **C13 (Pre-Release Audit-Trail Diff & Validation Pack)** paired with **C8 (Permanent AI Provenance Ledger)**.

**When the Runner-Up Would Win:** If the judging panel consists predominantly of **Computer System Validation (CSV) / Data Integrity auditors** weighting `EU Annex 11 §§ 4, 9` audit-trail review ergonomics and Automated Test Framework (ATF) OQ regression packages above day-to-day investigation scoping and CAPA recurrence control `[INFERRED]`.

## PHASE 5: DEFINE THE PRODUCT

### 5.1 Name, Promise, Users & Top Jobs

* **Name `[IDEA]`:** **BatchGuard** — *Evidence-Linked Deviation & CAPA Workbench on ServiceNow*.
* **One-Sentence Promise `[IDEA]`:** BatchGuard turns fragmented pharma deviations into a single audited ServiceNow workbench that auto-computes multi-batch blast radius, challenges unsupported "human error" root causes via human-gated Now Assist, and blocks CAPA closure until real post-remediation batch volume proves effectiveness.
* **Primary Users & Top Jobs `[PACK:Sec2]`:**
1. **Operator / QC Analyst:** Log anomalies accurately in <2 minutes with batch/asset context and preserve raw OOS evidence pre-retest.
2. **QA Investigator / Assigned SME:** Scope all affected batches, surface cross-category historical repeats, and draft inspector-defensible RCAs without offline Word.
3. **QA Reviewer / Approver & EU QP:** Verify evidence and audit trail, sign disposition/extensions with explicit meaning, and block paper-only CAPA closure.
4. **Independent QA Verifier & Auditor:** Verify delayed CAPA effectiveness against pre-set criteria and inspect complete record + AI provenance.



### 5.2 Before-and-After by Primary User `[PACK:Sec3]` `[IDEA]`

| User | As-Is (Before) `[PACK:Sec3]` | With BatchGuard (After) `[IDEA]` |
| --- | --- | --- |
| **Operator / QC Analyst** | Jots notes in pocket scratchpad or BMR; retypes at shift end; OOS retesting risks informal pressure. | Logs directly in guided intake linked to `Site`/`Equipment`/`Batch`; OOS intake locks retest until Phase-1 Lab Checklist is signed. |
| **QA Investigator / SME** | Chases paper BMRs, CMMS logs, and ERP lots manually; keyword-searches history; drafts 5-Why in offline Word; rushes Day-29 "human error" closure. | Opens Playbook Workspace; sees auto-computed calibration/shared-asset blast radius and cross-category precedents; drafts grounded 5-Why in provisional panel that flags unsupported blame. |
| **QA Approver / EU QP** | Tracks holds in Excel "Release Blocker" sheets; reviews pasted final text without seeing rejected drafts; signs without locked record versions. | Reviews live Batch Release view + field/AI edit-delta history; re-authenticates with explicit signature meaning; record freezes automatically post-sign. |
| **QA Verifier / Auditor** | Marks CAPA closed when SOP training finishes; hunts `sys_generative_ai_log` (purged at 180d) and scattered spreadsheets during audit. | Verifies CAPA only after calendar window + subsequent `Batch` count pass (owner blocked from self-sign); inspects permanent record + AI provenance timeline. |

### 5.3 End-to-End Flow `[IDEA]`

1. **Intake & Containment:** Operator/Analyst opens `Deviation` linked to `Site`, `Equipment`, `Batch`. Decision Table assigns initial severity & 3-day FAR / 15-day AE flags `[SEARCHED: Decision Tables RN, Nov 2026]`. OOS type locks Phase-1 Lab Checklist. *Human Sign #1:* Author attribution (`Authorship`). *Recorded:* `u_gxp_deviation` + `sys_audit`.
2. **Triage & Blast-Radius Scoping:** QA Triage confirms containment/quarantine hold. Workflow Studio / MCP queries all `Batches` run on that `Equipment` since last passing calibration, populating `Affected Batches` alongside a mandatory *"Scope Verification — Manual Logs Checked"* attestation. *AI Assist #1 (Summary):* Summarizes intake + blast radius in `u_gxp_ai_provenance` (provisional). *Human Sign #2:* QA Triage re-auth (`Technical Review`).
3. **Investigation & Skeptical 5-Why:** *AI Assist #2 (AI Search + Citation Verifier):* Surfaces cross-category historical deviations/CAPAs. *AI Assist #3 (Custom 5-Why Skill):* Drafts grounded 5-Why citing real record IDs and flags unsupported "human error"/"undetermined." Investigator edits and explicitly promotes text to official RCA field. *Recorded:* Full prompt, raw AI text, human edit-delta in `u_gxp_ai_provenance`.
4. **QA Disposition & Record Freeze:** QA Approver / EU QP reviews RCA, multi-batch impact, and material `sys_audit` changes. *Human Sign #3:* Re-authenticated e-signature (`QA Disposition Approval`). Record locks read-only; legitimate follow-ups require a formal **QA-Approved Re-Open / Revision** action with reason-for-change and re-signature (never silent overwrites). Deviation closes at disposition once linked CAPA is opened.
5. **CAPA Planning, Extensions & SOP Draft:** CAPA Owner defines CA/PA tasks, pre-sets **quantitative EC criteria** (locked before implementation, selecting `ec_mode`: `Batch Volume` or QA-approved `Surrogate Floor Audit/Testing` for low-volume seasonal campaigns), and completes risk-tiered Change Control / Doc Control / Training readiness gates. *AI Assist #4 (Knowledge Generation):* Drafts provisional SOP clarification for Doc Control/QA review. Due dates tracked via `task_sla`; extensions require justification + *Human Sign #4* (`Extension Approval`).
6. **Delayed Volume-Gated Effectiveness Check & Closure:** Completing CAPA tasks moves state to *Pending Effectiveness Verification* (not `Closed`). Gate checks both calendar window AND count of subsequent `Batches` (or approved surrogate audit evidence). Independent QA Verifier (system blocks CAPA owner) reviews post-CAPA trend data. *Human Sign #5:* Re-authenticated e-signature (`CAPA Closure Approval`). `Not Effective` blocks closure and spawns a linked re-investigation/new CAPA.

### 5.4 AI Roles & Guardrails Table `[IDEA]` `[PACK:S-09, GAP-03, GAP-06, GAP-07]`

| Function | Input | Output | Reviewer | Logged & Retention | Failure Mode | Guardrail (`PR-05, PR-06`) |
| --- | --- | --- | --- | --- | --- | --- |
| **1. Record Summary** (Now Assist) | Deviation, linked `Batch`/`Equipment`, work notes | Provisional executive/triage summary | QA Triage / Approver | `u_gxp_ai_provenance` (permanent) + `sys_generative_ai_log` (180d) | Omitting critical batch/OOS nuance | Scoped to workspace wrapper (Panel disabled); zero direct DB write; human promotion |
| **2. Skeptical 5-Why** (AI Skill Kit) | Event narrative, SOP/training/cal metadata, precedents | Provisional 5-Why + blame-challenge flags | Investigator + QA Approver | `u_gxp_ai_provenance` (permanent: prompt, model, raw text, human delta) | Hallucinated cause or boilerplate gaming | AI Guardian (ON, configurable) + citation check against real IDs; human edit/sign |
| **3. Similar Event Search** (AI Search + optional MCP RAG) | Narrative, `Equipment` class, product, defect text | Ranked cross-category prior Deviations/CAPAs | Investigator | `u_gxp_ai_provenance` (permanent query + clicked precedents) | Vocabulary drift or false-match bias | Hybrid retrieval + exact source record links; human selects precedents |
| **4. SOP Clarification Draft** (Knowledge Gen) | Approved RCA + CAPA action text | Provisional KB/SOP draft article | Doc Control + QA Approver | `u_gxp_ai_provenance` + `kb_knowledge` version audit (permanent) | Unauthorized SOP text published | Lands in `Draft` KB state only; requires Doc Control + QA approval |

### 5.5 Data Model & Realism Rules `[PACK:Data Brief 4A, 4D]` `[IDEA]`

* **Core Entities (6 required + 3 governance):** `u_gxp_site` (`FEI`/`DUNS`), `u_gxp_equipment` (`EQP-TAB-04`, `last_good_cal_date`, `cal_status`), `u_gxp_batch` (GS1 `AI (10)` <=20 alphanum e.g. `26A0412`, `mfg_date < exp_date`, `quarantine_status`, M2M link to `Equipment`), `u_gxp_deviation` (`DEV-2026-0142`, severity, OOS Phase-1 flag, RCA, disposition, `record_locked`, `revision_no`), `u_gxp_capa` (`CAPA-2026-0039`, CA/PA type, due date, extension log, locked EC criteria), `u_gxp_effectiveness_check` (`EC-2026-0018`, `ec_mode`, window dates, min/actual subsequent `Batches`, independent verifier, verdict), plus `u_gxp_ai_provenance` (permanent AI lineage), `u_gxp_signature_log` (signer, timestamp, meaning, record snapshot), and `u_gxp_batch_impact` (M2M blast-radius join).
* **Implausibility Tells Avoided `[PACK:Data Brief 4D]`:** Pre-seeded synthetic data spans 6+ months with realistic Minor/Major/Critical mix, released *and* rejected lots, one formally extended overdue CAPA, one failed EC reopening a CAPA, valid GS1 lot IDs, and zero same-day CAPA+EC closures.

### 5.6 Architecture on ServiceNow `[IDEA]`

| Layer | Component (Official Name & Release Basis) | Build Class | Role in BatchGuard |
| --- | --- | --- | --- |
| **Data & Security** | Custom Audited Tables (`audit=true`), Field/Record ACLs (`Admin overrides` OFF), `u_gxp_ai_provenance`, `u_gxp_signature_log` `[PACK:Atlas 4A, All thru Brazil]` | Configured + Built by us | Sole GxP System of Record; role-isolated batch data; permanent AI provenance (>180d) |
| **Workflow & UX** | **Playbook Experience** (Workflow Studio + Configurable Workspace), **Decision Tables**, `task_sla` `[SEARCHED: Zurich–Aus 2025–2026]` | Configured + Built by us | Stage-gated 6-phase Deviation & 8-phase CAPA workspace; deterministic triage & SLA extensions |
| **E-Signature** | **Approval with e-Signature** (`com.glide.e_signature_approvals`) `[PACK:Atlas 4A, Xanadu–Brazil]` + Meaning/Lock/Re-Open Business Rules | Native + Built by us | Credential re-entry (design choice) + explicit signature meaning + post-sign record freeze |
| **Native AI** | **Now Assist** (Summary, Knowledge Gen), **AI Skill Kit** (Skeptical 5-Why), **AI Search**, **AI Guardian** (enabled ON) `[PACK:S-09, Xanadu–Brazil]` | Configured + Built by us | Provisional drafting & search scoped to workspace wrapper (Panel disabled for GxP skills) |
| **Analytics & Validation** | **Platform Analytics** `[PACK:Atlas 4A]` + **Automated Test Framework (ATF)** `[SEARCHED: Zurich–Aus Nov 2026]` | Configured | Severity/overdue/repeat KPIs + repeatable OQ regression evidence for Validation/CSV |
| **External (Optional Tier B)** | Read-only **FastMCP Citation Verifier & Simulated LIMS/CMMS Adapter** via **AIAS MCP Client** + **AI Gateway** `[SEARCHED: Zurich P9/Aus P2 Jun 2026]` | Built by us (external) | Cross-category hybrid RAG citation check & live calibration-window lookup; zero DB write rights |

### 5.7 Compliance Posture (`PR-01..10` & Re-Keyed `SC-01..06b`) `[PACK:S-13]`

| Principle | How BatchGuard Satisfies It `[IDEA]` | Observable Proof (`SC` ID) |
| --- | --- | --- |
| `PR-01` | `audit=true` on all GxP tables; `audit_admin` segregated; History List exposed | `SC-01`: 100% test edits show user/time/old/new |
| `PR-02` | Wrapper subflow archives every AI prompt/output/delta in permanent `u_gxp_ai_provenance` | `SC-04a`: AI lineage persists on record beyond 180d log |
| `PR-03` | `com.glide.e_signature_approvals` + mandatory Meaning + post-sign read-only lock | `SC-02`: Re-auth prompt, printed name/time/meaning, blocked edit |
| `PR-04` | Strict RBAC ACLs (`Admin overrides` OFF); QA-only disposition/closure transitions | `SC-03`: Operator cannot view restricted batch fields or close record |
| `PR-05` | AI writes strictly to provisional panel; explicit human Promote + Sign required | `SC-04b`: Zero AI-created final records; provisional badge visible |
| `PR-06` | AI Guardian enabled (configurable); citation verifier flags unsupported claims | `SC-04c`: Prompt-injection test blocked; AI citations verified by human |
| `PR-07a/b` | Guided 6-entity intake (`H1`) + calibration blast-radius query (`H5`) | `SC-05`: All 6 entities linked; multi-lot exposure populated |
| `PR-08a/b` | Required intake evidence (`H2`) + skeptical 5-Why challenging "human error" (`H3`) | `SC-05`: >=1 cross-category precedent + systemic RCA replacing blame |
| `PR-09` | CAPA stays *Pending EC* until calendar + `Batch` count (or surrogate) met by independent QA | `SC-06a`: Owner blocked from self-sign; zero-batch EC blocked; failure reopens |
| `PR-10` | ATF OQ test suite + multi-month GS1-valid synthetic dataset | `SC-06b`: Realistic multi-week dates; passing ATF validation run |

### 5.8 Instance-Risk Tiers & Fallbacks `[UNKNOWN: instance release/entitlements]`

| Tier | Capabilities Required | Fallback If Unavailable on Hackathon Instance |
| --- | --- | --- |
| **Tier A (Guaranteed Minimum)** | Custom audited tables, ACLs, Workflow Studio, Playbooks/Workspace, Decision Tables, `task_sla`, Now Assist (Summary, Skill Kit, AI Search, Knowledge Gen), Platform Analytics, ATF | Core product runs 100% natively on Tier A; blast-radius runs via local Flow Designer query over `u_gxp_batch` + `u_gxp_equipment` |
| **Tier B-1: `com.glide.e_signature_approvals**` | Native Part 11 re-entry modal | Custom credential-confirmation UI Page / Classic approval fallback + explicit disclosure of `GAP-12` |
| **Tier B-2: `AIAS MCP Client` / External Outbound** | Zurich P9/Aus P2 + AI Agent Studio + outbound HTTP | Native AI Search + Skill Kit prompt-grounded citation IDs + local CMMS/LIMS mirror table |
| **Tier B-3: `Zero Copy Connector for ERP**` | WDF ERP entitlement | Pre-seeded `u_gxp_batch` quarantine flags synced via Import Sets/Transform Maps |

### 5.9 10-Minute Demo Plan (Mapped to 5×20% Rubric) `[IDEA]`

* **0:00–1:00 (Impact/Presentation):** Frame real FDA Warning Letter failure chains (`C04` 6-lot recall, `C03` "human error," `C02` repeat CAPA) — explain why tickets + chatbots fail.
* **1:00–2:30 (UX/Completeness):** **Live** intake of an equipment calibration/tablet weight deviation on `EQP-TAB-04`; Decision Table classifies Major; Blast-Radius Radar auto-flags 3 exposed batches (*local seeded ERP/CMMS data — explicitly labeled simulated*).
* **2:30–4:30 (Innovation/UX):** **Live** Now Assist Summary + Cross-Category Search uncovering a prior "Maintenance" event + Skeptical 5-Why rejecting "operator error" with source citations; investigator edits and promotes from provisional panel; show permanent `u_gxp_ai_provenance` delta.
* **4:30–6:00 (Completeness/UX):** Switch to non-QA Operator (prove restricted batch data hidden & closure blocked), then QA Approver: inspect audit-trail diff, execute re-authenticated e-signature (`QA Disposition Approval`), attempt post-sign edit (blocked!).
* **6:00–8:00 (Impact/Completeness):** **Live** CAPA with formal due-date extension + Knowledge Gen SOP draft (lands in `Draft`). Show **two pre-seeded historical CAPAs** (honestly labeled *pre-seeded multi-month timeline*, not time travel): (a) CAPA blocked at *Pending EC* because 0 of 5 subsequent batches ran; (b) CAPA with a failed EC that automatically spawned a reopened investigation; then execute independent QA sign-off on a qualifying EC (showing CAPA owner blocked).
* **8:00–9:15 (Innovation/Impact):** Live Platform Analytics dashboard (severity, overdue/extended CAPAs, repeat root causes) + 15-second ATF OQ test pass for Validation/CSV.
* **9:15–10:00 (Presentation):** Recap compliance posture honestly (what is native vs. built, zero overclaiming).

### 5.10 MVP Slice vs. Extended Vision `[IDEA]`

* **MVP (Hackathon Build):** Tier A 6+3 tables, Playbook Workspace, local Blast-Radius Flow, 4 human-gated Now Assist skills + `u_gxp_ai_provenance`, e-signature + meaning + post-sign lock, Volume-Gated EC with owner block, Dashboard, multi-month synthetic dataset.
* **Extended Vision (Post-Hackathon):** Live `Zero Copy Connector` to SAP S/4HANA, production LIMS/CMMS MCP servers, Mobile Agent offline barcode intake (`C1`), Process Mining bottleneck telemetry (`C12`).
* **Cut First If Time Tight:** (1) External MCP citation server (fall back to Skill Kit citation prompt + AI Search); (2) ATF test suite; (3) OOS Phase-1 specialized sub-playbook.

### 5.11 Open Questions & Risks (Quickest Verification)

1. **Instance release, plugins & `sys_generative_ai_log` ACLs `[UNKNOWN]`:** Check `sys_upgrade_history.list`, `sys_plugins.list`, and run 1 dummy skill (15 min Day 1).
2. **SSO cookie pass-through in Workspace e-sign (`GAP-12`) `[UNKNOWN]`:** Test `com.glide.e_signature_approvals` in Configurable Workspace vs. Classic UI16 (10 min Day 1).
3. **Organizer dataset or judge panel profile `[UNKNOWN]`:** Inspect hackathon portal materials on kickoff (5 min).

## PHASE 6: ATTACK YOUR OWN CHOICE

### 1. Quality Unit Head

* **Obj 1:** *Investigators will game your Skeptical 5-Why challenger by typing boilerplate systemic phrases to bypass QA pushback.* **Response:** AI critique is advisory only; QA Approver still sees raw evidence links and rejects weak RCAs.
* **Obj 2:** *Volume-gated ECs stall seasonal/orphan products that don't run 5 batches in a year.* **Response (Landed — Revised 5.3 & 5.5):** Added QA-approved `Surrogate Floor Audit/Testing` EC mode (`ec_mode`) so low-volume campaigns don't deadlock.
* **Obj 3:** *Blast-radius lookup gives false confidence if legacy equipment logs are incomplete.* **Response (Landed — Revised 5.3):** Added mandatory *"Scope Verification — Manual Logs Checked"* attestation before QA Disposition.

### 2. Validation Engineer (CSV/CSA)

* **Obj 1:** *An external MCP RAG server creates a second system requiring Annex 11 validation.* **Response:** External MCP is strictly Tier B read-only advisory with zero write access; Tier A MVP runs 100% natively on ServiceNow.
* **Obj 2:** *`Admin overrides` and `audit_admin` can still alter `sys_audit` or bypass locks.* **Response:** Disable `Admin overrides` on all GxP ACLs, segregate `audit_admin`, and state honestly that immutability is an operational/RBAC control, not hardware WORM.
* **Obj 3:** *Freezing records post-sign breaks legitimate typo/follow-up edits.* **Response (Landed — Revised 5.3 & 5.5):** Added formal **QA-Approved Re-Open / Revision** (`revision_no`) requiring reason-for-change and re-signature, never silent overwrites.

### 3. Platform-Literate Judge

* **Obj 1:** *Custom `u_gxp_ai_provenance` duplicates `sys_generative_ai_log`.* **Response:** `sys_generative_ai_log` purges at 180 days `[PACK:S-09]`, shorter than batch shelf life (`§ 211.180(a)`); the custom table closes a documented platform gap.
* **Obj 2:** *Users can still open Now Assist Panel and paste text, bypassing your provenance wrapper.* **Response (Landed — Revised 5.4 & 5.6):** Scoped GxP custom skills strictly to the workspace wrapper (Panel disabled) via deployment settings.
* **Obj 3:** *Are you forcing ATF just to show breadth?* **Response:** ATF is explicitly Tier B / cut-second; included only because Validation/CSV is an invisible veto actor (`GAP-11`).

### 4. Domain-Expert Judge

* **Obj 1:** *You called re-authentication a Part 11 rule!* **Response:** Framed explicitly as a **stricter design choice** beyond literal `§ 11.200(a)(1)(i)` continuous-session text.
* **Obj 2:** *Where is Change Control and Training before CAPA closure?* **Response (Landed — Revised 5.3):** Added risk-tiered Change Control / Doc Control / Training readiness gates before entering *Pending Effectiveness Verification*.
* **Obj 3:** *Real pharma sites don't close deviations and CAPAs together.* **Response:** BatchGuard decouples Deviation closure (at QA Disposition + linked CAPA open) from CAPA closure (post-EC).

### 5. Skeptical Engineer

* **Obj 1:** *Custom tables + Playbooks + 4 Skills + e-Sign + Dataset is tight for a hackathon.* **Response:** Tier A MVP keeps all 4 skills lightweight on Skill Kit/AI Search and defers external MCP/ATF cleanly.
* **Obj 2:** *`com.glide.e_signature_approvals` often fails inside custom Configurable Workspaces.* **Response:** Day-1 test confirms Workspace modal; fallback routes approvals to Classic UI16 / custom credential modal with honest disclosure.
* **Obj 3:** *LLM structured output isn't guaranteed JSON in Skill Kit.* **Response:** Parse conservatively with defensive string fallback so UI never crashes on non-JSON replies.

**Remaining Weak Spots:** Unverified live instance plugin set (`GAP-12`); absence of live ERP/LIMS feeds in hackathon (simulated locally); behavioral gaming of RCA checklists remains a human management problem (`H4`).

## SELF-CHECK

**1. Five Weakest Assumptions**

1. That the hackathon instance has `sn_skill_builder`, Now Assist, and `com.glide.e_signature_approvals` pre-installed and writable `[UNKNOWN]`.
2. That QA investigators will adopt a workspace Playbook over offline Word without direct practitioner usability testing `[INFERRED]`.
3. That local synthetic `Equipment` <-> `Batch` links convincingly demonstrate `H5` cross-silo blast radius to skeptical judges `[INFERRED]`.
4. That `AI Guardian` toggles actually appear for custom skills on the assigned instance's release patch `[UNKNOWN]`.
5. That a 10-minute video can clearly show role switching, 4 AI workflows, e-sign locking, and multi-state EC gating without feeling rushed `[INFERRED]`.

**2. What Breaks If the Instance Lacks an Entitlement**

* **Missing `com.glide.e_signature_approvals`:** Native Part 11 re-auth modal breaks -> triggers Tier B-1 custom credential-confirmation fallback.
* **Missing `AI Agent Studio` / `AIAS MCP Client` (or outbound internet):** External citation verifier & LIMS/CMMS MCP adapter break -> triggers Tier A native AI Search + local Flow blast-radius fallback.
* **Missing `Zero Copy Connector for ERP`:** Live SAP lot hold query breaks -> uses local `u_gxp_batch` quarantine field.
* **Missing Now Assist Skill Kit (`sn_skill_builder`):** Blocking failure for organizer requirements (must escalate to hackathon organizers immediately).

**3. What a Domain Expert Would Dismiss Within 10 Seconds**

1. Claiming `AI Guardian` prevents hallucinations or makes the app "FDA-certified / 21 CFR Part 11 certified."
2. Showing a CAPA opened, implemented, and marked "Effective" on the same day or with zero subsequent production batches.
3. Allowing an AI skill to write directly into an approved RCA/Disposition field or letting a CAPA owner sign off their own Effectiveness Check.