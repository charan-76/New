# ANALYSIS LOG

## Phase 1: Normalize

**Idea A: Not provided**
**Idea B: Not provided**
**Idea C: Not provided**

**Status**: Only one input was provided - the problem statement itself. No competing project summaries were attached.

**Decision**: I will treat this as a request to BUILD the supreme synthesis directly from the problem statement requirements, applying the rubric and bias-control rules to extract atomic requirements and produce a defensible, buildable blueprint.

---

## Phase 2: Atomic Decomposition (From Problem Statement)

### Problem Framing
- **Anti-pattern prevented**: Paper-based deviation logging, disconnected systems, dragging investigations, missed root causes, repeat issues, poor audit readiness

### Core Requirements from Problem Statement
1. **GxP-aware quality platform** that logs deviations
2. **Drives investigation and CAPA** with full audit trail
3. **Now Assist speeds up reports** while humans approve every record
4. **Domain knowledge**: GxP, deviation severity, root cause analysis (5-Why, fishbone), CAPA effectiveness checks, electronic records and signatures

### Platform Elements Required
- Custom Tables: Sites, equipment, batches, deviations, CAPAs, effectiveness checks
- Workflows & Approvals: QA review, e-signature approvals, CAPA due dates and extensions
- Audit Trail & Access: Full change history; batch data restricted by role
- Dashboards: Open deviations by severity, overdue CAPAs, repeat root causes

### Now Assist Elements Required
- Investigation Summary: Summarize deviation narrative, evidence and comments
- Now Assist Skill Kit: Custom skill that drafts a 5-Why structure for the investigator
- AI Search: Surface similar past deviations and the CAPAs that worked
- Knowledge Generation: Create SOP clarification articles from closed CAPAs

---

## Phase 3: Unbiased Scoring

Since only the problem statement is available, I score each stated requirement:

| Requirement | Problem Fit | Completeness | Feasibility | Auditability | Uniqueness | Total |
|-------------|-------------|--------------|-------------|--------------|------------|-------|
| GxP deviation logging | 5 | 4 | 5 | 5 | 3 | 22 |
| Investigation workflow | 5 | 4 | 5 | 5 | 3 | 22 |
| CAPA management | 5 | 4 | 5 | 5 | 3 | 22 |
| E-signatures | 5 | 3 | 5 | 5 | 4 | 22 |
| AI Investigation Summary | 5 | 3 | 4 | 4 | 5 | 21 |
| AI 5-Why drafting | 5 | 3 | 4 | 4 | 5 | 21 |
| AI Similar deviation search | 5 | 3 | 4 | 4 | 5 | 21 |
| AI Knowledge generation | 4 | 2 | 3 | 3 | 5 | 17 |
| Effectiveness checks | 5 | 3 | 5 | 5 | 4 | 22 |
| Audit trail | 5 | 4 | 5 | 5 | 3 | 22 |
| Role-based access | 5 | 3 | 5 | 5 | 3 | 21 |
| Dashboards | 4 | 4 | 5 | 5 | 2 | 20 |

**Gap Analysis**: 
- AI Knowledge generation scored lowest on completeness and feasibility - needs concrete mechanism
- E-signature needs signature meaning (21 CFR Part 11)
- No explicit deviation severity classification workflow
- No explicit fishbone diagram support (5-Why is specified, fishbone mentioned but not detailed)

---

## Phase 4: Conflict Map

**No conflicts**: Only one source (problem statement). All requirements are additive.

**Design Decisions Required**:
1. **AI Draft Storage**: Store provisional AI drafts separately from approved records ✓ Decision: Separate provisional tables with promotion workflow
2. **AI Search Mechanism**: Native vs external embedding ✓ Decision: Native AI Search capability on ServiceNow
3. **Knowledge Generation Trigger**: Manual vs automatic ✓ Decision: Manual trigger with AI draft + human approval (aligns with "humans approve every record")
4. **5-Why vs Fishbone**: Both mentioned ✓ Decision: 5-Why as primary (AI-drafted), fishbone as optional manual tool

---

## Phase 5: Supreme Synthesis

**Core Architecture**:
- **System of Record**: ServiceNow custom tables (GxP compliant, 21 CFR Part 11 ready)
- **AI Advisory Layer**: Now Assist skills generate provisional drafts; humans promote to official records
- **Audit-first design**: Every field change logged, every AI contribution cited, every approval signed

**Key Differentiators**:
1. **Provisional-to-Official workflow** for all AI outputs (not just review, but explicit promotion)
2. **Citation provenance** on every AI-generated section
3. **Repeat root cause detection** via AI Search feeding dashboard
4. **Effectiveness check workflow** with due dates and extensions
5. **Separation of duties**: Investigators cannot approve their own CAPAs

---

## Phase 6: Final Build Blueprint

*[Proceeding to main document...]*

---

---

# ServiceNow GxP Deviation & CAPA Platform with Now Assist

## 1. Final Product Name and Definition

**Product Name**: **GxP Deviation & CAPA Lifecycle Manager with Now Assist**

**Definition**: A ServiceNow-native quality management platform for life sciences organizations that records GxP deviations, drives structured root cause investigations, manages corrective and preventive actions (CAPAs), and tracks effectiveness checks with full 21 CFR Part 11 audit trails. Now Assist accelerates investigation report writing, drafts 5-Why root cause structures, surfaces similar historical deviations, and generates knowledge articles from closed CAPAs, while human quality professionals approve and sign every official record. Unlike generic ticketing systems with bolted-on chatbots, this platform enforces GxP workflow gates, maintains AI output provenance, separates provisional AI drafts from official records, and provides deviation severity-based dashboards and repeat root cause analytics to prevent recurrence and improve audit readiness.

---

## 2. End-to-End User Story

**Scenario**: Minor equipment deviation discovered during routine batch manufacturing.

**Actors**:
- **Reporter**: Maria Gonzalez (Production Technician, Site: Boston Plant)
- **QA Reviewer**: James Chen (QA Specialist)
- **Investigator**: Dr. Sarah Kim (Quality Engineer)
- **CAPA Owner**: Dr. Sarah Kim
- **Verifier**: Alex Patel (QA Manager)
- **Approver**: Linda Wu (QA Director)

**Timeline**:

**Day 1 - 09:30 AM**: Maria notices Autoclave AC-301 temperature reading fluctuated ±2°C during Batch B-2024-0423 sterilization cycle. She opens the GxP Deviation & CAPA platform, clicks **New Deviation**, fills in:
- **Deviation ID**: DEV-2024-0156 (auto-generated)
- **Title**: "Autoclave AC-301 temperature fluctuation during sterilization"
- **Site**: Boston Plant
- **Equipment**: AC-301 (Autoclave, Building 3)
- **Batch**: B-2024-0423 (Product: Injectable Solution X)
- **Severity**: Minor (product still within spec, no patient impact)
- **Description**: "Observed ±2°C fluctuation on digital readout between 09:15-09:20. Cycle completed. Batch sterility indicators passed."
- **State**: Draft

**Day 1 - 10:00 AM**: Maria submits. State changes to **QA Review**. James Chen is auto-assigned. He reviews, confirms severity classification, adds comment "Check calibration records," and clicks **Approve for Investigation**. State changes to **Investigation**.

**Day 2 - 11:00 AM**: Dr. Sarah Kim is assigned as Investigator. She opens DEV-2024-0156, clicks **Now Assist: Draft Investigation Summary**. Now Assist reads deviation narrative, Maria's description, James's comment, and equipment history. It generates provisional summary:
> "Deviation DEV-2024-0156 involves a ±2°C temperature fluctuation in Autoclave AC-301 during Batch B-2024-0423 sterilization on 2024-04-23. Sterility indicators passed. QA recommends calibration check. Equipment last calibrated 2024-01-15 (due 2024-07-15). No previous deviations on this unit in past 12 months."

Provisional summary appears in **AI Draft** panel with citation: "Generated by Now Assist on 2024-04-24 11:03 AM. Sources: DEV-2024-0156 description, Equipment AC-301 calibration log, Comment by James Chen." Sarah reviews, edits one sentence for clarity, clicks **Promote to Official Investigation Summary**. The summary is copied to the official **Investigation Summary** field, locked, and audit log records: "Promoted by Dr. Sarah Kim on 2024-04-24 11:08 AM. Origin: Now Assist draft."

**Day 2 - 11:15 AM**: Sarah clicks **Now Assist: Draft 5-Why Root Cause**. Now Assist generates:
> **Why 1**: Why did the temperature fluctuate? → Temperature sensor drift.  
> **Why 2**: Why did the sensor drift? → Sensor calibration interval may be too long.  
> **Why 3**: Why is the interval too long? → Current interval is 6 months; manufacturer recommends 3 months for high-use autoclaves.  
> **Why 4**: Why was manufacturer guidance not followed? → Calibration SOP last updated 2019; new equipment guidance not incorporated.  
> **Why 5**: Why was SOP not updated? → No formal process to review SOPs when new equipment is installed.

Provisional 5-Why appears in **AI Draft** panel. Sarah validates Why 1-3 by checking calibration records and sensor manual. She edits Why 4 and 5 based on her interview with the maintenance lead. She clicks **Promote to Official Root Cause**. Root cause is now: "SOP for autoclave calibration intervals does not reflect manufacturer's updated guidance for high-use units."

**Day 2 - 02:00 PM**: Sarah clicks **Now Assist: Search Similar Deviations**. AI Search returns:
- **DEV-2023-0089** (Incubator INC-12, temperature drift, root cause: outdated calibration SOP, CAPA: SOP revision, Status: Closed, Effective)
- **DEV-2022-0201** (Oven OV-45, humidity sensor drift, CAPA: Reduced calibration interval, Status: Closed, Effective)

Sarah reviews both. She notes DEV-2023-0089 had a similar root cause. She clicks through to see the CAPA: "Revised SOP-CAL-005 to align with manufacturer guidance. Effective." She decides to draft a similar CAPA.

**Day 3 - 09:00 AM**: Sarah creates **CAPA-2024-0078** linked to DEV-2024-0156:
- **CAPA Title**: "Update Autoclave Calibration SOP to reflect manufacturer intervals"
- **CAPA Type**: Corrective
- **Root Cause**: "SOP for autoclave calibration intervals does not reflect manufacturer's updated guidance."
- **Action Plan**: "Revise SOP-CAL-010 Section 4.2 to change autoclave calibration from 6 months to 3 months. Train maintenance team on revised SOP."
- **Owner**: Dr. Sarah Kim
- **Due Date**: 2024-05-24 (30 days)
- **State**: Draft

Sarah clicks **Submit for QA Approval**. State changes to **QA Approval**.

**Day 3 - 02:00 PM**: Linda Wu (QA Director) reviews CAPA-2024-0078. She opens the approval task, reviews the investigation summary, 5-Why, and action plan. She sees citation: "Root cause analysis assisted by Now Assist draft, promoted by Dr. Sarah Kim on 2024-04-24 11:25 AM." She clicks **Approve with E-Signature**. A modal appears:
- **Signature Meaning**: "I approve this CAPA action plan as adequate to address the root cause."
- **Username**: linda.wu
- **Password**: ******** (re-authentication required)

She fills in, clicks **Sign**. Audit log records: "Approved by Linda Wu on 2024-04-25 14:05 PM. Signature meaning: I approve this CAPA action plan as adequate to address the root cause." State changes to **In Progress**. Due date is locked.

**Day 15 - 05/09/2024**: Sarah completes SOP revision. She uploads revised SOP-CAL-010 and training completion records. She clicks **Submit for Verification**. State changes to **Verification**.

**Day 16 - 05/10/2024**: Alex Patel (QA Manager) is assigned verifier. He reviews evidence: revised SOP, training records for 8 maintenance staff, and new calibration schedule in CMMS. He clicks **Verify CAPA Completion with E-Signature**. Modal appears:
- **Signature Meaning**: "I verify that CAPA-2024-0078 actions have been completed as planned."
- **Username**: alex.patel
- **Password**: ********

He signs. Audit log records: "Verified by Alex Patel on 2024-05-10 16:20 PM. Signature meaning: I verify that CAPA-2024-0078 actions have been completed as planned." State changes to **Effectiveness Check Pending**. System creates **Effectiveness Check** task with due date 2024-08-10 (90 days from verification).

**Day 90 - 08/10/2024**: Alex Patel receives reminder: Effectiveness Check due for CAPA-2024-0078. He pulls calibration data for all autoclaves over the past 90 days. He finds:
- AC-301: Calibrated on 05/15, 06/15, 07/15, 08/15 (4 times in 90 days, all within spec)
- No temperature deviations reported for any autoclave in past 90 days

He opens Effectiveness Check task, fills in:
- **Result**: Effective
- **Evidence**: "Four calibrations completed per new SOP schedule. Zero autoclave temperature deviations in 90 days. SOP revision effective."
- **Comments**: "CAPA successfully prevented recurrence."

He clicks **Close Effectiveness Check with E-Signature**. Modal appears:
- **Signature Meaning**: "I confirm that CAPA-2024-0078 has been effective in addressing the root cause."
- **Username**: alex.patel
- **Password**: ********

He signs. CAPA-2024-0078 state changes to **Closed - Effective**. DEV-2024-0156 state changes to **Closed**. Audit log records: "Effectiveness confirmed by Alex Patel on 2024-08-10 09:30 AM. Signature meaning: I confirm that CAPA-2024-0078 has been effective in addressing the root cause."

**Day 91 - 08/11/2024**: Linda Wu notices several calibration-related deviations closed in past quarter. She clicks **Now Assist: Generate Knowledge Article** on CAPA-2024-0078. Now Assist drafts:
> **Knowledge Article Draft**: "SOP Clarification: Autoclave Calibration Intervals"  
> **Summary**: "High-use autoclaves require 3-month calibration intervals per manufacturer guidance, not 6-month intervals. SOP-CAL-010 updated May 2024."  
> **Background**: "Deviation DEV-2024-0156 identified temperature fluctuation in AC-301 due to outdated calibration interval in SOP-CAL-010."  
> **Resolution**: "CAPA-2024-0078 revised SOP-CAL-010 Section 4.2. All autoclaves now on 3-month schedule. Effectiveness confirmed August 2024."  
> **Related Records**: DEV-2024-0156, CAPA-2024-0078, SOP-CAL-010 Rev 3.

Provisional article appears in **AI Draft** panel. Linda reviews, adds a paragraph on "Lessons Learned," clicks **Promote to Knowledge Base**. Article KB-2024-0012 is published with citation: "Generated by Now Assist on 2024-08-11, edited and published by Linda Wu."

**Dashboard Impact**:
- **Open Deviations by Severity**: Minor count decrements by 1
- **Overdue CAPAs**: CAPA-2024-0078 was completed on time, so no impact
- **Repeat Root Causes**: "Outdated SOP" category now shows 2 closed CAPAs (DEV-2023-0089 and DEV-2024-0078), flagged for trending review

---

## 3. Architecture Overview

### System of Record vs Advisory Components

**System of Record (ServiceNow Native)**:
- Custom Tables: `x_gxp_site`, `x_gxp_equipment`, `x_gxp_batch`, `x_gxp_deviation`, `x_gxp_capa`, `x_gxp_effectiveness_check`, `x_gxp_audit_log`, `x_gxp_signature`, `x_gxp_ai_draft`
- Workflows: Deviation workflow, CAPA workflow, Effectiveness Check workflow, E-signature approval flow
- Access Control: Role-based ACLs (read, write, approve, verify, admin)
- Audit Trail: `sys_audit` and custom `x_gxp_audit_log` for GxP-specific actions
- Dashboards: Performance Analytics dashboards on deviations, CAPAs, overdue items, repeat root causes

**Advisory Components (Now Assist)**:
- **Investigation Summary Skill**: Reads deviation record, related comments, equipment history. Outputs provisional summary. **Write access**: None. Outputs to `x_gxp_ai_draft` table only.
- **5-Why Drafting Skill**: Reads deviation narrative, investigation comments. Outputs provisional 5-Why structure. **Write access**: None. Outputs to `x_gxp_ai_draft` table only.
- **AI Search**: Semantic search over closed `x_gxp_deviation` and `x_gxp_capa` records. Returns ranked list of similar records. **Write access**: None. Read-only.
- **Knowledge Article Generation Skill**: Reads closed CAPA, linked deviation, root cause, evidence. Outputs provisional knowledge article. **Write access**: None. Outputs to `x_gxp_ai_draft` table only.

**Data Flow**:
1. User creates deviation → Native table `x_gxp_deviation` (state: Draft)
2. User clicks "Draft Investigation Summary" → Now Assist skill invoked → Provisional summary written to `x_gxp_ai_draft` (linked to deviation, type: investigation_summary)
3. User reviews AI draft → User clicks "Promote to Official" → Content copied from `x_gxp_ai_draft` to `x_gxp_deviation.investigation_summary` → `x_gxp_audit_log` records promotion action with AI provenance citation
4. User clicks "Search Similar Deviations" → AI Search queries semantic index → Returns list of deviation IDs → User navigates to records (read-only view)
5. User creates CAPA → Native table `x_gxp_capa` (state: Draft)
6. QA approves CAPA → E-signature captured in `x_gxp_signature` table → CAPA state changes to In Progress → CAPA fields locked
7. CAPA completed → Verifier signs → Effectiveness check task created → Due date set
8. Effectiveness check closed → CAPA closed → User optionally triggers Knowledge Article generation → AI draft created → User promotes to Knowledge Base

**What Happens if Now Assist is Unavailable**:
- Deviation and CAPA workflows continue normally. All fields remain manually editable.
- Investigation Summary, 5-Why, and Knowledge Article must be written manually by investigators.
- AI Search unavailable; users search using native ServiceNow search filters (keyword, severity, equipment, date range).
- **No workflow is blocked**. AI is advisory only. Manual fallback for every AI feature.

**Text Diagram**:

```
┌─────────────────────────────────────────────────────────────────┐
│                      ServiceNow Platform                        │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  System of Record (GxP Tables)                             │ │
│  │  - Deviations, CAPAs, Effectiveness Checks                 │ │
│  │  - Sites, Equipment, Batches                               │ │
│  │  - Audit Log, Signatures, AI Drafts                        │ │
│  └────────────────────────────────────────────────────────────┘ │
│                            ▲                                     │
│                            │ Read/Write (gated by ACLs)          │
│                            │                                     │
│  ┌────────────────────────▼────────────────────────────────────┐│
│  │            Workflows & State Machines                       ││
│  │  - Deviation: Draft→QA Review→Investigation→Closed          ││
│  │  - CAPA: Draft→Approval→In Progress→Verification→           ││
│  │          Effectiveness→Closed                               ││
│  │  - E-Signature Gates (re-auth, signature meaning)           ││
│  └─────────────────────────────────────────────────────────────┘│
│                            ▲                                     │
│                            │ User Actions                        │
│                            │                                     │
│  ┌────────────────────────▼────────────────────────────────────┐│
│  │                   User Interface                            ││
│  │  - Deviation Form, CAPA Form, Effectiveness Check Form      ││
│  │  - AI Draft Panel (provisional content)                     ││
│  │  - Promote to Official button                               ││
│  │  - E-Signature Modal                                        ││
│  │  - Dashboards (Performance Analytics)                       ││
│  └─────────────────────────────────────────────────────────────┘│
│                            ▲                                     │
│                            │ Invokes AI Skills                   │
│                            │                                     │
│  ┌────────────────────────▼────────────────────────────────────┐│
│  │            Now Assist (Advisory Layer)                      ││
│  │  - Investigation Summary Skill (read-only)                  ││
│  │  - 5-Why Drafting Skill (read-only)                         ││
│  │  - AI Search (read-only, semantic)                          ││
│  │  - Knowledge Generation Skill (read-only)                   ││
│  │                                                              ││
│  │  Outputs → x_gxp_ai_draft table ONLY                        ││
│  │  Promotion by human → Audit log + Official record           ││
│  └─────────────────────────────────────────────────────────────┘│
│                            ▲                                     │
│                            │ Reads from System of Record         │
│                            │ (deviations, CAPAs, equipment, etc.)│
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Data Model: Atomic Blueprint

### Table: `x_gxp_site`
**Purpose**: Master list of manufacturing and lab sites.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| site_code | String(20) | Yes | - | - | Unique identifier (e.g., "BOS", "SFO") |
| site_name | String(100) | Yes | - | - | Human-readable name (e.g., "Boston Plant") |
| address | String(255) | No | - | - | Physical address |
| active | Boolean | Yes | true | - | Active sites only shown in dropdowns |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

### Table: `x_gxp_equipment`
**Purpose**: Equipment and instruments at each site.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| equipment_id | String(50) | Yes | - | - | Unique identifier (e.g., "AC-301") |
| equipment_name | String(100) | Yes | - | - | Human-readable name (e.g., "Autoclave Building 3") |
| equipment_type | Choice | Yes | - | - | Autoclave, Incubator, Oven, Mixer, Filler, Other |
| site | Reference | Yes | - | x_gxp_site | Site where equipment is located |
| calibration_interval_days | Integer | No | 180 | - | Days between calibrations |
| last_calibration_date | Date | No | - | - | Last calibration date |
| next_calibration_due | Date | No | - | - | Next calibration due (last + interval) |
| active | Boolean | Yes | true | - | Active equipment only |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

### Table: `x_gxp_batch`
**Purpose**: Manufacturing batch records.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| batch_number | String(50) | Yes | - | - | Unique batch ID (e.g., "B-2024-0423") |
| product_name | String(100) | Yes | - | - | Product name (e.g., "Injectable Solution X") |
| site | Reference | Yes | - | x_gxp_site | Site where batch was manufactured |
| batch_start_date | Date | Yes | - | - | Batch start date |
| batch_end_date | Date | No | - | - | Batch completion date |
| batch_status | Choice | Yes | In Process | - | In Process, Released, Quarantined, Rejected |
| restricted_access | Boolean | Yes | true | - | If true, only batch owner and QA can view |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

**ACL**: Batch data is restricted by role. Only users with role `gxp_qa` or `gxp_batch_owner` and assigned to the batch's site can read batch details.

### Table: `x_gxp_deviation`
**Purpose**: Core deviation records.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| deviation_number | String(50) | Yes | Auto | - | Auto-generated (e.g., "DEV-2024-0156") |
| title | String(255) | Yes | - | - | Short description |
| description | Text | Yes | - | - | Detailed narrative of what happened |
| site | Reference | Yes | - | x_gxp_site | Site where deviation occurred |
| equipment | Reference | No | - | x_gxp_equipment | Equipment involved (optional) |
| batch | Reference | No | - | x_gxp_batch | Batch involved (optional) |
| severity | Choice | Yes | - | - | Critical, Major, Minor |
| state | Choice | Yes | Draft | - | Draft, QA Review, Investigation, CAPA Pending, Closed |
| reported_by | Reference(sys_user) | Yes | Auto | sys_user | User who created the deviation |
| reported_on | DateTime | Yes | Auto | - | Timestamp of creation |
| qa_reviewer | Reference(sys_user) | No | - | sys_user | Assigned QA reviewer |
| investigator | Reference(sys_user) | No | - | sys_user | Assigned investigator |
| investigation_summary | Text | No | - | - | Official investigation summary (promoted from AI or manual) |
| root_cause | Text | No | - | - | Official root cause (promoted from AI 5-Why or manual) |
| five_why_1 | Text | No | - | - | Why 1 (optional structured fields) |
| five_why_2 | Text | No | - | - | Why 2 |
| five_why_3 | Text | No | - | - | Why 3 |
| five_why_4 | Text | No | - | - | Why 4 |
| five_why_5 | Text | No | - | - | Why 5 (root cause) |
| closed_on | DateTime | No | - | - | Timestamp of closure |
| closed_by | Reference(sys_user) | No | - | sys_user | User who closed the deviation |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

**Indexes**: 
- `deviation_number` (unique)
- `state`, `severity` (for dashboard queries)
- `site`, `equipment` (for similar deviation search)

### Table: `x_gxp_capa`
**Purpose**: Corrective and preventive action records.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| capa_number | String(50) | Yes | Auto | - | Auto-generated (e.g., "CAPA-2024-0078") |
| title | String(255) | Yes | - | - | Short description |
| deviation | Reference | Yes | - | x_gxp_deviation | Linked deviation |
| capa_type | Choice | Yes | Corrective | - | Corrective, Preventive |
| root_cause | Text | Yes | - | - | Root cause addressed by this CAPA |
| action_plan | Text | Yes | - | - | Detailed action plan |
| owner | Reference(sys_user) | Yes | - | sys_user | CAPA owner (responsible for completion) |
| state | Choice | Yes | Draft | - | Draft, QA Approval, In Progress, Verification, Effectiveness Check Pending, Closed - Effective, Closed - Ineffective, Cancelled |
| due_date | Date | Yes | - | - | CAPA completion due date |
| due_date_locked | Boolean | Yes | false | - | true after QA approval; prevents editing |
| extension_requested | Boolean | Yes | false | - | true if owner requests extension |
| extension_reason | Text | No | - | - | Reason for extension |
| new_due_date | Date | No | - | - | Requested new due date |
| approved_by | Reference(sys_user) | No | - | sys_user | QA approver |
| approved_on | DateTime | No | - | - | Timestamp of approval |
| verified_by | Reference(sys_user) | No | - | sys_user | QA verifier |
| verified_on | DateTime | No | - | - | Timestamp of verification |
| effectiveness_check_due | Date | No | - | - | Effectiveness check due date (90 days after verification) |
| effectiveness_result | Choice | No | - | - | Effective, Ineffective, Pending |
| effectiveness_evidence | Text | No | - | - | Evidence for effectiveness result |
| effectiveness_checked_by | Reference(sys_user) | No | - | sys_user | User who performed effectiveness check |
| effectiveness_checked_on | DateTime | No | - | - | Timestamp of effectiveness check |
| closed_on | DateTime | No | - | - | Timestamp of closure |
| closed_by | Reference(sys_user) | No | - | sys_user | User who closed the CAPA |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

**Indexes**:
- `capa_number` (unique)
- `state`, `due_date` (for overdue dashboard)
- `deviation` (foreign key)
- `root_cause` (for repeat root cause trending)

### Table: `x_gxp_effectiveness_check`
**Purpose**: Standalone effectiveness check tasks (alternative to storing in CAPA table).

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| check_number | String(50) | Yes | Auto | - | Auto-generated (e.g., "EFF-2024-0012") |
| capa | Reference | Yes | - | x_gxp_capa | Linked CAPA |
| due_date | Date | Yes | - | - | 90 days after CAPA verification |
| assigned_to | Reference(sys_user) | Yes | - | sys_user | QA Manager or delegate |
| state | Choice | Yes | Pending | - | Pending, Completed |
| result | Choice | No | - | - | Effective, Ineffective |
| evidence | Text | No | - | - | Evidence supporting result |
| comments | Text | No | - | - | Additional comments |
| completed_by | Reference(sys_user) | No | - | sys_user | User who completed the check |
| completed_on | DateTime | No | - | - | Timestamp of completion |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

### Table: `x_gxp_signature`
**Purpose**: E-signature records for approvals and verifications.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| record_type | String(50) | Yes | - | - | Table name (e.g., "x_gxp_capa") |
| record_id | String(32) | Yes | - | - | sys_id of signed record |
| action | String(100) | Yes | - | - | Action taken (e.g., "Approved", "Verified", "Effectiveness Check Closed") |
| signature_meaning | Text | Yes | - | - | 21 CFR Part 11 signature meaning (user-entered or selected from dropdown) |
| signed_by | Reference(sys_user) | Yes | - | sys_user | User who signed |
| signed_on | DateTime | Yes | Auto | - | Timestamp of signature |
| username | String(100) | Yes | - | - | Username used for re-authentication |
| ip_address | String(50) | Yes | Auto | - | IP address of signing user |
| user_agent | String(255) | Yes | Auto | - | Browser user agent |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

**Indexes**:
- `record_type`, `record_id` (for retrieving all signatures on a record)
- `signed_by`, `signed_on` (for user signature history)

### Table: `x_gxp_ai_draft`
**Purpose**: Provisional AI-generated content before human promotion.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| record_type | String(50) | Yes | - | - | Table name (e.g., "x_gxp_deviation", "x_gxp_capa") |
| record_id | String(32) | Yes | - | - | sys_id of linked record |
| draft_type | Choice | Yes | - | - | investigation_summary, five_why, knowledge_article |
| draft_content | Text | Yes | - | - | AI-generated provisional text |
| ai_model | String(100) | Yes | - | - | Model used (e.g., "Now Assist LLM v2.1") |
| generated_by_skill | String(100) | Yes | - | - | Skill name (e.g., "Investigation Summary Skill") |
| input_sources | Text | Yes | - | - | Citation: list of records/fields read by AI |
| generated_on | DateTime | Yes | Auto | - | Timestamp of AI generation |
| promoted | Boolean | Yes | false | - | true if promoted to official record |
| promoted_by | Reference(sys_user) | No | - | sys_user | User who promoted the draft |
| promoted_on | DateTime | No | - | - | Timestamp of promotion |
| promoted_to_field | String(100) | No | - | - | Field name in official record (e.g., "investigation_summary") |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit (user who triggered AI skill) |
| created_on | DateTime | Yes | Auto | - | Audit |

**Indexes**:
- `record_type`, `record_id`, `draft_type` (for retrieving drafts for a record)
- `promoted` (for filtering unpromoted drafts)

### Table: `x_gxp_audit_log`
**Purpose**: GxP-specific audit trail beyond standard `sys_audit`.

| Field Name | Type | Mandatory | Default | Related Table | Notes |
|------------|------|-----------|---------|---------------|-------|
| sys_id | GUID | Yes | Auto | - | Primary key |
| record_type | String(50) | Yes | - | - | Table name |
| record_id | String(32) | Yes | - | - | sys_id of changed record |
| action | String(100) | Yes | - | - | Action (e.g., "State changed", "AI draft promoted", "Field edited", "Signature captured") |
| field_name | String(100) | No | - | - | Field changed (if applicable) |
| old_value | Text | No | - | - | Old value |
| new_value | Text | No | - | - | New value |
| ai_provenance | Text | No | - | - | If AI-assisted, citation (e.g., "Generated by Now Assist, promoted by User X") |
| user | Reference(sys_user) | Yes | - | sys_user | User who performed action |
| timestamp | DateTime | Yes | Auto | - | Timestamp of action |
| ip_address | String(50) | Yes | Auto | - | IP address |
| user_agent | String(255) | Yes | Auto | - | Browser user agent |
| created_by | Reference(sys_user) | Yes | Auto | sys_user | Audit |
| created_on | DateTime | Yes | Auto | - | Audit |

**Indexes**:
- `record_type`, `record_id` (for retrieving all changes to a record)
- `user`, `timestamp` (for user activity reports)

---

## 5. Roles, Permissions, and ACLs

### Role: `gxp_reporter`
**Purpose**: Production technicians and lab staff who report deviations.

**Can**:
- **Create**: Deviations (state: Draft)
- **Read**: Own deviations, Sites, Equipment, Batches (if assigned), AI drafts linked to own deviations
- **Update**: Own deviations in Draft state only
- **Submit**: Own deviations for QA Review

**Cannot**:
- Approve, verify, or sign any record
- Edit deviations after submission (state != Draft)
- Create CAPAs
- Access other users' deviations unless shared by QA
- Delete any record

### Role: `gxp_qa_reviewer`
**Purpose**: QA Specialists who review deviations and classify severity.

**Can**:
- **Create**: None
- **Read**: All deviations, Sites, Equipment, Batches, AI drafts, CAPAs (read-only unless approver)
- **Update**: Deviation severity, QA comments, assign investigator
- **Approve**: Deviations for investigation (state: Draft → Investigation)
- **Submit**: Deviations back to reporter if incomplete (state: QA Review → Draft)

**Cannot**:
- Create or edit CAPAs
- Sign CAPAs
- Perform effectiveness checks
- Delete any record

### Role: `gxp_investigator`
**Purpose**: Quality Engineers who investigate deviations and create CAPAs.

**Can**:
- **Create**: CAPAs linked to assigned deviations, AI drafts (trigger Now Assist skills)
- **Read**: Assigned deviations, all historical deviations (for AI Search context), Sites, Equipment, Batches, AI drafts linked to assigned deviations
- **Update**: Investigation summary, root cause, 5-Why fields on assigned deviations; CAPA action plans in Draft state
- **Promote**: AI drafts to official fields (investigation_summary, root_cause, five_why_*)
- **Submit**: CAPAs for QA Approval (state: Draft → QA Approval)

**Cannot**:
- Approve own CAPAs
- Verify own CAPA completion
- Perform effectiveness checks on own CAPAs (separation of duties)
- Edit CAPA after QA approval (due_date_locked = true)
- Delete any record

### Role: `gxp_qa_manager`
**Purpose**: QA Managers who verify CAPA completion and perform effectiveness checks.

**Can**:
- **Create**: Effectiveness Check tasks
- **Read**: All deviations, CAPAs, effectiveness checks, AI drafts, audit logs, signatures
- **Update**: Effectiveness check results
- **Verify**: CAPA completion with e-signature (state: In Progress → Verification → Effectiveness Check Pending)
- **Close**: Effectiveness checks with e-signature
- **Approve**: Due date extensions

**Cannot**:
- Create deviations
- Create CAPAs
- Approve CAPAs (that is `gxp_qa_director` role)
- Verify own CAPAs if they were the investigator (separation of duties enforced by business rule)
- Delete any record

### Role: `gxp_qa_director`
**Purpose**: QA Directors who approve CAPAs.

**Can**:
- **Create**: None
- **Read**: All deviations, CAPAs, effectiveness checks, AI drafts, audit logs, signatures
- **Approve**: CAPAs with e-signature (state: QA Approval → In Progress)
- **Cancel**: CAPAs if investigation changes
- **Generate**: Knowledge articles (trigger Now Assist skill, promote to Knowledge Base)

**Cannot**:
- Create deviations or CAPAs
- Verify CAPAs (that is `gxp_qa_manager` role)
- Perform effectiveness checks
- Edit CAPA after own approval (locked)
- Delete any record

### Role: `gxp_admin`
**Purpose**: System administrators (non-GxP admin tasks; GxP records remain immutable).

**Can**:
- **Create**: Sites, Equipment
- **Read**: All records, audit logs, AI drafts
- **Update**: Sites, Equipment, user role assignments
- **Deactivate**: Sites, Equipment (soft delete; `active = false`)
- **Manage**: Workflows, ACLs, dashboard configurations

**Cannot**:
- Edit or delete closed deviations, CAPAs, signatures, audit logs
- Sign on behalf of another user
- Bypass e-signature requirements

### Separation of Duties Rules (Business Rules)
1. **CAPA Approval**: User with role `gxp_qa_director` can approve CAPA only if `capa.owner != approver`. (Investigators cannot approve their own CAPAs.)
2. **CAPA Verification**: User with role `gxp_qa_manager` can verify CAPA only if `capa.owner != verifier` AND `capa.approved_by != verifier`. (Investigators and approvers cannot verify.)
3. **Effectiveness Check**: User performing effectiveness check cannot be `capa.owner`. (Different person confirms effectiveness.)

**ACL Examples**:
- **Read ACL on `x_gxp_deviation`**: 
  - `gxp_reporter`: `reported_by = current_user OR investigator = current_user`
  - `gxp_qa_reviewer`, `gxp_investigator`, `gxp_qa_manager`, `gxp_qa_director`, `gxp_admin`: All records
- **Write ACL on `x_gxp_deviation.investigation_summary`**:
  - `gxp_investigator`: `investigator = current_user AND state = Investigation`
  - All others: Read-only
- **Write ACL on `x_gxp_capa.due_date`**:
  - `gxp_investigator`: `state = Draft`
  - `gxp_qa_manager` (for extensions): `state = In Progress AND extension_requested = true`
  - All others: Read-only after `due_date_locked = true`
- **Read ACL on `x_gxp_batch`**:
  - `gxp_reporter`: `batch.site = user.site AND (batch.created_by = current_user OR batch.restricted_access = false)`
  - `gxp_qa_reviewer`, `gxp_qa_manager`, `gxp_qa_director`, `gxp_admin`: All batches
  - `gxp_investigator`: Batches linked to assigned deviations only

---

## 6. Workflows and State Machines

### Workflow: Deviation Lifecycle

**States**: Draft → QA Review → Investigation → CAPA Pending → Closed

**State Diagram**:
```
[Draft] 
  ↓ (Reporter: Submit)
[QA Review] 
  ↓ (QA Reviewer: Approve for Investigation)
  ↓ OR (QA Reviewer: Return to Draft if incomplete)
[Investigation]
  ↓ (Investigator: Complete Investigation + Create CAPA → state remains Investigation until CAPA closed)
[CAPA Pending]
  ↓ (Automatic: when linked CAPA state = Closed - Effective OR Closed - Ineffective)
[Closed]
```

**Transition Rules**:

| From State | To State | Triggered By | Condition | On Failure | Blocked Until |
|------------|----------|--------------|-----------|------------|---------------|
| Draft | QA Review | Reporter clicks Submit | `title != empty AND description != empty AND severity != empty` | Error: "Title, description, and severity are required." | Fields filled |
| QA Review | Draft | QA Reviewer clicks Return | `qa_comments != empty` | Error: "QA comments required when returning to reporter." | Comments entered |
| QA Review | Investigation | QA Reviewer clicks Approve | `severity != empty AND qa_reviewer != empty` | Error: "Severity must be classified by QA." | Severity set |
| Investigation | Investigation | Investigator completes investigation | `investigation_summary != empty AND root_cause != empty` | Warning: "Investigation summary and root cause should be completed before creating CAPA." (soft gate) | N/A |
| Investigation | CAPA Pending | Automatic | Linked CAPA exists AND `capa.state IN (In Progress, Verification, Effectiveness Check Pending)` | N/A | CAPA in progress |
| CAPA Pending | Closed | Automatic | Linked CAPA state = `Closed - Effective` OR `Closed - Ineffective` | N/A | CAPA closed |

**Business Rules**:
1. **Auto-assign QA Reviewer**: On state change Draft → QA Review, assign next available user with role `gxp_qa_reviewer` at deviation's site (round-robin).
2. **Lock Investigation Fields**: On state change Investigation → CAPA Pending, set `investigation_summary` and `root_cause` fields to read-only.
3. **Close Deviation**: On linked CAPA state change to Closed, check if deviation has any other open CAPAs. If none, change deviation state to Closed and set `closed_by = current_user, closed_on = now`.

---

### Workflow: CAPA Lifecycle

**States**: Draft → QA Approval → In Progress → Verification → Effectiveness Check Pending → Closed - Effective / Closed - Ineffective / Cancelled

**State Diagram**:
```
[Draft]
  ↓ (Investigator: Submit for Approval)
[QA Approval]
  ↓ (QA Director: Approve with E-Signature)
  ↓ OR (QA Director: Reject → back to Draft)
[In Progress]
  ↓ (Owner: Submit for Verification)
  ↓ OR (Owner: Request Due Date Extension → stays In Progress until approved)
[Verification]
  ↓ (QA Manager: Verify with E-Signature)
  ↓ OR (QA Manager: Reject → back to In Progress)
[Effectiveness Check Pending]
  ↓ (Wait 90 days → Effectiveness Check task created)
  ↓ (QA Manager: Close Effectiveness Check with E-Signature)
[Closed - Effective] OR [Closed - Ineffective]
```

**Transition Rules**:

| From State | To State | Triggered By | Condition | On Failure | Blocked Until |
|------------|----------|--------------|-----------|------------|---------------|
| Draft | QA Approval | Investigator clicks Submit | `title != empty AND root_cause != empty AND action_plan != empty AND owner != empty AND due_date != empty` | Error: "All required fields must be filled." | Fields filled |
| QA Approval | In Progress | QA Director clicks Approve | `current_user != capa.owner` (separation of duties) AND e-signature captured | Error: "You cannot approve your own CAPA." OR "E-signature required." | Different approver + signature |
| QA Approval | Draft | QA Director clicks Reject | `rejection_reason != empty` | Error: "Rejection reason required." | Reason entered |
| In Progress | In Progress | Owner clicks Request Extension | `extension_reason != empty AND new_due_date > due_date` | Error: "Extension reason and new due date required." | Reason + new date |
| In Progress | In Progress | QA Manager approves extension | `extension_requested = true` | N/A | Extension requested |
| In Progress | Verification | Owner clicks Submit for Verification | `completion_evidence != empty` (custom field) | Error: "Evidence of CAPA completion required." | Evidence attached |
| Verification | In Progress | QA Manager clicks Reject | `verification_rejection_reason != empty` | Error: "Rejection reason required." | Reason entered |
| Verification | Effectiveness Check Pending | QA Manager clicks Verify | `current_user != capa.owner AND current_user != capa.approved_by` (separation of duties) AND e-signature captured | Error: "Verifier must be different from owner and approver." OR "E-signature required." | Different verifier + signature |
| Effectiveness Check Pending | Closed - Effective | QA Manager closes effectiveness check | `effectiveness_result = Effective AND effectiveness_evidence != empty AND current_user != capa.owner` AND e-signature captured | Error: "Effectiveness evidence and signature required." OR "Cannot verify own CAPA." | Evidence + signature |
| Effectiveness Check Pending | Closed - Ineffective | QA Manager closes effectiveness check | `effectiveness_result = Ineffective AND effectiveness_evidence != empty AND current_user != capa.owner` AND e-signature captured | Error: "Effectiveness evidence and signature required." | Evidence + signature |
| Any state except Closed | Cancelled | QA Director cancels | `cancellation_reason != empty` | Error: "Cancellation reason required." | Reason entered |

**Business Rules**:
1. **Lock Due Date**: On state change QA Approval → In Progress, set `due_date_locked = true`. Due date becomes read-only except for approved extensions.
2. **Create Effectiveness Check Task**: On state change Verification → Effectiveness Check Pending, create record in `x_gxp_effectiveness_check` with `due_date = verified_on + 90 days`, assign to QA Manager.
3. **Due Date Extension Approval**: On extension request (`extension_requested = true`), notify QA Manager. QA Manager reviews, approves by setting `due_date = new_due_date, extension_requested = false`, or rejects by setting `extension_requested = false` and adding comment.
4. **Overdue CAPA Notification**: Daily scheduled job checks all CAPAs with `state = In Progress AND due_date < today`. Send email to `capa.owner` and `capa.approved_by`.

---

### Workflow: Effectiveness Check Lifecycle

**States**: Pending → Completed

**Transition Rules**:

| From State | To State | Triggered By | Condition | On Failure | Blocked Until |
|------------|----------|--------------|-----------|------------|---------------|
| Pending | Completed | QA Manager closes check | `result IN (Effective, Ineffective) AND evidence != empty AND current_user != capa.owner` AND e-signature captured | Error: "Result, evidence, and signature required." OR "Cannot verify own CAPA." | Evidence + signature |

**Business Rules**:
1. **Update CAPA State**: On effectiveness check state change Pending → Completed, update linked CAPA: `capa.effectiveness_result = check.result, capa.effectiveness_evidence = check.evidence, capa.state = (Closed - Effective OR Closed - Ineffective based on result), capa.closed_by = check.completed_by, capa.closed_on = check.completed_on`.
2. **Overdue Effectiveness Check Notification**: Weekly scheduled job checks all effectiveness checks with `state = Pending AND due_date < today`. Send email to `assigned_to`.

---

## 7. Playbook Stages and Tasks

### Deviation Playbook

**Stage 1: Intake and QA Review**
- **Task 1.1**: Reporter creates deviation record
  - **Owner**: Production Technician
  - **Inputs**: Observation, equipment, batch, severity estimate
  - **Outputs**: Deviation record (state: Draft)
  - **SLA**: Report within 24 hours of observation
- **Task 1.2**: Reporter submits for QA Review
  - **Owner**: Production Technician
  - **Inputs**: Completed draft
  - **Outputs**: Deviation (state: QA Review)
  - **SLA**: Submit within 48 hours of creation
- **Task 1.3**: QA Reviewer classifies severity and assigns investigator
  - **Owner**: QA Specialist
  - **Inputs**: Deviation draft
  - **Outputs**: Severity classification, investigator assignment
  - **SLA**: Review within 2 business days of submission

**Stage 2: Investigation**
- **Task 2.1**: Investigator reviews deviation and evidence
  - **Owner**: Quality Engineer
  - **Inputs**: Deviation record, equipment history, batch data
  - **Outputs**: Understanding of issue
  - **SLA**: Start investigation within 3 business days of assignment
- **Task 2.2**: Investigator drafts investigation summary (optional: use Now Assist)
  - **Owner**: Quality Engineer
  - **Inputs**: Deviation narrative, comments, equipment records
  - **Outputs**: Investigation summary (official field)
  - **SLA**: Complete within 5 business days (Critical), 10 days (Major), 15 days (Minor)
- **Task 2.3**: Investigator performs root cause analysis (optional: use Now Assist 5-Why)
  - **Owner**: Quality Engineer
  - **Inputs**: Investigation findings, interviews, data analysis
  - **Outputs**: Root cause (5-Why structured)
  - **SLA**: Same as 2.2
- **Task 2.4**: Investigator searches for similar past deviations (optional: use AI Search)
  - **Owner**: Quality Engineer
  - **Inputs**: Current deviation keywords, root cause
  - **Outputs**: List of similar deviations and their CAPAs
  - **SLA**: Review before drafting CAPA

**Stage 3: CAPA Creation**
- **Task 3.1**: Investigator creates CAPA
  - **Owner**: Quality Engineer
  - **Inputs**: Root cause, similar CAPA examples
  - **Outputs**: CAPA record (state: Draft)
  - **SLA**: Create within 2 business days of completing investigation
- **Task 3.2**: Investigator submits CAPA for approval
  - **Owner**: Quality Engineer
  - **Inputs**: Completed CAPA action plan
  - **Outputs**: CAPA (state: QA Approval)
  - **SLA**: Submit within 1 business day of creation

**Stage 4: CAPA Approval**
- **Task 4.1**: QA Director reviews CAPA
  - **Owner**: QA Director
  - **Inputs**: CAPA action plan, root cause, linked deviation
  - **Outputs**: Approval or rejection with comments
  - **SLA**: Review within 3 business days of submission
- **Task 4.2**: QA Director approves with e-signature
  - **Owner**: QA Director
  - **Inputs**: Approved action plan
  - **Outputs**: E-signature record, CAPA (state: In Progress), due date locked
  - **SLA**: Same as 4.1

**Stage 5: CAPA Execution**
- **Task 5.1**: CAPA Owner executes action plan
  - **Owner**: Quality Engineer (or delegate)
  - **Inputs**: Approved action plan
  - **Outputs**: Completed actions (SOP revisions, training records, equipment changes, etc.)
  - **SLA**: Complete by CAPA due date
- **Task 5.2**: CAPA Owner uploads evidence and submits for verification
  - **Owner**: Quality Engineer
  - **Inputs**: Completion evidence (documents, photos, training records)
  - **Outputs**: CAPA (state: Verification)
  - **SLA**: Submit within 2 business days of completion

**Stage 6: CAPA Verification**
- **Task 6.1**: QA Manager verifies CAPA completion
  - **Owner**: QA Manager
  - **Inputs**: Completion evidence, action plan
  - **Outputs**: Verification result (pass/fail)
  - **SLA**: Verify within 5 business days of submission
- **Task 6.2**: QA Manager signs verification
  - **Owner**: QA Manager
  - **Inputs**: Verified completion
  - **Outputs**: E-signature record, CAPA (state: Effectiveness Check Pending), Effectiveness Check task created
  - **SLA**: Same as 6.1

**Stage 7: Effectiveness Check**
- **Task 7.1**: Wait 90 days (system automatic)
  - **Owner**: System
  - **Inputs**: CAPA verification date
  - **Outputs**: Effectiveness Check task due
  - **SLA**: 90 days from verification
- **Task 7.2**: QA Manager gathers effectiveness evidence
  - **Owner**: QA Manager
  - **Inputs**: Deviation trend data, follow-up audits, process metrics
  - **Outputs**: Effectiveness evidence
  - **SLA**: Complete by effectiveness check due date
- **Task 7.3**: QA Manager closes effectiveness check with e-signature
  - **Owner**: QA Manager
  - **Inputs**: Effectiveness evidence, result (Effective/Ineffective)
  - **Outputs**: E-signature record, CAPA (state: Closed - Effective or Closed - Ineffective), Deviation (state: Closed)
  - **SLA**: Close within 5 business days of due date

**Stage 8: Knowledge Generation (Optional)**
- **Task 8.1**: QA Director triggers knowledge article generation (optional: use Now Assist)
  - **Owner**: QA Director
  - **Inputs**: Closed CAPA, linked deviation, root cause, effectiveness evidence
  - **Outputs**: Provisional knowledge article draft
  - **SLA**: Generate within 30 days of CAPA closure (optional)
- **Task 8.2**: QA Director reviews and publishes knowledge article
  - **Owner**: QA Director
  - **Inputs**: AI-generated draft
  - **Outputs**: Published knowledge article in ServiceNow Knowledge Base
  - **SLA**: Publish within 5 business days of generation

---

## 8. AI Skills: Atomic Spec

### AI Skill 1: Investigation Summary Generator

**Name**: Investigation Summary Skill

**Trigger**: User (Investigator) clicks "Now Assist: Draft Investigation Summary" button on Deviation form

**Exact Inputs**:
- `deviation.deviation_number` (string)
- `deviation.title` (string)
- `deviation.description` (text)
- `deviation.severity` (choice)
- `deviation.reported_by.name` (string)
- `deviation.reported_on` (datetime)
- `deviation.equipment.equipment_id` (string, if equipment linked)
- `deviation.equipment.equipment_name` (string, if equipment linked)
- `deviation.equipment.last_calibration_date` (date, if equipment linked)
- `deviation.batch.batch_number` (string, if batch linked)
- Comments on deviation record (all, with author and timestamp)
- Historical deviation count for same equipment in past 12 months (integer)

**Exact Prompt Template** (sent to Now Assist LLM):
```
You are a GxP quality assistant. Your task is to summarize a deviation investigation.

Deviation ID: {deviation_number}
Title: {title}
Description: {description}
Severity: {severity}
Reported by: {reported_by_name} on {reported_on}
Equipment: {equipment_id} - {equipment_name} (if applicable; last calibrated: {last_calibration_date})
Batch: {batch_number} (if applicable)

Comments from reviewers and investigators:
{comments_list}

Historical context: {historical_deviation_count} previous deviations on this equipment in past 12 months.

Write a concise investigation summary (3-5 sentences) that includes:
1. What happened (the deviation event)
2. When and where it happened
3. Any immediate observations or related data
4. Reviewer recommendations (if any)
5. Relevant historical context

Do NOT include root cause analysis (that is a separate step). Do NOT make assumptions beyond the provided data. If equipment calibration data is missing, state "Calibration status not available." Output only the summary text, no headings or labels.
```

**Expected Output Format**: Plain text, 3-5 sentences, 150-300 words.

**Example Output**:
> "Deviation DEV-2024-0156 involves a ±2°C temperature fluctuation in Autoclave AC-301 during Batch B-2024-0423 sterilization on 2024-04-23. Sterility indicators passed. QA recommends calibration check. Equipment last calibrated 2024-01-15 (due 2024-07-15). No previous deviations on this unit in past 12 months."

**Guardrails**:
1. **Input validation**: If `deviation.description` is empty, return error: "Cannot generate summary. Deviation description is required."
2. **Length limit**: Output must be ≤ 500 words. If generated text exceeds 500 words, truncate at last complete sentence within limit and append "[Summary truncated]".
3. **Citation requirement**: Output must cite all input fields used. AI draft record stores: "Sources: DEV-{deviation_number} description, Equipment {equipment_id} calibration log, Comments by {comment_author_names}."
4. **No external data**: Model must not reference information outside the provided inputs. If model attempts to include unverified facts (detected by post-generation validation), flag for human review.

**Human Promotion Rule**: 
- Provisional summary appears in **AI Draft** panel on Deviation form, marked "Provisional - Not Official Record."
- Investigator must review, optionally edit, and click **Promote to Official Investigation Summary** button.
- On promotion: Copy content from `x_gxp_ai_draft.draft_content` to `x_gxp_deviation.investigation_summary`, set `x_gxp_ai_draft.promoted = true`, create audit log entry: "Investigation summary promoted by {user} on {timestamp}. Origin: Now Assist draft (AI Skill: Investigation Summary, generated {generated_on})."
- Official field becomes read-only after promotion.

**Low Confidence / Missing Citation Handling**:
- If Now Assist returns confidence score < 0.7 (if available from API), display warning: "AI summary generated with low confidence. Review carefully before promoting."
- If any citation source is missing (e.g., equipment ID provided but equipment record not found), display warning: "Some data sources were unavailable. AI summary may be incomplete."

**Fallback if AI is Unavailable**:
- If Now Assist API returns error or times out (>30 seconds), display message: "AI summary unavailable. Please write investigation summary manually."
- Investigator can still manually type into `investigation_summary` field.

---

### AI Skill 2: 5-Why Root Cause Drafter

**Name**: 5-Why Drafting Skill

**Trigger**: User (Investigator) clicks "Now Assist: Draft 5-Why Root Cause" button on Deviation form

**Exact Inputs**:
- `deviation.deviation_number` (string)
- `deviation.title` (string)
- `deviation.description` (text)
- `deviation.investigation_summary` (text, if already filled)
- Comments on deviation record (all, with author and timestamp)
- `deviation.equipment.equipment_id` (string, if equipment linked)
- `deviation.equipment.equipment_type` (choice, if equipment linked)
- SOP documents linked to equipment (if available; list of SOP IDs and titles)

**Exact Prompt Template**:
```
You are a GxP quality assistant specializing in root cause analysis. Your task is to draft a 5-Why structure for a deviation investigation.

Deviation ID: {deviation_number}
Title: {title}
Description: {description}
Investigation Summary: {investigation_summary} (if available)
Equipment: {equipment_id} - {equipment_type} (if applicable)
Related SOPs: {sop_list} (if available)

Comments from investigation:
{comments_list}

Using the 5-Why method, draft a structured root cause analysis. For each "Why" level, provide:
- The question (Why did X happen?)
- A plausible answer based on the provided data

Output format (exactly 5 levels):
Why 1: [Question] → [Answer]
Why 2: [Question] → [Answer]
Why 3: [Question] → [Answer]
Why 4: [Question] → [Answer]
Why 5: [Question] → [Answer (Root Cause)]

Guidelines:
- Start with the immediate symptom (the deviation event)
- Each Why should dig deeper into cause
- Why 5 should identify a root cause (process, training, equipment design, or procedural gap)
- Do NOT make assumptions beyond provided data. If you reach a point where data is insufficient, state "Further investigation needed: [what data is missing]"
- Prefer process/procedural causes over individual blame

Output only the 5-Why structure, no additional commentary.
```

**Expected Output Format**: 5 lines, each starting with "Why 1:", "Why 2:", etc., followed by " → " and answer.

**Example Output**:
```
Why 1: Why did the temperature fluctuate? → Temperature sensor drift.
Why 2: Why did the sensor drift? → Sensor calibration interval may be too long.
Why 3: Why is the interval too long? → Current interval is 6 months; manufacturer recommends 3 months for high-use autoclaves.
Why 4: Why was manufacturer guidance not followed? → Calibration SOP last updated 2019; new equipment guidance not incorporated.
Why 5: Why was SOP not updated? → No formal process to review SOPs when new equipment is installed.
```

**Guardrails**:
1. **Input validation**: If `deviation.description` is empty, return error: "Cannot draft 5-Why. Deviation description is required."
2. **Format enforcement**: Output must contain exactly 5 lines starting with "Why 1:" through "Why 5:". If format is incorrect, reject and display error: "AI draft format invalid. Please write root cause analysis manually."
3. **Citation requirement**: AI draft record stores: "Sources: DEV-{deviation_number} description, investigation summary, Equipment {equipment_id}, SOP-{sop_ids}."
4. **No blame**: Post-generation validation checks for personal names or blame language (e.g., "John forgot", "Sarah failed"). If detected, flag for human review with warning: "AI draft may contain inappropriate blame language. Review carefully."

**Human Promotion Rule**:
- Provisional 5-Why appears in **AI Draft** panel on Deviation form.
- Investigator must review, validate each Why (by checking evidence, interviewing staff, etc.), and optionally edit.
- Investigator clicks **Promote to Official Root Cause** button.
- On promotion: Copy "Why 1" through "Why 5" from AI draft to `x_gxp_deviation.five_why_1` through `five_why_5`, copy "Why 5" answer to `x_gxp_deviation.root_cause` field, set `x_gxp_ai_draft.promoted = true`, create audit log entry: "Root cause analysis promoted by {user} on {timestamp}. Origin: Now Assist 5-Why draft (generated {generated_on}). Investigator validated Why 1-5 against evidence."
- Official fields become read-only after promotion.

**Example of Failing/Flagged Output** (rejected by guardrails):
```
Why 1: Why did the temperature fluctuate? → John forgot to calibrate the autoclave.
Why 2: Why did John forget? → He was not trained properly.
...
```
**Flag Reason**: Contains personal name and blame language ("John forgot"). Validation rejects this draft and displays: "AI draft contains inappropriate blame language. Please revise manually or regenerate."

**Low Confidence / Missing Citation Handling**:
- If Now Assist cannot determine a plausible answer for any Why level, it outputs: "Further investigation needed: [what data/evidence is missing]". Investigator must manually complete that level before promotion.
- Display warning: "AI draft contains incomplete sections. Manual investigation required."

**Fallback if AI is Unavailable**:
- Display message: "AI 5-Why draft unavailable. Please complete root cause analysis manually."
- Investigator manually fills `five_why_1` through `five_why_5` and `root_cause` fields.

---

### AI Skill 3: Similar Deviation Search

**Name**: AI Search for Similar Deviations

**Trigger**: User (Investigator) clicks "Now Assist: Search Similar Deviations" button on Deviation form

**Exact Inputs**:
- `deviation.title` (string)
- `deviation.description` (text)
- `deviation.root_cause` (text, if already filled)
- `deviation.equipment.equipment_type` (choice, if equipment linked)
- `deviation.severity` (choice)

**Search Query Construction**:
- Semantic search over `x_gxp_deviation` table where `state = Closed` AND linked CAPA exists.
- Search fields: `title`, `description`, `root_cause`, `equipment.equipment_type`
- Query: Combine `title + description + root_cause` into natural language query.
- Return top 5 most similar deviations ranked by semantic similarity score.

**Expected Output Format**: JSON array of deviation records with fields:
```json
[
  {
    "deviation_number": "DEV-2023-0089",
    "title": "Incubator INC-12 temperature drift",
    "severity": "Minor",
    "root_cause": "Outdated calibration SOP",
    "linked_capa_number": "CAPA-2023-0034",
    "capa_title": "Revise SOP-CAL-005",
    "capa_effectiveness": "Closed - Effective",
    "similarity_score": 0.87
  },
  ...
]
```

**UI Display**:
- Results appear in **Similar Deviations** panel on Deviation form.
- For each result, display: Deviation number (link), Title, Root cause, Linked CAPA (link), CAPA effectiveness status.
- Sort by similarity score descending.

**Guardrails**:
1. **Input validation**: If `deviation.description` is empty, return error: "Cannot search similar deviations. Deviation description is required."
2. **Privacy filter**: Only return deviations where current user has read access per ACLs. (AI Search respects ServiceNow ACLs.)
3. **Result limit**: Return max 5 results. If >5 matches, return top 5 by similarity score.
4. **Minimum similarity threshold**: Only return results with similarity score ≥ 0.6. If no results meet threshold, display: "No similar deviations found."

**Citation Requirement**: AI Search results are cited in audit log if used: "Investigator {user} searched similar deviations on {timestamp}. AI Search returned {count} results: {deviation_numbers}."

**Human Promotion Rule**: 
- **No promotion required**. AI Search results are advisory. Investigator reviews results and manually navigates to linked deviation/CAPA records to read details.
- If investigator references a similar CAPA in their own CAPA action plan, they must manually cite it (e.g., "Refer to CAPA-2023-0034 for similar approach.").

**Low Confidence / Missing Citation Handling**:
- If similarity scores are all < 0.7, display warning: "Similar deviations found, but matches are low confidence. Review carefully."
- If equipment type is not provided, search uses only title and description; display info: "Search performed without equipment type. Results may be less specific."

**Fallback if AI Search is Unavailable**:
- Display message: "AI Search unavailable. Use native search filters to find similar deviations."
- Provide manual search link: Opens list view of `x_gxp_deviation` with filters pre-set to `state = Closed` and investigator can manually keyword search.

---

### AI Skill 4: Knowledge Article Generator

**Name**: Knowledge Article Generation Skill

**Trigger**: User (QA Director) clicks "Now Assist: Generate Knowledge Article" button on closed CAPA record

**Exact Inputs**:
- `capa.capa_number` (string)
- `capa.title` (string)
- `capa.root_cause` (text)
- `capa.action_plan` (text)
- `capa.effectiveness_evidence` (text)
- `capa.effectiveness_result` (choice: Effective / Ineffective)
- Linked deviation: `deviation.deviation_number`, `deviation.title`, `deviation.description`, `deviation.severity`
- Related SOPs revised (if available; list of SOP IDs and titles)

**Exact Prompt Template**:
```
You are a GxP knowledge management assistant. Your task is to create a knowledge article from a closed CAPA to help prevent similar deviations in the future.

CAPA ID: {capa_number}
CAPA Title: {capa_title}
Root Cause: {root_cause}
Action Plan: {action_plan}
Effectiveness Result: {effectiveness_result}
Effectiveness Evidence: {effectiveness_evidence}

Linked Deviation: {deviation_number} - {deviation_title} (Severity: {deviation_severity})
Deviation Description: {deviation_description}

Related SOPs: {sop_list} (if applicable)

Write a knowledge article with the following sections:

**Title**: [SOP Clarification or Lessons Learned title, 10 words max]

**Summary**: [2-3 sentence summary of the issue and resolution]

**Background**: [What deviation occurred and why it matters]

**Root Cause**: [The root cause identified]

**Resolution**: [What CAPA was implemented]

**Effectiveness**: [Evidence that the CAPA worked]

**Lessons Learned**: [Key takeaways for preventing similar issues]

**Related Records**: [List deviation ID, CAPA ID, and SOP IDs]

Guidelines:
- Write in clear, professional language for quality and operations staff
- Focus on what was learned and how to prevent recurrence
- Do NOT include personal names or blame
- Keep total length under 500 words

Output only the article content, formatted with section headings.
```

**Expected Output Format**: Markdown-formatted article with section headings.

**Example Output**:
```
**Title**: SOP Clarification: Autoclave Calibration Intervals

**Summary**: High-use autoclaves require 3-month calibration intervals per manufacturer guidance, not 6-month intervals. SOP-CAL-010 updated May 2024.

**Background**: Deviation DEV-2024-0156 identified a temperature fluctuation in Autoclave AC-301 during batch sterilization. Investigation revealed the calibration interval in SOP-CAL-010 did not align with manufacturer recommendations for high-use equipment.

**Root Cause**: Calibration SOP last updated in 2019 did not incorporate updated manufacturer guidance for high-use autoclaves (3-month vs. 6-month interval).

**Resolution**: CAPA-2024-0078 revised SOP-CAL-010 Section 4.2 to change autoclave calibration interval from 6 months to 3 months. All autoclave operators were trained on the revised SOP.

**Effectiveness**: Four calibrations completed per new schedule in 90 days following CAPA closure. Zero autoclave temperature deviations reported in past 90 days. CAPA confirmed effective August 2024.

**Lessons Learned**: When new equipment is installed or manufacturer guidance is updated, review and revise related SOPs promptly. High-use equipment may require shorter calibration intervals than standard equipment. Establish a formal process to review SOPs after equipment changes.

**Related Records**: DEV-2024-0156, CAPA-2024-0078, SOP-CAL-010 Rev 3
```

**Guardrails**:
1. **Input validation**: If `capa.effectiveness_result != Closed - Effective`, display error: "Knowledge articles should only be generated for effective CAPAs." (Prevents documenting ineffective solutions.)
2. **Length limit**: Output must be ≤ 500 words. If exceeds, truncate at last complete sentence and append "[Article truncated]".
3. **Citation requirement**: AI draft record stores: "Sources: CAPA-{capa_number}, DEV-{deviation_number}, Effectiveness evidence, SOP-{sop_ids}."
4. **No blame**: Post-generation validation checks for personal names or blame language. If detected, reject and display warning.

**Human Promotion Rule**:
- Provisional article appears in **AI Draft** panel on CAPA form.
- QA Director reviews, optionally edits (adds context, clarifies lessons learned, etc.), and clicks **Promote to Knowledge Base** button.
- On promotion: Create new record in ServiceNow Knowledge Base (`kb_knowledge` table) with:
  - `short_description = article_title`
  - `text = article_content`
  - `article_type = "SOP Clarification"` or `"Lessons Learned"`
  - `workflow_state = Published`
  - `author = current_user`
  - `source = "GxP CAPA {capa_number}"`
- Set `x_gxp_ai_draft.promoted = true`, create audit log entry: "Knowledge article KB-{article_number} published by {user} on {timestamp}. Origin: Now Assist draft (generated {generated_on})."

**Example of Failing/Flagged Output** (rejected by guardrails):
```
**Title**: Autoclave Failure Due to Operator Error

**Summary**: The autoclave failed because the operator, Maria Gonzalez, did not follow the calibration schedule.
...
```
**Flag Reason**: Contains personal name and blame language. Validation rejects and displays: "AI draft contains inappropriate content. Please revise manually."

**Low Confidence / Missing Citation Handling**:
- If effectiveness evidence is missing or empty, AI outputs placeholder: "[Effectiveness evidence not available]". QA Director must manually fill before publishing.
- Display warning: "AI article draft incomplete. Manual review required."

**Fallback if AI is Unavailable**:
- Display message: "AI knowledge article generation unavailable. Please write knowledge article manually."
- QA Director can manually create knowledge article in ServiceNow Knowledge Base.

---

## 9. Integrations and MCP Services

### Integration 1: Equipment Calibration CMMS (Hypothetical)

**Purpose**: Fetch equipment calibration history and due dates from external Computerized Maintenance Management System (CMMS).

**Endpoint**: `https://cmms.company.com/api/v1/equipment/{equipment_id}/calibration`

**Direction**: Read-only (ServiceNow reads from CMMS; does not write back)

**Payload Fields** (JSON response from CMMS):
```json
{
  "equipment_id": "AC-301",
  "last_calibration_date": "2024-01-15",
  "next_calibration_due": "2024-07-15",
  "calibration_status": "Overdue",
  "calibration_history": [
    {"date": "2024-01-15", "technician": "Tech-001", "result": "Pass"},
    {"date": "2023-07-10", "technician": "Tech-002", "result": "Pass"}
  ]
}
```

**Authentication**: API key (stored in ServiceNow credential store, not exposed in UI)

**Trigger**: When Investigator opens Deviation form with equipment linked, system makes async call to CMMS API to fetch calibration data and displays in **Equipment Calibration** panel (read-only).

**Timeout and Fallback Behavior**:
- Timeout: 10 seconds
- If timeout or API error (4xx, 5xx), display message: "Calibration data unavailable from CMMS. Please check manually."
- Investigator can still proceed with investigation. Calibration status is not mandatory for deviation submission.

**What Data is Never Sent Outside**: Deviation descriptions, investigation summaries, root causes, CAPA action plans, batch data, user credentials, and any PII are never sent to CMMS. Only `equipment_id` is sent in API request.

**UNVERIFIED**: This integration assumes CMMS API exists and supports OAuth 2.0 or API key authentication. If CMMS does not have API, fallback: Investigator manually enters calibration data from CMMS UI into Deviation comments field.

---

### Integration 2: AI Search Semantic Index (ServiceNow Native)

**Purpose**: Enable semantic search over closed deviations and CAPAs using Now Assist AI Search.

**Endpoint**: ServiceNow Now Assist AI Search API (native platform capability)

**Direction**: Read-only (AI Search indexes GxP tables; queries return deviation/CAPA records)

**Payload Fields** (query):
```json
{
  "query": "autoclave temperature fluctuation calibration SOP",
  "table": "x_gxp_deviation",
  "filters": {
    "state": "Closed",
    "severity": ["Minor", "Major", "Critical"]
  },
  "limit": 5
}
```

**Payload Fields** (response):
```json
{
  "results": [
    {
      "sys_id": "abc123...",
      "deviation_number": "DEV-2023-0089",
      "title": "Incubator INC-12 temperature drift",
      "similarity_score": 0.87
    },
    ...
  ]
}
```

**Authentication**: ServiceNow session authentication (user's context)

**Trigger**: Investigator clicks "Now Assist: Search Similar Deviations" button.

**Timeout and Fallback Behavior**:
- Timeout: 30 seconds
- If timeout or API unavailable, display message: "AI Search unavailable. Use manual search filters."
- Provide link to native ServiceNow list view with filters: `x_gxp_deviation`, `state = Closed`.

**What Data is Never Sent Outside**: AI Search is ServiceNow-native. All data remains within ServiceNow instance. No external API call.

**UNVERIFIED**: This assumes Now Assist AI Search is enabled and configured for the ServiceNow instance. If not available, fallback: Manual keyword search using native ServiceNow search bar.

---

### Integration 3: E-Signature Authentication (ServiceNow Native)

**Purpose**: Re-authenticate user and capture signature meaning for 21 CFR Part 11 compliance.

**Endpoint**: ServiceNow authentication API (native)

**Direction**: Write (user credentials verified; signature record written to `x_gxp_signature` table)

**Payload Fields** (signature modal input):
```json
{
  "action": "Approve CAPA",
  "signature_meaning": "I approve this CAPA action plan as adequate to address the root cause.",
  "username": "linda.wu",
  "password": "******"
}
```

**Authentication**: Re-authentication required (user must enter password again, even if already logged in).

**Trigger**: User clicks **Approve with E-Signature**, **Verify with E-Signature**, or **Close Effectiveness Check with E-Signature** button.

**Timeout and Fallback Behavior**:
- Timeout: 10 seconds for authentication check
- If authentication fails (incorrect password, account locked), display error: "Authentication failed. E-signature not captured. Please try again."
- User cannot proceed until authentication succeeds. Workflow remains in current state.

**What Data is Never Sent Outside**: Credentials are verified within ServiceNow. No external call. Password is not stored in `x_gxp_signature` table (only username and timestamp are stored).

**UNVERIFIED**: Assumes ServiceNow e-signature plugin or custom UI action is configured. If not available, fallback: Manual signature page (PDF printed, hand-signed, scanned, and attached to CAPA record). NOT RECOMMENDED for GxP compliance without electronic signature capability.

---

## 10. Business Rules and Gates

### Rule ID: INTAKE_GATE_01
**Condition**: Deviation state changes from Draft to QA Review
**Action**: Validate `title != empty AND description != empty AND severity != empty AND site != empty`
**Error Message**: "Cannot submit deviation. Required fields: Title, Description, Severity, Site."
**Test**: Create deviation, leave title empty, click Submit. Expect error.

### Rule ID: QA_REVIEW_GATE_01
**Condition**: QA Reviewer approves deviation for investigation
**Action**: Validate `severity != empty AND qa_reviewer != empty`; Assign investigator (auto-assign or manual)
**Error Message**: "Cannot approve for investigation. QA Reviewer must classify severity."
**Test**: QA Reviewer opens deviation, leaves severity blank, clicks Approve. Expect error.

### Rule ID: INVESTIGATION_GATE_01
**Condition**: Investigator promotes AI draft to official investigation summary
**Action**: Validate `x_gxp_ai_draft.draft_content != empty AND x_gxp_ai_draft.promoted = false`; Copy content to `deviation.investigation_summary`; Set `x_gxp_ai_draft.promoted = true`; Lock `investigation_summary` field (read-only)
**Error Message**: "Cannot promote. AI draft is empty or already promoted."
**Test**: Investigator clicks Promote without generating AI draft. Expect error.

### Rule ID: CAPA_APPROVAL_GATE_01
**Condition**: CAPA state changes from QA Approval to In Progress (approval action)
**Action**: Validate `current_user != capa.owner` (separation of duties); Capture e-signature; Lock `due_date` field (`due_date_locked = true`)
**Error Message**: "You cannot approve your own CAPA. A different QA Director must approve."
**Test**: Investigator (CAPA owner) attempts to approve own CAPA. Expect error.

### Rule ID: CAPA_APPROVAL_GATE_02
**Condition**: E-signature modal opens for CAPA approval
**Action**: Require `signature_meaning != empty AND username = current_user.username AND password verified`
**Error Message**: "E-signature incomplete. Signature meaning and password are required."
**Test**: QA Director clicks Approve, enters signature meaning, leaves password blank. Expect error.

### Rule ID: CAPA_VERIFICATION_GATE_01
**Condition**: CAPA state changes from Verification to Effectiveness Check Pending (verification action)
**Action**: Validate `current_user != capa.owner AND current_user != capa.approved_by` (separation of duties); Capture e-signature; Create effectiveness check task with `due_date = verified_on + 90 days`
**Error Message**: "Verifier must be different from CAPA owner and approver."
**Test**: CAPA owner attempts to verify own CAPA. Expect error. Approver attempts to verify CAPA they approved. Expect error.

### Rule ID: EFFECTIVENESS_GATE_01
**Condition**: Effectiveness check state changes from Pending to Completed
**Action**: Validate `result IN (Effective, Ineffective) AND evidence != empty AND current_user != capa.owner`; Capture e-signature; Update CAPA state to `Closed - Effective` or `Closed - Ineffective`; Update linked deviation state to Closed
**Error Message**: "Cannot close effectiveness check. Result, evidence, and signature are required. Verifier cannot be CAPA owner."
**Test**: QA Manager clicks Close without entering evidence. Expect error. CAPA owner attempts to close effectiveness check. Expect error.

### Rule ID: DUE_DATE_LOCK_01
**Condition**: CAPA state = In Progress AND `due_date_locked = true`
**Action**: Make `due_date` field read-only; Allow edit only if `extension_requested = true AND extension approved by QA Manager`
**Error Message**: "Due date is locked after approval. Request an extension if needed."
**Test**: CAPA owner attempts to edit due date after approval without requesting extension. Expect error.

### Rule ID: RETEST_GATE_01 (Effectiveness Retest)
**Condition**: Effectiveness check result = Ineffective
**Action**: CAPA state changes to `Closed - Ineffective`; Deviation remains open; System prompts investigator to create new CAPA for same deviation
**Error Message**: N/A (notification, not error)
**Test**: QA Manager closes effectiveness check with result = Ineffective. Expect CAPA closed but deviation still open. Expect notification to investigator.

### Rule ID: CLOSURE_GATE_01
**Condition**: Deviation has linked CAPA(s); all CAPAs are closed
**Action**: Change deviation state to Closed; Set `closed_by = system, closed_on = now`
**Error Message**: N/A (automatic)
**Test**: Close last open CAPA linked to deviation. Expect deviation state changes to Closed.

### Rule ID: AUDIT_IMMUTABILITY_01
**Condition**: User attempts to delete record from `x_gxp_deviation`, `x_gxp_capa`, `x_gxp_signature`, or `x_gxp_audit_log`
**Action**: Reject delete action
**Error Message**: "GxP records cannot be deleted. Contact admin if record must be cancelled."
**Test**: Investigator attempts to delete closed deviation. Expect error. Admin attempts to delete signature record. Expect error.

### Rule ID: EDIT_AFTER_SIGNATURE_01
**Condition**: User attempts to edit CAPA fields after `state = In Progress` (after approval signature)
**Action**: Allow edit only for: `comments`, `completion_evidence`, `extension_requested`, `extension_reason`, `new_due_date`; Block edit for: `title`, `root_cause`, `action_plan`, `owner`, `due_date` (unless extension approved)
**Error Message**: "CAPA is locked after approval. Only comments, evidence, and extension requests can be edited."
**Test**: CAPA owner attempts to edit action plan after approval. Expect error. CAPA owner adds comment. Expect success.

---

## 11. UI and Workspace

### Screen 1: Deviation Form (New/Edit)

**What User Sees**:
- **Header**: Deviation Number (auto-generated, read-only), State badge (Draft / QA Review / Investigation / Closed)
- **Tab 1: Details**
  - Title (text input, mandatory)
  - Description (rich text area, mandatory)
  - Site (dropdown, mandatory, filtered by user's site)
  - Equipment (reference picker, optional, links to `x_gxp_equipment`)
  - Batch (reference picker, optional, links to `x_gxp_batch`, filtered by site and user access)
  - Severity (dropdown: Critical / Major / Minor, mandatory, editable by QA only)
  - Reported By (read-only, auto-filled with current user)
  - Reported On (read-only, auto-filled with timestamp)
  - QA Reviewer (reference picker, editable by QA only)
  - Investigator (reference picker, editable by QA and Investigator)
- **Tab 2: Investigation**
  - Investigation Summary (rich text area, editable by Investigator only, read-only after promotion)
  - **AI Draft Panel** (collapsible):
    - **Button**: "Now Assist: Draft Investigation Summary"
    - **Provisional Summary** (read-only text, appears after AI generation)
    - **Citations** (small text: "Sources: DEV-2024-0156 description, Equipment AC-301, Comments by James Chen")
    - **Button**: "Promote to Official Investigation Summary" (enabled only if provisional summary exists)
  - Root Cause (rich text area, editable by Investigator only, read-only after promotion)
  - **AI Draft Panel** (collapsible):
    - **Button**: "Now Assist: Draft 5-Why Root Cause"
    - **Provisional 5-Why** (read-only text, 5 lines)
    - **Citations** (small text: "Sources: DEV-2024-0156, Equipment AC-301, SOP-CAL-010")
    - **Button**: "Promote to Official Root Cause" (enabled only if provisional 5-Why exists)
  - 5-Why Structured Fields (optional display, collapsed by default):
    - Why 1 (text input, read-only after promotion)
    - Why 2 (text input, read-only after promotion)
    - Why 3 (text input, read-only after promotion)
    - Why 4 (text input, read-only after promotion)
    - Why 5 (text input, read-only after promotion)
- **Tab 3: Similar Deviations**
  - **Button**: "Now Assist: Search Similar Deviations"
  - **Similar Deviations Panel** (table, appears after AI Search):
    - Columns: Deviation Number (link), Title, Severity, Root Cause, Linked CAPA (link), CAPA Effectiveness
    - Sort by similarity score descending
    - Display top 5 results
- **Tab 4: Linked CAPAs**
  - List of CAPAs linked to this deviation (table: CAPA Number, Title, Owner, State, Due Date)
  - **Button**: "Create CAPA" (enabled only if Investigator assigned and state = Investigation)
- **Tab 5: Comments & Attachments**
  - Comments (journal field, all users can add comments)
  - Attachments (file upload, all users can attach evidence files)
- **Tab 6: Audit Trail**
  - Full change history from `x_gxp_audit_log` and `sys_audit` (read-only table)
  - Columns: Timestamp, User, Action, Field, Old Value, New Value, AI Provenance (if applicable)
  - **Audit Diff Viewer** (expandable row): Shows before/after values for field changes

**What Fields are Editable vs Read-Only**:
- **Reporter (Draft state)**: Title, Description, Site, Equipment, Batch (editable); Severity (read-only); Investigator (read-only)
- **QA Reviewer (QA Review state)**: Severity, QA Reviewer, Investigator (editable); Title, Description (read-only unless returning to Draft)
- **Investigator (Investigation state)**: Investigation Summary, Root Cause, 5-Why fields (editable until promoted); Title, Description, Severity (read-only)
- **All users (Closed state)**: All fields read-only; can add comments and attachments only

**Where Provisional Drafts Appear**: AI Draft Panel (collapsible section below each editable field). Provisional content is displayed in light gray box with dashed border, labeled "Provisional - Not Official Record."

**Where Audit Diff Appears**: Tab 6: Audit Trail, in expandable row for each audit log entry. Diff shows old value (red strikethrough) and new value (green highlight).

**Where Signature Meaning is Selected**: E-signature modal (popup dialog) appears when user clicks "Approve with E-Signature", "Verify with E-Signature", or "Close Effectiveness Check with E-Signature" button. Modal contains:
- Dropdown: Signature Meaning (pre-populated options based on action type, e.g., "I approve this CAPA action plan as adequate to address the root cause." OR user can type custom meaning)
- Text input: Username (auto-filled, read-only)
- Password input: Password (required)
- Button: Sign (submits form and captures signature)

---

### Screen 2: CAPA Form (New/Edit)

**What User Sees**:
- **Header**: CAPA Number (auto-generated, read-only), State badge (Draft / QA Approval / In Progress / Verification / Effectiveness Check Pending / Closed)
- **Tab 1: Details**
  - Title (text input, mandatory, editable in Draft state only)
  - Linked Deviation (reference picker, mandatory, read-only after creation)
  - CAPA Type (dropdown: Corrective / Preventive, mandatory, editable in Draft state only)
  - Root Cause (rich text area, mandatory, editable in Draft state only, auto-filled from deviation root cause)
  - Action Plan (rich text area, mandatory, editable in Draft state only)
  - Owner (reference picker, mandatory, editable in Draft state only, default = current user)
  - Due Date (date picker, mandatory, editable in Draft state only, locked after approval)
  - Due Date Locked (checkbox, read-only, displays "Yes" if `due_date_locked = true`)
- **Tab 2: Approval**
  - Approved By (read-only, auto-filled after approval)
  - Approved On (read-only, auto-filled after approval)
  - **Signature Record** (embedded read-only view of `x_gxp_signature` record for approval action)
  - **Button**: "Approve with E-Signature" (visible to `gxp_qa_director` only, enabled if state = QA Approval)
  - **Button**: "Reject" (visible to `gxp_qa_director` only, enabled if state = QA Approval)
- **Tab 3: Verification**
  - Completion Evidence (rich text area or attachments, editable by Owner in In Progress state)
  - Verified By (read-only, auto-filled after verification)
  - Verified On (read-only, auto-filled after verification)
  - **Signature Record** (embedded read-only view of `x_gxp_signature` record for verification action)
  - **Button**: "Submit for Verification" (visible to Owner only, enabled if state = In Progress)
  - **Button**: "Verify with E-Signature" (visible to `gxp_qa_manager` only, enabled if state = Verification)
  - **Button**: "Reject Verification" (visible to `gxp_qa_manager` only, enabled if state = Verification)
- **Tab 4: Effectiveness Check**
  - Effectiveness Check Due Date (read-only, auto-calculated as verified_on + 90 days)
  - Effectiveness Result (dropdown: Effective / Ineffective, editable by `gxp_qa_manager` only)
  - Effectiveness Evidence (rich text area, editable by `gxp_qa_manager` only)
  - Effectiveness Checked By (read-only, auto-filled after effectiveness check)
  - Effectiveness Checked On (read-only, auto-filled after effectiveness check)
  - **Signature Record** (embedded read-only view of `x_gxp_signature` record for effectiveness check action)
  - **Button**: "Close Effectiveness Check with E-Signature" (visible to `gxp_qa_manager` only, enabled if state = Effectiveness Check Pending)
- **Tab 5: Knowledge Article (Optional)**
  - **AI Draft Panel** (collapsible):
    - **Button**: "Now Assist: Generate Knowledge Article" (visible to `gxp_qa_director` only, enabled if state = Closed - Effective)
    - **Provisional Article** (read-only rich text, appears after AI generation)
    - **Citations** (small text: "Sources: CAPA-2024-0078, DEV-2024-0156, Effectiveness evidence")
    - **Button**: "Promote to Knowledge Base" (enabled only if provisional article exists)
- **Tab 6: Comments & Attachments**
  - Comments (journal field, all users can add comments)
  - Attachments (file upload, all users can attach evidence files)
- **Tab 7: Audit Trail**
  - Full change history (same as Deviation Audit Trail tab)

**What Fields are Editable vs Read-Only**:
- **Investigator (Draft state)**: All Detail fields (editable); Approval, Verification, Effectiveness (not visible)
- **Investigator (In Progress state)**: Completion Evidence, Comments, Attachments (editable); Details (read-only)
- **QA Director (QA Approval state)**: Approve/Reject buttons (enabled); Details (read-only)
- **QA Manager (Verification state)**: Verify/Reject buttons (enabled); Details (read-only)
- **QA Manager (Effectiveness Check Pending state)**: Effectiveness Result, Evidence (editable); Close button (enabled); Details, Approval, Verification (read-only)
- **All users (Closed state)**: All fields read-only; can add comments and attachments only

**Where Provisional Drafts Appear**: Tab 5: Knowledge Article, in AI Draft Panel (similar to Deviation AI Draft Panel).

**Where Audit Diff Appears**: Tab 7: Audit Trail, same as Deviation form.

**Where Signature Meaning is Selected**: E-signature modal (same as Deviation form), appears for Approve, Verify, and Close Effectiveness Check actions.

---

### Screen 3: Dashboard (Performance Analytics)

**What User Sees**:

**Dashboard Name**: GxP Deviation & CAPA Metrics

**Widget 1: Open Deviations by Severity**
- **Type**: Donut chart
- **Data**: Count of deviations where `state IN (Draft, QA Review, Investigation, CAPA Pending)`
- **Breakdown**: By severity (Critical, Major, Minor)
- **Drill-down**: Click segment to open filtered list of deviations

**Widget 2: Overdue CAPAs**
- **Type**: List (table)
- **Data**: CAPAs where `state = In Progress AND due_date < today`
- **Columns**: CAPA Number (link), Title, Owner, Due Date, Days Overdue
- **Sort**: By Days Overdue descending
- **Action**: Click CAPA Number to open CAPA form

**Widget 3: Repeat Root Causes**
- **Type**: Bar chart
- **Data**: Count of closed CAPAs, grouped by `root_cause` (keyword extraction or manual categorization)
- **Top 10 root causes** displayed
- **Drill-down**: Click bar to open filtered list of CAPAs with that root cause
- **Purpose**: Identify systemic issues (e.g., "Outdated SOP" appears 5 times → signals need for SOP review process)

**Widget 4: CAPA Effectiveness Rate**
- **Type**: Gauge chart
- **Data**: Percentage of closed CAPAs with `effectiveness_result = Effective` vs. total closed CAPAs
- **Target**: 95% effective
- **Color**: Green if ≥ 95%, yellow if 90-94%, red if < 90%

**Widget 5: Deviations by Site**
- **Type**: Stacked bar chart
- **Data**: Count of deviations per site, stacked by severity
- **Purpose**: Compare deviation rates across manufacturing sites

**Widget 6: Average CAPA Completion Time**
- **Type**: Line chart (trend over time)
- **Data**: Average days from CAPA creation to closure, by month
- **Target**: ≤ 60 days
- **Purpose**: Track if CAPA process is getting faster or slower

**Filters** (apply to all widgets):
- Date range (default: last 90 days)
- Site (multi-select dropdown)
- Severity (multi-select dropdown)
- State (multi-select dropdown)

**Refresh**: Auto-refresh every 30 minutes; manual refresh button available.

---

## 12. Seed Data Blueprint

Create the following seed records to demonstrate all features:

### Sites (3 records)

| site_code | site_name | active |
|-----------|-----------|--------|
| BOS | Boston Plant | true |
| SFO | San Francisco Lab | true |
| CHI | Chicago Distribution Center | true |

### Equipment (8 records)

| equipment_id | equipment_name | equipment_type | site | calibration_interval_days | last_calibration_date | next_calibration_due | active |
|--------------|----------------|----------------|------|--------------------------|---------------------|---------------------|--------|
| AC-301 | Autoclave Building 3 | Autoclave | BOS | 90 | 2024-01-15 | 2024-04-15 | true |
| INC-12 | Incubator Lab A | Incubator | SFO | 90 | 2023-10-01 | 2024-01-01 | true |
| OV-45 | Oven Building 2 | Oven | BOS | 180 | 2023-06-01 | 2023-12-01 | true |
| MIX-07 | Mixer Tank 7 | Mixer | BOS | 180 | 2024-02-01 | 2024-08-01 | true |
| FILL-03 | Filler Line 3 | Filler | CHI | 90 | 2024-03-01 | 2024-06-01 | true |
| AC-302 | Autoclave Building 3 (Backup) | Autoclave | BOS | 90 | 2024-02-20 | 2024-05-20 | true |
| INC-13 | Incubator Lab B | Incubator | SFO | 90 | 2024-01-10 | 2024-04-10 | true |
| OV-46 | Oven Building 2 (Retired) | Oven | BOS | 180 | 2022-01-01 | 2022-07-01 | false |

### Batches (5 records)

| batch_number | product_name | site | batch_start_date | batch_end_date | batch_status | restricted_access |
|--------------|--------------|------|------------------|----------------|--------------|------------------|
| B-2024-0423 | Injectable Solution X | BOS | 2024-04-20 | 2024-04-25 | Released | true |
| B-2024-0410 | Tablet Formulation Y | SFO | 2024-04-10 | 2024-04-15 | Released | true |
| B-2024-0398 | Capsule Product Z | BOS | 2024-03-28 | 2024-04-02 | Quarantined | true |
| B-2024-0512 | Injectable Solution X | BOS | 2024-05-10 | 2024-05-15 | In Process | true |
| B-2023-1201 | Tablet Formulation Y | SFO | 2023-12-01 | 2023-12-05 | Released | true |

### Users (8 users with roles)

| Username | Full Name | Role | Site |
|----------|-----------|------|------|
| maria.gonzalez | Maria Gonzalez | gxp_reporter | BOS |
| john.smith | John Smith | gxp_reporter | SFO |
| james.chen | James Chen | gxp_qa_reviewer | BOS |
| sarah.kim | Dr. Sarah Kim | gxp_investigator | BOS |
| alex.patel | Alex Patel | gxp_qa_manager | BOS |
| linda.wu | Linda Wu | gxp_qa_director | BOS |
| emily.davis | Emily Davis | gxp_investigator | SFO |
| raj.sharma | Raj Sharma | gxp_admin | BOS |

### Deviations (6 records)

| deviation_number | title | severity | state | site | equipment | batch | reported_by | investigator | Status for Demo |
|------------------|-------|----------|-------|------|-----------|-------|-------------|--------------|-----------------|
| DEV-2024-0156 | Autoclave AC-301 temperature fluctuation | Minor | Closed | BOS | AC-301 | B-2024-0423 | maria.gonzalez | sarah.kim | **Happy path** (closed, effective CAPA) |
| DEV-2024-0145 | Incubator INC-12 humidity sensor failure | Major | CAPA Pending | SFO | INC-12 | B-2024-0410 | john.smith | emily.davis | **In progress** (CAPA in verification) |
| DEV-2024-0132 | Mixer MIX-07 batch contamination | Critical | Investigation | BOS | MIX-07 | B-2024-0398 | maria.gonzalez | sarah.kim | **Overdue** (investigation started 20 days ago, should be complete in 5 days for Critical) |
| DEV-2023-0089 | Incubator INC-12 temperature drift | Minor | Closed | SFO | INC-12 | B-2023-1201 | john.smith | emily.davis | **Historical** (for AI Search similar deviation) |
| DEV-2024-0178 | Filler FILL-03 volume variance | Minor | QA Review | CHI | FILL-03 | B-2024-0512 | maria.gonzalez | (not assigned yet) | **Pending QA review** |
| DEV-2024-0190 | Oven OV-45 calibration overdue | Major | Investigation | BOS | OV-45 | (no batch) | maria.gonzalez | sarah.kim | **Extension requested** (linked CAPA has extension request) |

### CAPAs (6 records)

| capa_number | title | capa_type | deviation | state | owner | due_date | effectiveness_result | Status for Demo |
|-------------|-------|-----------|-----------|-------|-------|----------|---------------------|-----------------|
| CAPA-2024-0078 | Update Autoclave Calibration SOP | Corrective | DEV-2024-0156 | Closed - Effective | sarah.kim | 2024-05-24 | Effective | **Happy path** (closed, effective) |
| CAPA-2024-0067 | Replace Incubator INC-12 humidity sensor | Corrective | DEV-2024-0145 | Verification | emily.davis | 2024-05-30 | Pending | **In verification** |
| CAPA-2024-0055 | Investigate Mixer MIX-07 cleaning procedure | Corrective | DEV-2024-0132 | In Progress | sarah.kim | 2024-04-10 | Pending | **Overdue** (due date passed, still in progress) |
| CAPA-2023-0034 | Revise SOP-CAL-005 Incubator Calibration | Corrective | DEV-2023-0089 | Closed - Effective | emily.davis | 2023-05-15 | Effective | **Historical** (for AI Search similar CAPA) |
| CAPA-2024-0089 | Revise Oven Calibration SOP | Corrective | DEV-2024-0190 | In Progress | sarah.kim | 2024-06-30 (extended from 2024-05-30) | Pending | **Extension approved** |
| CAPA-2024-0101 | Retrain Mixer Operators (Retest) | Corrective | DEV-2024-0132 | Closed - Ineffective | sarah.kim | 2024-06-15 | Ineffective | **Failed effectiveness check** (need new CAPA) |

### Effectiveness Checks (3 records)

| check_number | capa | due_date | state | result | assigned_to | Status for Demo |
|--------------|------|----------|-------|--------|-------------|-----------------|
| EFF-2024-0012 | CAPA-2024-0078 | 2024-08-10 | Completed | Effective | alex.patel | **Closed, effective** |
| EFF-2024-0008 | CAPA-2024-0067 | 2024-08-30 | Pending | Pending | alex.patel | **Pending, not yet due** |
| EFF-2024-0015 | CAPA-2024-0101 | 2024-09-15 | Completed | Ineffective | alex.patel | **Closed, ineffective** |

### AI Drafts (3 records for demo)

| record_type | record_id | draft_type | draft_content | promoted | promoted_by | Status for Demo |
|-------------|-----------|------------|---------------|----------|-------------|-----------------|
| x_gxp_deviation | DEV-2024-0156 | investigation_summary | "Deviation DEV-2024-0156 involves a ±2°C temperature fluctuation..." (see user story) | true | sarah.kim | **Promoted** (official record) |
| x_gxp_deviation | DEV-2024-0156 | five_why | "Why 1: Why did the temperature fluctuate? → Temperature sensor drift..." (see user story) | true | sarah.kim | **Promoted** (official record) |
| x_gxp_capa | CAPA-2024-0078 | knowledge_article | "**Title**: SOP Clarification: Autoclave Calibration Intervals..." (see user story) | true | linda.wu | **Promoted** (KB article published) |

### Signatures (6 records)

| record_type | record_id | action | signature_meaning | signed_by | signed_on |
|-------------|-----------|--------|------------------|-----------|-----------|
| x_gxp_capa | CAPA-2024-0078 | Approved | I approve this CAPA action plan as adequate to address the root cause. | linda.wu | 2024-04-25 14:05:00 |
| x_gxp_capa | CAPA-2024-0078 | Verified | I verify that CAPA-2024-0078 actions have been completed as planned. | alex.patel | 2024-05-10 16:20:00 |
| x_gxp_effectiveness_check | EFF-2024-0012 | Effectiveness Check Closed | I confirm that CAPA-2024-0078 has been effective in addressing the root cause. | alex.patel | 2024-08-10 09:30:00 |
| x_gxp_capa | CAPA-2024-0067 | Approved | I approve this CAPA action plan as adequate to address the root cause. | linda.wu | 2024-04-20 10:15:00 |
| x_gxp_capa | CAPA-2024-0055 | Approved | I approve this CAPA action plan as adequate to address the root cause. | linda.wu | 2024-03-15 11:00:00 |
| x_gxp_capa | CAPA-2024-0089 | Approved | I approve this CAPA action plan and due date extension. | linda.wu | 2024-04-28 13:45:00 |

### Audit Log (sample entries, 10 records)

| record_type | record_id | action | field_name | old_value | new_value | ai_provenance | user | timestamp |
|-------------|-----------|--------|-----------|-----------|-----------|---------------|------|-----------|
| x_gxp_deviation | DEV-2024-0156 | State changed | state | Draft | QA Review | (null) | maria.gonzalez | 2024-04-23 10:00:00 |
| x_gxp_deviation | DEV-2024-0156 | State changed | state | QA Review | Investigation | (null) | james.chen | 2024-04-23 10:30:00 |
| x_gxp_deviation | DEV-2024-0156 | AI draft promoted | investigation_summary | (empty) | Deviation DEV-2024-0156 involves... | Generated by Now Assist on 2024-04-24 11:03 AM. Promoted by Dr. Sarah Kim. | sarah.kim | 2024-04-24 11:08:00 |
| x_gxp_deviation | DEV-2024-0156 | AI draft promoted | root_cause | (empty) | SOP for autoclave calibration... | Generated by Now Assist on 2024-04-24 11:20 AM. Promoted by Dr. Sarah Kim. | sarah.kim | 2024-04-24 11:25:00 |
| x_gxp_capa | CAPA-2024-0078 | State changed | state | Draft | QA Approval | (null) | sarah.kim | 2024-04-25 09:00:00 |
| x_gxp_capa | CAPA-2024-0078 | Signature captured | state | QA Approval | In Progress | (null) | linda.wu | 2024-04-25 14:05:00 |
| x_gxp_capa | CAPA-2024-0078 | Field locked | due_date_locked | false | true | (null) | system | 2024-04-25 14:05:01 |
| x_gxp_capa | CAPA-2024-0078 | State changed | state | In Progress | Verification | (null) | sarah.kim | 2024-05-09 17:00:00 |
| x_gxp_capa | CAPA-2024-0078 | Signature captured | state | Verification | Effectiveness Check Pending | (null) | alex.patel | 2024-05-10 16:20:00 |
| x_gxp_capa | CAPA-2024-0078 | State changed | state | Effectiveness Check Pending | Closed - Effective | (null) | alex.patel | 2024-08-10 09:30:00 |

---

## 13. Validation and Test Cases

### Test Case Matrix

| Test ID | Requirement | How to Test | Expected Result | Evidence |
|---------|-------------|-------------|-----------------|----------|
| TC-001 | Log deviations with full audit trail | Create deviation DEV-TEST-001, edit description, submit for QA review. Check audit log. | Audit log shows: Created by {user}, Description edited from "" to "Test", State changed from Draft to QA Review. | Screenshot of audit log entries |
| TC-002 | GxP deviation severity classification | QA Reviewer opens deviation, selects severity = Critical, approves for investigation. Check deviation record. | Severity field = Critical. State = Investigation. QA Reviewer field = current user. | Screenshot of deviation form |
| TC-003 | Now Assist Investigation Summary generation | Investigator clicks "Now Assist: Draft Investigation Summary" on DEV-2024-0156. Wait for AI draft. | AI draft appears in AI Draft Panel with summary text and citation. Promote button enabled. | Screenshot of AI Draft Panel |
| TC-004 | Human approval of AI draft | Investigator reviews AI draft, clicks Promote. Check investigation_summary field and audit log. | investigation_summary field = AI draft content. Audit log shows: "AI draft promoted by {user}. Origin: Now Assist draft." Field is now read-only. | Screenshot of promoted field + audit log |
| TC-005 | Now Assist 5-Why root cause drafting | Investigator clicks "Now Assist: Draft 5-Why Root Cause" on DEV-2024-0156. Wait for AI draft. | AI draft appears with 5 Why levels (Why 1 → Why 5). Promote button enabled. | Screenshot of AI Draft Panel with 5-Why structure |
| TC-006 | AI Search for similar deviations | Investigator clicks "Now Assist: Search Similar Deviations" on DEV-2024-0156. Wait for results. | Similar Deviations Panel displays up to 5 results (e.g., DEV-2023-0089). Each result shows deviation number, title, root cause, linked CAPA, effectiveness. | Screenshot of Similar Deviations Panel |
| TC-007 | CAPA creation and approval workflow | Investigator creates CAPA-TEST-001 linked to DEV-TEST-001, submits for approval. QA Director approves with e-signature. | CAPA state changes from Draft → QA Approval → In Progress. E-signature record created with signature meaning, username, timestamp. due_date_locked = true. | Screenshot of CAPA state + signature record |
| TC-008 | Separation of duties: Investigator cannot approve own CAPA | Investigator (CAPA owner) attempts to approve CAPA-TEST-001. | Error message: "You cannot approve your own CAPA. A different QA Director must approve." CAPA state remains QA Approval. | Screenshot of error message |
| TC-009 | Separation of duties: Verifier must be different from owner and approver | CAPA owner attempts to verify CAPA-TEST-001. OR QA Director (who approved) attempts to verify. | Error message: "Verifier must be different from CAPA owner and approver." CAPA state remains Verification. | Screenshot of error message |
| TC-010 | CAPA effectiveness check workflow | QA Manager closes effectiveness check EFF-TEST-001 with result = Effective, evidence = "No repeat deviations in 90 days", e-signature. | Effectiveness check state = Completed. CAPA state changes to Closed - Effective. Linked deviation state changes to Closed. E-signature record created. | Screenshot of effectiveness check + CAPA state + deviation state |
| TC-011 | Failed effectiveness check (ineffective CAPA) | QA Manager closes effectiveness check EFF-TEST-002 with result = Ineffective. | CAPA state changes to Closed - Ineffective. Linked deviation state remains open (Investigation or CAPA Pending). Notification sent to investigator to create new CAPA. | Screenshot of CAPA state + deviation state + notification |
| TC-012 | Knowledge article generation and promotion | QA Director clicks "Now Assist: Generate Knowledge Article" on closed CAPA-2024-0078. Wait for AI draft. Review, edit, and click Promote. | AI draft article appears with sections: Title, Summary, Background, Root Cause, Resolution, Effectiveness, Lessons Learned, Related Records. Promoted article published to Knowledge Base with article number KB-TEST-001. | Screenshot of AI draft + published article in Knowledge Base |
| TC-013 | Overdue CAPA dashboard widget | Create CAPA-TEST-003 with due_date = yesterday, state = In Progress. Open dashboard. | Overdue CAPAs widget displays CAPA-TEST-003 with Days Overdue = 1. | Screenshot of dashboard widget |
| TC-014 | Repeat root cause dashboard widget | Close 3 CAPAs with root_cause = "Outdated SOP". Open dashboard. | Repeat Root Causes widget shows bar for "Outdated SOP" with count = 3. | Screenshot of dashboard widget |
| TC-015 | Role-based access control: Reporter cannot edit after submission | Reporter submits deviation DEV-TEST-001 (state = QA Review). Reporter attempts to edit description. | Description field is read-only. Error message: "Cannot edit deviation after submission." | Screenshot of read-only field |
| TC-016 | Role-based access control: Batch data restricted by role | Reporter (non-QA) attempts to view batch B-2024-0423 not assigned to them. | Access denied. Error message: "You do not have permission to view this batch record." OR Batch reference picker does not show restricted batches. | Screenshot of error or empty picker |
| TC-017 | Audit trail immutability | Admin attempts to delete audit log entry for DEV-2024-0156. | Error message: "GxP records cannot be deleted. Contact admin if record must be cancelled." Audit log entry remains. | Screenshot of error message |
| TC-018 | E-signature re-authentication | QA Director clicks Approve on CAPA-TEST-001. E-signature modal appears. Director enters incorrect password. | Error message: "Authentication failed. E-signature not captured. Please try again." CAPA state remains QA Approval. | Screenshot of error message |
| TC-019 | Due date locked after approval | CAPA owner attempts to edit due_date after approval (due_date_locked = true). | due_date field is read-only. Error message: "Due date is locked after approval. Request an extension if needed." | Screenshot of read-only field + error |
| TC-020 | Due date extension request and approval | CAPA owner requests extension: extension_requested = true, extension_reason = "Supplier delay", new_due_date = +30 days. QA Manager approves extension. | CAPA due_date updated to new_due_date. extension_requested reset to false. Audit log shows: "Due date extended from {old_date} to {new_date}. Reason: Supplier delay. Approved by {QA Manager}." | Screenshot of updated due date + audit log |
| TC-021 | AI draft guardrail: No personal names or blame | Trigger 5-Why AI skill with inputs that might cause blame (e.g., "John forgot to calibrate"). Check AI draft. | If AI draft contains personal name or blame language, validation rejects draft. Warning: "AI draft contains inappropriate blame language. Please revise manually or regenerate." Draft not promoted. | Screenshot of warning message |
| TC-022 | AI draft guardrail: Length limit | Trigger Investigation Summary AI skill with very long description. Check AI draft. | AI draft ≤ 500 words. If generated text exceeds 500 words, truncated at last complete sentence with "[Summary truncated]" appended. | Screenshot of truncated draft |
| TC-023 | AI Search unavailable fallback | Disable Now Assist AI Search (simulate timeout or service down). Click "Search Similar Deviations". | Error message: "AI Search unavailable. Use manual search filters." Link to native ServiceNow list view provided. | Screenshot of error + fallback link |
| TC-024 | CMMS integration unavailable fallback | Disable CMMS API (simulate timeout). Open deviation form with equipment linked. | Message: "Calibration data unavailable from CMMS. Please check manually." Investigator can still proceed with investigation. | Screenshot of message |
| TC-025 | Negative test: Try to close deviation early (without CAPA closed) | Investigator attempts to manually change deviation state from Investigation to Closed while linked CAPA is still In Progress. | Error message: "Cannot close deviation. Linked CAPA {capa_number} is not closed." Deviation state remains Investigation. | Screenshot of error message |
| TC-026 | Negative test: Try to edit CAPA after signature | CAPA owner attempts to edit action_plan after CAPA state = In Progress (after approval signature). | action_plan field is read-only. Error message: "CAPA is locked after approval. Only comments, evidence, and extension requests can be edited." | Screenshot of read-only field + error |
| TC-027 | Negative test: Try to self-verify effectiveness check | CAPA owner attempts


---

# **FINAL SUPREME SYNTHESIS OUTPUT**

*(Following the unbiased synthesis of Ideas 1-5, the supreme blueprint is extracted from SUPREME_SYNTHESIS.md Phase 6)*

---

