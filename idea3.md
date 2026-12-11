## BatchGuard: A Playbook-Driven GxP Investigation & CAPA Workbench on ServiceNow

### 1. The Core Idea in Plain Language

**BatchGuard** is an end-to-end **GxP Quality Workbench** built on ServiceNow that replaces the fragmented loop of paper Batch Manufacturing Records (BMRs), offline Word investigation drafts, Excel "release-blocker" trackers, and generic ticketing forms with one **evidence-linked, role-gated investigation workspace**.

Instead of treating a deviation as a text ticket with a chatbot bolted on, BatchGuard treats every quality event as a **living, auditable dossier** anchored to physical plant entities (`Sites`, `Equipment`, `Batches`, `Deviations`, `CAPAs`, and `Effectiveness Checks`). Here is what a normal day looks like across four real users:

* **Manufacturing Operator or QC Analyst (Intake without context loss):** When a tablet press drifts or an HPLC run goes Out-of-Specification (OOS), the operator or analyst opens a streamlined intake form on the floor terminal or mobile workspace—or uploads a photo/scan of a paper BMR page or instrument printout. Rather than retyping lot and asset numbers at shift end, BatchGuard extracts the structured fields, links the `Batch` and `Equipment` records immediately, and—for OOS events—locks a mandatory **Phase 1 Laboratory Assessment** gate before any retest can be logged.
* **QA Investigator (Blast-radius discovery + skeptical AI drafting):** Opening the **Investigation Playbook** in Configurable Workspace, the investigator immediately sees two things they previously spent days hunting for: (1) the **live blast radius** (every other batch processed on that shared equipment or tested on that instrument since its last passing calibration), and (2) **cross-category historical precedents** (similar failures filed under different labels like "Maintenance" or "Complaint"). When they invoke Now Assist to draft a narrative summary, a structured 5-Why, or an SOP clarification, every AI output lands in a visually distinct **Provisional Draft** panel—tagged with exact source record citations—and explicitly challenges unsupported "human error" or "undetermined" conclusions. Nothing enters an official GxP field until the investigator reviews, edits, and explicitly promotes it.
* **QA Reviewer / Approver & EU Qualified Person (Defensible sign-off + anti-paper-closure):** Before signing batch disposition or CAPA approval, the approver views a dedicated **Pre-Release Audit-Trail Diff** showing every field change and every AI-draft-to-human-edit delta. Signing triggers credential re-authentication, captures an explicit **Signature Meaning** (*Authorship*, *Technical Review*, *QA Disposition Approval*, *CAPA Closure*), and immediately freezes the approved record version against silent edits. When CAPA tasks finish, the CAPA does **not** close—it moves to *Pending Effectiveness Verification* until both the pre-set calendar window and minimum subsequent batch count are met and an **independent QA verifier** (never the CAPA owner) signs off.
* **Auditor / Inspector (Inspection-ready lineage):** Clicking any batch or CAPA opens a single chronological timeline uniting raw field audit history, permanently retained AI prompt/response provenance, signed disposition records, due-date extensions, and objective effectiveness evidence.

---

### 2. How Capability-Out and Gap-In Converge (Mapping to the Capability Gap Register)

BatchGuard converges **ServiceNow's native orchestration strengths** (Playbooks, Configurable Workspace, Workflow Data Fabric, AI Skill Kit, AI Agent Studio + MCP Client, `com.glide.e_signature_approvals`) directly against every unresolved problem in `GAP-01`–`GAP-12`:

| Gap ID(s) | Unresolved Domain Problem | BatchGuard Product Mechanism |
| --- | --- | --- |
| **`GAP-01`, `GAP-02`, `GAP-05**` | Unaudited custom tables, `audit_admin` deletion risk, `Admin overrides` bypass, no pre-release audit-trail review (`21 CFR § 11.10(e)`, `EU Annex 11 § 9`, `§ 211.22`). | All 6 GxP tables enforce `audit=true`, disable `Admin overrides` on GxP ACLs, segregate `audit_admin` from app admins, and embed a **Pre-Release Audit-Trail Diff** step inside the QA Disposition Playbook stage. |
| **`GAP-03`, `GAP-06`, `GAP-07**` | `sys_generative_ai_log` purges at 180 days; skill callers can write directly to DB; AI Guardian is OFF by default on custom skills and has zero hallucination check. | Every Now Assist call writes to a **permanent custom `AI Draft & Provenance` table** (`u_gxp_ai_provenance`) linked to the parent record (retained indefinitely past batch expiry), runs behind a mandatory human-promotion gate (zero direct writes to GxP fields), activates AI Guardian prompt-injection/offensiveness checks, and pairs with external citation verification. |
| **`GAP-04`, `GAP-12**` | `com.glide.e_signature_approvals` lacks native signature meaning and post-approval record locking; SSO/Workspace modal behavior unverified. | Wraps native e-signature approval with a mandatory **Signature Meaning** selector, automated **post-approval read-only freeze** (requiring a formal versioned Re-Open with reason), and a verified Classic/Workspace fallback if SSO IdP session cookies suppress re-prompts. |
| **`GAP-08`, `GAP-09**` | No OOB pharma QMS schema; manual re-entry across paper (`H1`) or digital silos (`H5`); intake context loss (`H2`) and shallow "human error" RCAs (`H3`). | Native 6-entity relational schema + **Blast-Radius Graph** (linking shared equipment/calibration windows to affected lots) + Now Assist document extraction for paper BMRs + cross-category semantic precedent retrieval + a **Skeptical 5-Why Skill** that flags unsupported "human error" or "undetermined" drafts. |
| **`GAP-10`** | Generic SLA timers allow "paper closure" of CAPAs without delayed volume-gated Effectiveness Checks (`ICH Q10 § 3.2.2`). | **Volume-Gated EC Engine:** Pre-set quantitative criteria locked before implementation; closure blocked until calendar window *and* subsequent `Batch` count thresholds pass; system prevents CAPA owner from self-verifying; `Not Effective` verdict blocks closure and spawns a reopened RCA/new CAPA. |
| **`GAP-11`** | ServiceNow is "not validated OOB" and organizers supplied no mock dataset. | Ships with a **Validation & GxP Realism Pack**: pre-seeded, multi-month synthetic records (GS1-compliant lot IDs, realistic Minor/Major/Critical mix, one overdue/extended CAPA, one failed EC, one cross-category repeat) plus an intended-use traceability matrix aligned to CORE™ for Life Sciences. |

---

### 3. Technology Stack: Native ServiceNow Foundation vs. Justified External Layers

#### Grounded in Verified ServiceNow Capabilities

* **App Engine Custom Data Model & ACL Hardening:** Six audited custom tables (`Sites`, `Equipment`, `Batches`, `Deviations`, `CAPAs`, `Effectiveness Checks`) plus `u_gxp_ai_provenance` (permanent prompt/response/edit-delta archive solving the 180-day purge) and `u_gxp_signature_log` (binding printed name, timestamp, meaning, and record snapshot). Role-restricted ACLs isolate sensitive batch data and restrict disposition/closure strictly to QA/QP roles.
* **Workflow Studio Playbooks & Configurable Workspace:** [Playbook Experience](https://www.servicenow.com/docs/r/zurich/build-workflows/workflow-studio/playbook-ui.html) structures the 6-phase Deviation and 8-phase CAPA lifecycles into visual, stage-gated tasks inside Configurable Workspace, eliminating offline Word redlining and showing live SLA/extension status (`contract_sla` / `task_sla`).
* **Approval with e-Signature (`com.glide.e_signature_approvals`):** Provides the Part 11-documented credential re-entry gate at QA Triage, Disposition, CAPA Plan, Due-Date Extension, and EC Closure, extended by business rules/data policies for signature meaning and post-approval record freeze.
* **Now Assist Skill Kit (AI Skill Kit) & AI Guardian:** Delivers the four core Problem 08 AI workflows—(1) Deviation/Evidence Summarizer, (2) Grounded Skeptical 5-Why Builder, (3) Similar Deviation/CAPA Finder, and (4) SOP Clarification / Knowledge Draft—with mandatory Role Restrictions and manually enabled AI Guardian S1–S12 guardrails.
* **Now Assist Document Extraction:** Extracts structured batch, equipment, and timestamp fields from uploaded paper BMR scans or complaint PDFs into provisional intake fields (`Extract information from documents` in [Zurich Enable AI](https://www.servicenow.com/docs/r/zurich/intelligent-experiences/document-intelligence/document-intelligence-landing.html)). *(Uncertainty note: community reports indicate legacy Document Intelligence faces deprecation in Zurich+ in favor of Now Assist document extraction skills—confirm which plugin is active on the hackathon instance.)*
* **Workflow Data Fabric — Zero Copy Connector for ERP:** In production enterprise deployments, [Zero Copy Connector for ERP](https://www.servicenow.com/docs/r/zurich/release-notes/erp-canvas-rn.html) queries live SAP ECC / S/4HANA batch genealogy and warehouse quarantine-hold states directly via remote tables without duplicating master ERP data.
* **AI Agent Studio + Native MCP Client (`AIAS MCP Client`) & AI Gateway:** ServiceNow's [AI Agent Studio MCP Client](https://www.servicenow.com/docs/r/intelligent-experiences/add-mcp-client-on-ai-agent-studio.html), governed by [AI Gateway inside AI Control Tower](https://www.servicenow.com/community/servicenow-otto-articles/action-fabric-mcp-server-mcp-client-and-a2a-explained/ta-p/3557794), allows ServiceNow agents to call external tools via the open Model Context Protocol without brittle bespoke glue code. *(Uncertainty note: requires Zurich Patch 9 / Australia Patch 2 or later and AI Agent Studio entitlement—must be verified on the competition instance.)*

#### Non-ServiceNow Technologies Layered In (Each Justified by a Concrete Gap)

1. **External Grounded Citation & Cross-Category RAG Service (exposed via an MCP Server):**
* *Why ServiceNow alone is not enough:* `AI Guardian` performs zero hallucination or factual-accuracy verification (`GAP-07`), and standard keyword/AI Search misses repeat root causes disguised under different vocabulary or categories (`GAP-09`, `PP-06`).
* *What it adds:* A lightweight Python FastMCP service running hybrid dense+BM25 retrieval over indexed historical deviations, CAPAs, SOPs, and equipment logs, plus a **claim-to-citation verifier** that strips or flags any AI-generated 5-Why statement lacking a direct citation to a real Batch, Equipment, Calibration, or Historical Deviation ID before returning the draft to ServiceNow's provisional panel.


2. **Simulated LIMS / CMMS / CDS Historian MCP Adapters (for Hackathon & Hybrid Plant Integration):**
* *Why:* Solves `GAP-08` (`H5`)—specifically Scenario (b)'s manual calibration-window trace (`C08`, `C11`). When a lab OOS or equipment failure is logged, the ServiceNow AI Agent queries the CMMS/LIMS MCP server to pull the exact `As-Found/As-Left` calibration record and automatically compute every batch tested since the last passing calibration.


3. **Optional Tamper-Evident Archive Digest / Export Microservice (Enterprise Production Path):**
* *Why:* Addresses `GAP-01`'s `audit_admin` deletion exposure for high-scrutiny sites by periodically hashing exported `sys_audit` + `u_gxp_ai_provenance` bundles into external WORM storage—framed explicitly as an **industry-convention defense-in-depth layer**, never misstated as a literal 21 CFR Part 11 requirement (`REQ-08`).



---

### 4. The Main Evaluator Pushback—and How We Answer It

**Likely Pushback:**
*"Two hard questions: (1) Why introduce an external MCP-hosted RAG/citation service into a regulated GxP architecture—doesn't that create a second system to validate under EU Annex 11 / 21 CFR Part 211, and won't it risk fragility in a 10-minute hackathon demo? (2) Doesn't your e-signature and AI provenance design depend on plugins (`com.glide.e_signature_approvals`, `AIAS MCP Client`) that might not even be pre-installed or behave properly under SSO in the hackathon instance?"*

**How We Answer It:**

1. **Strict GxP Validation Boundary (System of Record vs. Advisory Intelligence):** ServiceNow remains the **sole GxP System of Record**—every authoritative record, audit trail, e-signature, approval gate, and permanent AI provenance snapshot lives natively inside ServiceNow tables. Under both **FDA's January 2025 Draft AI Guidance** (risk-based credibility scaled by *model influence* and *decision consequence*) and **EU Draft Annex 22**, the external MCP RAG/citation layer is strictly **non-critical, read-only, advisory drafting support**: it has zero write permissions to GxP tables, every output is visually quarantined as a *Provisional Draft*, and a qualified human Quality Unit reviewer must inspect the linked source citations and apply a re-authenticated e-signature before any text becomes an official record. That keeps the validation boundary clean while directly closing `GAP-07`'s hallucination risk that native `AI Guardian` does not cover.
2. **Graceful Degradation for the Hackathon Instance:** Every external MCP call has a **native ServiceNow fallback** (ServiceNow AI Search + Flow Designer subflow querying the local `Batches`/`Equipment` tables) so the core 6-entity Playbook, blast-radius trace, human-gated Now Assist skills, permanent `u_gxp_ai_provenance` archive, and Volume-Gated Effectiveness Check run 100% natively on ServiceNow even if MCP outbound connectivity is disabled. Likewise, on Day 1 we run the five instance verification checks from `S-09` and `Platform Capability Atlas` (`sys_plugins.list`, `e-Signature Registries`, Workspace modal check under SSO, and `sys_generative_ai_log` ACLs): if `com.glide.e_signature_approvals` is missing or blocked by an IdP cookie in Workspace, we document that exact platform boundary honestly and route approvals through the verified Classic/re-auth modal rather than faking a single-click signature.

---
 
Would you like to move next into a **10-minute hackathon demo script and synthetic dataset blueprint** (seeded with realistic multi-month scenarios that pass every `SC-01`–`SC-06` criterion), or into a **technical build architecture** detailing the exact ServiceNow tables, ACLs, Playbook stages, and Now Assist Skill Kit prompts?