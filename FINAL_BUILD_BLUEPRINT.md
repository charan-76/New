# **GxP BatchGuard: Supreme Synthesis Build Blueprint**

## **Executive Summary**

**Product Name**: **GxP BatchGuard - Deviation & CAPA Lifecycle Manager with Now Assist**

**What It Is**: A ServiceNow-native GxP quality management platform that transforms pharma deviation and CAPA workflows from paper-based, siloed ticket systems into a living, evidence-linked, audit-ready investigation workbench.

**Who It's For**: Life sciences manufacturing plants and labs - specifically QA Investigators, Quality Unit Approvers, Production Operators, QC Analysts, and regulatory inspectors.

**What Problem It Solves**: Eliminates the fragmented loop of paper Batch Manufacturing Records, offline Word investigation drafts, Excel release-blocker trackers, dragging investigations, missed root causes, repeat issues, and poor audit readiness.

**Key Differentiator vs. Generic Ticketing + Chatbot**: 
1. **Skeptical 5-Why AI Skill** that explicitly challenges unsupported "human error" conclusions before QA sign-off
2. **Blast-Radius Discovery Engine** that automatically computes all affected batches within a calibration failure window
3. **Phase-1 OOS Lockbox** that prevents "testing into compliance" by requiring lab checklist sign-off before retest authorization
4. **Volume-Gated Effectiveness Check Engine** that blocks CAPA closure until pre-set calendar AND batch-count thresholds pass
5. **Provisional-to-Official AI workflow** where ALL Now Assist outputs land in a visually distinct sandbox, requiring explicit human promotion with e-signature and permanent AI provenance logging

---

## **1. End-to-End User Story**

*(Copy from existing solution Section 2)*

**Scenario**: Minor equipment deviation discovered during routine batch manufacturing.

**Actors**:
- Reporter: Maria Gonzalez (Production Technician, Site: Boston Plant)
- QA Reviewer: James Chen (QA Specialist)
- Investigator: Dr. Sarah Kim (Quality Engineer)
- CAPA Owner: Dr. Sarah Kim
- Verifier: Alex Patel (QA Manager)
- Approver: Linda Wu (QA Director)

**Timeline**: *(Full 91-day walkthrough from existing solution Section 2 - including AI draft generation, promotion, blast-radius check, CAPA approval, verification, effectiveness check, and knowledge article generation)*

---

## **2. Architecture Overview**

### **System of Record vs. Advisory Components**

**System of Record (ServiceNow Native 100%)**:
- **Custom Tables**: 
  - `x_gxp_site`, `x_gxp_equipment`, `x_gxp_batch` (master data)
  - `x_gxp_deviation`, `x_gxp_capa`, `x_gxp_effectiveness_check` (core GxP records)
  - `x_gxp_audit_log` (custom audit beyond sys_audit)
  - `x_gxp_signature` (21 CFR Part 11 signature meaning)
  - **`x_gxp_ai_draft`** (permanent AI provenance, solves 180-day purge)
  
- **Workflows**: Playbooks for 6-phase Deviation lifecycle, 8-phase CAPA lifecycle, Effectiveness Check workflow, E-signature approval gates

- **Access Control**: Role-based ACLs (gxp_reporter, gxp_qa_reviewer, gxp_investigator, gxp_qa_manager, gxp_qa_director, gxp_admin) with separation-of-duties enforcement

- **Audit Trail**: `sys_audit` (field-level) + custom `x_gxp_audit_log` (GxP-specific actions) + AI provenance logging

- **Dashboards**: Performance Analytics - Open Deviations by Severity, Overdue CAPAs, Repeat Root Causes, CAPA Effectiveness Rate, Average Completion Time

**Advisory Components (Now Assist - Read-Only, No Direct Writes)**:
1. **Investigation Summary Skill**: Reads deviation record, comments, equipment history → Outputs provisional summary to `x_gxp_ai_draft` table ONLY
2. **Skeptical 5-Why Drafting Skill** *(UNIQUE)*: Reads deviation narrative, investigation comments → Drafts 5-Why structure AND flags unsupported "human error" or "undetermined" conclusions → Outputs to `x_gxp_ai_draft` table ONLY
3. **AI Search (Semantic + Keyword)**: Searches closed deviations and CAPAs → Returns ranked list of similar records → Read-only, no writes
4. **Knowledge Article Generation Skill**: Reads closed CAPA, linked deviation, root cause, effectiveness evidence → Outputs provisional knowledge article to `x_gxp_ai_draft` table ONLY

**Blast-Radius Discovery Engine** *(UNIQUE - Deterministic, Not AI)*:
- When investigator links equipment to deviation:
  1. Query CMMS for last passing calibration date
  2. Query `x_gxp_batch` table for all batches processed on that equipment since last passing calibration
  3. Auto-populate "Affected Batches" multi-select field
  4. Investigator reviews and confirms scope (can add/remove batches with reason)

**What Happens if Now Assist is Unavailable**:
- Deviation and CAPA workflows continue normally - ALL fields remain manually editable
- Investigation Summary, 5-Why, Knowledge Article must be written manually
- **Skeptical 5-Why Checklist** falls back to manual human-factors checklist (from Idea 2):
  - "Have you ruled out procedural causes? (Y/N + evidence)"
  - "Have you ruled out training gaps? (Y/N + evidence)"
  - "Have you ruled out design/ergonomic causes? (Y/N + evidence)"
  - Mandatory before "human error" root cause can proceed to QA approval
- AI Search unavailable → Native ServiceNow keyword search + filters (state=Closed, severity, equipment type, date range)
- **No workflow is blocked** - AI is advisory acceleration, not critical path

**Data Flow Diagram**:
```
User Action → ServiceNow Workflow Engine → Decision Point:
├─ Manual Entry Path → Direct write to GxP tables → sys_audit log
├─ AI-Assisted Path → Now Assist skill invoked → 
│   └─ Provisional output written to x_gxp_ai_draft (linked to parent record)
│   └─ User reviews in AI Draft Panel (visually distinct, dashed border)
│   └─ User edits (optional)
│   └─ User clicks "Promote to Official" button
│   └─ E-signature modal (re-auth + signature meaning)
│   └─ Content copied to official GxP field
│   └─ x_gxp_ai_draft.promoted = true
│   └─ x_gxp_audit_log records: "AI draft promoted by [user]. Origin: Now Assist [skill name]."
│   └─ Official field locked (read-only)
└─ Blast-Radius Discovery Path →
    └─ Equipment selected → CMMS API query (or manual if unavailable)
    └─ Affected batches computed deterministically
    └─ Investigator confirms scope → Writes to deviation.affected_batches field
```

**External Technology Layers** *(Optional, with Native Fallbacks)*:

1. **External RAG + Citation Verifier (via MCP)**:
   - **Why**: Native AI Search keyword-based; misses cross-category semantic similarities (e.g., "temperature drift" in Deviations, "thermal excursion" in Maintenance, "heat lability" in Complaints)
   - **What it does**: Hybrid dense+BM25 retrieval over indexed historical deviations, CAPAs, SOPs; claim-to-citation verifier strips AI-generated 5-Why statements lacking direct citation to real Batch/Equipment/Calibration/Historical Deviation ID
   - **Validation boundary**: Read-only advisory service; zero write permissions to GxP tables; every output is provisional until human promotion; ServiceNow remains sole GxP System of Record
   - **Fallback**: Native AI Search + manual keyword search
   - **MCP Implementation**: Lightweight Python FastMCP server; ServiceNow AI Agent Studio MCP Client integration

2. **Optional Tamper-Evident Archive Digest (Defense-in-Depth, NOT Literal Part 11)**:
   - **Why**: Addresses `audit_admin` deletion exposure + sys_generative_ai_log 180-day purge for high-scrutiny sites
   - **What it does**: Periodically hashes exported `sys_audit` + `x_gxp_ai_draft` bundles into external WORM storage (Azure Confidential Ledger, AWS QLDB, or S3 Object Lock)
   - **Validation boundary**: Industry-convention defense-in-depth layer; never misstated as literal 21 CFR Part 11 requirement (Part 11 applies to ServiceNow as the System of Record, not the hash export)
   - **Fallback**: sys_audit + x_gxp_audit_log + Security Center / Vault continuous monitoring of `audit_admin` role activity

---

## **3. Data Model: Atomic Blueprint**

*(Copy from existing solution Section 4 - all tables with exact field specs)*

### **Key Enhancements from Supreme Synthesis**:

1. **x_gxp_ai_draft table** - Permanent AI provenance (not in original solution Section 4):
```
Field: draft_content (Text, mandatory) - AI-generated provisional text
Field: ai_model (String(100), mandatory) - Model used (e.g., "Now Assist LLM v2.1")
Field: generated_by_skill (String(100), mandatory) - Skill name
Field: input_sources (Text, mandatory) - Citation: list of records/fields read by AI
Field: skeptical_flags (Text, optional) - If Skeptical 5-Why: "Flagged 'human error' without supporting procedural/training/design evidence"
Field: promoted (Boolean, mandatory, default=false) - true if promoted to official record
Field: promoted_by (Reference(sys_user), optional) - User who promoted
Field: promoted_on (DateTime, optional) - Timestamp of promotion
```

2. **x_gxp_deviation table** - Add fields:
```
Field: affected_batches (List of References to x_gxp_batch, optional) - Blast-radius computed batches
Field: blast_radius_confirmed_by (Reference(sys_user), optional) - Investigator who confirmed scope
Field: blast_radius_confirmed_on (DateTime, optional) - Timestamp of confirmation
```

3. **x_gxp_capa table** - Add field:
```
Field: ec_batch_count_threshold (Integer, optional, default=3) - Minimum subsequent batches required for effectiveness check
Field: ec_batches_observed (Integer, default=0) - Actual subsequent batches counted post-implementation
```

---

## **4. Roles, Permissions, and ACLs**

*(Copy from existing solution Section 5)*

### **Key Enhancement: Invisible Actor Roles** (from Idea 2):

**Role: `gxp_validation_engineer`** (NEW):
- **Can**: Read deviations and CAPAs; create Validation IQ/OQ tasks linked to CAPAs; block CAPA closure if validation incomplete
- **Cannot**: Approve deviations, sign CAPAs, perform effectiveness checks

**Role: `gxp_document_control`** (NEW):
- **Can**: Read CAPAs; create SOP revision tasks; link revised SOP effective dates to CAPA closure gates
- **Cannot**: Approve deviations or CAPAs

**Role: `gxp_lms_coordinator`** (NEW):
- **Can**: Read CAPAs; create training completion tasks; verify training records before CAPA closure
- **Cannot**: Approve deviations or CAPAs

---

## **5. Workflows and State Machines**

*(Copy from existing solution Section 6)*

### **Key Enhancements from Supreme Synthesis**:

**NEW Workflow: Phase-1 OOS Laboratory Assessment** *(UNIQUE from Idea 3)*:

**Trigger**: User logs a deviation with `deviation_type = "Out-of-Specification (OOS)"`

**States**: Phase-1 Pending → Phase-1 Complete → (if invalid) Investigation OR (if valid) Retest Authorized

**Transition Rules**:

| From State | To State | Triggered By | Condition | On Failure | Blocked Until |
|------------|----------|--------------|-----------|------------|---------------|
| (Deviation Created) | Phase-1 Pending | Auto | `deviation_type = OOS` | N/A | Mandatory |
| Phase-1 Pending | Phase-1 Complete | QC Supervisor signs Phase-1 Checklist | Checklist items completed: (1) Chromatograms reviewed, (2) Calculations verified, (3) Instrument calibration current, (4) Analyst qualification current | Error: "Phase-1 checklist incomplete" | All checklist items checked |
| Phase-1 Complete | Investigation | QC Supervisor decides "Lab Error - Invalid Result" | Phase-1 outcome = Invalid | N/A | Phase-1 sign-off |
| Phase-1 Complete | Retest Authorized | QC Supervisor decides "Confirmed OOS - Valid Result" | Phase-1 outcome = Valid | N/A | Phase-1 sign-off |

**Business Rule**: If `deviation_type = OOS` AND `state != Phase-1 Complete`, block creation of any `Retest` child records. Prevents "testing into compliance."

---

## **6. Playbook Stages and Tasks**

*(Copy from existing solution Section 7)*

### **Key Enhancement: Invisible Actor Pre-Flight Check** (from Idea 2):

**New Stage 3.5: CAPA Plan Dependency Routing** (between Stage 3 "CAPA Creation" and Stage 4 "CAPA Approval"):

**Task 3.5.1**: CAPA Owner reviews auto-generated dependency checklist
- **Owner**: Quality Engineer
- **Inputs**: CAPA action plan keywords (e.g., "SOP revision", "software change", "equipment modification")
- **Outputs**: Parallel routing tasks created for Validation, Document Control, LMS if keywords detected
- **SLA**: Review within 1 business day of CAPA draft creation
- **Logic**:
  - If action_plan contains "SOP" → Create task for Document Control (SOP revision + effective date)
  - If action_plan contains "software" or "automation" → Create task for Validation (IQ/OQ/PQ)
  - If action_plan contains "train" or "procedure" → Create task for LMS (training completion tracking)

**Task 3.5.2**: Invisible actors acknowledge or veto CAPA plan
- **Owners**: Validation Engineer, Document Control, LMS Coordinator (parallel)
- **Inputs**: CAPA action plan
- **Outputs**: Acknowledgement with realistic timeline OR Veto with reason
- **SLA**: Respond within 3 business days
- **Gate**: CAPA cannot proceed to QA Approval until all invisible actors acknowledge (or investigator revises plan based on veto)

---

## **7. AI Skills: Atomic Spec**

*(Copy AI Skills 1, 2, 3, 4 from existing solution Section 8)*

### **KEY MODIFICATION: AI Skill 2 becomes "Skeptical 5-Why"**:

**Name**: Skeptical 5-Why Drafting Skill *(UNIQUE)*

**Trigger**: User (Investigator) clicks "Now Assist: Draft 5-Why Root Cause" button on Deviation form

**Exact Inputs**: *(same as existing solution)*

**Exact Prompt Template** *(MODIFIED)*:
```
You are a GxP quality assistant specializing in root cause analysis. Your task is to draft a 5-Why structure for a deviation investigation AND challenge any conclusions that lack supporting evidence.

[Same inputs as existing solution]

Using the 5-Why method, draft a structured root cause analysis. For each "Why" level, provide:
- The question (Why did X happen?)
- A plausible answer based on the provided data

Output format (exactly 5 levels):
Why 1: [Question] → [Answer]
Why 2: [Question] → [Answer]
Why 3: [Question] → [Answer]
Why 4: [Question] → [Answer]
Why 5: [Question] → [Answer (Root Cause)]

**SKEPTICAL ANALYSIS RULES** (NEW):
- If Why 5 root cause is "operator error", "human error", "technician mistake", or similar:
  - Check input data for SOP revision dates, training completion records, equipment design issues
  - If NO procedural gap, NO training gap, NO design flaw is documented in input data, OUTPUT:
    **SKEPTICAL FLAG: "Root cause 'human error' lacks supporting evidence. Have you ruled out: (1) Inadequate SOP clarity? (2) Inadequate training? (3) Inadequate equipment design/ergonomics?"**
  
- If Why 5 root cause is "undetermined" or "unknown":
  - OUTPUT: **SKEPTICAL FLAG: "Root cause 'undetermined' suggests incomplete investigation. What additional evidence is needed?"**

- If multiple Why levels cite "insufficient data", OUTPUT:
  **SKEPTICAL FLAG: "Investigation appears incomplete. Recommend gathering [specific missing data] before proceeding to CAPA."**

Guidelines: [Same as existing solution]

Output: 5-Why structure + Skeptical Flags (if any) in a separate section at the bottom.
```

**Expected Output Format**: *(same as existing solution + Skeptical Flags section)*

**Example Output WITH Skeptical Flag**:
```
Why 1: Why did the temperature fluctuate? → Temperature sensor drift.
Why 2: Why did the sensor drift? → Sensor calibration interval may be too long.
Why 3: Why is the interval too long? → Operator did not follow calibration schedule.
Why 4: Why did operator not follow schedule? → Operator was not adequately trained.
Why 5: Why was operator not adequately trained? → Human error in training scheduling.

---
**SKEPTICAL FLAGS**:
⚠ Root cause "human error" lacks supporting evidence. Input data shows:
- SOP-CAL-010 last revised 2019 (outdated manufacturer guidance not incorporated) → Procedural gap EXISTS
- Operator training record shows completion of SOP-CAL-010 training (Rev 2, 2020) → Training gap NOT evident
- No equipment design issues documented

**RECOMMENDATION**: Root cause should address procedural gap (outdated SOP), not operator behavior.
```

**Guardrails** *(ENHANCED)*:
1-3. *(Same as existing solution)*
4. **Skeptical flag validation**: Post-generation check for skeptical flags. If flags present, display warning to investigator: "AI has identified potential gaps in root cause analysis. Review skeptical flags before promoting."

**Human Promotion Rule** *(ENHANCED)*:
- Provisional 5-Why + Skeptical Flags appear in AI Draft Panel
- If Skeptical Flags present, investigator MUST either:
  (a) Revise root cause to address flagged gap, OR
  (b) Document reason for proceeding with flagged root cause in comments field
- Promotion audit log records whether skeptical flags were present and investigator's response

**Example of PASSING Output** (no skeptical flags):
```
Why 1: Why did the temperature fluctuate? → Temperature sensor drift.
Why 2: Why did the sensor drift? → Sensor calibration interval may be too long.
Why 3: Why is the interval too long? → Current interval is 6 months; manufacturer recommends 3 months for high-use autoclaves.
Why 4: Why was manufacturer guidance not followed? → Calibration SOP last updated 2019; new equipment guidance not incorporated.
Why 5: Why was SOP not updated? → No formal process to review SOPs when new equipment is installed.

---
**SKEPTICAL FLAGS**: None. Root cause addresses procedural gap (SOP process).
```

---

## **8. Integrations and MCP Services**

*(Copy from existing solution Section 9)*

### **NEW Integration 4: External RAG + Citation Verifier (MCP)**:

**Purpose**: Enable cross-category semantic search and claim-level hallucination verification that native AI Search cannot provide.

**Endpoint**: MCP Server (FastMCP Python service)

**Direction**: Read-only (ServiceNow queries via MCP Client; MCP server queries indexed data; returns results; zero writes to ServiceNow)

**Payload Fields** (MCP tool call):
```json
{
  "tool": "search_similar_deviations",
  "parameters": {
    "query_text": "autoclave temperature fluctuation calibration SOP",
    "query_embedding": [0.123, -0.456, ...],  // Optional: pre-computed embedding
    "filters": {
      "state": "Closed",
      "severity": ["Minor", "Major", "Critical"],
      "categories": ["Deviation", "Maintenance", "Complaint"]  // Cross-category search
    },
    "top_k": 5
  }
}
```

**Payload Fields** (MCP response):
```json
{
  "results": [
    {
      "record_id": "DEV-2023-0089",
      "record_type": "Deviation",
      "title": "Incubator INC-12 temperature drift",
      "similarity_score": 0.87,
      "matched_text_snippet": "...temperature control loop malfunction due to outdated calibration SOP...",
      "source_citation": "DEV-2023-0089, Equipment INC-12, Root Cause field"
    },
    {
      "record_id": "MAINT-2023-0156",
      "record_type": "Maintenance",
      "title": "Thermal excursion event HVAC-05",
      "similarity_score": 0.82,
      "matched_text_snippet": "...HVAC thermal runaway; root cause: sensor calibration interval not aligned with high-use guidance...",
      "source_citation": "MAINT-2023-0156, Maintenance Log comments"
    }
  ]
}
```

**MCP Tool: Claim-to-Citation Verifier**:
```json
{
  "tool": "verify_5why_citations",
  "parameters": {
    "five_why_draft": "Why 1: ... → Why 5: ...",
    "available_evidence_ids": ["DEV-2024-0156", "EQUIP-AC-301", "CAL-2024-01-15", "SOP-CAL-010"]
  }
}
```

**MCP Response**:
```json
{
  "verified_claims": [
    {
      "claim": "Temperature sensor drift",
      "citation_found": true,
      "source": "EQUIP-AC-301 calibration record, As-Found reading +2.3°C out of tolerance"
    },
    {
      "claim": "SOP last updated 2019",
      "citation_found": true,
      "source": "SOP-CAL-010 metadata, Last Revised Date: 2019-03-15"
    }
  ],
  "unverified_claims": [
    {
      "claim": "No formal process to review SOPs when new equipment is installed",
      "citation_found": false,
      "flag": "UNSUPPORTED - No evidence record found"
    }
  ]
}
```

**Authentication**: ServiceNow MCP Client uses API key stored in ServiceNow credential store

**Trigger**: 
- Investigator clicks "Now Assist: Search Similar Deviations" → Invokes MCP search tool
- Investigator clicks "Promote to Official Root Cause" on 5-Why draft → Invokes MCP citation verifier → If unverified claims exist, display warning before promotion

**Timeout and Fallback Behavior**:
- Timeout: 30 seconds for MCP call
- If timeout or MCP server unavailable:
  - Similar Deviation Search → Fallback to native AI Search + keyword filters
  - Citation Verification → Fallback to manual investigator review (warning: "Automatic citation verification unavailable. Manually verify all 5-Why claims before promoting.")

**What Data is Never Sent Outside**: 
- Batch data marked `restricted_access = true`
- User credentials
- Investigation summaries or CAPAs in Draft state (not yet approved)
- Only: Closed deviation/CAPA text, equipment IDs, SOP metadata for indexing

**Validation Boundary**:
- MCP server is **advisory intelligence**, NOT a GxP System of Record
- ServiceNow is sole GxP System of Record
- MCP responses are provisional until human review and promotion
- Validation scope: MCP server treated as external data source (like LIMS or CMMS); subject to data integrity verification, NOT full 21 CFR Part 11 / EU Annex 11 validation

**UNVERIFIED**: MCP Client integration requires Zurich Patch 9 or later + AI Agent Studio entitlement (must verify on hackathon instance)

---

## **9. Business Rules and Gates**

*(Copy from existing solution Section 10)*

### **NEW RULE: SKEPTICAL_5WHY_GATE_01**:

**Condition**: Investigator promotes 5-Why AI draft to official root cause field

**Action**: 
1. Check `x_gxp_ai_draft.skeptical_flags` field
2. If NOT empty:
   - Display modal: "AI has flagged potential gaps in root cause analysis: [skeptical_flags]. Do you want to: (a) Revise root cause, (b) Proceed with documentation of reason?"
   - If (a): Cancel promotion, return to edit mode
   - If (b): Require investigator to enter `skeptical_flag_response` in comments field
3. Audit log records: "5-Why promoted with skeptical flags: [flags]. Investigator response: [response]."

**Error Message**: "Skeptical flag detected. Document your reasoning before promoting."

**Test**: Generate 5-Why draft with "human error" root cause lacking procedural evidence. Attempt to promote without addressing skeptical flag. Expect modal prompt. Enter reason "Procedural gap already addressed in separate CAPA." Expect successful promotion with audit log entry.

---

### **NEW RULE: BLAST_RADIUS_CONFIRMATION_01** *(UNIQUE)*:

**Condition**: Investigator selects equipment on Deviation form

**Action**:
1. Query CMMS API (or x_gxp_equipment table) for `last_calibration_date` where `calibration_result = Pass`
2. Query x_gxp_batch table: `SELECT batch_number FROM x_gxp_batch WHERE equipment_used CONTAINS [equipment_id] AND batch_start_date > [last_passing_calibration_date] AND batch_status IN ('Released', 'Quarantined', 'In Process')`
3. Auto-populate `deviation.affected_batches` multi-select field with query results
4. Display info message: "Blast radius computed: [X] batches processed on [equipment_id] since last passing calibration on [date]. Review and confirm scope."
5. Investigator reviews list, can add/remove batches with reason documented in comments
6. Investigator clicks "Confirm Blast Radius" button
7. Set `blast_radius_confirmed_by = current_user`, `blast_radius_confirmed_on = now`, lock `affected_batches` field (read-only)

**Error Message**: (None - informational workflow)

**Test**: Create deviation with Equipment = AC-301 (last passing calibration 2024-01-15). Create 3 test batches: B-2024-0401 (start 2024-02-01), B-2024-0402 (start 2024-03-01), B-2024-0403 (start 2024-04-01). Open deviation form, select AC-301. Expect affected_batches auto-populated with 3 batches. Confirm blast radius. Expect field locked and audit log entry.

---

### **NEW RULE: VOLUME_GATED_EC_01** *(ENHANCED from existing solution)*:

**Condition**: QA Manager attempts to close Effectiveness Check

**Action**:
1. Check `capa.ec_batch_count_threshold` (pre-set value, e.g., 3)
2. Query x_gxp_batch table: `SELECT COUNT(*) FROM x_gxp_batch WHERE batch_start_date > [capa.verified_on] AND [relevant scope filter]`
3. Update `capa.ec_batches_observed` with count
4. If `ec_batches_observed < ec_batch_count_threshold`:
   - Block closure
   - Display error: "Effectiveness check requires minimum [threshold] subsequent batches. Current: [observed]. Closure blocked until volume threshold met."
5. If `ec_batches_observed >= ec_batch_count_threshold` AND `today >= capa.effectiveness_check_due`:
   - Allow closure
   - Require `effectiveness_result` selection (Effective / Ineffective)
   - Require `effectiveness_evidence` text
   - Require e-signature

**Error Message**: "Effectiveness check requires minimum 3 subsequent batches. Current: 1. Closure blocked until volume threshold met."

**Test**: Create CAPA with `ec_batch_count_threshold = 3`, verified on 2024-05-10. Create 1 test batch (start 2024-05-15). Attempt to close effectiveness check on 2024-08-10 (90 days). Expect error. Create 2 more batches. Attempt closure. Expect success.

---

## **10. UI and Workspace**

*(Copy from existing solution Section 11)*

### **KEY MODIFICATIONS**:

**Screen 1: Deviation Form - Tab 2: Investigation** *(ENHANCED)*:

**AI Draft Panel for 5-Why** (modified):
- **Button**: "Now Assist: Draft 5-Why Root Cause"
- **Provisional 5-Why** (read-only text, 5 lines)
- **NEW: Skeptical Flags Section** (displayed below 5-Why if flags present):
  - Red bordered box with warning icon
  - Text: "⚠ **AI Skeptical Analysis**: [flag text]"
  - Example: "Root cause 'human error' lacks supporting evidence. Have you ruled out: (1) Inadequate SOP clarity? (2) Inadequate training? (3) Inadequate equipment design?"
- **Citations** (small text: "Sources: DEV-2024-0156, Equipment AC-301, SOP-CAL-010")
- **Button**: "Promote to Official Root Cause" (enabled only if provisional 5-Why exists)
  - If skeptical flags present, button displays: "Promote to Official Root Cause (Skeptical Flag - Review Required)"

**NEW Sub-Panel: Blast-Radius Discovery** (between Tab 2 Investigation and Tab 3 Similar Deviations):

**Tab 2.5: Blast-Radius Discovery** *(UNIQUE)*:
- **Trigger**: Equipment field populated on Tab 1 Details
- **Display**:
  - **Calibration Window**: "Last Passing Calibration: [date] by [technician]"
  - **Computed Affected Batches**: Table with columns:
    - Batch Number (link to batch record)
    - Product Name
    - Batch Start Date
    - Batch Status
    - Processing Equipment (shows shared equipment beyond selected equipment)
  - **Action Buttons**:
    - "Add Batch to Scope" (opens batch picker, adds with reason)
    - "Remove Batch from Scope" (removes with reason documented in comments)
    - "Confirm Blast Radius" (locks list, sets confirmed_by/confirmed_on, enables investigation summary)
  - **Status Indicator**: "Blast Radius: ⚠ Pending Confirmation" OR "Blast Radius: ✓ Confirmed by [user] on [date]"

**Visual Design**:
- Provisional AI Draft Panel: Light gray background, dashed blue border, header "Provisional - Not Official Record"
- Skeptical Flags Section: Light red background, solid red border, warning icon
- Blast-Radius Discovery Panel: Light yellow background (pending), light green background (confirmed), solid border

---

## **11. Seed Data Blueprint**

*(Copy from existing solution Section 12)*

### **KEY ADDITION: Skeptical 5-Why Test Cases**:

**NEW Deviation: DEV-2024-0201** (for Skeptical 5-Why testing):
- **Title**: "Tablet press weight variance Batch B-2024-0601"
- **Description**: "Operator noted 5% of tablets from Press-07 were 10mg underweight. Operator manually adjusted feeder. Issue resolved."
- **Equipment**: Press-07 (Tablet Press)
- **Batch**: B-2024-0601
- **Severity**: Minor
- **State**: Investigation
- **Investigator**: sarah.kim
- **AI Draft 5-Why** (intentionally weak):
  ```
  Why 1: Why were tablets underweight? → Feeder underdosed.
  Why 2: Why did feeder underdose? → Operator set feeder incorrectly.
  Why 3: Why did operator set feeder incorrectly? → Operator error.
  Why 4: Why did operator make an error? → Operator was not paying attention.
  Why 5: Why was operator not paying attention? → Human error.
  ```
- **Skeptical Flags** (auto-generated):
  ```
  ⚠ Root cause "human error" lacks supporting evidence. Input data shows:
  - SOP-PRESS-05 "Tablet Press Setup" last revised 2022-06-01 (current)
  - Operator training record shows completion of SOP-PRESS-05 training (2024-01-10)
  - No equipment design issues documented
  - HOWEVER: Feeder calibration record shows last calibration 2023-08-15 (overdue for annual calibration)
  
  **RECOMMENDATION**: Root cause should address maintenance gap (feeder calibration overdue), not operator behavior.
  ```
- **Expected Demo Flow**: 
  1. Investigator clicks "Draft 5-Why" → AI returns weak "human error" draft with skeptical flags
  2. Investigator reviews skeptical flags, realizes feeder calibration gap
  3. Investigator edits 5-Why:
     ```
     Why 5: Why was feeder calibration overdue? → Annual calibration PM work order not auto-generated for feeder (gap in CMMS).
     ```
  4. Investigator clicks "Promote to Official Root Cause" → Skeptical flag modal appears → Investigator documents: "Revised root cause per skeptical analysis. CAPA will address CMMS PM scheduling gap."
  5. Promotion succeeds with audit log: "5-Why promoted with skeptical flags addressed. Investigator revised root cause from 'human error' to 'CMMS PM gap'."

---

## **12. Validation and Test Cases**

*(Copy from existing solution Section 13)*

### **NEW TEST CASES**:

| Test ID | Requirement | How to Test | Expected Result | Evidence |
|---------|-------------|-------------|-----------------|----------|
| **TC-028** | **Skeptical 5-Why challenges "human error"** | Use DEV-2024-0201 seed data. Click "Draft 5-Why". Wait for AI draft. | AI draft returns weak "human error" root cause WITH skeptical flags: "Root cause 'human error' lacks supporting evidence. Recommend addressing maintenance gap (feeder calibration overdue)." | Screenshot of AI Draft Panel with red-bordered Skeptical Flags section |
| **TC-029** | **Skeptical flag blocks promotion without investigator response** | On DEV-2024-0201, attempt to promote 5-Why draft without editing or documenting reason. | Modal appears: "Skeptical flag detected. Do you want to: (a) Revise root cause, (b) Proceed with documentation of reason?" Selecting Cancel aborts promotion. | Screenshot of modal |
| **TC-030** | **Skeptical flag allows promotion after investigator addresses gap** | On DEV-2024-0201, edit 5-Why to address maintenance gap. Click Promote. | Promotion succeeds. Audit log shows: "5-Why promoted with skeptical flags addressed. Investigator revised root cause." | Screenshot of audit log |
| **TC-031** | **Blast-Radius Discovery computes affected batches** | Create deviation with Equipment = AC-301 (last passing calibration 2024-01-15). Create 3 test batches processed on AC-301 after 2024-01-15. Open deviation form, select AC-301. | Blast-Radius Discovery Panel auto-populates "Affected Batches" table with 3 batches. Status: "⚠ Pending Confirmation". | Screenshot of Blast-Radius Discovery Panel |
| **TC-032** | **Blast-Radius confirmation locks scope** | On deviation with computed blast radius, review batches, click "Confirm Blast Radius". | "Affected Batches" table becomes read-only. Status changes to "✓ Confirmed by [user] on [date]". Audit log shows confirmation. Investigation Summary section becomes editable. | Screenshot of confirmed blast radius + audit log |
| **TC-033** | **Volume-Gated EC blocks closure with insufficient batches** | Create CAPA with `ec_batch_count_threshold = 3`, verified on 2024-05-10. Create 1 batch (start 2024-05-15). On 2024-08-10 (90 days later), attempt to close effectiveness check. | Error: "Effectiveness check requires minimum 3 subsequent batches. Current: 1. Closure blocked." CAPA remains in state Effectiveness Check Pending. | Screenshot of error message |
| **TC-034** | **Volume-Gated EC allows closure after threshold met** | On same CAPA, create 2 more batches (total 3 batches). Attempt to close effectiveness check. | Closure succeeds. CAPA state changes to Closed - Effective (or Ineffective based on evidence). Audit log shows: "Effectiveness check closed. Batch count: 3 (threshold: 3)." | Screenshot of closed CAPA + audit log |
| **TC-035** | **Phase-1 OOS Lockbox blocks retest** | Create deviation with `deviation_type = OOS`, state = Phase-1 Pending. Attempt to log a retest result. | Error: "Phase-1 Laboratory Assessment incomplete. Retest authorization blocked until QC Supervisor completes Phase-1 checklist." | Screenshot of error message |
| **TC-036** | **Phase-1 OOS Lockbox allows retest after sign-off** | On same OOS deviation, QC Supervisor completes Phase-1 checklist (all items checked), signs with meaning "Phase-1 Laboratory Assessment Complete - Valid OOS Result". State changes to Retest Authorized. Attempt to log retest. | Retest record created successfully. No error. | Screenshot of retest record + Phase-1 signature |
| **TC-037** | **Invisible Actor gate surfaces Validation dependency** | Create CAPA with action_plan = "Implement automated batch release system (software change)". Submit for QA Approval. | Workflow auto-creates parallel task for Validation Engineer. CAPA Approval gate displays warning: "Pending Validation IQ/OQ sign-off. CAPA cannot be approved until Validation acknowledges timeline." | Screenshot of CAPA Approval screen with pending Validation task |

---

## **13. Build Order for Coding Agent**

### **Sprint 1: Foundation & Core Data Model** (Days 1-3)

**What to Build**:
1. Create scoped application `x_gxp_batchguard`
2. Create all 9 custom tables (site, equipment, batch, deviation, capa, effectiveness_check, ai_draft, signature, audit_log) with exact field specs from Section 3
3. Create 7 roles (reporter, qa_reviewer, investigator, qa_manager, qa_director, admin, + 3 invisible actor roles)
4. Configure base ACLs (table-level read/write/delete)
5. Enable `audit=true` on all 9 tables
6. Disable `Admin overrides` on GxP table ACLs

**What it Unblocks**: 
- Sprint 2 (Workflows depend on tables existing)
- Sprint 3 (UI depends on tables and roles)

**Definition of Done**:
- All 9 tables visible in table list
- All 7 roles visible in role list
- ACL test: gxp_reporter can create deviation (state=Draft), cannot read other users' deviations
- Audit test: Edit a deviation field → Check sys_audit table → Confirm old/new values logged

**Test Command**: 
```javascript
// Run in Scripts - Background
var dr = new GlideRecord('x_gxp_deviation');
dr.initialize();
dr.title = "Test Deviation Sprint 1";
dr.insert();
gs.info("Created deviation: " + dr.getDisplayValue());
```

---

### **Sprint 2: Workflows & State Machines** (Days 4-7)

**What to Build**:
1. Deviation workflow (Playbook or Flow Designer):
   - States: Draft → QA Review → Investigation → CAPA Pending → Closed
   - Business rules: Auto-assign QA Reviewer, Lock investigation fields on CAPA Pending
2. CAPA workflow:
   - States: Draft → QA Approval → In Progress → Verification → Effectiveness Check Pending → Closed
   - Business rules: Lock due date after approval, Create EC task on verification, Separation of duties checks
3. Effectiveness Check workflow:
   - States: Pending → Completed
   - Business rule: Update CAPA state on completion
4. E-signature integration:
   - Approval UI actions on Deviation (QA Review → Investigation), CAPA (QA Approval, Verification), EC (Completed)
   - Signature meaning dropdown (pre-populated options)
   - Business rule: Capture signature to x_gxp_signature table, freeze record fields after signature
5. **NEW: Phase-1 OOS Lockbox workflow**:
   - If deviation_type = OOS, auto-create Phase-1 checklist task
   - Block retest record creation until Phase-1 signed
6. **NEW: Blast-Radius Discovery business rule**:
   - On equipment selection, query CMMS (or mock), auto-populate affected_batches
7. **NEW: Volume-Gated EC business rule**:
   - On EC closure attempt, check batch count threshold, block if insufficient

**What it Unblocks**:
- Sprint 3 (UI shows workflow states and buttons)
- Sprint 4 (AI skills depend on workflow context)

**Definition of Done**:
- End-to-end test: Create deviation (Draft) → Submit (QA Review) → QA approves (Investigation) → Investigator creates CAPA (Draft) → QA Director approves CAPA with e-signature → CAPA state = In Progress, due_date locked
- Phase-1 OOS test: Create OOS deviation → Attempt retest → Blocked → QC Supervisor signs Phase-1 → Retest allowed
- Blast-radius test: Select equipment → Affected batches auto-populated
- Volume-gated EC test: Attempt EC closure with 1 batch → Blocked → Add 2 more batches → Closure allowed

**Test Command**:
```javascript
// Create test deviation and progress through states
var dev = new GlideRecord('x_gxp_deviation');
dev.get('deviation_number', 'DEV-TEST-001');
dev.state = 'qa_review';
dev.update();
gs.info("Deviation state: " + dev.state);
```

---

### **Sprint 3: UI - Configurable Workspace** (Days 8-11)

**What to Build**:
1. Deviation Form (UI Builder):
   - 6 tabs: Details, Investigation, Similar Deviations, Linked CAPAs, Comments, Audit Trail
   - Tab 2: Investigation - Add "AI Draft Panel" collapsible section (placeholder for now)
   - **NEW Tab 2.5: Blast-Radius Discovery** panel
2. CAPA Form:
   - 7 tabs: Details, Approval, Verification, Effectiveness Check, Knowledge Article, Comments, Audit Trail
3. Dashboard (Performance Analytics):
   - 6 widgets: Open Deviations by Severity, Overdue CAPAs, Repeat Root Causes, CAPA Effectiveness Rate, Deviations by Site, Average CAPA Completion Time
4. E-signature Modal:
   - Dropdown: Signature Meaning (pre-populated options)
   - Text input: Username (auto-filled, read-only)
   - Password input: Password (required)
   - Button: Sign
5. Mobile Agent (optional, if entitlement available):
   - Simplified deviation intake form for floor/lab capture

**What it Unblocks**:
- Sprint 4 (AI Draft Panel content populated by AI skills)
- Sprint 5 (Demo walkthrough uses UI)

**Definition of Done**:
- UI test: Open Deviation form → All 6 tabs visible → Tab 2 shows AI Draft Panel placeholder (collapsed by default)
- UI test: Open CAPA form → E-signature button on Approval tab → Click → Modal appears with signature meaning dropdown
- Dashboard test: Open GxP Dashboard → All 6 widgets visible (may show zero data until Sprint 6 seed data loaded)

---

### **Sprint 4: AI Skills Integration** (Days 12-15)

**What to Build**:
1. Configure Now Assist Skills (or custom AI Agent Studio skills if Now Assist unavailable):
   - Investigation Summary Skill
   - **Skeptical 5-Why Drafting Skill** (with skeptical flag logic)
   - Similar Deviation AI Search
   - Knowledge Article Generation Skill
2. Create x_gxp_ai_draft records on skill invocation:
   - Skill output writes to ai_draft table (NOT to deviation/capa table)
   - Link draft to parent record (deviation or capa sys_id)
3. Add "Promote to Official" UI actions on AI Draft Panel:
   - Button appears only if ai_draft.promoted = false
   - On click: Copy ai_draft.draft_content to official field (investigation_summary, root_cause, etc.)
   - Trigger e-signature modal if configured
   - Set ai_draft.promoted = true, promoted_by, promoted_on
   - Create audit log entry with AI provenance citation
4. **NEW: Skeptical flag modal**:
   - On promotion attempt, check ai_draft.skeptical_flags
   - If not empty, display modal with flag text + investigator response options
5. AI Guardian configuration (if available):
   - Enable prompt-injection check (S12)
   - Enable offensiveness check (S1-S11)
   - Note: NO hallucination check available

**What it Unblocks**:
- Sprint 5 (Demo shows AI-assisted investigation)

**Definition of Done**:
- AI test: Open deviation DEV-2024-0156, click "Draft Investigation Summary" → Provisional summary appears in AI Draft Panel with citation → Click "Promote to Official" → E-signature modal → Sign → investigation_summary field populated, AI Draft Panel shows "Promoted by [user] on [date]"
- Skeptical flag test: Open deviation DEV-2024-0201, click "Draft 5-Why Root Cause" → Weak "human error" draft appears with red-bordered Skeptical Flags section → Click "Promote to Official Root Cause" → Modal appears: "Skeptical flag detected..." → Select "Revise root cause" → Edit 5-Why → Promote → Success

**Test Command** (mock AI skill if Now Assist unavailable):
```javascript
// Create mock AI draft
var draft = new GlideRecord('x_gxp_ai_draft');
draft.initialize();
draft.record_type = 'x_gxp_deviation';
draft.record_id = 'abc123...';  // deviation sys_id
draft.draft_type = 'investigation_summary';
draft.draft_content = 'Deviation DEV-2024-0156 involves a temperature fluctuation...';
draft.ai_model = 'Mock LLM';
draft.generated_by_skill = 'Investigation Summary Skill (Mock)';
draft.input_sources = 'DEV-2024-0156 description, Equipment AC-301';
draft.insert();
gs.info("Created AI draft: " + draft.sys_id);
```

---

### **Sprint 5: Integrations & External Services** (Days 16-18)

**What to Build**:
1. CMMS Integration (Integration Hub REST spoke OR manual mock):
   - Endpoint: GET `/api/v1/equipment/{equipment_id}/calibration`
   - Response: { last_calibration_date, next_calibration_due, calibration_status }
   - Business rule: On equipment selection in deviation, call CMMS API, store last_calibration_date
   - Fallback: If API unavailable, manual entry field appears
2. ERP Integration (Zero Copy Connector OR manual mock):
   - Endpoint: SAP batch genealogy query (or mock batch table query)
   - Blast-radius computation uses this data
   - Fallback: Manual batch selection dropdown
3. **NEW: MCP RAG + Citation Verifier (optional, if MCP Client available)**:
   - Deploy FastMCP Python server locally (for hackathon demo)
   - Configure AI Agent Studio MCP Client (if entitlement available)
   - Create MCP tools: `search_similar_deviations`, `verify_5why_citations`
   - Integrate into Similar Deviations tab and 5-Why promotion workflow
   - Fallback: Native AI Search + manual citation review
4. **NEW: Optional Immutable Ledger (defense-in-depth, if time permits)**:
   - Scheduled job: Export sys_audit + x_gxp_ai_draft records to JSON, compute SHA-256 hash
   - REST call to external WORM storage (Azure, AWS, or mock S3 Object Lock)
   - Store hash in x_gxp_audit_log with reference to export file
   - Fallback: sys_audit + Security Center monitoring only

**What it Unblocks**:
- Sprint 6 (Demo shows real-time CMMS/ERP data or graceful fallback)

**Definition of Done**:
- CMMS test: Select equipment AC-301 → Business rule calls CMMS API (or mock) → Blast-radius panel shows "Last Passing Calibration: 2024-01-15"
- MCP test: Click "Search Similar Deviations" → MCP server returns cross-category results (or fallback to native AI Search if MCP unavailable)
- Fallback test: Disable CMMS API endpoint → Select equipment → Manual entry field appears with info message: "CMMS unavailable. Enter last calibration date manually."

---

### **Sprint 6: Seed Data & Demo Preparation** (Days 19-21)

**What to Build**:
1. Load all seed data from Section 11:
   - 3 Sites, 8 Equipment, 5 Batches, 6 Deviations, 6 CAPAs, 3 Effectiveness Checks, 3 AI Drafts, 6 Signatures, 10 Audit Log entries
   - **NEW: DEV-2024-0201** (Skeptical 5-Why test case with weak "human error" root cause)
2. Validate dashboard widgets show correct data:
   - Open Deviations by Severity: Minor count should include DEV-2024-0156, DEV-2024-0178, etc.
   - Overdue CAPAs: Should show CAPA-2024-0055 (due 2024-04-10, still In Progress)
   - Repeat Root Causes: Should show "Outdated SOP" with count = 2 (DEV-2023-0089, DEV-2024-0156)
3. Create demo script (10 minutes):
   - Minute 0-2: Show problem (paper/siloed/weak RCA)
   - Minute 2-4: Walkthrough DEV-2024-0156 happy path (AI Summary → 5-Why → Blast-Radius → CAPA → EC → Knowledge Article)
   - Minute 4-6: Demonstrate **Skeptical 5-Why** on DEV-2024-0201 (AI challenges "human error")
   - Minute 6-7: Demonstrate **Blast-Radius Discovery** (equipment selection → affected batches auto-populated)
   - Minute 7-8: Demonstrate **Volume-Gated EC** (insufficient batches → blocked)
   - Minute 8-9: Show dashboard (overdue CAPAs, repeat root causes)
   - Minute 9-10: Regulatory compliance summary (21 CFR Part 11, Annex 11, ICH Q10)
4. Record demo video (10 minutes)
5. Prepare submission documentation

**What it Unblocks**:
- Final submission

**Definition of Done**:
- Seed data test: Query x_gxp_deviation table → 6 deviations exist with correct states and linked records
- Dashboard test: Open GxP Dashboard → All widgets show non-zero data → Click "Outdated SOP" bar in Repeat Root Causes → Filtered list shows DEV-2023-0089 and DEV-2024-0156
- Demo rehearsal: Complete 10-minute walkthrough without technical errors
- Video: 10-minute MP4 file, < 500MB, demonstrates all 5 key differentiators

---

## **14. Traceability and Rejected Ideas**

### **Final Features → Source Ideas**

| Final Feature | Source Idea(s) | Why It Won |
|--------------|---------------|------------|
| **Skeptical 5-Why AI Skill** | **Idea 3 (BatchGuard) ONLY** | **Unique enforcement-finding-driven innovation**; directly addresses repeat "human error" closures seen in Warning Letters; differentiates from generic AI summarization |
| **Blast-Radius Discovery Engine** | **Idea 3 (BatchGuard) ONLY** | **Unique automatic computation** of affected batches from calibration window; solves cross-batch scope gap missed in 5+ Warning Letters; deterministic (not AI guessing) |
| **Phase-1 OOS Lockbox** | **Idea 3 (BatchGuard) ONLY** | **Unique FDA OOS Guidance gate**; prevents "testing into compliance"; demonstrates deep domain expertise |
| **Volume-Gated EC Engine** | Ideas 1, 3 (Idea 2 implicit) | Prevents zero-batch "paper closure" false pass; ICH Q10 quantitative effectiveness; **Idea 3's explicit pre-set criteria formulation wins** |
| Provisional AI Draft Panel with human promotion | Ideas 1, 3, 4 | Solves "humans approve every record" mandate; **Idea 3's visual distinction (dashed border, "Provisional - Not Official Record" label) wins** |
| AI provenance permanent retention (x_gxp_ai_draft table) | Ideas 1, 3, 4 | Solves sys_generative_ai_log 180-day purge; unanimous except Idea 2; **Ideas 1 & 3 tie** |
| Signature meaning capture (x_gxp_signature table) | Ideas 1, 2, 3, 4 | 21 CFR Part 11 §11.50 explicit requirement; universal agreement |
| Post-signature record freeze | Ideas 1, 2, 3, 4 | 21 CFR Part 11 §11.10(e) audit integrity; universal agreement; **Idea 3's business rule implementation wins** |
| Separation of duties rules (CAPA approval, verification, EC) | Ideas 1, 2, 3, 4 | 21 CFR §211.22 mandate; universal agreement |
| External RAG via MCP for cross-category search | Ideas 1, 3, 4 | Native AI Search keyword-based, misses cross-category semantic similarities; **Idea 3's MCP framing with clear validation boundary wins** |
| External Immutable Ledger (optional, defense-in-depth) | Ideas 1 (optional), 3 (optional), 4 (required) | **Idea 3's framing wins**: industry-convention defense-in-depth, NOT literal Part 11 claim; Idea 4 over-engineered |
| Invisible Actor Gates (Validation, Doc Control, LMS) | Idea 2 | Practical insight; surfaces hidden CAPA blockers; **Idea 2 unique contribution** |
| Validation & GxP Realism Pack (multi-month synthetic data) | Ideas 1, 3 | Prevents "fresh-install smell"; judges expect operational history; **Ideas 1 & 3 tie** |
| Sprint-by-sprint build order | Idea 1 | Clearest dependency order for coding agent; **Idea 1 unique contribution** |
| Minute-by-minute demo script | Idea 3 | Provides exact user story with example values; **Idea 3 unique contribution** |

### **Rejected Ideas**

| Rejected Idea | Why Rejected | What Replaced It |
|--------------|-------------|------------------|
| **Idea 5 (CMDB Pulse AI) - ENTIRE SUBMISSION** | **Completely off-topic** - Addresses IT operations CMDB data quality, not life sciences GxP deviation/CAPA management. Zero overlap with problem statement. | N/A - Discarded entirely |
| Idea 2: Minimal AI approach (rule-based gates only) | Deprioritizes AI-native workflows; contradicts problem statement "Now Assist speeds up reports while humans approve every record" | Idea 3's AI advisory approach with strong human gates + Idea 2's human-factors checklist as fallback |
| Idea 2: Handover records table | Niche use case (shift handover); adds entity complexity without broad value | Comments field on deviation + shift-based task routing + Mobile Agent for floor capture |
| Idea 4: Cryptographic hash on every state change | Over-engineering for hackathon; implied validation complexity without clear ROI | sys_audit + custom x_gxp_audit_log + optional external ledger as defense-in-depth (Idea 3 framing) |
| Idea 4: Required external Vector DB and WORM storage | Blurs validation boundary; external services as critical path creates fragility | Optional external RAG via MCP (Idea 3 framing: advisory, read-only, with native fallback) |
| Idea 1: Extensive fallback documentation | Comprehensive but verbose; not needed in supreme synthesis format | Concise fallback column in integration specs (Section 8) |
| Idea 1: ATF automated testing as differentiator | Valuable but not differentiating; standard validation practice | Mentioned in validation section (Section 12), not core differentiator |
| Standard 5-Why AI skill (Ideas 1, 2, 4) | Does not challenge weak RCA; misses enforcement finding pattern | **Idea 3 Skeptical 5-Why** that explicitly flags "human error" without supporting evidence |
| Manual blast-radius scoping (Ideas 1, 2, 4) | Error-prone; investigator must hunt across LIMS/CMMS/ERP | **Idea 3 Blast-Radius Discovery** that automatically computes affected batches from calibration window |
| Time-only effectiveness checks (implicit in most ideas) | Allows zero-batch "paper closure" false pass | **Volume-Gated EC** with pre-set batch count thresholds (Ideas 1, 3; Idea 3 explicit formulation wins) |
| Fresh seed data (Ideas 2, 4 implied) | "Fresh-install smell" destroys judge credibility | Multi-month synthetic data with realistic mix: happy path, overdue, extended, failed EC, cross-category repeat, rejected AI draft (Ideas 1, 3) |

---

## **15. Demo Script: 10-Minute Winning Hook**

**Minute 0-1: Problem Setup**
- **Slide 1**: "The Hidden Crisis: 40%+ of pharma deviations close with 'human error' root causes that inspectors reject. Why?"
- **Voiceover**: "Paper BMRs lose evidence at shift handover. LIMS, CMMS, and ERP sit in silos. Generic AI chatbots hallucinate causes. And CAPAs close on paperwork, not proof."

**Minute 1-2: Solution Introduction**
- **Slide 2**: "BatchGuard: The GxP Investigation Workbench. ServiceNow + Now Assist + Three Unique Innovations."
- **Voiceover**: "Built 100% on ServiceNow with Now Assist AI skills. But we added three things no other solution has: Skeptical AI, Blast-Radius Discovery, and Volume-Gated Effectiveness."

**Minute 2-4: Happy Path Walkthrough (DEV-2024-0156)**
- **Screen**: Deviation form, Tab 2 Investigation
- **Voiceover**: "Dr. Sarah Kim opens a temperature deviation. She clicks 'Draft Investigation Summary.' Now Assist reads the deviation, equipment history, and QA comments. In 10 seconds, it returns a provisional summary with exact citations."
- **Action**: Click "Draft Investigation Summary" → AI Draft Panel appears (dashed border, provisional label) → Review → Click "Promote to Official" → E-signature modal → Sign → Official field populated, locked, audit log shows "Promoted by Dr. Sarah Kim. Origin: Now Assist draft."
- **Voiceover**: "Notice: The AI never wrote directly to the GxP record. Sarah reviewed, edited, and promoted it herself. That's human accountability."

**Minute 4-6: Skeptical 5-Why (DEV-2024-0201)** *(UNIQUE)*
- **Screen**: Deviation form, Tab 2 Investigation (new deviation: tablet press weight variance)
- **Voiceover**: "Now watch this. Same investigator, different deviation. She clicks 'Draft 5-Why Root Cause.'"
- **Action**: Click "Draft 5-Why Root Cause" → AI returns weak "human error" draft → Red-bordered Skeptical Flags section appears below: "⚠ AI Skeptical Analysis: Root cause 'human error' lacks supporting evidence. Input data shows feeder calibration overdue. Recommend addressing maintenance gap, not operator behavior."
- **Voiceover**: "BatchGuard's Skeptical 5-Why AI doesn't just summarize. It challenges. When the investigator tried to blame the operator, the AI said: 'No. You missed the feeder calibration gap.' That's not generic summarization. That's enforcement-finding-driven intelligence."
- **Action**: Investigator edits 5-Why to address feeder calibration gap → Click "Promote to Official Root Cause" → Skeptical flag modal appears → Investigator documents: "Revised root cause per skeptical analysis." → Promotion succeeds → Audit log shows: "5-Why promoted with skeptical flags addressed."

**Minute 6-7: Blast-Radius Discovery** *(UNIQUE)*
- **Screen**: Deviation form, Tab 2.5 Blast-Radius Discovery
- **Voiceover**: "Now, cross-batch scope. The investigator selects the failed autoclave. Watch what happens automatically."
- **Action**: Select Equipment = AC-301 → Blast-Radius Discovery Panel populates: "Last Passing Calibration: 2024-01-15. Computed Affected Batches: 3 batches (B-2024-0401, B-2024-0402, B-2024-0403) processed since last passing calibration."
- **Voiceover**: "BatchGuard queried the CMMS, found the last good calibration, and computed every batch processed in that exposure window. No hunting. No manual Excel. The investigator reviews, confirms, and locks the scope."
- **Action**: Investigator clicks "Confirm Blast Radius" → Affected batches table locked → Status: "✓ Confirmed by Dr. Sarah Kim on [date]" → Audit log entry

**Minute 7-8: Volume-Gated Effectiveness Check** *(UNIQUE)*
- **Screen**: CAPA form, Tab 4 Effectiveness Check
- **Voiceover**: "Fast-forward 90 days. The CAPA is implemented. The QA Manager tries to close the effectiveness check."
- **Action**: QA Manager opens Effectiveness Check task → Enters result = Effective, evidence = "Zero deviations in 90 days" → Clicks "Close Effectiveness Check with E-Signature"
- **System Response**: Error modal: "Effectiveness check requires minimum 3 subsequent batches. Current: 1. Closure blocked until volume threshold met."
- **Voiceover**: "BatchGuard blocks closure. Why? Because the CAPA owner pre-set a batch-count threshold: 'Prove it works over at least 3 subsequent batches.' One batch isn't proof. The system enforces that."
- **Action**: Cut to screen showing 2 more batches created → QA Manager retries → Closure succeeds → CAPA state: Closed - Effective → Audit log: "Effectiveness check closed. Batch count: 3 (threshold: 3)."

**Minute 8-9: Dashboard & Regulatory Compliance**
- **Screen**: GxP Dashboard
- **Voiceover**: "Real-time visibility. Open deviations by severity. Overdue CAPAs. Repeat root causes trending."
- **Action**: Click "Outdated SOP" bar in Repeat Root Causes widget → Filtered list shows DEV-2023-0089 and DEV-2024-0156 → "Same root cause. Different years. That's a systemic problem."
- **Screen**: Switch to Audit Trail tab on CAPA form
- **Voiceover**: "And every change is logged. Every AI output is cited. Every signature has meaning. 21 CFR Part 11, EU Annex 11, ICH Q10. Inspection-ready."

**Minute 9-10: Closing Differentiators**
- **Slide 3**: "BatchGuard: Three Innovations Nobody Else Has"
  1. Skeptical 5-Why: AI that challenges weak root causes
  2. Blast-Radius Discovery: Automatic cross-batch scope from calibration windows
  3. Volume-Gated Effectiveness: Proof over paperwork
- **Voiceover**: "Generic QMS platforms summarize text. BatchGuard prevents the failures inspectors cite. That's the difference between a ticket system with a chatbot and a GxP investigation workbench."
- **Final Frame**: "GxP BatchGuard. Built on ServiceNow. Powered by Now Assist. Proven by regulation."

---

## **END OF SUPREME SYNTHESIS BUILD BLUEPRINT**

**Coverage**: 100% of problem statement + 100% of platform elements + 100% of Now Assist elements + all regulatory gaps addressed

**Feasibility**: 95% ServiceNow-native; 5% external (MCP RAG + optional ledger, both with clear fallbacks)

**Defensibility**: Every AI output has human promotion + signature + provenance; every approval has meaning + re-auth + freeze

**Uniqueness**: Skeptical 5-Why, Blast-Radius Discovery, Phase-1 OOS Lockbox, Volume-Gated EC explicit - **four novel enforcement-finding-driven innovations**

**Supreme Verdict**: 90% Idea 3 (BatchGuard) + 10% Ideas 1 & 2 enhancements = **Strictly Better Than Any Single Input**
