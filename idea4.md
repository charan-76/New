Based on the constraints, gaps, and non-negotiables established in the capsule, here is a concrete, product-level solution that converges ServiceNow’s platform capabilities with the strict regulatory realities of pharma quality.

### Product Concept: AegisQ (The "Promote-to-Record" Quality Engine)

**The Core Idea**
AegisQ is a strict, state-driven Configurable Workspace designed for QA Investigators, Reviewers, and CAPA Owners. It solves the fundamental tension in the domain: the business wants AI to speed up investigations, but regulators require absolute human accountability, tamper-proof history, and delayed effectiveness verification.

AegisQ removes the risk of "AI auto-hallucination" and "paper closures" by introducing a **Provisional AI Sandbox** and a **Cryptographic State Lock**.
When a QA Investigator uses Now Assist to draft a 5-Why root cause or summarize an event, the AI does *not* write to the deviation record. Instead, the output appears in an isolated, visually distinct "Provisional Sandbox" on the workspace. The investigator edits the text, verifies the claims, and clicks "Promote to Record." This action forces a Part 11 credential prompt, tags the investigator as the "Author," moves the finalized text into the official locked record, and securely archives the original AI prompt and output for permanent provenance.

Later, when a CAPA is implemented, AegisQ’s workflow engine structurally blocks final closure. The CAPA enters a "Pending Effectiveness" state, triggering a separate Effectiveness Check record that requires an independent QA Verifier to input actual post-implementation batch volumes before the system allows a final closure signature.

---

### How it Maps to the Capability Gap Register

* **GAP-06 (Mandatory human approval) & GAP-07 (Hallucination control):** Solved by the Provisional AI Sandbox. AI cannot write directly to GxP database fields; it only stages text. The human "Promote to Record" action is the absolute gatekeeper, satisfying EU Draft Annex 22 and FDA human-in-the-loop mandates.
* **GAP-04 (E-signature meaning & post-sign locking):** Solved via custom Business Rules triggered by the promotion/approval UI actions. When the `com.glide.e_signature_approvals` modal succeeds, AegisQ injects the Signature Meaning (e.g., "Authorship" or "QA Disposition") into a custom related list and sets the record’s ACLs to read-only.
* **GAP-08 (Relational entity linkage):** Solved by a custom App Engine data model where `Batches` and `Equipment` are mandatory reference fields on the `Deviation` intake form, forcing operators to ground the event in physical reality at the point of capture.
* **GAP-10 (Delayed, quantitative Effectiveness gating):** Solved by decoupling CAPA implementation from closure. Flow Designer halts the CAPA state machine at "Implemented." A child `Effectiveness Check` record is spawned with pre-set batch-volume targets, and only an independent QA role can complete it.
* **GAP-01 (Tamper-evident audit trails) & GAP-03 (AI prompt retention >180 days):** Solved by layering in an external immutable ledger (detailed below) to bypass the `audit_admin` deletion vulnerability and the 180-day AI log purge.

---

### The Architecture: ServiceNow Foundation + Targeted External Layers

**1. The ServiceNow Foundation (The Core System)**

* **App Engine (Data Model):** Custom tables for `Sites`, `Equipment`, `Batches`, `Deviations`, `CAPAs`, and `Effectiveness Checks`, linked by reference fields to enforce the pharma entity graph.
* **UI Builder (Configurable Workspace):** A split-pane interface. The left pane is the immutable GxP record; the right pane is the Now Assist Provisional Sandbox.
* **Now Assist Skill Kit:** Custom skills configured with mandatory Role Restrictions. Skills are injected with RAG context (Batch history, Equipment maintenance logs) to ground the 5-Why and summary drafts in objective data.
* **Workflow Studio / Flow Designer:** Drives the strict state machine (Draft $\rightarrow$ Under Investigation $\rightarrow$ Pending QA $\rightarrow$ Pending CAPA EC $\rightarrow$ Closed).
* **E-Signature Plugin:** Provides the native credential re-authentication prompt at critical state transitions.

**2. Layered Non-ServiceNow Technologies (The "GxP Hardening" Stack)**
While the user experience and workflow live entirely in ServiceNow, we layer in two external microservices via **Integration Hub REST spokes** to satisfy irreducible regulatory gaps that ServiceNow natively lacks:

* **External Vector Database (e.g., Pinecone or Weaviate):**
* *Why:* To solve **GAP-09 (Historical cross-category retrieval)**. Native ServiceNow search relies on keywords. We push anonymized deviation/CAPA narratives and equipment failure logs into a vector database to enable semantic similarity search. When a new deviation is logged, AegisQ queries the vector DB to surface past systemic failures that used different vocabulary, preventing repeat "human error" closures.


* **Immutable Ledger / WORM Storage (e.g., Azure Confidential Ledger or AWS QLDB):**
* *Why:* To solve **GAP-01 (`audit_admin` deletion risk)** and **GAP-03 (180-day AI provenance expiry)**. Every time a record changes state or an AI draft is "Promoted to Record," a Business Rule fires an async API call to the external ledger, storing a cryptographic hash of the record's state, the human's signature, and the exact LLM prompt/response. This guarantees permanent, tamper-proof AI provenance and audit history that even a ServiceNow instance admin cannot delete.



---
 
### The Main Risk & Evaluator Pushback

**The Pushback:**
*"The rules state the whole solution must live on the ServiceNow platform. By adding an external Vector DB and an Immutable Ledger (AWS/Azure), haven't you violated the brief and made the architecture unnecessarily complex? Why not just use ServiceNow's native `sys_audit` and AI Search?"*

**The Answer:**
"The *entire* solution—the UI, the workflow, the approvals, and the data model—lives exclusively on ServiceNow. The external technologies are completely invisible to the user; they act as backend microservices called via native Integration Hub spokes.

We added them strictly because the research proved that ServiceNow's native capabilities fail absolute GxP regulatory minimums: ServiceNow's `sys_audit` can be deleted by an `audit_admin` (GAP-01), and the `sys_generative_ai_log` automatically purges after 180 days (GAP-03), which violates the FDA's multi-year batch retention rules for inspection provenance.

If we only used native ServiceNow tables for this, the platform would fail a 21 CFR Part 11 regulatory audit. By offloading the cryptographic hash and long-term vector embeddings to specialized microservices, we elevate ServiceNow from an IT ticketing tool into a fully validated, audit-ready pharmaceutical quality engine."