# Sprint Structure

## Document Control
| Field | Value |
|---|---|
| Purpose | Define sprint cadence, goals, and per-sprint content mapped to the WBS. |
| Scope | All sprints from Sprint 1 to project end. |
| Owner | Member-4 (Delivery Steward) |
| Status | Draft - Template (dates TBD) |
| Last Updated | 2026-12-04 |

## References
- [Master WBS](/docs/wbs/master-wbs.md)
- [Backlog](/docs/project-management/backlog.md)
- [Sprint Plan (working document)](/docs/project-management/sprint-plan.md)

## Sprint Parameters

| Parameter | Value |
|---|---|
| Sprint length | 1 week (adjust to 2 weeks if calendar allows) |
| Ceremonies | Planning (day 1), standup (daily, 15 min), review + retro (last day) |
| Capacity check | Each member confirms availability at planning |
| Commitment rule | A story is committed only if: acceptance criteria agreed, build design known, owner named |
| Carry-over rule | Unfinished items return to backlog, re-groomed before next commit |

## Sprint Sequence (mapped to WBS)

### Sprint 0 - Initiation (WBS 1.0)
- Goal: Governance and requirements foundation in place
- Content: 1.1.x, 1.2.x, 1.3.x
- Exit: Milestones M0 and M1

### Sprint 1 - Architecture and Design (WBS 2.0)
- Goal: Build-ready design for all tables, workflows, and AI skills
- Content: 2.1.x, 2.2.x, 2.3.x, 2.4.x
- Exit: Milestone M2; table design signed off by Member-4

### Sprint 2 - Core Build (WBS 3.1, 3.2)
- Goal: All tables, roles, ACLs, and the three lifecycles running
- Content: 3.1.1-3.1.4, 3.2.1-3.2.5
- Exit: A deviation can move Draft to Closed via workflow with separation-of-duties enforced

### Sprint 3 - Signature, Audit, and UI (WBS 3.3, 4.1)
- Goal: Compliance controls working and workspace usable
- Content: 3.3.1-3.3.4, 4.1.1-4.1.5
- Exit: E-signature captured with meaning; post-sign freeze; audit diff viewable; blast radius computes

### Sprint 4 - Dashboards and AI Skills (WBS 4.2, 5.1)
- Goal: All four AI skills produce provisional drafts in the sandbox panel
- Content: 4.2.1-4.2.4, 5.1.1-5.1.4
- Exit: Milestone M4 (partially; guardrails follow in Sprint 5)

### Sprint 5 - Guardrails and Integrations (WBS 5.2, 6.1, 6.2)
- Goal: Promotion gates, citations, skeptical flag blocking, fallbacks, and integrations live
- Content: 5.2.1-5.2.5, 6.1.1-6.1.4, 6.2.1-6.2.2
- Exit: Milestones M4 and M5 complete

### Sprint 6 - Quality and UAT (WBS 7.1, 7.2)
- Goal: All test cases executed including negative and AI guardrail tests
- Content: 7.1.1-7.1.4, 7.2.1-7.2.2
- Exit: Milestone M6

### Sprint 7 - Release and Demo (WBS 8.1, 8.2, 7.3)
- Goal: Deployed, seeded, rehearsed
- Content: 8.1.1-8.1.3, 8.2.1-8.2.4, 7.3.1-7.3.2
- Exit: Milestones M7 and M8

### Sprint 8 (buffer) - Contingency
- Goal: Absorb overruns, final polish, closure
- Content: 8.3.x, any carried-over items
- Exit: Milestone M9

## Definition of Ready (story enters a sprint)
- Value statement present (Member-2)
- Acceptance criteria testable (Member-5)
- Affected tables/flows identified (Member-3/4)
- No unresolved dependency blocking it

## Definition of Done (story leaves a sprint)
- Built and deployed to sprint environment (Member-4)
- Acceptance criteria verified (Member-5)
- Compliance controls re-tested if touched (Member-5)
- Documentation updated by the owning member
- Demo evidence captured if story feeds the demo
