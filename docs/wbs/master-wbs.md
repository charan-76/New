# Master Work Breakdown Structure (WBS)

## Document Control
| Field | Value |
|---|---|
| Purpose | Decompose the entire project into phases, workstreams, and work packages. |
| Scope | All work from project start to go-live and handover. |
| Owner | Member-1 (Project Lead) |
| Status | Draft - Template (structure fixed, estimates TBD) |
| Last Updated | 2026-12-04 |
| Review Cadence | Each sprint boundary |

## References
- [Sprint Structure](/docs/wbs/sprints.md)
- [Milestone Structure](/docs/wbs/milestones.md)
- [Dependency Matrix](/docs/wbs/dependency-matrix.md)
- [Team Structure](/docs/team/team-structure.md)

## WBS Numbering Convention
`X.Y.Z` = Phase.Workstream.WorkPackage. Work packages map 1:1 to backlog items when they are build work.

## WBS 1.0 - Project Initiation
- 1.1 Governance setup
  - 1.1.1 Assign members to roles (Member-1)
  - 1.1.2 Approve project charter (all)
  - 1.1.3 Configure BMAD workspace and cadences (Member-1)
- 1.2 Requirements foundation
  - 1.2.1 Business requirements capture (Member-2)
  - 1.2.2 Functional requirements capture (Member-2)
  - 1.2.3 Non-functional requirements capture (Member-3)
  - 1.2.4 Assumptions, risks, dependencies register (Member-1)
- 1.3 Personas and stories
  - 1.3.1 User personas (Member-2)
  - 1.3.2 Epic and story backlog (Member-2, refined by Member-4)
  - 1.3.3 Acceptance criteria standards (Member-5)

## WBS 2.0 - Architecture and Design
- 2.1 Platform architecture
  - 2.1.1 System architecture (Member-3)
  - 2.1.2 Technical architecture (Member-3)
  - 2.1.3 Integration architecture (Member-3)
  - 2.1.4 Security architecture (roles, ACLs, e-signature, audit) (Member-3)
  - 2.1.5 Deployment architecture (Member-3 + Member-6)
- 2.2 Data design
  - 2.2.1 Data model: all tables and relationships (Member-3)
  - 2.2.2 Table design: field-level build spec (Member-3)
  - 2.2.3 Seed data design (Member-4)
- 2.3 ServiceNow design
  - 2.3.1 Application and workspace design (Member-3 + Member-4)
  - 2.3.2 Business rule design (Member-4)
  - 2.3.3 Flow / playbook design (Member-4)
  - 2.3.4 UI builder page design (Member-4)
  - 2.3.5 Catalog design (if used) (Member-4)
- 2.4 AI design
  - 2.4.1 Agent skill definitions and prompts (Member-5 guardrails, Member-4 build)
  - 2.4.2 AI provenance and promotion gate design (Member-3)
  - 2.4.3 AI Search configuration design (Member-4)
- 2.5 Design gates
  - 2.5.1 Architecture review (all members) 
  - 2.5.2 Entitlement / plugin verification on instance (Member-3)

## WBS 3.0 - Core Build (ServiceNow native)
- 3.1 Foundation
  - 3.1.1 Scoped application creation (Member-4)
  - 3.1.2 All custom tables with audit=true (Member-4)
  - 3.1.3 Roles and ACLs (Member-4, reviewed by Member-3)
  - 3.1.4 Auto-numbering and choice lists (Member-4)
- 3.2 Workflows
  - 3.2.1 Deviation lifecycle (Member-4)
  - 3.2.2 CAPA lifecycle (Member-4)
  - 3.2.3 Effectiveness check lifecycle incl. volume gate (Member-4)
  - 3.2.4 Phase-1 OOS lockbox (Member-4)
  - 3.2.5 Separation-of-duties business rules (Member-4, tested by Member-5)
  - 3.2.6 Due-date lock and extension flow (Member-4)
  - 3.2.7 Invisible-actor pre-flight routing (Member-4)
  - 3.2.8 Overdue notification scheduled flows (Member-4)
- 3.3 Signature and audit
  - 3.3.1 E-signature modals with signature meaning (Member-4)
  - 3.3.2 Post-signature record freeze (Member-4)
  - 3.3.3 Custom audit log and delete-blocking (Member-4)
  - 3.3.4 Blast-radius computation rule (Member-4)

## WBS 4.0 - UI and Dashboards
- 4.1 Workspace pages
  - 4.1.1 Deviation record page with AI draft panel (Member-4)
  - 4.1.2 Skeptical flag section component (Member-4)
  - 4.1.3 Blast-radius discovery panel (Member-4)
  - 4.1.4 CAPA record page (Member-4)
  - 4.1.5 Audit diff viewer (Member-4)
- 4.2 Dashboards
  - 4.2.1 Open deviations by severity (Member-4)
  - 4.2.2 Overdue CAPAs (Member-4)
  - 4.2.3 Repeat root causes (Member-4)
  - 4.2.4 Effectiveness rate and completion time (Member-4)

## WBS 5.0 - AI Skills
- 5.1 Skill build
  - 5.1.1 Investigation summary skill (Member-4)
  - 5.1.2 Skeptical 5-Why skill (Member-4)
  - 5.1.3 Similar deviation search (AI Search) (Member-4)
  - 5.1.4 Knowledge article generation (Member-4)
- 5.2 Guardrails
  - 5.2.1 Provisional draft panel wiring (no direct writes) (Member-4, verified by Member-5)
  - 5.2.2 Citation and provenance capture (Member-4)
  - 5.2.3 Skeptical flag blocking modal (Member-4)
  - 5.2.4 AI Guardian configuration (Member-4, verified by Member-5)
  - 5.2.5 Manual fallbacks for each skill (Member-4, tested by Member-5)

## WBS 6.0 - Integrations
- 6.1 External services
  - 6.1.1 CMMS calibration API + mock (Member-4)
  - 6.1.2 ERP batch genealogy (Zero Copy or mock) (Member-4)
  - 6.1.3 MCP client configuration and RAG service (Member-4)
  - 6.1.4 Citation verifier integration at promotion (Member-4)
- 6.2 Boundary controls
  - 6.2.1 Data boundary rules (what never leaves) (Member-3, enforced by Member-4)
  - 6.2.2 Fallback paths per integration (Member-4, tested by Member-5)
  - 6.2.3 Optional tamper-evident digest export (Member-6, stretch)

## WBS 7.0 - Quality and Validation
- 7.1 Test execution
  - 7.1.1 Test case execution per sprint (Member-5)
  - 7.1.2 Negative / compliance tests (Member-5)
  - 7.1.3 AI guardrail verification (Member-5)
  - 7.1.4 Defect triage and retest (Member-5 + Member-4)
- 7.2 Acceptance
  - 7.2.1 Story-level acceptance sign-offs (Member-5)
  - 7.2.2 UAT execution (Member-5, personas by Member-2)
  - 7.2.3 Regression suite (Member-5)
- 7.3 Validation evidence
  - 7.3.1 Traceability matrix complete (Member-5)
  - 7.3.2 Evidence capture for demo gates (Member-5)

## WBS 8.0 - Release and Demo
- 8.1 Release
  - 8.1.1 Environment strategy execution (Member-6)
  - 8.1.2 Release packages via ServiceNow SDK (Member-6)
  - 8.1.3 Go-live checklist (Member-6)
- 8.2 Demo
  - 8.2.1 Seed data load and validation (Member-4, checked by Member-5)
  - 8.2.2 Demo script (Member-2 narrative, Member-4 build, Member-5 evidence)
  - 8.2.3 Rehearsals and fix cycle (all)
  - 8.2.4 Final video / submission (all)
- 8.3 Handover
  - 8.3.1 Documentation completeness audit (Member-6)
  - 8.3.2 Retrospective and closure (Member-1)
