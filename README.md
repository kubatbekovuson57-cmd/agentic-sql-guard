# SQL-Guard Agentic Hub (Open Agentic Web MVP 0.3)

An open, zero-backend **2-Node Federated Agentic Website** implementing the [Cognizant Open Agentic Web MVP 0.3 Specification](https://github.com/cognizant-ai-labs/agentic-web). Built for Autonomous Operations (2027–2028), it enables browser agents and database engineers to discover, inspect, and invoke a multi-agent SQL performance, `EXPLAIN ANALYZE` diagnostics, B-Tree TCO modeling, PII security audit, and zero-downtime DDL migration pipeline directly in the browser.

## Live Agentic Website
- **URL:** `https://kubatbekovuson57-cmd.github.io/agentic-sql-guard/`
- **Agent Manifest:** `./agent-manifest.json`
- **Primary Performance Network:** `./sql_guard.network.json`
- **Federated Security Peer Network:** `./security_audit.network.json`
- **Federation Routing Links:** `./links.json`

## 2-Node Federated Architecture & Capabilities
1. **Primary Node (`sql_guard_network`):**
   - **`sql_guard_coordinator` (Front-Man):** Validates incoming SQL queries or `EXPLAIN (ANALYZE, BUFFERS)` execution plans and orchestrates downstream agents across federated nodes.
   - **`query_analyzer` + B-Tree TCO Simulator:** Parses execution metrics (`Seq Scan`, `Rows Removed by Filter`, `Buffers: shared read`), detects table-locking risks (`ACCESS EXCLUSIVE` / `SHARE`), and models **B-Tree disk footprint (MB/GB)** and **Write Amplification overhead**.
   - **`index_advisor`:** Generates **Pre-Flight Active Lock Checks** (`pg_stat_activity` / `sys.dm_exec_requests`), non-blocking DDL patches (`CREATE INDEX CONCURRENTLY` / `WITH (ONLINE = ON)`), and safe rollback scripts.
2. **Federated Security Peer (`sql_security_federated_node` via `links.json`):**
   - **`pii_compliance_guard` & `pii_scanner`:** Audits queries and schemas for unmasked personal data exposure (`email`, `phone`, `passport`, `inn`, `salary`).
   - **`audit_receipt_signer`:** Generates a tamper-evident **Web Crypto SHA-256 Audit Receipt** for machine-readable A2A verification.
3. **Mozilla Privacy-First Design & Autonomous Ops UX:**
   - **Zero-Backend & Client-Side BYOK:** API keys (Gemini / OpenAI) stay strictly inside the user's browser (`localStorage`), paired with a deterministic zero-key sandbox engine.
   - **Human-in-the-Loop Confirmation Gate:** Locks production DDL, pre-flight lock checks, and rollback scripts until explicitly approved by an operator.
   - **Principal DBA Co-Pilot & Voice Briefing:** Domain-grounded engineering Q&A (MVCC, HOT updates, `lock_timeout`) paired with browser-native Web Speech API audio briefings.
   - **Autonomous Operator Escalation:** Quiet-by-default M2M daemon mode that escalates `CRITICAL` incidents via Telegram Bot API / Webhook alerts.
   - **Stage 1 Conformance Verified:** Passes all 22 file and schema checks (`S1–R1`) in `conformance/check_site.mjs` with `data-agent-check` UI hooks.
