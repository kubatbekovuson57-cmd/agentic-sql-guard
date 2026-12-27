# SQL-Guard Agentic Hub (Open Agentic Web MVP 0.3)

An open, zero-backend **2-Node Federated Agentic Website** implementing the [Cognizant Open Agentic Web MVP 0.3 Specification](https://github.com/cognizant-ai-labs/agentic-web). It enables autonomous AI agents and database engineers to discover, inspect, and invoke a multi-agent SQL performance, `EXPLAIN ANALYZE` diagnostics, PII security audit, and zero-downtime DDL migration pipeline directly in the browser.

## Live Agentic Website
- **URL:** `https://kubatbekovuson57-cmd.github.io/agentic-sql-guard/`
- **Agent Manifest:** `./agent-manifest.json`
- **Primary Performance Network:** `./sql_guard.network.json`
- **Federated Security Peer Network:** `./security_audit.network.json`
- **Federation Routing Links:** `./links.json`

## 2-Node Federated Architecture
1. **Primary Node (`sql_guard_network`):**
   - **`sql_guard_coordinator` (Front-Man):** Validates incoming SQL queries or `EXPLAIN (ANALYZE, BUFFERS)` execution plans, orchestrating downstream agents across federated nodes.
   - **`query_analyzer`:** Parses PostgreSQL/MSSQL execution metrics (`Seq Scan`, `Rows Removed by Filter`, `Buffers: shared read`) and detects table-locking risks (`ACCESS EXCLUSIVE` / `SHARE` locks).
   - **`index_advisor`:** Synthesizes non-blocking DDL patches (`CREATE INDEX CONCURRENTLY` / `WITH (ONLINE = ON)`) and safe rollback scripts.
2. **Federated Security Peer (`sql_security_federated_node` via `links.json`):**
   - **`pii_compliance_guard` & `pii_scanner`:** Audits queries and schemas for unmasked personal data exposure (`email`, `phone`, `passport`, `inn`, `salary`).
   - **`audit_receipt_signer`:** Generates a tamper-evident **Web Crypto SHA-256 Audit Receipt** for machine-readable A2A verification.

## Safety, Privacy & Compliance (MVP 0.3)
- **Stage 1 Conformance Verified:** Passes all 22 file and schema checks (`S1–R1`) in the official `conformance/check_site.mjs` validator, including `networks`, `peer_policy`, `actions.agentTools`, and `data-agent-check` UI hooks.
- **Human-in-the-Loop Confirmation Gate:** Locks destructive or production-impacting DDL and rollback scripts until explicitly reviewed and confirmed by a human operator.
- **Zero-Backend Static Hosting & Live Pipeline Visualization:** Deployed on GitHub Pages with native CORS, Schema.org JSON-LD metadata, and a real-time 5-stage routing visualizer.
- **Pluggable Inference (BYOK + Deterministic Sandbox):** Supports client-side Bring Your Own Key for Gemini and OpenAI (stored strictly in `localStorage`) alongside a zero-key Cost-Based & `EXPLAIN ANALYZE` engine.
