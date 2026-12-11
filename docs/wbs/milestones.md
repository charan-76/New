# Milestone Structure

## Document Control
| Field | Value |
|---|---|
| Purpose | Define measurable project milestones with entry/exit criteria and owners. |
| Scope | Project timeline gates from initiation to closure. |
| Owner | Member-1 (Project Lead) |
| Status | Draft - Template (dates TBD once sprint calendar is set) |
| Last Updated | 2026-12-04 |

## References
- [Master WBS](/docs/wbs/master-wbs.md)
- [Sprint Structure](/docs/wbs/sprints.md)
- [Roadmap](/docs/project-management/roadmap.md)

## Milestone Register

| ID | Milestone | Definition of Done (Exit Criteria) | Owner | Target Date | Status |
|---|---|---|---|---|---|
| M0 | Project initiated | Charter approved; roles assigned; BMAD workspace live; cadence set | Member-1 | TBD | Not started |
| M1 | Requirements baselined | Business, functional, non-functional requirements reviewed and approved; personas complete; stories drafted for all epics | Member-2 | TBD | Not started |
| M2 | Architecture approved | All six architecture docs reviewed; table design build-ready; entitlement checklist verified on instance | Member-3 | TBD | Not started |
| M3 | Core platform built | All tables, roles, ACLs, deviation/CAPA/EC workflows, signature and audit controls implemented and smoke-tested | Member-4 | TBD | Not started |
| M4 | AI skills operational | All four skills running with provisional drafts, promotion gates, citations, skeptical flags, and fallbacks verified | Member-4 | TBD | Not started |
| M5 | Integrations live or mocked | CMMS/ERP/MCP integrations working or fallbacks documented and tested; data boundary rules enforced | Member-4 | TBD | Not started |
| M6 | Quality gate passed | All test cases executed; negative tests prove gates block; UAT done; traceability complete | Member-5 | TBD | Not started |
| M7 | Release ready | Go-live checklist complete; release package deployed to target environment; rollback plan tested | Member-6 | TBD | Not started |
| M8 | Demo and submission delivered | Seed data loaded; demo rehearsed to completion; video recorded; submission package complete | Member-1 (all) | TBD | Not started |
| M9 | Project closed | Retrospective done; documentation audit clean; knowledge captured | Member-1 | TBD | Not started |

## Entry Criteria per Milestone

| Milestone | Entry requires |
|---|---|
| M1 | M0 complete |
| M2 | M1 complete (or overlapping, architecture can start on draft requirements) |
| M3 | M2 table design approved |
| M4 | M3 core build complete (tables and workflows must exist) |
| M5 | M3 complete (integration endpoints defined in M2) |
| M6 | M3, M4, M5 complete (all features testable) |
| M7 | M6 passed |
| M8 | M6 passed; seed data design ready |
| M9 | M7 and M8 complete |

## Milestone Review Protocol
1. Owner presents exit criteria evidence to the team
2. Member-5 (or a non-owner member) verifies evidence
3. Member-1 records milestone pass/miss in the Decision Log with date
4. Missed milestones trigger scope or schedule decision within 2 working days
