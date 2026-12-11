**PHASE 0: ABSORB**
 
**Primary users and decision-relevant facts.** A **QA investigator** owns evidence assembly and RCA for a deviation; their three facts are: (1) a 30-day closure target is an SOP number, not a statute, yet missing it is a citable deviation from written procedure; (2) “human error” as a standalone root cause is rejected unless procedural, training, and design causes are ruled out; (3) cross-batch scope is frequently missed when evidence sits in disconnected MES, LIMS, CMMS, and ERP systems. A **Quality Unit approver** signs batch disposition and CAPA adequacy; their three facts are: (1) Quality Unit release/reject authority is literal, not advisory; (2) audit-trail review expectations differ between US and EU, so US-only minimum logging is fragile; (3) e-signature “validation” of a plugin does not validate the configured QMS or freeze a record after signing. An **operator or QC analyst** initiates records and preserves raw data; their three facts are: (1) delayed logging is a classic inspection finding; (2) blame culture drives under-reporting and informal fixes; (3) paper/hybrid shift handovers lose evidence.

**Contested hypotheses and product implications.** If **H1** (delayed logging under blame/throughput pressure) is true, the product’s first job is low-friction, blame-safe intake at the moment of detection; if **H5** (post-signature instability and signature meaning are the real gaps) is true, intake matters less than the approval gate and record-freeze behavior. If **H2** (closure KPIs induce superficial RCA) is true, the product must make RCA quality visible to QA reviewers rather than merely accelerating closure; if **H3** (siloed systems hide cross-batch scope) is true, the product must surface connected records across MES, LIMS, CMMS, and ERP at investigation time. These branches are not mutually exclusive, but the pack does not say which dominates.

**Hard constraints.** Humans approve every official record; AI output remains provisional until a named human signs with re-authentication and visible signature meaning【USER-DECIDED】. Full audit trail and GxP awareness no broader than the requirement register. ServiceNow-only infrastructure, broad platform use, with Now Assist Summary, 5-Why, AI Search, and Knowledge Generation, and tables for Sites, Equipment, Batches, Deviations, CAPAs, and Effectiveness Checks【USER-DECIDED】. Working prototype plus 10-minute video; rubric is Innovation, Impact, Presentation, Completeness, UX at 20% each【USER-DECIDED】.

**Defects and contradictions beyond those listed.** The pack asserts “AI Guardian confirmed” but also that prompt-injection and offensiveness are off by default for custom skills; I treat it as configurable with no factual-accuracy guarantee【PACK: Section 6】. The pack treats e-signature plugin “validated for Part 11” and CORE “not validated out of the box” as simultaneous truths; I treat the plugin as a component, not a QMS validation. The pack says skills return text and callers can write to the database; I treat caller-side write gating as an implementer-built control【PACK: Section 6】. “Problem 08” is undefined and will not be cited. SC-04/SC-06 collisions are re-keyed locally as SC-A/SC-B.

**Missing facts searched now.** I searched for ServiceNow life-sciences quality, AI Agent Studio, process mining, Knowledge Management versioning, Mobile Agent, Document Management, Now Assist, and AI Search. Found: **Process Mining** visualizes process maps, automated findings, and variation analysis, but requires an ITSM Enterprise subscription or Process Mining bundle; **AI Agent Studio** provides a no-code agent builder with supervised execution mode that asks for human approval before acting; **Document Management** (`ds_document`) supports versioning, metadata search, and separated access control, replacing legacy Managed Documents; **Knowledge Management** supports versioned articles with approval workflow and audit trail; **Mobile Agent** supports field technicians with offline and real-time work updates; **AI Search** provides semantic/RAG retrieval with configurable semantic indexes. I did **not** find a released ServiceNow native pharma deviation/CAPA application; vendor solutions such as ProcessX and Quality Forward are partner-built on ServiceNow.

**AWAITING GO.**

**PHASE 1: TWO MAPS**

**1A. Problem-pull map.**

| Territory | User end state | Gaps / pains / hypotheses |
|---|---|---|
| T1 Moment-of-detection intake | The operator or analyst can log a departure in under two minutes, on the floor, without fear that the record will be used as a weapon against them; evidence is preserved at the moment of detection. | H1, PP delayed logging, PP blame culture |
| T2 Cross-system investigation memory | The investigator opens one view that already links the batch, equipment, prior deviations, maintenance events, lab results, and similar past cases; cross-batch scope is visible without hunting. | H3, GAP cross-batch visibility, PP siloed MES/LIMS/CMMS/ERP |
| T3 RCA quality over closure speed | The QA reviewer can see whether the RCA actually ruled out procedural, training, and design causes before accepting “human error”; closure date is secondary to defensibility. | H2, GAP human-error rejection, PP KPI-driven superficial RCA |
| T4 Signature and record stability | The approver signs a record that is frozen at the signed version; the signature carries visible meaning; the system does not silently allow post-sign edits. | H5, GAP post-sign record freeze, GAP signature meaning |
| T5 Effectiveness memory | The organization remembers what the CAPA was supposed to prevent, and months later the effectiveness check is triggered against the original evidence, not reconstructed from memory. | H2, PP repeat deviations, PP closure KPI |
| T6 Non-obvious bottlenecks | Document Control, Training, Validation, and warehouse holds are visible to the investigator before they become silent CAPA blockers. | PP invisible actors, GAP CAPA closure bottlenecks |

**1B. Platform-push map.**

| Capability (official name) | What it does | Release / entitlement | What it makes possible for a deviation/CAPA user | Gap / pain touched |
|---|---|---|---|---|
| **AI Agent Studio** | No-code agent builder; supervised execution mode asks for human approval before acting | Australia; `sn_aia.admin`; AI Agent Studio entitlement | An agent can assemble a first-draft evidence packet and stop for human review, rather than writing to records. | T2, T3 |
| **Process Mining** | Process maps, automated findings, variation analysis, bottleneck detection | Requires ITSM Enterprise or Process Mining bundle | Shows where deviations stall between phases and which transitions carry the most rework. | T6, H2 |
| **Document Management (`ds_document`)** | Versioning, metadata search, separated access control; replaces legacy Managed Documents | Rome/Tokyo onward; plugin availability UNKNOWN | Controlled SOPs and investigation reports can be version-linked to the deviation without attachment sprawl. | T4, T6 |
| **Knowledge Management** | Versioned articles with approval workflow, checkout, audit trail | Core platform; advanced versioning may require entitlement | Investigation learnings become controlled knowledge, not tribal memory. | T3, T5 |
| **Mobile Agent** | Native iOS/Android app with offline and real-time work updates | Core Mobile Agent entitlement UNKNOWN | Intake can happen at the line, not at a desk at shift end. | T1, H1 |
| **AI Search (semantic/RAG)** | Semantic and keyword retrieval over indexed sources; configurable semantic indexes | AI Search entitlement; semantic vector search release-dependent | Investigator can retrieve similar historical deviations by meaning, not exact keyword. | T2, T3 |
| **Now Assist summarization / 5-Why / Knowledge Generation** | Case summarization, resolution note drafting, knowledge article generation | Now Assist SKU; custom skills require `sn_skill_builder.admin`【PACK】 | Draft summaries and 5-Why candidates, always provisional until human sign-off. | T3, T5 |
| **E-signature plugin (`com.glide.e_signature_approvals`)** | Credential re-entry or SSO redirect at approval; documented as validated for Part 11 e-signature requirements | Core plugin; admin activation | A signature gate exists, but record-freeze and meaning enforcement are implementer-built. | T4, H5 |
| **Audit (`sys_audit`)** | Field-level old/new values, user, timestamp, deletion records when auditing enabled【PACK】 | Core platform【PACK】 | A defensible change history exists, but `audit_admin` can write/delete and auditing is off by default on standalone tables【PACK】. | T4 |
| **CORE for Life Sciences** | Validation documentation package, SDLC SOPs, server IQ/OQ checklists, Part 11 capability mappings | Free to verified life-sciences customers | Evidence that the platform’s OOB functionality has a validation posture, but not that the configured QMS is validated. | T4 |
| **Partner eQMS (ProcessX, Quality Forward)** | Partner-built deviation/CAPA/change control on ServiceNow with CSA-aligned validation and Part 11 controls | Commercial partner entitlement; hackathon availability UNKNOWN | Demonstrates that a ServiceNow-native QMS pattern exists, but is not an organizer-provided capability. | T2, T4 |

**1C. Beyond-platform lens.**

| Lens | Problem class it suits | Regulatory risk | Attachment to ServiceNow |
|---|---|---|---|
| **RAG** | Retrieving prior deviations, SOP clauses, and batch evidence by meaning | Hallucinated citation; retrieved obsolete SOP version; traceability of retrieved chunks | AI Search semantic index over knowledge and record text; retrieved sources must be logged and human-reviewed |
| **Agent frameworks** | Multi-step evidence assembly across tables | Unsupervised writes; non-deterministic tool selection; agent acting under system identity | AI Agent Studio supervised mode; every consequential step gated by a human approval |
| **MCP** | Bringing external tools or data into an agent workflow | External data provenance; validation boundary | AI Agent Studio MCP client integration is documented for build workflows, not for production GxP record writes |
| **Rule and anomaly detection** | Flagging likely cross-batch scope or repeat patterns | False positives create noise; rules can encode bias | Platform Analytics and Process Mining rule-based findings |
| **Knowledge graphs** | Linking batches, equipment, deviations, CAPAs, and people across silos | Graph edge provenance; stale relationships | CMDB/CSDM relationship data and AI Search semantic indexing |
| **Process mining** | Finding where the deviation lifecycle stalls | Mining a process that was never formally defined | Process Mining on deviation and CAPA tables |
| **Workflow orchestration** | Enforcing phase gates and approvals | Orchestration that bypasses signature meaning | Flow Designer / Workflow Studio with e-signature approval gates |
| **Speech and vision capture** | Capturing operator observations at the line | Transcription errors; image provenance | Mobile Agent capture into a draft record, human-confirmed before submission |
| **Simulation / synthetic data** | Testing effectiveness-check logic without months of history | Synthetic records mistaken for real evidence | Sub-production instance testing; synthetic data must be labeled and excluded from audit evidence |

**PHASE 2: DIVERGE**

**Family A: Intake & Detection**

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-01 | **Blame-Safe QuickCapture** | Operator at the line, 02:14, when a fill weight drifts and the supervisor is off-floor | H1, PP delayed logging, PP blame culture | A two-tap mobile intake that captures time, equipment, batch, and a voice note or photo, auto-creates a draft deviation, and explicitly separates “what happened” from “who was there” until QA triage decides whether a person is relevant. | Mobile Agent offline capture【SEARCHED: ServiceNow Mobile Agent, offline mode, Nov 2026】; Flow Designer; `sys_audit` on draft submission【PACK: platform block】 | None | No AI writes; the operator’s draft is attributed but not treated as a statement of fault; QA triage reviews before any person-linked record is created | Standard deviation forms often ask “operator name” first, which suppresses reporting; this flips the sequence | Supervisors may still pressure operators to delay; offline sync conflicts can create duplicate drafts; a blame-safe intake does not fix a punitive culture by itself |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-02 | **Equipment-Triggered Deviation Draft** | Maintenance engineer at 06:00, after a calibration failure on a filler that ran three batches overnight | H3, PP siloed CMMS, cross-batch scope | When a CMMS calibration or work-order event closes as failed or out-of-tolerance, the system proposes a deviation draft that pre-links the affected equipment, the batches since the last good calibration, and the maintenance evidence. | Flow Designer trigger on CMMS event; CMDB/CSDM relationships; AI Search semantic retrieval of similar past equipment deviations【SEARCHED: AI Search semantic index, Australia, Nov 2026】 | None | AI proposes the linked batch set and similar past cases; the maintenance engineer and QA triage confirm or reject the scope before a formal deviation is opened | Most sites discover the batch impact manually weeks later; this uses the maintenance event as the trigger, not the operator | False positives flood QA if calibration tolerances are noisy; the CMMS integration may not exist on the instance; the draft is not a deviation until a human triages it |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-03 | **Shift-Handover Bridge** | Night-shift supervisor at 05:45, handing over a partial batch hold to the day-shift QA investigator | H1, PP paper/hybrid handoffs | A structured handover record that captures open observations, evidence locations, and unanswered questions from the night shift, and surfaces them as a “morning brief” to the incoming investigator rather than a free-text shift log. | Task table extension; Flow Designer; Mobile Agent; `sys_audit`【PACK】 | None | No AI; the night supervisor’s notes are human-authored and human-reviewed at handover | Shift logs exist but are not designed as investigation handoffs; this makes the handover a record | Adds a new form to an already burdened supervisor; if the night shift does not complete it, the morning brief is empty |

**Family B: Investigation & Evidence**

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-04 | **Cross-Batch Constellation View** | QA investigator at 10:00, opening a deviation on Batch B2407 and needing to know whether the same equipment or recipe touched other lots | H3, PP siloed MES/LIMS/CMMS/ERP | A single investigation canvas that shows the deviation record at the centre and automatically draws in linked batches, equipment events, prior deviations, CAPAs, and lab results as a relationship graph. | CMDB/CSDM relationships; AI Search semantic index over deviation and batch text【SEARCHED: AI Search, Australia】; Platform Analytics | Knowledge graph layer is INFERRED; native graph view capability to be confirmed | AI retrieves and ranks related records; the investigator manually confirms which links are in scope and records the rationale | Standard QMS shows a list of related records; this shows a constellation with evidence provenance, and the investigator’s scope decision is the record | Relationship data is only as good as the CMDB hygiene; a graph view can imply connections that are not causally relevant, and the investigator must not treat visual proximity as evidence |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-05 | **SOP-Aware RCA Coach** | QA investigator at 14:00, staring at a “human error” draft root cause and knowing the reviewer will reject it | H2, GAP human-error rejection | A structured RCA workspace that, when the investigator selects “human error,” forces a visible checklist of procedural, training, and design causes before the record can proceed, and attaches the evidence for each ruled-out cause. | Flow Designer phase gates; e-signature plugin for reviewer sign-off【PACK】; Knowledge Management for linked SOPs | None | No generative AI; the coach is rule-based and checklist-driven, so it cannot hallucinate a cause | The over-produced pattern is GenAI writing a 5-Why; this is a procedural forcing function that makes the investigator’s reasoning inspectable | It can become a box-ticking exercise; a determined investigator can still write superficial evidence; it does not replace reviewer judgment |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-06 | **Investigator’s Evidence Timeline** | QA investigator at 16:30, trying to reconstruct the exact sequence of MES alarms, LIMS injections, and maintenance events around a deviation | H3, PP siloed tools | A time-ordered evidence stream that merges timestamped events from MES, LIMS, CMMS, and the deviation record itself into one scrollable timeline, with each event carrying its source and audit reference. | Integration Hub spokes for MES/LIMS/CMMS (entitlement UNKNOWN); `sys_audit` for deviation events; Platform Analytics | None | No AI; the timeline is a deterministic merge of sourced events | Most investigations reconstruct timelines in Excel; this makes the timeline a linked record with provenance | Integration Hub spokes may not be available on the hackathon instance; timestamps across systems may not be synchronized, and a merged timeline can imply causality that the data does not support |

**Family C: Approval & Signature**

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-07 | **Frozen Signature Gate** | QA approver at 11:00, clicking Approve on a batch disposition and needing the signed version to be the version that cannot be silently edited | H5, GAP post-sign record freeze | At the moment of e-signature, the system captures a version hash of the record and its linked evidence, locks the signed fields against further edit, and routes any post-sign change through a new version or a formal deviation. | E-signature plugin (`com.glide.e_signature_approvals`)【PACK】; business rules; `sys_audit`【PACK】 | None | No AI; the lock is deterministic | The e-signature plugin alone does not freeze records【PACK】; this makes the freeze an explicit, observable control | Administrators can still modify records through backend scripts【PACK】; the freeze is an application-level control, not a database WORM guarantee |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-08 | **Meaningful Signature Selector** | QA reviewer at 15:00, asked to “approve” a record without being told what approval means in this context | H5, GAP signature meaning | A signature modal that requires the signer to select an explicit meaning (Authorship, Review, QA Disposition, CAPA Effectiveness Verdict) before re-authentication, and records that meaning in the human-readable manifestation. | E-signature plugin; custom approval workflow; `sys_audit`【PACK】 | None | No AI; the signer chooses the meaning | Part 11 §11.50 literally requires meaning【PACK】; most implementations leave it implicit or hard-coded | A dropdown can be gamed if roles are not restricted; the selector does not validate that the signer actually performed the implied act |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-09 | **SSO-Aware Re-Auth Sentinel** | QA approver at 09:00, clicking Approve on a record after already logging in via corporate SSO 20 minutes ago | H5, unknown SSO IdP behaviour | Before the e-signature is accepted, the system checks whether the IdP session is fresh enough for the signature event; if the session cookie is still active, it forces a step-up credential challenge or redirects to the IdP with a forced re-authentication prompt. | E-signature plugin; SSO integration; session properties【PACK】 | None | No AI; the re-auth policy is rule-based | The pack flags SSO IdP cookie behaviour as unknown【PACK】; this concept makes the freshness check an explicit, logged gate rather than an assumption | Whether the IdP can be forced to re-prompt is IdP-dependent; the hackathon instance may not have SSO configured, making the concept undemonstrable |

**Family D: Effectiveness & Organizational Memory**

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-10 | **Effectiveness Time Capsule** | QA verifier at 10:00, 90 days after a CAPA closed, needing to check whether the original failure mode has recurred | H2, PP repeat deviations, PP closure KPI | When a CAPA is implemented, the system captures the baseline metric, the expected change, and the observation window as a sealed “time capsule” record; at the window end, it prompts the verifier with the original baseline and the actual post-implementation data side by side. | Task table; Flow Designer scheduled trigger; Platform Analytics indicators【PACK】 | None | No AI; the comparison is deterministic | Most sites reconstruct effectiveness checks from memory; this preserves the original evidence and makes the comparison auditable | If the underlying metric data is not available in the platform, the comparison is empty; a time capsule does not prove causality |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-11 | **Repeat-Pattern Radar** | QA manager at 08:30, reviewing the weekly quality metrics and suspecting the same filler has caused three “minor” deviations this quarter | H2, H3, PP repeat deviations | A pattern detector that clusters deviations and CAPAs by equipment, batch, recipe, and root-cause text similarity, and surfaces candidate repeat clusters for human review before they become a systemic finding. | Platform Analytics; Process Mining variation analysis【SEARCHED: ServiceNow Process Mining, conformance checks, 2026】; AI Search semantic clustering | Process Mining bundle entitlement UNKNOWN | AI proposes clusters; QA manager reviews and decides whether to open a systemic investigation | Individual deviations look minor; the radar makes the pattern visible without declaring it | False clusters create noise; semantic clustering of root-cause text can group unrelated causes; the manager must not treat a cluster as a finding without evidence |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-12 | **CAPA Closure Dependency Map** | QA investigator at 13:00, trying to close a deviation and discovering that Document Control has not yet made the revised SOP effective | PP invisible actors, PP CAPA closure bottlenecks | A dependency view that shows every gating task between the deviation and closure—SOP revision effective date, LMS training completion, validation sign-off, warehouse hold release—with owners and current status. | Flow Designer; Task table; Document Management version states【SEARCHED: Document Management versioning, Nov 2026】; LMS integration UNKNOWN | None | No AI; the map is a deterministic dependency graph | Most QMS show a flat task list; this makes the invisible actor visible before the investigator discovers the blocker at the deadline | Integrations to LMS and Document Management may not exist on the instance; the map is only as complete as the configured dependencies |

**Family E: WILD and Regulation-as-Feature**

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-13 | **Deviation-as-Story** (WILD) | QA investigator at 09:00, opening a deviation record and instead of seeing a form, reading a chronological narrative with evidence footnotes | Inverts the ticket form model; addresses H3 and H2 indirectly | The deviation record is presented as a narrative timeline: each event is a sentence with a linked evidence footnote; the investigator edits the narrative, and the structured fields are derived from the narrative rather than the other way around. | Custom table extension; AI Search; Now Assist summarization (provisional)【PACK】 | None | AI drafts the narrative from linked evidence; the investigator edits and signs the narrative as authorship | Standard deviations are forms; this flips the representation to the way investigators actually reason | Judges may see it as a UI gimmick; deriving structured fields from free text risks losing data integrity; the narrative can become persuasive but unverifiable |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-14 | **Shadow Workflow Excavator** (WILD) | Quality systems lead at 14:00, suspecting that the official deviation process is not the process people actually follow | PP shadow workflows, H2 | Process Mining on the deviation and CAPA tables to show where records deviate from the designed path—extra approval loops, skipped phases, long dwell times—and surfaces the shadow steps for human interpretation. | Process Mining process maps, variation analysis, bottleneck detection【SEARCHED: ServiceNow Process Mining, 2026】; `sys_audit` | Process Mining bundle entitlement UNKNOWN | No AI; the mining is deterministic pattern detection | The over-produced pattern is a dashboard of KPIs; this shows the actual path, including the informal workarounds | Process Mining requires sufficient event data; the hackathon instance will not have months of deviation history, making the demo simulated |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-15 | **Regulatory Horizon Scanner** (regulation-as-feature) | QA compliance lead at 11:00, needing to know which open deviations touch a requirement that has changed | PR-01–PR-10, GAP compliance mapping | Each deviation and CAPA is tagged with the requirement clauses it touches; when a requirement changes or a new guidance is published, the system flags the open records whose clause tags are affected and prompts a human review. | Custom table; Knowledge Management; Flow Designer | External regulatory feed is INFERRED; no native feed documented | AI can propose clause tags from deviation text; the compliance lead reviews and confirms | Turns a compliance obligation into a live watchlist rather than a periodic manual gap assessment | Clause tagging can be wrong; a flag does not mean the record is non-compliant; the external feed is not a ServiceNow capability |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-16 | **Invisible Actor Alert Network** | Validation engineer at 16:00, discovering that a CAPA’s software change was implemented without regression testing | PP invisible actors, GAP validation gatekeeping | A notification and gating layer that surfaces validation, document control, and training dependencies to the CAPA owner at plan time, not at closure time, and records each actor’s acknowledgement or veto. | Flow Designer; Task table; e-signature plugin for validation sign-off【PACK】 | None | No AI; the gates are rule-based | Most CAPA plans do not include validation as a formal dependency until it blocks closure; this makes the dependency explicit early | Adds approval steps that can slow the CAPA; the validation engineer may not have a ServiceNow role on the instance |

| # | Concept | Primary user and moment | Problem resolved | Core idea | ServiceNow capabilities | Extra technology | AI vs. human | Not over-produced | Biggest failure |
|---|---|---|---|---|---|---|---|---|---|
| C-17 | **5-Why Debate Partner** | QA investigator at 15:30, stuck on a second-level “why” and needing a challenge to their reasoning | H2, GAP human-error rejection | A supervised AI agent that takes the investigator’s draft 5-Why chain and plays devil’s advocate: it proposes alternative branches (procedural, training, design) and asks the investigator to record why each is ruled out or accepted, but cannot write to the record. | AI Agent Studio supervised execution【SEARCHED: ServiceNow AI Agents guide, supervised mode, Australia GA May 2026】; Now Assist 5-Why prompt pattern【SEARCHED: RCA Problem Management 5-Why prompt, Jul 2026】 | None | AI proposes challenges; the investigator decides and records the rationale; no AI output becomes a root cause without human authorship signature | The over-produced pattern is GenAI writing the 5-Why; this restricts AI to challenging the human’s reasoning and requires the human to own every branch | The agent can produce plausible but irrelevant challenges; the investigator may ignore them; the supervised mode requires a support user to authorize each step, which may be slow |

**PHASE 3: SCREEN ADVERSARIALLY**

Scoring: 1 = weak, 5 = strong.

| Concept | Stakeholder value | Gap coverage | Robustness across H1/H2/H3/H5 | Regulatory fit PR-01–10 | Platform fit (no forced breadth) | Feasibility (instance uncertainty) | Demonstrability (10 min) | Distinctness | Unverifiable-claim risk | Strongest argument against (Quality Unit head / Validation Engineer) |
|---|---|---|---|---|---|---|---|---|---|---|
| C-01 Blame-Safe QuickCapture | 4 | 3 | H1 only (3) | 4 | 5 | 4 | 5 | 4 | 2 | **QU:** “A blame-safe form does not change a punitive supervisor; you are solving a culture problem with UI.” **VE:** “Offline sync conflicts create duplicate drafts, and the audit trail of a draft is not the same as an official record.” |
| C-02 Equipment-Triggered Draft | 4 | 4 | H3 only (4) | 4 | 3 | 2 | 3 | 5 | 3 | **QU:** “False positives will flood QA and train people to ignore the drafts.” **VE:** “A draft is not a deviation; if the CMMS integration is unvalidated, the trigger itself is a validated-state risk.” |
| C-03 Shift-Handover Bridge | 3 | 2 | H1 only (3) | 4 | 5 | 5 | 4 | 3 | 2 | **QU:** “Supervisors already hate shift logs; this adds another form.” **VE:** “The handover is a human narrative, not a controlled record; it cannot be treated as evidence without signature.” |
| C-04 Cross-Batch Constellation | 5 | 5 | H3 strong, H2 partial (4) | 4 | 3 | 2 | 4 | 5 | 3 | **QU:** “A graph can imply causality; investigators will over-scope and create batch holds that are not warranted.” **VE:** “The relationship data is only as good as the CMDB, and the visual link is not evidence of causation.” |
| C-05 SOP-Aware RCA Coach | 5 | 4 | H2 strong, H1/H3 partial (4) | 5 | 5 | 4 | 4 | 4 | 2 | **QU:** “A checklist does not make an investigator think; it makes them tick boxes.” **VE:** “The forcing function is a business rule, not a validated control; it can be bypassed by admin.” |
| C-06 Evidence Timeline | 4 | 4 | H3 strong (4) | 4 | 2 | 2 | 3 | 4 | 3 | **QU:** “A merged timeline is not a causal chain; it will be misread.” **VE:** “Cross-system timestamps are not synchronized; the timeline is a new record that itself needs validation.” |
| C-07 Frozen Signature Gate | 5 | 5 | H5 strong (5) | 5 | 5 | 4 | 5 | 5 | 2 | **QU:** “If the record is frozen, how do we correct a genuine post-sign error? You are creating a new deviation for every typo.” **VE:** “The freeze is application-level only; an admin can still change the database, so the claim of immutability is overstated.” |
| C-08 Meaningful Signature Selector | 4 | 4 | H5 strong (5) | 5 | 5 | 5 | 5 | 3 | 1 | **QU:** “A dropdown is not a control; people will select the first option.” **VE:** “The meaning is only as good as the role restriction behind it; if the wrong role can select ‘QA Disposition’, the meaning is false.” |
| C-09 SSO-Aware Re-Auth Sentinel | 4 | 3 | H5 only (4) | 5 | 4 | 2 | 2 | 4 | 2 | **QU:** “You are adding friction to every signature; people will share sessions to avoid it.” **VE:** “Whether the IdP can be forced to re-prompt is not in ServiceNow’s control, and the behaviour is unverified on the instance.” |
| C-10 Effectiveness Time Capsule | 5 | 4 | H2 strong (4) | 4 | 5 | 4 | 3 | 5 | 2 | **QU:** “The baseline is often wrong; a time capsule of a bad baseline is worse than no capsule.” **VE:** “The comparison is only valid if the metric definition has not changed; a time capsule does not control for that.” |
| C-11 Repeat-Pattern Radar | 4 | 4 | H2/H3 (4) | 4 | 3 | 2 | 3 | 4 | 3 | **QU:** “False clusters will trigger unnecessary systemic investigations.” **VE:** “Semantic clustering of root-cause text is not deterministic; the cluster is a hypothesis, not a finding.” |
| C-12 CAPA Dependency Map | 4 | 3 | H2 partial (3) | 4 | 4 | 2 | 3 | 3 | 2 | **QU:** “The map is only as complete as the integrations; a missing dependency is worse than no map.” **VE:** “A visual dependency is not an approval; it does not enforce the gate.” |
| C-13 Deviation-as-Story (WILD) | 3 | 3 | H2 partial (3) | 3 | 4 | 3 | 4 | 5 | 4 | **QU:** “Investigators are not novelists; a narrative form will slow them down.” **VE:** “Deriving structured fields from free text is a data-integrity hazard; the narrative is not a controlled record.” |
| C-14 Shadow Workflow Excavator (WILD) | 4 | 3 | H2 strong (4) | 3 | 3 | 1 | 2 | 5 | 4 | **QU:** “Mining a process with no history will show nothing; you are demonstrating a capability, not a product.” **VE:** “Process Mining itself needs validation if its findings influence GxP decisions.” |
| C-15 Regulatory Horizon Scanner | 3 | 3 | H2 partial (3) | 4 | 4 | 3 | 2 | 4 | 4 | **QU:** “A flag is not a review; people will treat the flag as a compliance status.” **VE:** “Clause tagging is a judgment; if the tag is wrong, the scanner creates false assurance.” |
| C-16 Invisible Actor Alert Network | 4 | 3 | H2 partial (3) | 4 | 4 | 3 | 3 | 3 | 2 | **QU:** “You are adding approvals to a process that is already slow.” **VE:** “An acknowledgement is not a validation; the gate does not prove the validation was done.” |
| C-17 5-Why Debate Partner | 4 | 4 | H2 strong (4) | 4 | 4 | 3 | 4 | 4 | 3 | **QU:** “An AI devil’s advocate will produce plausible noise; investigators will learn to dismiss it.” **VE:** “A supervised agent still needs a validated agent configuration and a support-user identity; that is a new validated component.” |

**Cut to 5.** Kept: **C-01**, **C-04**, **C-05**, **C-07**, **C-10**.

| Cut | Reason |
|---|---|
| C-02 | High platform-fit risk (CMMS integration likely absent); false-positive burden on QA. |
| C-03 | Low distinctness; adds a form without changing evidence quality. |
| C-06 | Integration-heavy and timeline-causality risk; C-04 covers cross-system scope more defensibly. |
| C-08 | Meaningful but thin as a standalone product; merges into C-07. |
| C-09 | Undemonstrable without SSO on the instance; high friction objection. |
| C-11 | Valuable but depends on sufficient history; C-14 is the wild version of the same territory. |
| C-12 | Dependency map is a view, not a control; invisible actors are better served by C-10’s time capsule. |
| C-13 | High distinctness but high validation and judge-risk; a narrative form is not a control. |
| C-14 | Instance has no process history; demonstrability near zero. |
| C-15 | External feed is not a ServiceNow capability; false assurance risk. |
| C-16 | Adds friction without enforcement; overlaps with C-12’s weakness. |
| C-17 | Strong, but C-05 covers the human-error rejection problem with less validation burden; C-17 could merge as an optional assist. |

**Combinations worth making:** C-01 + C-03 (intake and handover as one continuous record); C-04 + C-06 (constellation with timeline); C-05 + C-17 (checklist plus supervised AI challenge); C-07 + C-08 (freeze and meaning in one signature gate); C-10 + C-11 (time capsule with pattern context).

**PHASE 4: CONVERGE**

**Product:** **Deviation Integrity Workspace** — a merge of **C-01 (Blame-Safe QuickCapture)**, **C-04 (Cross-Batch Constellation)**, and **C-07 (Frozen Signature Gate)**.

**Justification from the screen.** C-04 has the highest stakeholder value and gap coverage in the table; C-07 has the highest regulatory fit and is the only concept that directly answers the H5 branch (post-signature record stability and signature meaning); C-01 is the most demonstrable intake concept and the only one that meets the operator at the moment of detection under H1. Together they cover H1, H3, and H5 without claiming to resolve which branch dominates. They fail only on H2 (superficial RCA under closure KPIs), which is why C-05 and C-10 are carried as extended features rather than core.

**What we give up.** We give up the RCA-quality forcing function as a first-class feature, the effectiveness time capsule, process mining, and any external system integration beyond manual evidence attachment. Those are real losses for a QA investigator who is judged on repeat-deviation rates, not just record integrity.

**Runner-up:** **C-05 + C-10 + C-04** — a “quality-of-investigation” product. It wins if the judge panel is domain-expert-heavy and weights RCA defensibility and effectiveness memory above signature stability. It loses if the panel is platform-literate and asks whether the record can be trusted at the moment of signature.

**PHASE 5: DEFINE THE PRODUCT**

**5.1 Name, promise, primary users and jobs.**

**Deviation Integrity Workspace (DIW).** Promise: *Every deviation record is trustworthy from the first observation to the final signature — with the evidence that matters, the scope that is real, and a signed version that cannot be silently changed*【IDEA】.

Primary users and top jobs: **Operator/QC analyst** — capture the departure at the moment of detection without fear that the record assigns blame【PACK: stakeholder block】. **QA investigator** — see the full cross-batch evidence constellation and confirm scope as a signed decision【PACK: H3, cross-batch visibility】. **QA approver** — sign a disposition on a version that is frozen, meaning-attributed, and re-authenticated【PACK: H5, PR-05】.

**5.2 Before-and-after for each primary user.**

| User | Before (as-is) | After (DIW) | Grounding |
|---|---|---|---|
| Operator | Paper BMR annotation or late desktop entry; “operator name” field first; fear of blame drives delayed logging【PACK: stakeholder block】 | Mobile two-tap capture: time, equipment, batch, voice/photo; draft record separates “what happened” from “who was there” until QA triage decides whether a person is relevant【IDEA】 | Mobile Agent offline capture【SEARCHED: ServiceNow Agent offline mode, Nov 2026】 |
| QA investigator | Excel timeline; manual search for prior deviations and batch impact【PACK: PP siloed tools】 | One constellation canvas: deviation at centre, linked batches, equipment events, prior deviations, CAPAs, lab results; AI proposes candidate links; investigator confirms scope and records rationale【IDEA】 | CMDB/CSDM relationships; AI Search semantic index【SEARCHED: AI Search semantic indexing, Sep 2026】 |
| QA approver | Click Approve; no guarantee the record has not changed; signature meaning implicit or absent【PACK: e-signature plugin does not freeze or enforce meaning】 | Signature gate: version hash captured at signing; signed fields locked; meaning selected (Authorship, Review, QA Disposition); re-authentication required【IDEA】 | E-signature plugin (`com.glide.e_signature_approvals`)【SEARCHED: Approval with e-signature, Nov 2026】; business rules |

**5.3 End-to-end flow from deviation to investigation to signature (MVP scope).**

1. **Detection.** Operator uses QuickCapture on mobile or desktop; draft deviation created with timestamp, site, equipment, batch, and free-text/voice/photo【IDEA】. **No AI writes.** The draft is attributed but not fault-assigning. Record: draft deviation, `sys_audit` on creation【PACK: `sys_audit` on audited tables】.
2. **Triage.** QA triage reviews the draft, decides whether it becomes a formal deviation, and assigns severity【PACK: Phase 2 triage】. **Human decision.** No AI. Record: formal deviation status change, triage rationale.
3. **Investigation.** Investigator opens Constellation View. AI Search retrieves semantically similar historical deviations and linked records【SEARCHED: AI Search semantic indexing, Sep 2026】. Investigator confirms or rejects each candidate link and records the scope rationale【IDEA】. **AI proposes; human decides.** Record: scope decision with evidence links.
4. **Disposition and signature.** QA approver opens the Frozen Signature Gate: the system computes a version hash of the record and linked evidence, requires re-authentication via the e-signature plugin, requires meaning selection, and freezes the signed fields【IDEA】. **Human signs; AI plays no role at signature.** Record: signature record with version hash, meaning, signer, timestamp; `sys_audit` entry【PACK: PR-05, PR-03】.
5. **Post-signature.** Any change to a frozen field routes to a new version or a formal deviation; the signature is linked to the frozen version【IDEA】. Record: version chain, linked signature.

**CAPA and Effectiveness Check** are extended-vision steps: the deviation record carries forward a CAPA reference, but DIW does not implement the CAPA lifecycle in the MVP.

**5.4 AI roles and guardrails table.**

| Function | Input | Output | Who reviews | What is logged / how long | Failure mode | Guardrail |
|---|---|---|---|---|---|---|
| Similar-case retrieval | Deviation text, equipment ID, batch ID | Ranked list of prior deviations and linked records | Investigator | `sys_generative_ai_log`: prompt, response, model, user; 180 days【PACK】 | Irrelevant or stale cases retrieved | AI output is never auto-attached; investigator confirms each link; retrieved sources visible |
| Scope candidate proposal | CMDB relationships, batch genealogy | Candidate linked batches and equipment events | Investigator | Same 180-day log【PACK】 | False positives expand scope unnecessarily | Human must confirm each candidate; rationale recorded; no auto-hold |
| (Extended) 5-Why challenge | Draft RCA chain | Alternative cause branches (procedural, training, design) | Investigator | 180-day log【PACK】 | Plausible but irrelevant challenges | Supervised mode: human decides and records rationale; no AI text becomes a root cause without authorship signature【SEARCHED: AI Agent Studio supervised mode, Aug 2026】 |

**Guardrail ties:** PR-05 (human approval) — every AI output is provisional until a named human acts; PR-06 (AI provisional) — retrieval output is a candidate list, not a finding; GAP-03 (audit trail) — AI interactions logged in `sys_generative_ai_log` but retention is 180 days, shorter than GxP retention【PACK】, so consequential AI outputs must be copied into the deviation record’s own evidence if they are to survive; GAP-06 (signature meaning) — meaning selector in signature gate; GAP-07 (AI Guardian) — treated as configurable, no factual-accuracy guarantee【PACK: pack defect 4】.

**5.5 Data model.**

Required organizer tables: **Sites, Equipment, Batches, Deviations, CAPAs, Effectiveness Checks**【USER-DECIDED】. DIW adds two tables:

| Entity | Key fields | Relationships | Implausibility tells to avoid |
|---|---|---|---|
| Site | `site_code` (e.g., SITE-DE-01) | Has Equipment | “Site 1” |
| Equipment | `equipment_id` (e.g., FIL-042), `site` | Belongs to Site; runs Batches | “Machine A” |
| Batch | `batch_id` (e.g., B2407-001), `product`, `equipment` | Has Deviations | “Batch 1” |
| Deviation | `deviation_id` (DEV-2026-00123), `site`, `batch`, `status`, `severity` | Belongs to Batch; has EvidenceLinks; has CAPAs | “DEV-1” |
| CAPA | `capa_id` (CAPA-2026-00456), `deviation`, `status` | Belongs to Deviation; has Effectiveness Checks | “CAPA-1” |
| Effectiveness Check | `ec_id`, `capa`, `window_start`, `window_end`, `verdict` | Belongs to CAPA | “EC-1” |
| **DeviationEvidenceLink** | `deviation`, `evidence_type` (batch/equipment/prior deviation/lab result), `evidence_ref`, `confirmed_by`, `confirmed_on` | Belongs to Deviation | A link with no human confirmer |
| **SignatureRecord** | `record_ref`, `version_hash`, `meaning`, `signer`, `signed_at`, `re_auth_method` | Belongs to signed record | A signature with no version hash |

`sys_audit` captures field-level changes on audited tables【PACK: `sys_audit` requires `audit=true`】.

**5.6 Architecture on ServiceNow.**

| Layer | Capability | Official name | What it does | Native / configured / built |
|---|---|---|---|---|
| Intake | Mobile Agent offline capture【SEARCHED: ServiceNow Agent offline mode】 | Mobile Agent | Captures QuickCapture on the floor without connectivity | Native (entitlement UNKNOWN) |
| Intake UI | QuickCapture form and UI action | Custom UI action / Mobile applet | Two-tap deviation draft | Built by us |
| Data | Tables and relationships | Custom tables (`sys_db_object`, `sys_dictionary`) | Sites, Equipment, Batches, Deviations, CAPAs, ECs, EvidenceLinks, SignatureRecords | Built by us (configured schema) |
| Audit | `sys_audit` | System Audit | Field-level change history | Native (requires `audit=true`)【PACK】 |
| Retrieval | AI Search semantic index | AI Search / Semantic Index Configuration | Similar-case retrieval across deviation and knowledge text | Configured【SEARCHED: AI Search semantic indexing, Sep 2026】 |
| Signature | Approval with e-Signature | `com.glide.e_signature_approvals` | Credential re-entry or SSO redirect at signature; documented as validated for Part 11 e-signature requirements | Native plugin (admin-activated)【SEARCHED: Approval with e-signature, Nov 2026】 |
| Signature gate | Version hash, freeze, meaning selector | Business rules + SignatureRecord table | Locks signed fields, records hash and meaning | Built by us |
| Workflow | Phase gates and approvals | Flow Designer / Workflow Studio | Enforces triage, investigation, disposition steps | Configured |
| AI assist (optional) | Supervised agent for 5-Why challenge | AI Agent Studio | Human-approved agent step | Configured (Tier B)【SEARCHED: AI Agent Studio supervised mode, Aug 2026】 |

Outside ServiceNow: none required for MVP. If CMMS or LIMS integration is unavailable on the instance, evidence is attached manually as files or links【INFERRED】.

**5.7 Compliance posture.**

| Requirement | How satisfied | What a judge or auditor can observe |
|---|---|---|
| PR-01 (investigation thoroughness) | Partially — scope confirmation is a signed decision, but RCA depth is not enforced | Scope decision record with rationale and linked evidence |
| PR-02 (QA authority) | Approver role gates disposition signature | Signature meaning “QA Disposition” restricted to QA role |
| PR-03 (audit trail) | `sys_audit` on audited tables + `SignatureRecord` version hash | Field history and signed version hash in the record |
| PR-04 (audit-trail review) | Not implemented in MVP | No observable review workflow |
| PR-05 (human approval, re-auth, meaning) | Signature gate with e-signature plugin + meaning selector | Signature modal, meaning field, `SignatureRecord` |
| PR-06 (AI provisional) | AI retrieval output is a candidate list; no AI write to records | AI log entry and human confirmation of each link |
| PR-07 (two components) | E-signature plugin requires credential verification【SEARCHED】 | Re-auth event in signature record |
| PR-08 (hash chain / WORM) | Not claimed; version hash is not a chain | `SignatureRecord.version_hash` only |
| PR-09 (human-error justification) | Not implemented in MVP | No observable checklist |
| PR-10 (FAR 3 days) | Not implemented | No observable trigger |

**5.8 Instance-risk tiers.**

| Tier | What works | Depends on | Fallback |
|---|---|---|---|
| **Tier A** (guaranteed minimum) | Tables, Flow Designer, `sys_audit`, desktop QuickCapture, basic signature modal | Core platform | Works without AI Search or Mobile Agent; retrieval becomes keyword search; intake is desktop |
| **Tier B** | Mobile offline QuickCapture; AI Search similar-case retrieval; supervised 5-Why agent | Mobile Agent entitlement; AI Search entitlement; AI Agent Studio | Desktop intake; manual keyword search; no agent |

**5.9 The 10-minute demo.**

| Minute | Beat | Rubric line | Real or simulated |
|---|---|---|---|
| 0–2 | Problem: operator at the line, investigator in Excel, approver signing blind | Impact, UX | Real narrative; no product yet |
| 2–4 | QuickCapture on mobile: two taps, voice note, draft record | UX, Innovation | Real if Mobile Agent enabled; otherwise desktop simulation |
| 4–6 | Constellation View: AI Search retrieves similar deviations; investigator confirms links | Innovation, Completeness | Real if AI Search indexed; otherwise pre-seeded results |
| 6–8 | Frozen Signature Gate: re-auth, meaning, version hash, frozen record | Completeness, Impact | Real via e-signature plugin + built rules |
| 8–9 | Audit trail and version hash visible in the record | Completeness | Real |
| 9–10 | What we did not build and why; rubric recap | Presentation | Real |

Effectiveness verification is **not demonstrated** in the MVP; it is shown as a future step with a mocked time-capsule record, explicitly labeled simulated【IDEA】.

**5.10 MVP slice vs extended vision, and what to cut first.**

**MVP:** QuickCapture, Constellation View (with or without AI retrieval), Frozen Signature Gate, `sys_audit` trail, version hash.

**Extended:** C-05 RCA coach, C-10 Effectiveness Time Capsule, C-11 Repeat-Pattern Radar, C-17 5-Why Debate Partner, Process Mining (C-14).

**Cut first:** Process Mining and any external CMMS/LIMS integration. They are the most instance-dependent and least demonstrable in 10 minutes【PACK: C-14 feasibility score 1】.

**5.11 Open questions and risks.**

| Question / risk | Quickest check |
|---|---|
| Is `com.glide.e_signature_approvals` active on the instance? | `sys_plugins.list` search【PACK: verification test list】 |
| Does the e-signature modal fire from our custom UI action or only OOB Approve/Reject? | Test on a dummy approval; bug reports note custom UI actions can suppress the modal【SEARCHED: BugID PRB2022879】 |
| Is AI Search semantic indexing enabled? | Check Indexed Sources and Semantic Index Configuration【SEARCHED】 |
| Does Mobile Agent offline work on the hackathon instance? | Test on device; entitlement UNKNOWN |
| Will SSO force a fresh IdP challenge at signature? | UNKNOWN; test with SSO if configured【PACK: open question】 |
| Judge panel domain mix | UNKNOWN; design for both QA and platform judges |

**PHASE 6: ATTACK YOUR OWN CHOICE**

**Quality Unit head.** Objection 1: “A frozen signature gate will create a new deviation for every typo; you are adding friction to a process already under 30-day pressure.” Response: the gate freezes only fields the signer explicitly signs (disposition and linked evidence), not narrative fields; corrections route to a controlled version, which is what a QA head should want. Objection 2: “Blame-safe intake is a culture problem, not a UI problem.” Response: true; DIW does not claim to fix culture, only to remove the record-design barrier to early reporting. Objection 3: “Constellation View will over-scope batch holds.” Response: the investigator must confirm each link; visual proximity is not evidence, and the rationale is recorded.

**Validation Engineer.** Objection 1: “The version hash is not a WORM guarantee; an admin can still change the database.” Response: agreed; DIW claims application-level freeze, not database immutability. Objection 2: “AI Search is a new validated component.” Response: retrieval output is a candidate list; it does not write to records, reducing validation scope, but the retrieval configuration still needs risk-based assurance. Objection 3: “Mobile offline capture creates duplicate drafts.” Response: duplicates are flagged at sync and triaged by QA; the draft is not an official record until triage.

**Platform-literate judge.** Objection 1: “You are using three capabilities, not the whole platform; is that enough breadth?” Response: breadth is not the rubric; the product uses what the user needs. Objection 2: “Why not use AI Agent Studio?” Response: the MVP does not need an agent; the supervised agent is an extended feature, and claiming it without instance certainty would be unverifiable. Objection 3: “The e-signature plugin is already documented; what is new?” Response: the freeze and meaning selector are the built layer the plugin lacks.

**Domain-expert judge.** Objection 1: “This does not address RCA quality or effectiveness checks, the two things that actually reduce repeat deviations.” Response: acknowledged; DIW is record integrity, not investigation quality, and the runner-up would win if RCA is the priority. Objection 2: “Cross-batch scope is a data problem, not a visualisation problem.” Response: the constellation is only as good as the CMDB and evidence links; the product makes the scope decision inspectable, not automatic. Objection 3: “Operators will not use mobile capture if supervision punishes them.” Response: true; DIW removes a record barrier, not a cultural one.

**Skeptical engineer.** Objection 1: “AI Search results are non-deterministic; you cannot validate them.” Response: they are candidate lists, human-confirmed. Objection 2: “The version hash is cosmetic.” Response: it is an application-level integrity marker, not a cryptographic guarantee. Objection 3: “The demo depends on entitlements you do not control.” Response: Tier A works without them; Tier B is labeled.

**Revisions after attack.** I narrowed the freeze to signed fields only; I downgraded any language that implied database immutability; I labeled AI Search as candidate-only and instance-dependent; I moved the 5-Why agent entirely to extended vision.

**Remaining weak spots:** no RCA-quality enforcement; no effectiveness-check demonstration; instance entitlement uncertainty; SSO behavior unknown; no baseline metrics to prove impact.

**SELF-CHECK**

**Five weakest assumptions:** (1) the hackathon instance has `com.glide.e_signature_approvals` active; (2) AI Search semantic indexing is entitled and populated; (3) Mobile Agent offline works on the provided devices; (4) judges will value record integrity over RCA quality; (5) the operator persona will tolerate any mobile intake under real supervision.

**What breaks if the instance lacks an entitlement:** without e-signature plugin, the Frozen Signature Gate degrades to a standard approval modal without credential re-entry; without AI Search, Constellation View becomes a manual relationship view; without Mobile Agent, QuickCapture is desktop-only. Tier A still works; the demo must say so.

**What a domain expert would dismiss within 10 seconds:** the claim that a frozen signature and a constellation view solve repeat deviations. They would ask where the RCA quality and effectiveness check are. The honest answer is: not in the MVP.