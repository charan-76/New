# HNSNCG (GxP BatchGuard) — Agent Guidelines

- **ServiceNow SDK Skill**: Follow [.agents/skills/now-sdk/SKILL.md](.agents/skills/now-sdk/SKILL.md) whenever working with `now.config.json`, `src/fluent/*.now.ts`, `src/server/*.ts`, or ServiceNow instance queries.
- **On-Demand Docs**: Never cache or load bulk ServiceNow docs. Use `npx @servicenow/sdk explain "<task> with <mechanism>" --format=raw` and `npx @servicenow/sdk explain <topic> --format=raw`.
- **Knowledge Base**: See [docs/servicenow/dev-environment.md](docs/servicenow/dev-environment.md) for architecture, coding conventions, instance auth, MCP options, and CI/CD configuration, and [FINAL_BUILD_BLUEPRINT.md](FINAL_BUILD_BLUEPRINT.md) for the GxP BatchGuard specification.
- **Verification**: Run `npm run typecheck` and `npm run build:ci` (`now-sdk build --frozenKeys`) before committing Fluent or server changes, and commit `src/fluent/generated/keys.ts`.
