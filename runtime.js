/**
 * Open Agentic Web MVP 0.3 Browser Runtime
 * Supports: Manifest Discovery, Neuro SAN Network Graph Loading, Sandbox & BYOK (Gemini / OpenAI)
 */
class AgenticSQLRuntime {
  constructor() {
    this.manifest = null;
    this.network = null;
    this.links = null;
  }

  async init() {
    const [manifestRes, networkRes, linksRes] = await Promise.all([
      fetch('./agent-manifest.json'),
      fetch('./sql_guard.network.json'),
      fetch('./links.json')
    ]);
    this.manifest = await manifestRes.json();
    this.network = await networkRes.json();
    this.links = await linksRes.json();
    return { manifest: this.manifest, network: this.network, links: this.links };
  }

  async executeTask({ sql_query, engine = 'PostgreSQL', table_rows = 5000000, apiKey = '', provider = 'gemini' }) {
    const trace = [];
    const start = performance.now();

    trace.push(`[DISCOVERY] Loaded manifest "${this.manifest.name}" (v${this.manifest.version})`);
    trace.push(`[ROUTER] Invoking front_man agent: ${this.manifest.front_man}`);
    trace.push(`[DELEGATE] ${this.manifest.front_man} -> query_analyzer (Engine: ${engine}, Rows: ${table_rows.toLocaleString()})`);

    if (!apiKey || apiKey.trim() === '') {
      trace.push(`[MODE] Running in Deterministic Sandbox Mode (No BYOK key provided)`);
      const result = this.runSandboxAudit(sql_query, engine, table_rows);
      trace.push(`[DELEGATE] query_analyzer -> index_advisor (Generating non-blocking DDL)`);
      trace.push(`[COMPLETE] Finished in ${Math.round(performance.now() - start)} ms`);
      return { trace, result };
    }

    trace.push(`[MODE] Running Live BYOK Inference (${provider.toUpperCase()})`);
    const result = await this.runLiveBYOK(sql_query, engine, table_rows, apiKey.trim(), provider);
    trace.push(`[DELEGATE] query_analyzer -> index_advisor (Synthesizing safe DDL patch)`);
    trace.push(`[COMPLETE] Finished in ${Math.round(performance.now() - start)} ms`);
    return { trace, result };
  }

  runSandboxAudit(sql, engine, rows) {
    const upper = sql.toUpperCase();
    const isSelectAll = upper.includes('SELECT *');
    const isCreateIndex = upper.includes('CREATE INDEX') && !upper.includes('CONCURRENTLY') && !upper.includes('ONLINE');
    const isLikeLeading = upper.includes("LIKE '%");

    let risk = 'MEDIUM';
    let bottleneck = 'Sequential Scan (Seq Scan) detected on large relation due to unindexed predicate.';
    let patch = engine === 'PostgreSQL'
      ? 'CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_perf_composite ON target_table (filter_col, created_at DESC);'
      : 'CREATE NONCLUSTERED INDEX IX_perf_composite ON target_table (filter_col, created_at DESC) WITH (ONLINE = ON);';

    if (isCreateIndex) {
      risk = 'CRITICAL (Production Outage Risk)';
      bottleneck = 'Standard CREATE INDEX acquires ACCESS EXCLUSIVE / Schema-M lock, blocking all reads and writes on ' + rows.toLocaleString() + ' rows.';
    } else if (isLikeLeading) {
      risk = 'HIGH';
      bottleneck = 'Leading wildcard LIKE \'%...\' prevents B-Tree index usage, forcing full scan across ' + rows.toLocaleString() + ' rows.';
      patch = engine === 'PostgreSQL'
        ? 'CREATE EXTENSION IF NOT EXISTS pg_trgm;\nCREATE INDEX CONCURRENTLY idx_trgm_search ON target_table USING gin (search_col gin_trgm_ops);'
        : 'CREATE FULLTEXT INDEX ON target_table(search_col) KEY INDEX PK_target_table;';
    } else if (isSelectAll) {
      bottleneck = 'SELECT * causes excessive I/O, network bloat, and disables Index-Only Scans.';
    }

    return {
      risk_level: risk,
      root_cause: bottleneck,
      safe_ddl_patch: patch,
      estimated_speedup: rows >= 1000000 ? '18x - 45x faster (I/O reduced by ~92%)' : '4x - 10x faster',
      rollback_sql: 'DROP INDEX CONCURRENTLY IF EXISTS idx_perf_composite;'
    };
  }

  async runLiveBYOK(sql, engine, rows, apiKey, provider) {
    const prompt = `You are ${this.network.entry_agent} orchestrating query_analyzer and index_advisor. Audit this ${engine} SQL on ${rows} rows: "${sql}". Return strictly valid JSON with keys: risk_level, root_cause, safe_ddl_patch, estimated_speedup, rollback_sql.`;

    if (provider === 'openai') {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' }
        })
      });
      if (!res.ok) throw new Error(`OpenAI API HTTP ${res.status}`);
      const data = await res.json();
      return JSON.parse(data.choices[0].message.content);
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
    if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
    const data = await res.json();
    const rawText = data.candidates[0].content.parts[0].text;
    return JSON.parse(rawText);
  }
}

window.AgenticSQLRuntime = AgenticSQLRuntime;
