/**
 * BONGONI DEVENDAR GOUD | DATA ENGINEERING × AI PORTFOLIO PROJECTS DATA & SIMULATOR
 */

const portfolioProjects = [
  {
    id: "ai-data-agent",
    number: "FLAGSHIP ONGOING",
    title: "AI Data Agent (Data Engineering & Analysis Assistant)",
    status: "ongoing",
    statusText: "🚧 Ongoing Flagship",
    shortDesc: "An autonomous intelligent data engineering assistant combining LLMs and lakehouse metadata catalogs to understand conversational questions, generate verified analytical SQL/PySpark queries, perform schema validation, detect data anomalies, and synthesize instant business insights.",
    tags: ["AI × Data Engineering", "Python", "SQL", "PySpark", "LLM Agents", "Schema RAG", "Microsoft Fabric", "OneLake"],
    problem: "Engineers and business stakeholders face bottlenecks manually writing complex SQL/PySpark queries, checking schema constraints, and tracing data quality anomalies across multi-table lakehouses.",
    architecture: `[ User Natural Language Query ]
               │
               ▼
[ Intent Classifier & Schema RAG Retriever ]
               │
      ┌────────┴──────────────────────────┐
      ▼                                   ▼
[ LLM Query Generator ]         [ Lakehouse Catalog Schema ]
      │                                   │
      └─────────────────┬─────────────────┘
                        ▼
           [ AST SQL & PySpark Validator ]
                        │
                        ▼
      [ Execution Engine (Fabric Warehouse / OneLake) ]
                        │
                        ▼
      [ Automated Data Anomaly Detection & Insights Summary ]`,
    techRationale: [
      { tech: "Python & LLMs", why: "Drives agent reasoning loop, schema metadata indexing, and query translation." },
      { tech: "SQL & PySpark", why: "Target execution dialect on structured analytical engines and Lakehouse tables." },
      { tech: "Schema RAG", why: "Augments prompt context with table definitions, column semantics, and business glossary metrics." },
      { tech: "Microsoft Fabric", why: "Direct integration with OneLake and Fabric Warehouse analytical endpoints." }
    ],
    github: "https://github.com/BongoniDevendarGoud",
    category: "ai"
  },
  {
    id: "retail-data-platform",
    number: "PROJECT 02",
    title: "End-to-End Retail Data Engineering Platform",
    status: "completed",
    statusText: "✓ Completed (2026)",
    shortDesc: "Engineered an end-to-end retail data platform on Microsoft Fabric using Bronze–Silver–Gold Medallion Architecture. Ingested heterogeneous datasets via Data Factory, transformed with Dataflow Gen2 and PySpark, and designed a Kimball Star Schema for Fabric Warehouse with Power BI KPI analytics.",
    tags: ["Microsoft Fabric", "OneLake", "Data Factory", "Dataflow Gen2", "PySpark", "Fabric Warehouse", "Power BI", "Star Schema"],
    problem: "Heterogeneous raw retail transaction datasets required scalable ingestion, cleansing, deduplication, and a high-performance dimensional star schema for executive revenue and sales trend reporting.",
    architecture: `[ Heterogeneous Retail Data Sources ]
                   │
                   ▼ (Data Factory Pipelines)
[ Bronze Layer: Raw OneLake / Lakehouse Ingestion ]
                   │
                   ▼ (Dataflow Gen2 & PySpark Transformation)
[ Silver Layer: Cleansed, Deduplicated & Validated Tables ]
                   │
                   ▼ (Dimensional Star Schema Modeling)
[ Gold Layer: Fabric Warehouse Dimensional Model ]
    ├── Dim_Customer
    ├── Dim_Product
    ├── Dim_Payment
    ├── Dim_Date
    └── Fact_Sales
                   │
                   ▼
[ Direct Lake Power BI Dashboards & Revenue KPIs ]`,
    techRationale: [
      { tech: "Microsoft Fabric & OneLake", why: "Single unified SaaS data lakehouse eliminating data silos and copy latency." },
      { tech: "PySpark & Dataflow Gen2", why: "Applied robust data cleansing, validation, null handling, and deduplication." },
      { tech: "Star Schema & Power BI", why: "Designed fact and dimension tables loaded into Fabric Warehouse for sub-second DAX querying." }
    ],
    github: "https://github.com/BongoniDevendarGoud",
    category: "fabric"
  },
  {
    id: "rideflow-realtime-analytics",
    number: "PROJECT 03",
    title: "RideFlow – Real-Time Ride Analytics Platform",
    status: "completed",
    statusText: "✓ Completed (2026)",
    shortDesc: "Real-time stream analytics platform using Microsoft Fabric Eventstream and Real-Time Intelligence (Eventhouse) to continuously ingest ride events, calculate live demand metrics, driver performance, and visualize operational mobility trends in Power BI.",
    tags: ["Fabric Eventstream", "Eventhouse", "Real-Time Intelligence", "OneLake", "Power BI", "Streaming"],
    problem: "Real-time mobility and ride-hailing services require sub-second event ingestion and streaming aggregations to detect demand surges and driver availability without operational lag.",
    architecture: `[ Continuous Ride Event Streams ]
                   │
                   ▼ (Real-Time Ingestion)
[ Microsoft Fabric Eventstream ]
                   │
                   ▼ (Streaming Transformations & Aggregations)
[ Fabric Real-Time Intelligence / Eventhouse (KQL) ]
                   │
         ┌─────────┴────────────────────────┐
         ▼                                  ▼
[ OneLake Lakehouse Tables ]     [ Power BI Real-Time Dashboard ]
 (Historical Analytics)          (Live Ride Demand & Driver KPIs)`,
    techRationale: [
      { tech: "Fabric Eventstream", why: "High-throughput, low-latency continuous stream capture without managing Kafka infrastructure." },
      { tech: "Eventhouse / KQL", why: "High-concurrency indexing and sub-second querying of streaming time-series event data." },
      { tech: "Power BI Real-Time", why: "Live operational telemetry for ride demand, surge metrics, and fleet performance." }
    ],
    github: "https://github.com/BongoniDevendarGoud",
    category: "streaming"
  },
  {
    id: "networking-data-analytics",
    number: "PROJECT 04",
    title: "Networking Data Engineering & Real-Time Analytics Platform",
    status: "completed",
    statusText: "✓ Completed (2026)",
    shortDesc: "Designed and implemented a network event telemetry solution using Microsoft Fabric Lakehouse and PySpark notebooks. Cleansed and aggregated continuously generated network logs into analytical tables with automated Power BI error monitoring.",
    tags: ["Microsoft Fabric", "PySpark", "Python", "Lakehouse", "OneLake", "Power BI"],
    problem: "Continuous high-volume network telemetry logs suffered from data drift, synchronization latency, and unformatted error codes, impeding proactive outage detection.",
    architecture: `[ Network Device Event Telemetry Logs ]
                   │
                   ▼ (PySpark Streaming / Batch Ingest)
[ Microsoft Fabric Lakehouse (Raw Telemetry) ]
                   │
                   ▼ (PySpark Cleansing, Error Classification & Aggregation)
[ Structured Analytical Lakehouse Tables ]
    ├── Network_Event_Metrics
    ├── Error_Code_Aggregates
    └── Node_Health_Dimensions
                   │
                   ▼
[ Interactive Power BI Network Monitoring Dashboards ]`,
    techRationale: [
      { tech: "Fabric Lakehouse", why: "Scalable OneLake storage enabling efficient partition-based querying of log events." },
      { tech: "PySpark", why: "Distributed parallel processing for error classification, log parsing, and time-window aggregations." },
      { tech: "Power BI", why: "Direct Lake connectivity for zero-refresh-lag network operations and outage alerting." }
    ],
    github: "https://github.com/BongoniDevendarGoud",
    category: "fabric"
  }
];

// Interactive AI Data Agent Simulator Presets
const agentSimulatorData = {
  "query-1": {
    prompt: "Show top 5 revenue pipelines delayed in Q3 and identify the root cause node",
    logs: [
      { time: "00:00.12", text: "🔍 Analyzing natural language query intent...", type: "info" },
      { time: "00:00.35", text: "📑 Identifying relevant schema: [OneLake.fact_pipeline_execution], [OneLake.dim_retail_nodes]", type: "info" },
      { 
        time: "00:00.78", 
        text: "⚡ Generating verified SQL query (Fabric Warehouse dialect):", 
        type: "sql",
        sql: `SELECT 
    p.pipeline_name,
    n.node_region,
    p.delay_minutes,
    p.financial_impact_usd,
    p.error_code
FROM fact_pipeline_execution p
JOIN dim_retail_nodes n ON p.node_id = n.node_id
WHERE p.quarter = 'Q3' AND p.execution_status = 'DELAYED'
ORDER BY p.financial_impact_usd DESC
LIMIT 5;` 
      },
      { time: "00:01.15", text: "📊 Query executed successfully on Fabric Warehouse (5 rows returned in 22ms).", type: "info" },
      { 
        time: "00:01.40", 
        text: "💡 Agent Insight: $142,500 total impact detected. Bottleneck located at North America Dataflow Gen2 ingest worker due to source API throttling.", 
        type: "result" 
      }
    ]
  },
  "query-2": {
    prompt: "Detect real-time ride surge anomalies over the last 60 minutes from RideFlow Eventstream",
    logs: [
      { time: "00:00.10", text: "🔍 Parsing streaming time-window filter: [NOW() - INTERVAL '60 MINUTES']", type: "info" },
      { time: "00:00.42", text: "📑 Querying Fabric Real-Time Intelligence Eventhouse (KQL Engine)", type: "info" },
      { 
        time: "00:00.85", 
        text: "⚡ Generating KQL stream anomaly query:", 
        type: "sql",
        sql: `RideEventsStream
| where EventTimestamp >= ago(60m)
| summarize RideCount = count(), AvgFare = avg(FareAmount) by bin(EventTimestamp, 5m), PickupZone
| make-series TrendCount = count() on EventTimestamp from ago(60m) to now() step 5m by PickupZone
| extend Anomaly = series_decompose_anomalies(TrendCount, 2.5)` 
      },
      { time: "00:01.20", text: "📊 Execution successful. 2 surge anomaly zones identified.", type: "info" },
      { 
        time: "00:01.52", 
        text: "💡 Agent Insight: Alert! Zone 'Downtown-Central' experienced 340% ride demand surge in past 15 mins. Recommended auto-dispatching 25 additional drivers.", 
        type: "result" 
      }
    ]
  },
  "query-3": {
    prompt: "Generate PySpark Star-Schema aggregation for monthly customer revenue and average order value",
    logs: [
      { time: "00:00.15", text: "🔍 Parsing dimensional grouping: [customer_id, order_month] on Silver Lakehouse table", type: "info" },
      { time: "00:00.50", text: "📑 Mapping OneLake tables: [silver_orders], [dim_customer]", type: "info" },
      { 
        time: "00:00.90", 
        text: "⚡ Generating optimized PySpark DataFrame transformation:", 
        type: "sql",
        sql: `from pyspark.sql.functions import col, sum, avg, date_trunc

gold_sales_df = (
    spark.read.table("silver_orders")
    .join(spark.read.table("dim_customer"), "customer_id", "inner")
    .groupBy(date_trunc("month", col("order_date")).alias("order_month"), "customer_name", "customer_segment")
    .agg(
        sum("net_amount").alias("total_revenue"),
        avg("net_amount").alias("avg_order_value")
    )
    .orderBy(col("total_revenue").desc())
)

gold_sales_df.write.mode("overwrite").saveAsTable("gold_customer_monthly_metrics")` 
      },
      { time: "00:01.28", text: "📊 Transformation validated with Spark Optimizer. Gold Lakehouse Table published.", type: "info" },
      { 
        time: "00:01.60", 
        text: "💡 Agent Insight: Aggregated 450,000 orders into Gold Star Schema. Top 10% premium customers contributed 64.8% of total gross monthly revenue.", 
        type: "result" 
      }
    ]
  }
};

// Render Projects List
function renderProjects(filter = "all") {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const filtered = filter === "all" 
    ? portfolioProjects 
    : portfolioProjects.filter(p => p.category === filter);

  container.innerHTML = filtered.map(project => `
    <article class="project-card reveal" data-category="${project.category}">
      <div class="project-header">
        <span class="project-number">${project.number}</span>
        <span class="project-status status-${project.status}">${project.statusText}</span>
      </div>

      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.shortDesc}</p>

      <div class="project-deepdive-block">
        <div class="deepdive-row">
          <span class="deepdive-label">Problem Solved:</span>
          <span class="deepdive-text">${project.problem}</span>
        </div>
      </div>

      <div class="project-tags">
        ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
      </div>

      <div class="project-actions">
        <button class="btn btn-secondary btn-sm" onclick="openProjectModal('${project.id}')">
          <span>Explore Architecture</span>
          <i data-lucide="arrow-right"></i>
        </button>
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-icon" title="View Source on GitHub">
          <i data-lucide="github"></i>
        </a>
      </div>
    </article>
  `).join('');

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Open Project Detail Modal
function openProjectModal(projectId) {
  const project = portfolioProjects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body-content");
  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="project-header" style="margin-bottom: 0.5rem;">
      <span class="project-number">${project.number}</span>
      <span class="project-status status-${project.status}">${project.statusText}</span>
    </div>
    
    <h2 class="modal-title">${project.title}</h2>
    <div class="modal-subtitle">${project.tags.join(" • ")}</div>

    <div class="modal-section-title">📌 Problem & Engineering Scope</div>
    <p style="color: var(--text-secondary); margin-bottom: 1.25rem; font-size: 0.95rem; line-height: 1.6;">${project.problem}</p>

    <div class="modal-section-title">📐 Architecture Diagram</div>
    <pre class="modal-arch-diagram"><code>${escapeHTML(project.architecture)}</code></pre>

    <div class="modal-section-title">🧠 Technical Decisions & Implementation</div>
    <div style="display: grid; grid-template-columns: 1fr; gap: 0.75rem; margin-top: 0.75rem;">
      ${project.techRationale.map(item => `
        <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: 6px; padding: 0.75rem 1rem;">
          <strong style="color: var(--primary); font-family: var(--font-mono);">${item.tech}:</strong>
          <span style="color: var(--text-secondary); font-size: 0.88rem; margin-left: 0.5rem;">${item.why}</span>
        </div>
      `).join('')}
    </div>

    <div style="margin-top: 2rem; display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
      <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        <i data-lucide="github"></i>
        <span>View on GitHub</span>
      </a>
      <button class="btn btn-secondary btn-sm" onclick="closeProjectModal()">Close Modal</button>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

let simulatorTimeout = null;

function runSimulatorPreset(presetKey) {
  const data = agentSimulatorData[presetKey];
  if (!data) return;

  document.querySelectorAll(".preset-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-query") === presetKey);
  });

  const outputScreen = document.getElementById("agent-log-screen");
  if (!outputScreen) return;

  if (simulatorTimeout) clearTimeout(simulatorTimeout);

  outputScreen.innerHTML = `
    <div class="log-step">
      <span class="step-time">[USER]</span>
      <span class="step-text" style="color: #f8fafc; font-weight: 600;">"${data.prompt}"</span>
    </div>
    <div class="log-step" id="thinking-indicator" style="color: var(--ai-purple);">
      <span>⚙️ Agent reasoning on OneLake & Lakehouse metadata</span>
      <span class="ai-thinking-dots"><span>.</span><span>.</span><span>.</span></span>
    </div>
  `;

  let currentLogIdx = 0;

  function renderNextLog() {
    const thinking = document.getElementById("thinking-indicator");
    if (thinking) thinking.remove();

    if (currentLogIdx < data.logs.length) {
      const log = data.logs[currentLogIdx];
      const logElement = document.createElement("div");
      logElement.className = "log-step";
      
      if (log.type === "sql") {
        logElement.innerHTML = `
          <span class="step-time">[${log.time}]</span>
          <div style="width: 100%;">
            <div class="step-text">${log.text}</div>
            <pre class="step-sql"><code>${escapeHTML(log.sql)}</code></pre>
          </div>
        `;
      } else if (log.type === "result") {
        logElement.innerHTML = `
          <span class="step-time">[${log.time}]</span>
          <div class="step-result">${log.text}</div>
        `;
      } else {
        logElement.innerHTML = `
          <span class="step-time">[${log.time}]</span>
          <span class="step-text">${log.text}</span>
        `;
      }

      outputScreen.appendChild(logElement);
      outputScreen.scrollTop = outputScreen.scrollHeight;
      currentLogIdx++;

      if (currentLogIdx < data.logs.length) {
        simulatorTimeout = setTimeout(renderNextLog, 450);
      }
    }
  }

  simulatorTimeout = setTimeout(renderNextLog, 600);
}

window.renderProjects = renderProjects;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.runSimulatorPreset = runSimulatorPreset;
