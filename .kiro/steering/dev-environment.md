---
inclusion: manual
name: Dev Environment
description: Instance configuration, SDK commands, Node version requirements, MCP options, CI/CD pipeline, and Git setup for GxP BatchGuard. Load this when configuring the development environment, troubleshooting authentication, or setting up CI/CD.
---

## Instance & SDK

| Item | Value |
|---|---|
| Instance URL | `https://sya-nov-3729-0006.lab.service-now.com` |
| Auth alias | `dev` (OAuth) |
| SDK | `@servicenow/sdk@4.14.4` (Node ≥22 required) |
| Installed Node | v20.19.4 (EBADENGINE warnings on install — harmless, 395 packages install correctly) |
| Node 22 needed for | `fluent-mcp`, `fluent-mcp exec`, full SDK engine compliance |

**To install OAuth credentials locally (run once):**
```powershell
npx @servicenow/sdk auth --add https://sya-nov-3729-0006.lab.service-now.com --type oauth --alias dev
npx @servicenow/sdk auth --use dev
```
Credentials are stored encrypted in `~/.now-sdk/credentials.enc`.

**To verify auth:**
```powershell
npx @servicenow/sdk auth --list
npx @servicenow/sdk query sys_app -q "scope=x_gxp_capa" -o json
```

## SDK Commands

| Task | Command |
|---|---|
| Build (updates keys.ts) | `npm run build` |
| CI build (fails if keys.ts stale) | `npm run build:ci` |
| Typecheck server TypeScript | `npm run typecheck` |
| Deploy to dev instance | `npm run deploy` |
| Download app metadata | `npm run download -- <dir>` |
| Download deps + .d.ts types | `npm run types` |
| Convert XML to Fluent | `npm run transform` |
| Package installable artifact | `npm run pack` |
| Clean build output | `npm run clean` |
| Query live instance | `npx @servicenow/sdk query <table> -q '<query>' -o json` |
| Read SDK docs on demand | `npx @servicenow/sdk explain "<task> with <mechanism>" --format=raw` |

## MCP Integration Options

Three options are available, in order of recommendation:

### 1. Native SDK CLI (Primary — zero extra deps)
The official `now-sdk` skill in `.agents/skills/now-sdk/SKILL.md` and `.kiro/steering/now-sdk.md` uses `npx @servicenow/sdk explain` and `npx @servicenow/sdk query` directly. No additional MCP server needed. Works with current Node 20.

### 2. Fluent MCP Server (`@modesty/fluent-mcp`) — Optional
Wraps all SDK CLI commands as MCP tools: `sdk_info`, `build`, `deploy`, `query`, `explain`, `cicd_*`, `fluent_exec_script`.

**Requirements:** Node ≥22.23.2.  
**Configured in:** `.kiro/settings/mcp.json` (set `"disabled": false` to enable).  
**Activate when:** You need MCP-native tool calls for SDK operations from within Kiro or another MCP client.

To enable:
1. Install Node 22+ (via [fnm](https://github.com/Schniz/fnm) or [nvm-windows](https://github.com/coreybutler/nvm-windows)).
2. Set `"disabled": false` in `.kiro/settings/mcp.json`.
3. The server auto-authenticates from the `SN_INSTANCE_URL`-matching SDK credential profile.

### 3. NowAIKit (`nowaikit`) — Optional, broader ITSM operations
500+ tools covering ITSM, CMDB, flow designer, scripting, ATF. Read-only by default. Requires basic-auth username/password (not OAuth). Install with `npm install -g nowaikit`. Not required for Fluent development.

## CI/CD Pipeline (GitHub Actions)

**File:** `.github/workflows/servicenow-ci.yml`  
**Triggers:** PRs to `main`, push to `main`, manual dispatch.

| Job | Trigger | Steps |
|---|---|---|
| `build-and-validate` | PR + push to main | `npm ci` → `typecheck` → `build:ci` → `pack` → upload `target/` |
| `deploy-dev` | Push to `main` only | Build + `npm run deploy` via OAuth |

**GitHub `dev` Environment secrets required:**
- `SN_SDK_OAUTH_CLIENT_ID`
- `SN_SDK_OAUTH_CLIENT_SECRET`
- Variable `SN_SDK_INSTANCE_URL` = `https://sya-nov-3729-0006.lab.service-now.com`

Deployment skips gracefully if `SN_SDK_INSTANCE_URL` is unset.

## Git Setup

**Git is not installed** on this machine. Install before using version control:
- Download from [git-scm.com](https://git-scm.com/download/win) (the standard Windows installer).
- After install, open a new terminal and run:
  ```powershell
  git init
  git add -A
  git commit -m "chore: initial commit — SDK scaffold, TypeScript config, CI/CD pipeline, BMAD docs"
  ```
- Push to GitHub to activate the Actions CI/CD pipeline.

**`.gitignore`** already excludes: `.now/`, `dist/`, `node_modules/`, `target/`, `*.tsbuildinfo`, `.env`, `.env.*` (but not `.env.example`).

**Branch strategy (recommended):**
- `main` — protected; triggers automated deployment to dev
- `feature/*` — per-table or per-feature branches; PR required
- `release/*` — for production promotion via `cicd publish`

## Node Version Note

The SDK's transitive dependencies (`cbor2`, `cookie`, `posthog-node`) require Node ≥22. The current system has Node 20.19.4. This causes EBADENGINE warnings during `npm install` but does **not** prevent the SDK from running for `build`, `explain`, `typecheck`, or `download`. The only feature that **requires** Node 22 to function is `@modesty/fluent-mcp` (MCP server option 2). To upgrade Node without affecting other projects, use [fnm](https://github.com/Schniz/fnm):
```powershell
winget install Schniz.fnm
fnm install 22
fnm use 22
```
