# SQL-Guard Agentic Hub (Open Agentic Web MVP 0.3)

An open, zero-backend **Agentic Website** implementing the [Cognizant Open Agentic Web MVP 0.3 Specification](https://github.com). It enables autonomous AI agents and database engineers to discover, inspect, and invoke a multi-agent SQL performance and zero-downtime DDL migration pipeline directly in the browser.

## Live Agentic Website
- **URL:** `https://kubatbekovuson57-cmd.github.io/agentic-sql-guard/`
- **Agent Manifest:** `./agent-manifest.json`
- **Agent Network Graph:** `./sql_guard.network.json`
- **Network Links:** `./links.json`

## Architecture & Multi-Agent Graph
1. **`sql_guard_coordinator` (Front-Man):** Validates incoming SQL payloads, target engine (`PostgreSQL` / `MSSQL`), and row volume, orchestrating downstream diagnostic agents.
2. **`query_analyzer`:** Audits execution plan risks, full table scans (`Seq Scan`), leading wildcard searches, and `ACCESS EXCLUSIVE` table locks.
3. **`index_advisor`:** Generates non-blocking production DDL patches (`CREATE INDEX CONCURRENTLY` / `WITH (ONLINE = ON)`) and safe rollback statements.

## Key Compliance Features (MVP 0.3)
- **Zero-Backend Static Hosting:** Deployed via GitHub Pages with native CORS support for external agent discovery.
- **Pluggable Inference (BYOK):** Supports client-side Bring Your Own Key (stored strictly in `localStorage`) alongside a deterministic Sandbox Mode for instant zero-config testing.
- **Reusable Open Template:** Fork this repository, update `agent-manifest.json` and `*.network.json`, and deploy any domain-specific agentic node in minutes.

