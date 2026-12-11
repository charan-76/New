# Dependency Matrix

## Document Control
| Field | Value |
|---|---|
| Purpose | Map every dependency between work packages, documents, and external services so sequencing is explicit. |
| Scope | Internal (work package) and external (platform, service) dependencies. |
| Owner | Member-1 (Project Lead), maintained with Member-4 |
| Status | Draft - Template |
| Last Updated | 2026-12-04 |

## References
- [Master WBS](/docs/wbs/master-wbs.md)
- [Assumptions, Risks, Dependencies](/docs/06-assumptions-risks-dependencies.md)

## How to Read
Each row: `Work package | Depends on (predecessor) | Blocking (successor) | Type | Fallback if predecessor fails`

Type: **B** = build dependency, **D** = document dependency, **E** = external dependency, **S** = sign-off dependency.

## Work Package Dependencies

| Work Package | Depends On | Blocks | Type | Fallback |
|---|---|---|---|---|
| 1.2.x Requirements | 1.1.1 role assignment | 2.1.x architecture, 1.3.x stories | D | Architecture proceeds on draft requirements, flagged as assumption |
| 1.3.x Stories | 1.2.2 functional requirements | Sprint 2 onward build commits | D | Placeholder stories groomed from product brief |
| 2.2.x Data design | 1.2.2 functional requirements | 3.1.2 tables | B | Draft schema revised in-sprint (logged in decision log) |
| 2.4.x AI design | 2.1.1 system architecture | 5.1.x skill build | B | Skills built to prompt templates from product brief |
| 3.1.1 Scoped app | 2.1.2 technical architecture | all of 3.x | B | None - hard prerequisite |
| 3.1.2 Tables | 2.2.2 table design sign-off | 3.2.x workflows, 3.3.3 audit log | B | Field additions allowed post-build; deletions require decision log entry |
| 3.1.3 Roles/ACLs | 2.1.4 security architecture | 3.2.5 SoD rules, 7.1.2 negative tests | B | Interim: fewer roles, expand in sprint 3 |
| 3.2.1 Deviation lifecycle | 3.1.2 tables | 3.2.2 CAPA lifecycle | B | None |
| 3.2.2 CAPA lifecycle | 3.2.1 deviation lifecycle | 3.2.3 EC lifecycle | B | None |
| 3.2.3 EC lifecycle + volume gate | 3.2.2 CAPA lifecycle | 4.2.x dashboards (overdue CAPA), 7.1.x tests | B | Time-only EC (weaker) if volume query fails; logged as risk |
| 3.2.4 OOS lockbox | 3.2.1 deviation lifecycle | 7.1.2 negative test | B | Rule-based checklist without lock (fallback documented) |
| 3.3.1 E-signature modal | 3.1.3 roles | 3.3.2 record freeze | B | Classic re-auth modal if workspace modal fails under SSO (known platform risk) |
| 3.3.2 Post-signature freeze | 3.3.1 | 7.1.2 negative test (edit after signature) | B | Business-rule lock only (acceptable interim) |
| 3.3.4 Blast-radius rule | 3.1.2 tables + 6.1.1 CMMS data | 4.1.3 blast-radius panel | B | Manual batch selection with calibration dates typed in |
| 4.1.1-4.1.5 Workspace pages | 3.1.2 tables | 5.2.1 draft panel wiring | B | Classic forms (acceptable interim, lower demo value) |
| 5.1.x AI skills | 2.4.1 skill definitions + Now Assist entitlement (E) | 5.2.x guardrails | B/E | Mock skill: scripted output to x_gxp_ai_draft table (demo-safe) |
| 5.2.1 Draft panel (no direct writes) | 5.1.x + 4.1.1 | 7.1.3 AI guardrail tests | B | None - hard prerequisite for "humans approve every record" |
| 5.2.3 Skeptical flag modal | 5.1.2 skeptical skill | 7.1.3 guardrail tests, demo | B | Manual human-factors checklist (Idea-2 fallback) |
| 6.1.1 CMMS integration | CMMS API availability (E) | 3.3.4 blast radius (real data) | E | Mock CMMS endpoint with seeded calibration records |
| 6.1.3 MCP client | Zurich P9+/AI Agent Studio entitlement (E) | 6.1.4 citation verifier | E | Native AI Search + manual citation review |
| 6.1.4 Citation verifier | 6.1.3 MCP | 5.2.2 promotion flow with verification | B | Warning banner: "Automatic verification unavailable - review manually" |
| 7.1.x Test execution | 3.x, 4.x, 5.x builds + 7.1.1 test cases authored | 7.2.x acceptance, M6 | B | Risk-based subset prioritized: compliance gates first |
| 7.2.2 UAT | 7.1.4 defect triage stable + 8.2.1 seed data | M6 | B | Core-journey UAT only |
| 8.2.1 Seed data | 3.1.2 tables + 2.2.3 seed design | 8.2.2 demo script, dashboards showing data | B | Reduced dataset covering the six demo scenarios only |
| 8.1.2 Release package | 7.2.1 story sign-offs | M7 go-live | S | No bypass - quality gate is mandatory |

## External Dependencies Register

| External Dependency | Needed By | Verified? | Fallback |
|---|---|---|---|
| ServiceNow PDI instance with App Engine | 3.1.1 onward | TBD | Team dev instance |
| Now Assist SKU / AI Skill Kit entitlement | 5.1.x | TBD (verify via 2.5.2) | Mock skill outputs |
| AI Search entitlement | 5.1.3 | TBD | Keyword search |
| e-Signature plugin (com.glide.e_signature_approvals) | 3.3.1 | TBD | Classic re-auth modal |
| MCP Client (AIAS) / AI Agent Studio | 6.1.3 | TBD | Skip external RAG; native search only |
| CMMS API (or mock) | 6.1.1, 3.3.4 | TBD | Mock endpoint |
| ERP Zero Copy Connector (optional) | 6.1.2 | TBD | Batch master data seeded locally |
| ServiceNow SDK (CLI) | 8.1.2 releases | TBD | Update set export/import |
| ServiceNow MCP Server | Development workflow (4.x-6.x) | TBD | Manual instance work via UI |

## Critical Path

1.2.2 Functional requirements -> 2.2.2 Table design -> 3.1.2 Tables -> 3.2.1/3.2.2 Lifecycles -> 3.3.1/3.3.2 Signature and freeze -> 5.1.x AI skills -> 5.2.1 Draft panel -> 7.1.x Tests -> 7.2.2 UAT -> 8.1.2 Release -> 8.2.x Demo

Any slip on this chain moves M8. All other work has slack.
