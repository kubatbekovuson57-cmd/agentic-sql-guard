# SQL-Guard Agentic Hub (Open Agentic Web MVP 0.3)

An open-source (MIT), zero-backend **Federated Agentic Website** implementing the [Cognizant Open Agentic Web MVP 0.3 Specification](https://github.com/cognizant-ai-labs/agentic-web). It combines deterministic `EXPLAIN ANALYZE` diagnostics, B-Tree TCO modeling, destructive SQL blocking (`DELETE` without `WHERE`), Sentry `N+1` query optimization, and Human-in-the-Loop governance directly in the browser.

## Live Agentic Website & Schemas
- **URL:** `https://kubatbekovuson57-cmd.github.io/agentic-sql-guard/`
- **Agent Manifest:** `./agent-manifest.json`
- **Primary Performance Network:** `./sql_guard.network.json`
- **Federated Security Peer Network:** `./security_audit.network.json`
- **Federation Routing Links:** `./links.json`

## Federated Architecture & Key Capabilities
1. **Primary Node (`sql_guard_network`):**
   - **One-Click Incident Triage & Traffic Light (`SAFE` / `WARNING` / `CRITICAL`):** Instant detection of destructive `DELETE`/`UPDATE` queries without `WHERE`, hanging transactions (`pg_stat_activity`), and `Seq Scan` bottlenecks with Before/After latency visualization (`3,415 ms` ➔ `15 ms`).
   - **B-Tree TCO & Write Amplification Simulator:** Models B-Tree disk footprint (MB/GB across 8 KB pages with `fillfactor=90%`) and `INSERT`/`UPDATE` write overhead alongside non-blocking DDL (`CREATE INDEX CONCURRENTLY` / `WITH (ONLINE = ON)`).
2. **Federated Security & Incident Peers (`links.json`):**
   - **PII Compliance & Attestation Peer (`security_audit.network.json`):** Audits unmasked personal data exposure and seals tamper-evident **Web Crypto SHA-256 Audit Receipts**.
   - **Partner Sentry Incident Investigator (`sentry-dba-incident-agent`):** Links to [sentry-dba-incident-agent](https://github.com/kubatbekovuson57-cmd/sentry-dba-incident-agent) for distributed N+1 query storm resolution and zero-friction JSON compression (**-62% token usage**, 501 tokens, `SKILL.md` ready).
3. **Autonomous Ops & Mozilla Privacy-First Controls:**
   - **Human-in-the-Loop Confirmation Gate:** Locks production DDL patches and cancels the 15-second SRE auto-escalation countdown only after explicit operator review.
   - **Interactive Guided Tour & Self-Stopping Voice:** Built-in `Guided Tour (Auto-Demo)` for live presentations and concise browser-native Web Speech briefings with Telegram/Webhook escalation.
   - **Machine-Readable Contracts & Conformance:** Interactive `Agent Schema (JSON / llms.txt)` inspector, client-side BYOK (`localStorage`), and `22/22 PASS` on `conformance/check_site.mjs`.
