---
inclusion: auto
name: GxP BatchGuard Project
description: Use whenever working on the GxP BatchGuard application — writing Fluent metadata, server modules, business rules, tables, ACLs, or any x_gxp_* scope artifacts. Provides project context, GxP guardrails, coding conventions, and architectural constraints that apply to every file in this workspace.
---

## Project Identity

| Field | Value |
|---|---|
| Application name | GxP BatchGuard |
| Scope | `x_gxp_capa` |
| Scope ID | `456feba128824fb5b4ea2223fa4f694f` |
| SDK version | `@servicenow/sdk@4.14.4` |
| Glide typings | `@servicenow/glide@27.0.5` |
| TypeScript | `5.5.4` |
| Dev instance | `https://sya-nov-3729-0006.lab.service-now.com` |
| Auth alias | `dev` (OAuth) |

## Source Layout

```
src/
├── fluent/           ← *.now.ts files — Table(), BusinessRule(), Acl(), ClientScript(), etc.
│   └── generated/
│       └── keys.ts   ← ALWAYS commit this. Maps Now.ID[] to sys_ids on dev instance.
└── server/           ← Typed server-side modules imported by Fluent metadata.
    └── tsconfig.json
```

Every new metadata artifact goes in `src/fluent/` as a `*.now.ts` file.  
Every server-side function goes in `src/server/` as a plain `*.ts` module.

## Coding Conventions

### Fluent metadata (`src/fluent/*.now.ts`)
- Always use `Now.ID['<unique-key>']` for `$id` on every metadata definition.
- Choose key names that identify the artifact: `tbl_deviation`, `br_blast_radius`, `cs_oos_lockbox`, `acl_capa_read`.
- Run `npm run build` after any change that adds or removes a `Now.ID` key; commit the updated `keys.ts`.
- **Never delete** a `Table()`, `BusinessRule()`, or `Record()` definition without confirming upgrade-time deletion semantics with the user. Deletions may need to propagate via `Now.del` in `keys.ts` — the source file alone cannot reveal this.
- One artifact per file when practical. Group tightly related items (e.g. all ACLs for one table) only when they share imports.
- File naming: `<artifact-type>-<short-name>.now.ts` — e.g. `table-deviation.now.ts`, `br-blast-radius.now.ts`.

### Server modules (`src/server/*.ts`)
- Import Glide APIs exclusively from `@servicenow/glide`: `import { gs, type GlideRecord } from '@servicenow/glide'`.
- Keep functions typed end-to-end. Avoid `any`; use `GlideRecord`, `GlideElement`, and the generated table interfaces from `@types/servicenow/`.
- After adding a new table with `npm run types`, the generated `.d.ts` for that table appears under `@types/servicenow/`. Reference new field types only after running `types`.

### Verification before committing
```powershell
npm run typecheck     # tsc --noEmit on src/server/
npm run build:ci      # SDK build --frozenKeys (fails if keys.ts is stale)
```
Both must pass. Never commit a stale `keys.ts`.

## GxP Guardrails — Non-Negotiable Rules

1. **AI outputs are provisional only.** All AI/Now Assist draft content lands in `x_gxp_ai_draft` table. It must never be written directly to official GxP records (`x_gxp_deviation`, `x_gxp_capa`, etc.) without a human promotion step + e-signature.
2. **E-signatures are mandatory** for state transitions on `x_gxp_deviation` and `x_gxp_capa`. An `x_gxp_signature` record must be created and linked before any closure or approval transition.
3. **OOS Lockbox**: retest on `x_gxp_deviation` is blocked until the QC Supervisor completes a 4-item checklist and signs. The business rule `BLAST_RADIUS_CONFIRMATION_01` enforces this.
4. **Volume-Gated Effectiveness Check**: `x_gxp_effectiveness_check` closure is blocked until `ec_batches_observed >= ec_batch_count_threshold` AND `today >= effectiveness_check_due`. Business rule `VOLUME_GATED_EC_01` enforces this.
5. **Blast-Radius Discovery**: when a deviation is opened, the system auto-queries `x_gxp_batch` for batches using the same equipment since its last passing calibration, populates `affected_batches`, and locks the field after investigator confirmation.
6. **Skeptical 5-Why Gate**: the AI must flag "human error" root causes that lack supporting evidence. Business rule `SKEPTICAL_5WHY_GATE_01` holds the investigation until the flag is resolved.
7. **Audit log is append-only.** Every state transition, signature, and AI promotion writes a record to `x_gxp_audit_log`. No update or delete operations on `x_gxp_audit_log` are permitted.

## Custom Tables (9)

| Table | Purpose |
|---|---|
| `x_gxp_site` | Manufacturing site master |
| `x_gxp_equipment` | Equipment register with calibration fields |
| `x_gxp_batch` | Batch/lot production records |
| `x_gxp_deviation` | GxP deviation lifecycle (Draft → QA Review → Investigation → CAPA Pending → Closed) |
| `x_gxp_capa` | CAPA lifecycle (Draft → QA Approval → In Progress → Verification → EC Pending → Closed) |
| `x_gxp_effectiveness_check` | Volume-gated effectiveness checks linked to CAPAs |
| `x_gxp_signature` | E-signatures (immutable) for GxP state transitions |
| `x_gxp_ai_draft` | Provisional AI-generated content awaiting human promotion |
| `x_gxp_audit_log` | Append-only audit trail for all state changes and promotions |

## Roles (7)

`gxp_reporter`, `gxp_qa_reviewer`, `gxp_investigator`, `gxp_qa_manager`, `gxp_qa_director`, `gxp_admin`  
Plus 3 invisible actor roles: `gxp_validation_engineer`, `gxp_document_control`, `gxp_lms_coordinator`

## Full Specification

The complete data model, field definitions, workflow states, business rule logic, UI layout, seed data, and test cases are in `FINAL_BUILD_BLUEPRINT.md` at the workspace root. Read it before implementing any GxP artifact.
