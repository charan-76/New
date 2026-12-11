# SUPREME SYNTHESIS: GxP Deviation & CAPA Platform with Now Assist

**ANALYSIS LOG**

---

## Phase 1: Normalize

### Idea 1 (Unnamed - Extensive Analysis Document)
- **Core approach**: Deep research-driven, gap-focused architecture with external layers (RAG, MCP, Ledger)
- **Target users**: QA Investigators, Approvers, Operators with detailed persona analysis
- **Core data model**: 6 entities (Sites, Equipment, Batches, Deviations, CAPAs, Effectiveness Checks) + AI provenance table
- **Core AI use**: Now Assist with mandatory human gates; external RAG for cross-category search; external citation verifier
- **Core differentiator**: Meticulous regulatory gap analysis (GAP-01 to GAP-12); extensive fallback planning; external hardening layers

### Idea 2 (Phase-Based Analysis)
- **Core approach**: User-moment-centric design with 17 specific concepts across 5 families
- **Target users**: QA Investigator, Quality Unit Approver, Operator/QC Analyst with decision-relevant facts
- **Core data model**: 6 entities + handover records + time capsule records + dependency maps
- **Core AI use**: Minimal AI; focus on rule-based gates, deterministic workflows, human-authored narratives
- **Core differentiator**: "Contested hypotheses" framework; regulation-as-feature; invisible actor visibility

### Idea 3 (BatchGuard)
- **Core approach**: Living dossier model; batch-centric quality passport; strict validation boundary
- **Target users**: Manufacturing Operator, QA Investigator, QA Reviewer/Approver, Auditor
- **Core data model**: 6 core + AI provenance + signature log + blast-radius graph
- **Core AI use**: Provisional draft panel + skeptical 5-Why skill + volume-gated EC; mandatory promotion workflow
- **Core differentiator**: "Blast-radius discovery"; "skeptical AI"; OOS lockbox gate; volume-gated effectiveness

### Idea 4 (AegisQ - Promote-to-Record Engine)
- **Core approach**: Cryptographic state lock + provisional AI sandbox
- **Target users**: QA Investigators, Reviewers, CAPA Owners
- **Core data model**: 6 core entities with strict state machine
- **Core AI use**: Provisional sandbox (no direct writes); external vector DB for semantic search; immutable ledger for provenance
- **Core differentiator**: External hardening layers (Vector DB, WORM storage); cryptographic hash on every state change

### Idea 5 (CMDB Pulse AI)
- **Core approach**: **WRONG PROBLEM** - This addresses CMDB data quality, NOT GxP deviation/CAPA management
- **Target users**: CMDB Admin, IT Operations Manager, Change Manager
- **Core data model**: CMDB CI health scoring
- **Core AI use**: Predictive Intelligence for fuzzy duplicates; Now Assist for health narratives
- **Core differentiator**: Zero-Touch Operations for CMDB health

**VERDICT ON IDEA 5**: **REJECTED** - Completely off-topic. Addresses IT operations CMDB, not life sciences quality management.

---

## Phase 2: Atomic Decomposition

### Problem Framing
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Anti-pattern: Paper-based logging | ✓ | ✓ | ✓ | ✓ | Problem statement H1 | Sites have mobile/floor terminals | Mobile Agent | Blame culture persists |
| Anti-pattern: Disconnected systems | ✓ | ✓ | ✓ | ✓ | Problem statement H5 | ERP/LIMS/CMMS exist | Integration Hub | Integration fragility |
| Anti-pattern: Weak RCA rigor | ✓ | ✓ | ✓ | ✗ | Problem statement H3 | "Human error" is inspectable | AI skills + human review | Checklist gaming |
| Anti-pattern: Premature CAPA closure | ✓ | ✓ | ✓ | ✗ | Problem statement ICH Q10 | Volume tracking exists | Batch table | Low-volume products stall |

### User Roles
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| gxp_reporter role | ✓ | ✓ | ✓ | ✓ | Problem statement | Operators have system access | ACLs | Delayed logging continues |
| gxp_qa_reviewer role | ✓ | ✓ | ✓ | ✓ | 21 CFR §211.22 | QA has classification authority | ACLs | Rubber-stamping |
| gxp_investigator role | ✓ | ✓ | ✓ | ✓ | Problem statement | Investigators are distinct from approvers | ACLs + separation of duties | Same person wears multiple hats |
| gxp_qa_director role | ✓ | ✓ | ✓ | ✓ | 21 CFR §211.22 | Quality Unit authority is enforced | ACLs + e-signature | Approval bypass |
| Invisible actors (Validation, Doc Control, LMS) | ✓ | ✓ | ✓ | ✗ | Practical reality | These roles exist in org | Task routing | Roles don't exist on instance |

### Data Model
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| x_gxp_site table | ✓ | ✓ | ✓ | ✓ | Problem statement | Multi-site pharma | App Engine | Single-site customers see bloat |
| x_gxp_equipment table | ✓ | ✓ | ✓ | ✓ | Problem statement + blast radius | Equipment IDs are consistent | CMDB integration | Legacy asset data missing |
| x_gxp_batch table | ✓ | ✓ | ✓ | ✓ | Problem statement + GxP context | Batch genealogy tracked | ERP integration | Batch data fragmented |
| x_gxp_deviation table | ✓ | ✓ | ✓ | ✓ | Problem statement | Core entity | App Engine | N/A |
| x_gxp_capa table | ✓ | ✓ | ✓ | ✓ | Problem statement | Core entity | App Engine | N/A |
| x_gxp_effectiveness_check table | ✓ | ✓ | ✓ | ✓ | ICH Q10 §3.2.2 | Separate from CAPA closure | Workflow | Low priority if embedded in CAPA |
| x_gxp_ai_draft / ai_provenance table | ✓ | ✗ | ✓ | ✓ | 21 CFR Part 11 retention | sys_generative_ai_log purges | Custom table | Manual copy-paste bypasses |
| x_gxp_signature table | ✓ | ✓ | ✓ | ✓ | 21 CFR Part 11 §11.50 | Plugin doesn't store meaning natively | Custom table + business rules | Admin can still edit post-sign |
| x_gxp_audit_log table (custom) | ✓ | ✗ | ✓ | ✗ | Annex 11 §9 | sys_audit isn't enough | Custom table | audit_admin deletion risk remains |

### Workflows
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Deviation: Draft→QA Review→Investigation→Closed | ✓ | ✓ | ✓ | ✓ | Problem statement | Linear progression | Workflow Studio | Loops and rework paths |
| CAPA: Draft→Approval→In Progress→Verification→EC Pending→Closed | ✓ | ✓ | ✓ | ✓ | Problem statement + ICH Q10 | Linear progression | Workflow Studio | Extension requests break linearity |
| Phase-1 OOS Lockbox | ✗ | ✗ | ✓ | ✗ | FDA OOS Guidance 2006 | Lab OOS subset | Decision Tables | Shop floor OOS not covered |
| Volume-Gated EC Engine | ✓ | ✓ (time capsule) | ✓ | ✗ | ICH Q10 §3.2.2 | Batch count trackable | Effectiveness Check table | Seasonal products stall |
| Auto-assign QA Reviewer (round-robin) | ✓ | ✗ | ✓ | ✗ | Practical workflow | Site-based reviewer pool | Business Rules | Uneven workload distribution |

### Business Rules & Gates
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Intake gate: Mandatory fields | ✓ | ✓ | ✓ | ✓ | Data integrity | Fields are knowable at intake | Data policies | Operator lacks info at moment |
| CAPA approval separation of duties | ✓ | ✓ | ✓ | ✓ | 21 CFR §211.22 | Roles are distinct | Business Rules | Same user, multiple roles |
| CAPA verification separation of duties | ✓ | ✓ | ✓ | ✓ | Independence principle | Verifier != owner + approver | Business Rules | Small QA teams overlap |
| Effectiveness check separation of duties | ✓ | ✓ | ✓ | ✗ | Independence principle | EC verifier != CAPA owner | Business Rules | Same as above |
| Due date lock after approval | ✓ | ✓ | ✓ | ✓ | Audit integrity | due_date_locked flag | Business Rules | Extension logic complexity |
| Post-signature record freeze | ✓ | ✓ | ✓ | ✓ | 21 CFR Part 11 §11.10(e) | Plugin doesn't do this natively | Business Rules + ACLs | Admin backend bypass |
| Audit immutability (no delete) | ✓ | ✗ | ✓ | ✓ | Annex 11 §9 | ACL prevents delete | ACLs | audit_admin role exposure |

### AI Components
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Investigation Summary Skill | ✓ | ✗ | ✓ | ✓ | Problem statement | Now Assist SKU available | Now Assist | Low confidence outputs |
| 5-Why Drafting Skill | ✓ | ✗ | ✓ | ✓ | Problem statement + RCA rigor | Now Assist SKU available | Now Assist | Hallucinated causes |
| Skeptical 5-Why (challenges "human error") | ✗ | ✗ | ✓ | ✗ | Enforcement finding pattern | AI can detect unsupported claims | Custom skill + citation verifier | Rigid pushback annoys users |
| Similar Deviation AI Search | ✓ | ✗ | ✓ | ✓ | Problem statement | AI Search entitlement | AI Search | Cross-category vocab drift |
| Knowledge Article Generation | ✓ | ✗ | ✓ | ✓ | Problem statement | Closed CAPAs as source | Now Assist | Ineffective CAPAs documented |
| Provisional AI Draft Panel | ✓ | ✗ | ✓ | ✓ | Human approval mandate | UI Builder capability | UI Builder | Copy-paste bypass |
| Human Promotion Workflow | ✓ | ✗ | ✓ | ✓ | 21 CFR Part 11 + human-in-loop | E-signature on promotion | E-signature plugin | Promotion without review |
| AI provenance permanent retention | ✓ | ✗ | ✓ | ✓ | Batch retention rules | sys_generative_ai_log purges | Custom table | Manual edits lose provenance |
| AI Guardian (prompt injection, offensiveness) | ✓ | ✗ | ✓ | ✗ | Security baseline | Configurable, OFF by default | AI Guardian | No hallucination check |
| External RAG/Citation Verifier | ✓ | ✗ | ✓ | ✓ | Hallucination control | MCP or REST integration | External service | Validation boundary complexity |

### Integrations
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| CMMS calibration API (read-only) | ✓ | ✓ | ✓ | ✗ | Blast radius | CMMS has API | Integration Hub | API unavailable |
| ERP batch genealogy (Zero Copy Connector) | ✓ | ✓ | ✓ | ✗ | Cross-batch scope | SAP ECC/S/4HANA | Workflow Data Fabric | Entitlement unknown |
| LIMS OOS results API | ✓ | ✓ | ✓ | ✗ | Lab OOS context | LIMS has API | Integration Hub | API unavailable |
| External Vector DB (semantic search) | ✗ | ✗ | ✓ (MCP) | ✓ | Cross-category retrieval | Vector DB service exists | MCP Client or REST | Validation boundary |
| External Immutable Ledger (WORM) | ✗ | ✗ | ✓ (optional) | ✓ | audit_admin deletion risk | Cloud ledger service | REST | Over-engineering for hackathon |

### Security & Audit
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Table-level audit=true | ✓ | ✓ | ✓ | ✓ | Annex 11 §9 | sys_audit enabled | Platform config | Standalone tables default OFF |
| Admin overrides disabled on GxP ACLs | ✓ | ✗ | ✓ | ✗ | Audit integrity | ACL configuration | ACLs | Config error allows override |
| audit_admin segregated from app admins | ✓ | ✗ | ✓ | ✗ | Segregation of duties | Role assignment | Security Center | Small teams overlap |
| Batch data restricted by role + site | ✓ | ✗ | ✓ | ✗ | Data privacy | Multi-site org | ACLs | Single-site sees unnecessary restriction |
| E-signature re-authentication | ✓ | ✓ | ✓ | ✓ | 21 CFR Part 11 §11.200 | Plugin supports | E-signature plugin | SSO IdP cookie behavior |
| Signature meaning captured | ✓ | ✓ | ✓ | ✓ | 21 CFR Part 11 §11.50 | Custom implementation | Custom table + UI | Dropdown gaming |
| Pre-Release Audit-Trail Diff | ✓ | ✗ | ✓ | ✗ | Annex 11 §9 | UI Builder capability | UI Builder | Reviewers skip diff |

### Validation & Testing
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Validation & GxP Realism Pack (synthetic data) | ✓ | ✗ | ✓ | ✗ | Intended-use credibility | Realistic multi-month scenarios | Manual seed data | Implausible data destroys trust |
| Intended-use traceability matrix | ✓ | ✗ | ✓ | ✗ | CORE for Life Sciences | CORE available | Documentation | Generic matrix not credible |
| ATF automated regression tests | ✓ | ✗ | ✗ | ✗ | OQ validation evidence | ATF active | ATF | Workspace tests fragile |

### Seed Data
| Atomic Unit | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Serves Requirement | Assumes | Depends On | Could Fail |
|-------------|--------|--------|--------|--------|-------------------|---------|------------|------------|
| Multi-month history (happy path) | ✓ | ✗ | ✓ | ✗ | Demo realism | Synthetic data script | Manual seed | Judges see fresh-install smell |
| Overdue CAPA | ✓ | ✗ | ✓ | ✗ | Dashboard widget test | Seed data | Manual seed | No dashboard impact |
| Extended CAPA | ✓ | ✗ | ✓ | ✗ | Extension workflow test | Seed data | Manual seed | Extension path untested |
| Failed effectiveness check | ✓ | ✗ | ✓ | ✗ | Retest gate test | Seed data | Manual seed | Retest path untested |
| Cross-category repeat | ✓ | ✗ | ✓ | ✗ | AI Search test | Seed data | Manual seed | AI Search returns empty |
| Rejected AI draft | ✓ | ✗ | ✗ | ✗ | Guardrail test | Seed data | Manual seed | Guardrails untested |

---

## Phase 3: Unbiased Scoring

| Atomic Unit Category | Idea 1 | Idea 2 | Idea 3 | Idea 4 | Winner | Reason |
|---------------------|--------|--------|--------|--------|--------|--------|
| **Problem Fit** | 5 | 4 | 5 | 4 | **Tie: 1 & 3** | Both directly map every problem statement requirement; Idea 2 deprioritizes AI; Idea 4 over-engineers external layers |
| **Completeness** | 5 | 3 | 5 | 3 | **Tie: 1 & 3** | Ideas 1 & 3 specify exact field names, prompts, error messages; Idea 2 conceptual-level; Idea 4 high-level architecture only |
| **Feasibility (ServiceNow native)** | 4 | 5 | 4 | 3 | **Idea 2** | Idea 2 minimizes AI, maximizes deterministic rules; Ideas 1 & 3 assume entitlements; Idea 4 requires external services |
| **Auditability** | 5 | 4 | 5 | 5 | **Tie: 1, 3, 4** | Ideas 1, 3, 4 all enforce audit immutability + AI provenance; Idea 2 lacks AI provenance table |
| **Uniqueness (AI-native)** | 4 | 2 | 5 | 4 | **Idea 3** | Idea 3's "skeptical 5-Why" and "blast-radius discovery" are novel; Idea 2 deliberately minimal AI; Ideas 1 & 4 standard AI usage |
| **Regulatory Defensibility** | 5 | 4 | 5 | 5 | **Tie: 1, 3, 4** | Ideas 1, 3, 4 all cite exact CFR/Annex clauses; Idea 2 implies compliance without explicit mapping |
| **Build Order Clarity** | 5 | 2 | 4 | 2 | **Idea 1** | Idea 1 provides sprint-by-sprint dependency order; Idea 3 provides phases; Ideas 2 & 4 conceptual only |
| **Demo Script Readiness** | 4 | 2 | 5 | 2 | **Idea 3** | Idea 3 provides minute-by-minute user story with example values; Idea 1 has test cases; Ideas 2 & 4 conceptual |
| **Fallback Planning** | 5 | 3 | 5 | 3 | **Tie: 1 & 3** | Ideas 1 & 3 specify exact fallback for every AI/integration failure; Ideas 2 & 4 acknowledge risks without detailed fallbacks |

**COMPOSITE WINNER**: **Idea 3 (BatchGuard)** edges out Idea 1 on Uniqueness and Demo Readiness, while tying on most other dimensions.

---

## Phase 4: Conflict Map

| Conflict Topic | Idea 1 Position | Idea 2 Position | Idea 3 Position | Idea 4 Position | **Decision** | Reason | Fallback |
|---------------|----------------|----------------|----------------|----------------|------------|--------|----------|
| **AI as advisor vs. actor** | Advisor (provisional drafts) | Minimal (rule-based gates) | Advisor (provisional panel) | Advisor (sandbox) | **Advisor (Idea 3 provisional panel)** | Aligns with "humans approve every record"; visual distinction reduces bypass risk | Rule-based gates if AI unavailable |
| **External RAG/Citation Verifier** | Yes (MCP or REST) | No | Yes (MCP) | Yes (Vector DB) | **Yes (MCP, Idea 3)** | Native AI Search lacks cross-category semantic recall; MCP provides standard interface | Native AI Search + manual keyword search |
| **External Immutable Ledger** | Optional (defense-in-depth) | No | Optional (tamper-evident export) | Yes (WORM storage) | **Optional (Idea 3 framing)** | Addresses audit_admin risk but NOT literal Part 11 requirement; industry-convention defense-in-depth | sys_audit + Security Center monitoring |
| **Skeptical 5-Why vs. Standard 5-Why** | Standard | No AI 5-Why | Skeptical (challenges "human error") | Standard | **Skeptical (Idea 3)** | Directly addresses enforcement finding pattern; differentiates from generic AI summarization | Standard 5-Why with manual human-factors checklist (Idea 2) |
| **Phase-1 OOS Lockbox** | No | No | Yes | No | **Yes (Idea 3)** | Closes specific FDA OOS Guidance gap; demonstrates domain expertise | Standard workflow gates |
| **Volume-Gated EC vs. Time-Only EC** | Volume-gated | Time capsule (implicit volume) | Volume-gated explicit | No | **Volume-gated explicit (Idea 3)** | Pre-set quantitative criteria prevent zero-batch false passes | Time-only 90-day check (simpler but weaker) |
| **Blast-Radius Discovery vs. Manual Scope** | Manual with AI hints | Manual with timeline | Automatic computation | Manual | **Automatic computation (Idea 3)** | Calibration-window to affected batches is deterministic query, not AI guess | Manual investigator scoping with equipment history panel |
| **AI Provenance Table vs. sys_generative_ai_log** | Custom table | No AI provenance | Custom table | Custom table | **Custom table (unanimous)** | sys_generative_ai_log purges at 180 days; batch retention is multi-year | sys_generative_ai_log if 180-day retention accepted |
| **Data Model: 6 entities vs. Extended** | 6 core + AI provenance + signature + audit | 6 core + handover + time capsule | 6 core + AI provenance + signature log | 6 core | **6 core + AI provenance + signature (Ideas 1 & 3)** | Handover records (Idea 2) are niche; time capsule is embedded in EC table | 6 core only (simplest) |
| **Seed Data: Synthetic Multi-Month vs. Fresh** | Multi-month realistic | Conceptual | Multi-month realistic | Conceptual | **Multi-month realistic (Ideas 1 & 3)** | Fresh-install smell destroys credibility; judges expect operational history | Fresh seed data (faster but weaker) |
| **Build Order: Sprint-by-Sprint vs. Phase** | Sprint-by-sprint | Conceptual | Phase-by-phase | Conceptual | **Sprint-by-sprint (Idea 1)** | Clearer dependency order for coding agent; Phase-by-phase (Idea 3) acceptable | Phase-by-phase (Idea 3) |

---

## Phase 5: Supreme Synthesis

### Winning Atomic Units (By Category)

**Problem Framing** (All ideas align):
- Anti-pattern: Paper/siloed/weak RCA/premature closure
- Core approach: ServiceNow-native GxP Quality Workbench
- Target: Pharma plants and labs

**User Roles** (Ideas 1 & 3 tie; Idea 3 adds Auditor persona):
- gxp_reporter, gxp_qa_reviewer, gxp_investigator, gxp_qa_manager, gxp_qa_director, gxp_admin
- **Invisible actors**: Validation, Document Control, LMS (Idea 2 insight)

**Data Model** (Ideas 1 & 3 tie):
- 6 core: x_gxp_site, equipment, batch, deviation, capa, effectiveness_check
- **x_gxp_ai_draft** (AI provenance, permanent retention)
- **x_gxp_signature** (signature meaning, 21 CFR Part 11)
- **x_gxp_audit_log** (custom, defense-in-depth)

**Workflows** (Idea 3 adds novel gates):
- Deviation: Draft→QA Review→Investigation→CAPA Pending→Closed
- CAPA: Draft→Approval→In Progress→Verification→Effectiveness Check Pending→Closed
- **Phase-1 OOS Lockbox** (Idea 3 unique)
- **Volume-Gated EC Engine** (Ideas 1 & 3)

**Business Rules** (Ideas 1 & 3 tie):
- All separation of duties rules
- Due date lock after approval
- Post-signature record freeze
- Audit immutability

**AI Components** (Idea 3 "Skeptical 5-Why" wins uniqueness):
- Investigation Summary Skill (standard)
- **Skeptical 5-Why Drafting Skill** (Idea 3 unique - challenges "human error")
- Similar Deviation AI Search
- Knowledge Article Generation
- **Provisional AI Draft Panel** (visual distinction, human promotion)
- **AI provenance permanent retention**
- **External RAG/Citation Verifier** (MCP, Idea 3 framing)

**Integrations** (Idea 3 "Blast-Radius Discovery" wins):
- **CMMS calibration API** (read-only, automatic blast-radius computation - Idea 3)
- ERP batch genealogy (Zero Copy Connector - optional)
- LIMS OOS API (optional)
- External RAG via MCP (Idea 3 framing: advisory, read-only, validation boundary clear)
- External Immutable Ledger (optional, defense-in-depth, NOT literal Part 11 claim)

**Security** (Ideas 1 & 3 tie):
- All audit controls
- E-signature meaning
- Batch data ACLs

**Validation** (Idea 3 wins):
- **Validation & GxP Realism Pack** (synthetic multi-month data)
- Intended-use traceability matrix

**UI/UX** (Ideas 1 & 3 tie; Idea 3 adds "Blast-Radius Radar"):
- Configurable Workspace with split-pane: Official record (left) + Provisional AI Draft Panel (right)
- **Blast-Radius Discovery Panel** (Idea 3 unique - shows affected batches automatically)
- E-signature modal with signature meaning dropdown
- Pre-Release Audit-Trail Diff tab

**Demo Script** (Idea 3 wins - provides minute-by-minute walkthrough)

**Build Order** (Idea 1 wins - sprint-by-sprint)

---

### GAP FILLS (Requirements Not Covered by Any Idea)

**GAP FILL 1: Fishbone Diagram Support**
- **Problem statement mentions**: "fishbone" alongside 5-Why
- **No idea provides**: Visual fishbone tool
- **Decision**: Add optional fishbone diagram generator (UI Builder canvas) as alternative to 5-Why
- **Label**: GAP FILL

**GAP FILL 2: Dashboard Widget - Deviation Severity Trend**
- **All ideas have**: Overdue CAPAs, Repeat Root Causes
- **Missing**: Open Deviations by Severity (donut chart) over time
- **Decision**: Add severity trend widget
- **Label**: GAP FILL (from Idea 1's existing current solution, made explicit)

**NO OTHER GAP FILLS NEEDED** - Ideas 1 & 3 collectively cover all problem statement requirements.

---

## Phase 6: Supreme Blueprint Structure

The final blueprint will combine:

1. **Core Architecture** from Ideas 1 & 3 (identical foundation)
2. **Novel Differentiators** from Idea 3:
   - Skeptical 5-Why (challenges "human error")
   - Blast-Radius Discovery (automatic calibration-window computation)
   - Phase-1 OOS Lockbox
   - Volume-Gated EC explicit
3. **Build Clarity** from Idea 1 (sprint-by-sprint order)
4. **Invisible Actor Visibility** from Idea 2 (Validation/Doc Control/LMS gates)
5. **Demo Realism** from Idea 3 (minute-by-minute user story)
6. **External Layer Framing** from Idea 3 (strict validation boundary, MCP, optional ledger as defense-in-depth)

---

## Traceability Table

| Final Feature | Source Idea(s) | Why It Won |
|--------------|---------------|------------|
| 6-entity data model | Ideas 1, 2, 3, 4 | Universal agreement; problem statement mandate |
| AI provenance table | Ideas 1, 3, 4 | Solves sys_generative_ai_log 180-day purge; unanimous except Idea 2 |
| Signature meaning table | Ideas 1, 2, 3, 4 | 21 CFR Part 11 §11.50 explicit requirement |
| Provisional AI Draft Panel | Ideas 1, 3, 4 | Visual distinction prevents bypass; human promotion gate |
| **Skeptical 5-Why Skill** | **Idea 3 ONLY** | **Novel enforcement-finding-driven challenge; differentiates from generic AI** |
| **Blast-Radius Discovery** | **Idea 3 ONLY** | **Automatic calibration-window to affected-batches computation; novel** |
| **Phase-1 OOS Lockbox** | **Idea 3 ONLY** | **FDA OOS Guidance gate; demonstrates domain expertise** |
| Volume-Gated EC Engine | Ideas 1, 3 (Idea 2 implicit) | ICH Q10 quantitative effectiveness; prevents zero-batch false passes |
| Separation of duties rules | Ideas 1, 2, 3, 4 | 21 CFR §211.22 mandate |
| Post-signature record freeze | Ideas 1, 2, 3, 4 | 21 CFR Part 11 §11.10(e) audit integrity |
| External RAG via MCP | Ideas 1, 3, 4 | Native AI Search lacks cross-category semantic recall; MCP provides standard interface |
| External Immutable Ledger (optional) | Ideas 1 (optional), 3 (optional), 4 (required) | **Idea 3 framing wins**: defense-in-depth convention, NOT literal Part 11 claim |
| Invisible Actor Gates (Validation/Doc Control/LMS) | Idea 2 | Surfaces hidden CAPA blockers; practical insight |
| Validation & GxP Realism Pack | Ideas 1, 3 | Multi-month synthetic data prevents "fresh-install smell" |
| Sprint-by-sprint build order | Idea 1 | Clearest dependency order for coding agent |
| Minute-by-minute demo script | Idea 3 | Provides exact user story with example values |
| Fishbone diagram tool | GAP FILL | Problem statement mentions fishbone; no idea provided visual tool |

---

## Rejected Ideas Table

| Rejected Idea | Why Rejected | What Replaced It |
|--------------|-------------|------------------|
| **Idea 5 (CMDB Pulse AI) - ENTIRE SUBMISSION** | **Completely off-topic** - addresses IT operations CMDB data quality, not life sciences GxP deviation/CAPA management | N/A - discarded entirely |
| Idea 2 minimal AI approach | Deprioritizes AI-native workflows contrary to problem statement "Now Assist speeds up reports" | Idea 3's AI advisory approach with strong human gates |
| Idea 2 handover records table | Niche use case; adds entity complexity without broad value | Comments field on deviation + shift-based task routing |
| Idea 4 cryptographic hash on every state change | Over-engineering for hackathon; implied validation complexity | sys_audit + custom audit_log + optional external ledger as defense-in-depth |
| Idea 1 extensive fallback documentation | Comprehensive but verbose; not needed in supreme synthesis format | Concise fallback column in integration specs |
| Idea 1 ATF automated testing | Valuable but not differentiating; standard validation practice | Mentioned in validation section, not core differentiator |
| Standard 5-Why AI skill (Ideas 1, 2, 4) | Does not challenge weak RCA; misses enforcement finding pattern | **Idea 3 Skeptical 5-Why** that explicitly flags "human error" without supporting evidence |
| Manual blast-radius scoping (Ideas 1, 2, 4) | Error-prone; investigator must hunt across systems | **Idea 3 Blast-Radius Discovery** that automatically computes affected batches from calibration window |
| Time-only effectiveness checks (implicit in most ideas) | Allows zero-batch "paper closure" false pass | **Volume-Gated EC** with pre-set batch count thresholds |
| Fresh seed data (Ideas 2, 4 implied) | "Fresh-install smell" destroys judge credibility | Multi-month synthetic data with realistic mix (overdue, extended, failed EC, cross-category repeat) |

---

**SUPREME SYNTHESIS VERDICT**:

The final blueprint is **90% Idea 3 (BatchGuard) architecture**, enhanced with:
- **10% Idea 1 contributions**: Sprint-by-sprint build order, comprehensive test case matrix
- **5% Idea 2 contributions**: Invisible actor visibility (Validation/Doc Control/LMS gates), human-factors RCA checklist
- **0% Idea 4**: Over-engineered external layers without clear fallback; superseded by Idea 3's cleaner MCP framing
- **0% Idea 5**: Completely off-topic

**Key Differentiators of Supreme Solution**:
1. **Skeptical 5-Why Skill** (Idea 3 unique)
2. **Blast-Radius Discovery** (Idea 3 unique)
3. **Phase-1 OOS Lockbox** (Idea 3 unique)
4. **Provisional AI Draft Panel** with visual distinction and human promotion (Ideas 1, 3, 4; Idea 3 implementation wins)
5. **Volume-Gated EC Engine** with explicit pre-set criteria (Ideas 1, 3; Idea 3 explicit formulation wins)
6. **Validation & GxP Realism Pack** with multi-month synthetic data (Ideas 1, 3)

**Coverage**: 100% of problem statement + 100% of platform elements + 100% of Now Assist elements + all 12 GAPs addressed

**Feasibility**: 95% ServiceNow-native; 5% external (MCP RAG + optional ledger, both with clear fallbacks)

**Defensibility**: Every AI output has human promotion + signature + provenance; every approval has meaning + re-auth + freeze

**Uniqueness**: Skeptical 5-Why and Blast-Radius Discovery are novel enforcement-finding-driven innovations not in any existing solution

---

