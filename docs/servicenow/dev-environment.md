# ServiceNow Development Environment & Knowledge Base

## Document Control
| Field | Value |
|---|---|
| Purpose | Lightweight developer knowledge base for ServiceNow Fluent/SDK configuration, conventions, instance setup, MCP options, and CI/CD. |
| Scope | Local development environment, `@servicenow/sdk` v4.14.4, TypeScript, GitHub Actions CI/CD, and agent tooling. |
| Status | Current |
| Last Updated | 2026-12-11 |
| References | [ServiceNow/sdk](https://github.com/ServiceNow/sdk), [FINAL_BUILD_BLUEPRINT.md](../../FINAL_BUILD_BLUEPRINT.md), [docs/README.md](../README.md) |

---

## 1. Architecture & Project Layout

This repository is configured as a **ServiceNow Fluent (TypeScript DSL)** scoped application (`GxP BatchGuard`, scope `x_gxp_capa`) while preserving all existing BMAD documentation and planning artifacts (`docs/`, `scripts/`, `FINAL_BUILD_BLUEPRINT.md`).

| Path | Purpose |
|---|---|
| `now.config.json` | ServiceNow SDK project manifest (`scope`, `scopeId`, `name`, `tsconfigPath`). |
| `package.json` | Project-pinned `@servicenow/sdk` (`4.14.4`), `@servicenow/glide` (`27.0.5`), `typescript` (`5.5.4`), and npm scripts. |
| `src/fluent/` | Declarative ServiceNow metadata in `*.now.ts` files (`Table`, `BusinessRule`, `ClientScript`, `Acl`, etc.). |
| `src/fluent/generated/keys.ts` | **Commit to Git.** Maps `Now.ID[...]` keys to ServiceNow `sys_id`s; verified in CI via `--frozenKeys`. |
| `src/server/` | Server-side TypeScript modules imported by Fluent metadata (`tsconfigPath` target). |
| `.agents/skills/now-sdk/` | Official `now-sdk` agent skill from `ServiceNow/sdk`. |
| `.github/workflows/servicenow-ci.yml` | GitHub Actions CI/CD pipeline (`typecheck`, `build --frozenKeys`, `pack`, and `dev` deploy). |

---

## 2. Coding Conventions

- **On-Demand Documentation Only**: Never bulk-download or vendor ServiceNow documentation. Query the version-pinned SDK docs on demand:
  - `npx @servicenow/sdk explain "<task> with a <mechanism>" --format=raw`
  - `npx @servicenow/sdk explain <topic-name> --format=raw`
- **Fluent Metadata (`src/fluent/*.now.ts`)**:
  - Use `Now.ID['<unique-key>']` for `$id` on all metadata definitions.
  - Never delete a `Table()`, `BusinessRule()`, or `Record()` definition without confirming upgrade-time deletion semantics (`Now.del` / `keys.ts`).
  - Run `npm run build` locally after adding/modifying `Now.ID` entries and commit the updated `src/fluent/generated/keys.ts`.
- **Server Modules (`src/server/*.ts`)**:
  - Import Glide APIs and types from `@servicenow/glide` (`import { gs, type GlideRecord } from '@servicenow/glide'`).
  - Keep server scripts modular, typed, and validated via `npm run typecheck`.
- **GxP Guardrails**:
  - AI/Now Assist outputs must only write to `x_gxp_ai_draft` and never directly to official GxP tables without human promotion and e-signature.

---

## 3. Instance Configuration & SDK Workflows

### Local Authentication
The active default OAuth credential alias is `dev` (`https://sya-nov-3729-0006.lab.service-now.com`).
- Verified working: `now-sdk query sys_app -q "active=true" -o json` and `npm run types` (`now-sdk dependencies`).
- Note: `sys_plugins` is API-ACL restricted (`403 Forbidden`) for the current OAuth user.

To add or switch to another Personal Developer Instance (PDI) or development instance:
```powershell
npx @servicenow/sdk auth --add https://<your-instance>.service-now.com --type oauth --alias dev
npx @servicenow/sdk auth --use dev
```

### Core SDK Commands
| Task | Command |
|---|---|
| Build locally (updates `keys.ts`) | `npm run build` (`npx @servicenow/sdk build`) |
| CI build check (fails if `keys.ts` is stale) | `npm run build:ci` (`npx @servicenow/sdk build --frozenKeys`) |
| Typecheck server TypeScript | `npm run typecheck` |
| Deploy to default dev instance | `npm run deploy` (`npx @servicenow/sdk install`) |
| Download app metadata from instance | `npm run download -- <dir>` (`npx @servicenow/sdk download <dir>`) |
| Download dependencies & `.d.ts` types | `npm run types` (`npx @servicenow/sdk dependencies`) |
| Convert XML records to Fluent | `npm run transform` (`npx @servicenow/sdk transform`) |
| Query live instance table metadata | `npx @servicenow/sdk query <table> -q '<encoded_query>' -o json` |

---

## 4. ServiceNow MCP Integration Assessment

Three options assessed. All are compatible with this project. Use the native CLI skill as the primary approach; enable the MCP server only when MCP-native tool calls are specifically needed.

1. **Native CLI + Official `now-sdk` Skill (Primary, Zero Extra Dependencies)**:
   - `@servicenow/sdk` (>= 4.8.0) natively provides `now-sdk query` and `now-sdk explain`, which the official `.agents/skills/now-sdk/SKILL.md` and `.kiro/steering/now-sdk.md` use directly for live instance inspection and version-accurate docs.
   - Works with current Node 20.19.4. No extra server or config needed.

2. **Community Fluent MCP Server (`@modesty/fluent-mcp`) — Optional**:
   - Wraps all SDK CLI commands as MCP tools: `sdk_info`, `build`, `deploy`, `query`, `explain`, `cicd_*`, `fluent_exec_script`, plus 76 ServiceNow metadata type specs.
   - Configured in `.kiro/settings/mcp.json` (`"disabled": true` by default). Set to `false` to activate.
   - **Requires Node ≥22.23.2.** Current system is Node 20 — upgrade via `fnm install 22` before enabling.
   - Auto-authenticates from the `SN_INSTANCE_URL`-matching SDK credential profile; no extra credential config in the MCP JSON.

3. **NowAIKit (`nowaikit`) — Optional, broader ITSM scope**:
   - 500+ tools across ITSM, CMDB, flow designer, scripting, ATF. Read-only by default.
   - Install: `npm install -g nowaikit`. Supports Node 20+.
   - Uses basic-auth (username/password). Not required for Fluent development.

4. **ServiceNow Platform MCP Server Console (`sn_mcp_server`)**:
   - Official instance-side plugin (Action Fabric) for exposing ServiceNow subflows, Scripted REST APIs, and table operations over MCP. Requires enterprise instance with `sn_mcp_server` plugin activated. Not available on lab instances.

---

## 5. CI/CD Pipeline (GitHub Actions)

Configured in [servicenow-ci.yml](../../.github/workflows/servicenow-ci.yml) per `ServiceNow/sdk` `sdlc-guide` Appendix B and `ci-integration`:
- **PR & `main` Validation (`build-and-validate`)**: Runs on Node `22` (`npm ci`, `npm run typecheck`, `npm run build:ci`, `npm run pack`) and uploads `target/` as a workflow artifact.
- **Dev Deployment (`deploy-dev`)**: Runs on push to `main` using the `dev` GitHub Environment. Set:
  - Environment Variable: `SN_SDK_INSTANCE_URL`
  - Environment Secrets: `SN_SDK_OAUTH_CLIENT_ID`, `SN_SDK_OAUTH_CLIENT_SECRET`
  - Uses `SN_SDK_NODE_ENV=SN_SDK_CI_INSTALL` and `SN_SDK_AUTH_TYPE=oauth` (no user passwords stored in CI).
- **Production Promotion**: Use `now-sdk cicd publish` / `now-sdk cicd install` via Application Repository and `now-sdk cicd testsuite run` for ATF gates rather than direct `now-sdk install`.

---

## 6. Key Implementation Decisions

| Decision | Choice | Rationale |
|---|---|---|
| SDK Version | `@servicenow/sdk@4.14.4` (pinned in `package.json`) | Latest official release; supports `explain` fuzzy search (`>=4.14.1`) and `query` (`>=4.8.0`). |
| Template | `typescript.basic` | Enables typed server modules (`@servicenow/glide`) and Fluent DSL (`src/fluent/*.now.ts`). |
| Scope | `x_gxp_capa` (`GxP BatchGuard`) | Fits ServiceNow's 18-character scope limit and matches GxP CAPA/Deviation domain. |
| Agent Skill | Official `ServiceNow/sdk` `now-sdk` skill in `.agents/skills/now-sdk/` | Discovered automatically by Antigravity; enforces `explain` and `keys.ts` safety rules. |
| Node.js in CI | Node `22` | Satisfies `cbor2`/`cookie` (`>=22`) and `posthog-node` engine constraints of SDK `4.14.4`. |

---

## 7. Git & Version Control Setup

Git is **not yet installed** on this machine. Install it before initialising the repository:

1. Download from [git-scm.com](https://git-scm.com/download/win) and run the Windows installer.
2. Open a **new** terminal, then initialise and commit:
   ```powershell
   git init
   git add -A
   git commit -m "chore: initial commit — SDK scaffold, TypeScript config, CI/CD pipeline, BMAD docs"
   ```
3. Create a GitHub repository and push:
   ```powershell
   git remote add origin https://github.com/<org>/gxp-batchguard.git
   git branch -M main
   git push -u origin main
   ```

**Branch strategy:**

| Branch | Purpose |
|---|---|
| `main` | Protected; push triggers `deploy-dev` CI job |
| `feature/<name>` | Per-table or per-feature; PR required to merge |
| `release/<version>` | Production promotion via `now-sdk cicd publish` |

**What to commit:** all source files. Never commit `.env`, `dist/`, `target/`, `node_modules/`, `.now/`, `*.tsbuildinfo`. These are all in `.gitignore` already.  
Always commit `src/fluent/generated/keys.ts` — it maps `Now.ID[]` entries to `sys_id`s and is verified in CI by `--frozenKeys`.

---

## 8. Node Version Management

The `.node-version` file at the project root pins Node `22`. This file is recognised by [fnm](https://github.com/Schniz/fnm) and [nvm](https://github.com/coreybutler/nvm-windows).

Current system: Node **20.19.4**. The SDK installs and runs `build`, `explain`, `typecheck`, and `query` on Node 20 (EBADENGINE warnings are non-fatal). Node 22 is required for `@modesty/fluent-mcp` and full engine compliance.

**To upgrade using fnm (recommended on Windows):**
```powershell
winget install Schniz.fnm
fnm install 22
fnm use 22       # or: fnm default 22
node --version   # should print v22.x.x
```
