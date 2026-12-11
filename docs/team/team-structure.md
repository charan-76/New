# Team Structure - Responsibility-Based Model

## Document Control
| Field | Value |
|---|---|
| Purpose | Define a 6-member role-based responsibility model for the HNSNCG ServiceNow project. |
| Scope | All project workstreams: product, architecture, build, quality, release, governance. |
| Owner | Member-1 (Project Lead) |
| Status | Draft - Template (awaiting member name assignment) |
| Last Updated | 2026-12-04 |
| Review Cadence | At each sprint boundary |

## References
- [Project Charter](/docs/01-project-charter.md)
- [RACI Matrix](/docs/wbs/raci-matrix.md)
- [Dependency Matrix](/docs/wbs/dependency-matrix.md)

## Assignment Principles

1. **Responsibility-based only.** Each member is assigned a *role* defined by what it must deliver and answer for, not by assumed expertise. Any member can hold any role.
2. **One accountable owner per workstream.** Every deliverable has exactly one owner; others contribute as reviewers or supporters.
3. **Separation of duties.** The member who builds a work item is not the member who accepts it (mirrors the GxP principle the product itself enforces).
4. **Rotation is allowed, ownership transfer must be logged** in the Decision Log.
5. Members are referred to as Member-1..Member-6 until names are assigned by the Project Lead.

## Role Overview

| Role Slot | Role Name | Primary Workstream |
|---|---|---|
| Member-1 | Project Lead | Governance, scope, schedule, risk |
| Member-2 | Product Steward | Requirements, personas, product decisions input |
| Member-3 | Architecture Steward | System, data, security architecture |
| Member-4 | Delivery Steward | Build execution and backlog management |
| Member-5 | Quality Steward | Test strategy, acceptance, AI guardrail verification |
| Member-6 | Release & Documentation Steward | Environments, releases, documentation upkeep |

---

## Member-1 - Project Lead

**Primary responsibilities**
- Own the Project Charter, scope boundaries, and success criteria
- Run sprint planning, review, retrospective, and standups (or delegate facilitation, not accountability)
- Maintain the risk register and decision log
- Manage stakeholder communication and escalation
- Break ties on scope and priority conflicts

**Secondary responsibilities**
- Support requirement triage with Member-2
- Co-review architecture decisions that affect scope or timeline
- Track milestone progress against the roadmap

**Deliverables**
- Project Charter (approved and current)
- Meeting notes archive (or delegated, still accountable)
- Risk register updates each sprint
- Decision log entries
- Sprint review outcomes

**Dependencies**
- Needs prioritized backlog from Member-4 (to plan sprints)
- Needs architecture feasibility input from Member-3 (to commit scope)
- Needs capacity confirmation from all members each sprint

**Review responsibilities**
- Reviews sprint goals before commitment
- Reviews any change to milestone dates
- Reviews risk mitigations that require budget or scope change

**Documentation ownership**
- `/docs/01-project-charter.md`, `/docs/06-assumptions-risks-dependencies.md`, `/docs/project-management/roadmap.md`, `/docs/project-management/decision-log.md`, `/docs/project-management/meeting-notes.md`

---

## Member-2 - Product Steward

**Primary responsibilities**
- Own business requirements and functional requirements documents
- Define and maintain user personas and their journeys
- Draft user stories with value statements (with Member-4 refining to build-ready)
- Own the product brief and its differentiation narrative
- Provide the "what and why" for every backlog item

**Secondary responsibilities**
- Support Member-5 in writing acceptance criteria content (the *business* pass/fail conditions)
- Review UI designs against persona needs
- Own demo narrative alignment with the product story

**Deliverables**
- Business requirements document
- Functional requirements document (maintained)
- User personas (all defined and validated)
- User stories backlog content (epics 1-8 initial drafts)
- Product brief

**Dependencies**
- Needs architecture constraints from Member-3 (what the platform can/cannot do)
- Needs test evidence from Member-5 (to confirm requirements are met)
- Needs build status from Member-4 (to keep requirements realistic)

**Review responsibilities**
- Reviews every user story before it enters a sprint (Definition of Ready check on the "why")
- Reviews knowledge article / user-facing text for accuracy of business claims
- Reviews requirement changes proposed by any member

**Documentation ownership**
- `/docs/02-product-brief.md`, `/docs/03-business-requirements.md`, `/docs/04-functional-requirements.md`, `/docs/07-user-personas.md`, `/docs/08-user-stories.md` (content, shared with Member-4 for structure)

---

## Member-3 - Architecture Steward

**Primary responsibilities**
- Own the system, technical, data, security, and deployment architecture documents
- Design the ServiceNow data model (all tables, fields, indexes, relationships)
- Define the integration architecture including MCP usage and validation boundaries
- Make and record all architectural decisions (with Member-1 for scope-affecting ones)
- Set the compliance architecture: e-signature, audit trail, separation of duties, record freeze

**Secondary responsibilities**
- Review business rules and flow designs from Member-4 for architectural fit
- Support Member-6 on environment and deployment architecture
- Verify entitlement and plugin assumptions (record findings in risk register)

**Deliverables**
- System / technical / integration / security architecture documents
- Data model (field-level, build-ready)
- ServiceNow table design and application design documents
- Architectural decision records in the decision log
- Entitlement verification checklist results

**Dependencies**
- Needs functional requirements from Member-2 (what must be supported)
- Needs build feedback from Member-4 (what is practical on the instance)
- Needs environment facts from Member-6 (instance, entitlements)

**Review responsibilities**
- Reviews all table changes, new integrations, and any direct-write path for AI components
- Reviews security-relevant configuration (ACLs, roles) before release
- Reviews fallback designs for every external dependency

**Documentation ownership**
- `/docs/05-non-functional-requirements.md`, `/docs/architecture/*` (all six), `/docs/servicenow/application-design.md`, `/docs/servicenow/table-design.md`

---

## Member-4 - Delivery Steward

**Primary responsibilities**
- Own the backlog (structure, prioritization input, status hygiene) and sprint plan
- Own build execution: business rules, flow designer flows, UI builder pages, integrations implementation
- Break stories into build tasks and sequence them
- Coordinate day-to-day build activity and unblock members
- Own MCP integration implementation and ServiceNow SDK usage

**Secondary responsibilities**
- Refine user stories from Member-2 into build-ready items
- Support Member-3 by documenting implemented flows in architecture docs
- Provide demo build support (data setup, scripted walkthroughs)

**Deliverables**
- Backlog (living, current)
- Sprint plans with committed items
- Implemented business rules, flows, UI pages, integrations (per sprint)
- Catalog and UI builder design documents (as-built)
- Flow designer and integration implementation documents

**Dependencies**
- Needs requirements and acceptance criteria before build (Member-2, Member-5)
- Needs approved table design before workflow build (Member-3)
- Needs test feedback from Member-5 (defect resolution)
- Needs environment access from Member-6

**Review responsibilities**
- Reviews each other member's build contributions for merge/sequence conflicts
- Reviews proposed scope additions for build impact before they enter the sprint
- Reviews seed data generation scripts for realism

**Documentation ownership**
- `/docs/servicenow/business-rules.md`, `/docs/servicenow/flow-designer.md`, `/docs/servicenow/catalog-design.md`, `/docs/servicenow/ui-builder-design.md`, `/docs/servicenow/integrations.md`, `/docs/servicenow/mcp-usage.md`, `/docs/project-management/backlog.md`, `/docs/project-management/sprint-plan.md`

---

## Member-5 - Quality Steward

**Primary responsibilities**
- Own test strategy, test cases, UAT plan, and regression plan
- Define acceptance criteria standards and verify every story against them
- Verify compliance controls: audit trail, e-signature, record freeze, separation of duties (must have negative tests proving they block)
- Verify AI guardrails: human promotion gate, citation requirement, skeptical flag behavior, fallbacks
- Run defect triage with Member-4

**Secondary responsibilities**
- Review requirements for testability (with Member-2)
- Own the ServiceNow agent skills document (AI skill verification is a quality function)
- Capture demo evidence (screenshots, logs) for every verified gate

**Deliverables**
- Test strategy
- Test case register with execution results
- UAT plan and results
- Regression plan
- Acceptance criteria document (standards and per-epic criteria)
- AI guardrail verification report
- Defect list with status

**Dependencies**
- Needs completed builds from Member-4 (to test)
- Needs acceptance criteria agreed with Member-2 before testing
- Needs environment and seed data from Member-6 / Member-4 (to execute tests)

**Review responsibilities**
- Reviews every story's acceptance criteria before the story leaves the sprint
- Signs off Definition of Done for each story (the independent acceptance role)
- Reviews any change to a compliance control (re-test required)

**Documentation ownership**
- `/docs/09-acceptance-criteria.md`, `/docs/testing/*` (all four), `/docs/servicenow/agent-skills.md` (guardrail verification sections)

---

## Member-6 - Release & Documentation Steward

**Primary responsibilities**
- Own environments (instance inventory, access, data policy per environment)
- Own the release plan and go-live checklist; execute deployments via ServiceNow SDK
- Own documentation upkeep: ensure all owned documents follow the template, are current, and reviewed on cadence
- Run go-live readiness gates and record sign-off

**Secondary responsibilities**
- Support Member-4 with build environment configuration
- Support Member-1 with meeting logistics and notes capture
- Maintain this team structure document's review cadence

**Deliverables**
- Environment strategy document (current)
- Release plan and executed releases (with notes)
- Go-live checklist completed and signed
- Documentation audit each sprint (currency and completeness report)
- Deployment architecture (with Member-3)

**Dependencies**
- Needs test sign-off from Member-5 (to release)
- Needs build artifacts from Member-4 (to deploy)
- Needs architecture decisions from Member-3 (to configure environments)

**Review responsibilities**
- Reviews all deployment steps and rollback plans before execution
- Reviews documentation quality across the team (flags stale or placeholder documents)
- Reviews environment configuration changes

**Documentation ownership**
- `/docs/deployment/*` (all three), `/docs/architecture/deployment-architecture.md` (with Member-3), documentation audit reports

---

## Documentation Ownership Summary

| Document Area | Owner |
|---|---|
| Charter, risks, roadmap, decision log, meeting notes | Member-1 |
| Product brief, requirements, personas, stories (content) | Member-2 |
| Non-functional requirements, all architecture docs, table design | Member-3 |
| ServiceNow build docs (rules, flows, UI, integrations, MCP), backlog, sprint plan | Member-4 |
| Acceptance criteria, all testing docs, agent skills verification | Member-5 |
| All deployment docs, documentation upkeep | Member-6 |

## Cross-Member Review Pairs (separation of duties at team level)

| Work Item | Built / Authored By | Accepted By |
|---|---|---|
| User story content | Member-2 | Member-5 (testability) + Member-4 (buildability) |
| Table / schema change | Member-3 | Member-4 (build) + Member-5 (audit flags) |
| Business rule / flow | Member-4 | Member-5 (test) + Member-3 (architecture fit) |
| Requirements change | Member-2 | Member-1 (scope) + Member-3 (feasibility) |
| Release package | Member-6 | Member-5 (quality gate) + Member-1 (go/no-go) |
| AI skill configuration | Member-4 (build) | Member-5 (guardrail verification) + Member-2 (output accuracy) |
