# RACI Matrix

## Document Control
| Field | Value |
|---|---|
| Purpose | Assign Responsible, Accountable, Consulted, Informed for every major work item and decision. |
| Scope | All WBS work packages, ceremonies, and decision types. |
| Owner | Member-1 (Project Lead) |
| Status | Draft - Template |
| Last Updated | 2026-12-04 |

## References
- [Team Structure](/docs/team/team-structure.md)
- [Master WBS](/docs/wbs/master-wbs.md)

## Key
**A** = Accountable (one only, owns outcome) | **R** = Responsible (does the work) | **C** = Consulted | **I** = Informed

## By WBS Phase

| Work Item | M1 Lead | M2 Product | M3 Arch | M4 Delivery | M5 Quality | M6 Release |
|---|---|---|---|---|---|---|
| **1.0 Initiation** | | | | | | |
| Role assignment | A | I | I | I | I | I |
| Project charter | A/R | C | C | C | C | C |
| Cadence and governance setup | A/R | C | I | C | I | C |
| Business requirements | I | A/R | C | C | C | I |
| Functional requirements | I | A/R | C | C | C | I |
| Non-functional requirements | I | C | A/R | C | C | I |
| Risk and dependency register | A | C | C | C | C | C |
| Personas | I | A/R | C | I | C | I |
| Epics and stories (content) | I | A/R | C | C | C | I |
| Acceptance criteria standards | I | C | I | C | A/R | I |
| **2.0 Architecture and Design** | | | | | | |
| System/technical architecture | I | C | A/R | C | I | C |
| Data model and table design | I | C | A/R | C | C | I |
| Security architecture | I | C | A/R | C | C | I |
| Integration architecture | I | C | A/R | C | C | I |
| Deployment architecture | I | I | A | C | I | R |
| AI skill definitions | I | C | C | R | A | I |
| Seed data design | I | C | C | A/R | C | I |
| Architecture review | A | C | R | C | C | C |
| **3.0 Core Build** | | | | | | |
| Scoped app, tables, roles | I | I | C | A/R | C | I |
| Deviation lifecycle | I | C | C | A/R | C | I |
| CAPA lifecycle | I | C | C | A/R | C | I |
| EC lifecycle + volume gate | I | C | C | A/R | C | I |
| OOS lockbox | I | C | C | A/R | C | I |
| SoD business rules | I | I | C | R | A | I |
| E-signature modal + meaning | I | I | C | A/R | C | I |
| Post-signature freeze | I | I | C | R | A | I |
| Audit log + delete block | I | I | C | R | A | I |
| Blast-radius rule | I | C | C | A/R | C | I |
| **4.0 UI and Dashboards** | | | | | | |
| Workspace pages | I | C | C | A/R | C | I |
| Draft/skeptical/blast panels | I | C | C | A/R | C | I |
| Dashboards | I | C | I | A/R | C | I |
| **5.0 AI Skills** | | | | | | |
| Skill implementation | I | C | C | A/R | C | I |
| Guardrail wiring | I | I | C | R | A | I |
| AI Guardian config | I | I | C | R | A | I |
| Skill fallbacks | I | C | C | R | A | I |
| **6.0 Integrations** | | | | | | |
| CMMS/ERP/MCP implementation | I | I | C | A/R | C | I |
| Data boundary enforcement | I | I | A | R | C | I |
| **7.0 Quality** | | | | | | |
| Test execution | I | C | I | C | A/R | I |
| Negative/compliance tests | I | C | C | C | A/R | I |
| AI guardrail verification | I | C | I | C | A/R | I |
| Story acceptance sign-off | I | C | I | C | A/R | I |
| UAT | C | C | I | C | A/R | I |
| Traceability matrix | I | C | I | C | A/R | I |
| **8.0 Release and Demo** | | | | | | |
| Environment management | I | I | C | C | C | A/R |
| Release packaging | I | I | C | C | C | A/R |
| Go-live checklist | A | I | C | I | C | R |
| Seed data load | I | I | I | A/R | C | I |
| Demo script and narrative | C | A/R | I | C | C | I |
| Demo rehearsals | A | C | C | C | C | C |
| Final video/submission | A | C | C | C | C | C |
| Documentation audit | I | I | C | I | I | A/R |
| Retrospective | A/R | C | C | C | C | C |

## Decisions

| Decision Type | A | R | C | I |
|---|---|---|---|---|
| Scope change | M1 | M2 (proposes) | M3, M4 | All |
| Architectural decision | M3 | M3 | M1, M4 | All |
| Release go/no-go | M1 | M6 (evidence) | M5 | All |
| Story acceptance | M5 | M5 | M2, M4 | M1 |
| Risk acceptance | M1 | M1 | M3, M5 | All |
| Dependency fallback invocation | M1 | M4 | M3, M5 | All |

## Rules
1. One and only one A per row. If two members seem accountable, split the item.
2. The A for build items is never the A for acceptance of the same item (build/accept separation: M4 builds, M5 accepts; where M5 authors standards, M4 consults).
3. R can be delegated; A cannot.
4. Changing a row requires a Decision Log entry.
