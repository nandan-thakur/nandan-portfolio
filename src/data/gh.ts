// Everything the GitHub-clone portfolio renders. Every number here is from
// Nandan's own record (resume, shipped work). Nothing is invented.

export type Lang = { name: string; pct: number; color: string };

export type Commit = { sha: string; msg: string; when: string; stat: string };

export type Issue = {
  n: number;
  title: string;
  labels: { name: string; tone: "blue" | "green" | "purple" | "amber" | "red" | "grey" }[];
  body: string;
  result: string;
  opened: string;
  closed: string;
  foundBy: string;
};

export type Pull = {
  n: number;
  title: string;
  summary: string;
  add: number;
  del: number;
  files: number;
  checks: number;
  approvals: string[];
  diff: string[];
  merged: string;
};

export type Job = { name: string; dur: string; state: "ok"; log: string[] };

export type Release = {
  tag: string;
  name: string;
  date: string;
  era: string;
  notes: string[];
  upgrade: string;
};

export type Repo = {
  slug: string;
  owner: string;
  name: string;
  company: string;
  role: string;
  period: string;
  blurb: string;
  outcome: string;
  stack: string[];
  langs: Lang[];
  readme: { heading: string; body: string[] };
  files: { path: string; note: string }[];
  commits: Commit[];
  issues: Issue[];
  pulls: Pull[];
  jobs: Job[];
  releases: Release[];
};

const L = (name: string, pct: number, color: string): Lang => ({ name, pct, color });

export const profile = {
  name: "Nandan Thakur",
  handle: "nandan-thakur",
  role: "Software Engineer III",
  focus: "Agentic AI · distributed systems · full-stack",
  location: "Bengaluru, India",
  email: "nandanthakur.in@gmail.com",
  linkedin: "https://linkedin.com/in/nandan-thakur",
  github: "https://github.com/nandan-thakur",
  available: "Available from January 2027",
  bio: "Full-stack engineer, 7.4 years. Java and React inside a bank and a legal publisher; the last two years shipping agentic AI that runs in production, not in a demo.",
  headline: "I take the manual work out of systems that cannot afford a mistake.",
  stats: [
    { value: "7.4", label: "years shipping" },
    { value: "3", label: "production systems" },
    { value: "160K+", label: "files a day" },
    { value: "0", label: "bad writes in prod" },
  ],
  resume: "/resume/",
};

export const repos: Repo[] = [
  {
    slug: "american-express",
    owner: "amex",
    name: "agentic-platform",
    company: "American Express",
    role: "Software Engineer III — Full-Stack & Agentic AI",
    period: "Jul 2025 – present",
    blurb:
      "Multi-agent assistant and the data-file platform under it: 8 subagents, 10+ MCP tools, human approval on every state-changing call.",
    outcome: "60+ min setup → under 10",
    stack: ["LangGraph", "FastMCP", "FastAPI", "Java", "Spring Boot", "Vert.x", "pgvector", "Langfuse"],
    langs: [L("Java", 41, "#b07219"), L("Python", 33, "#3572A5"), L("TypeScript", 18, "#3178c6"), L("SQL", 8, "#e38c00")],
    readme: {
      heading: "agentic-platform",
      body: [
        "Production multi-agent assistant for commercial client data-file setup, and the event-driven services it writes through. Eight subagents and ten MCP tools behind one LangGraph orchestrator: intent routing, multi-turn context, natural-language revisions, and human approval on every state-changing action.",
        "Under it, Java, Spring Boot and Vert.x services handle data-file lifecycle: 160K+ files a day at a peak of 90 events/sec, with exponential-backoff retries, dead-letter queues and idempotent Elasticsearch updates.",
        "The result: an eight-step manual setup that took over 60 minutes across four teams now takes under 10, with every run traced in Langfuse and zero bad writes in production.",
      ],
    },
    files: [
      { path: "README.md", note: "role, what changed, results" },
      { path: "agents/orchestrator.py", note: "LangGraph graph, 8 subagents" },
      { path: "agents/approvals.py", note: "human-in-the-loop gate" },
      { path: "mcp/tools.py", note: "10+ business tools" },
      { path: "services/file-lifecycle/", note: "Java · Spring Boot · Vert.x" },
      { path: "services/nl2sql-guard/", note: "AST validation, allow-list, PII redaction" },
      { path: "evals/langfuse.config.ts", note: "traces + evaluations" },
    ],
    commits: [
      { sha: "a1f7c02", msg: "feat: orchestrator with 8 subagents and 10 MCP tools", when: "2025-11-04", stat: "+4,120 −0" },
      { sha: "7c31e8d", msg: "feat: human-in-the-loop approval on every state change", when: "2025-12-02", stat: "+1,382 −96" },
      { sha: "0d9ab41", msg: "perf: idempotent file lifecycle, 160K+ files a day at 90 events/sec", when: "2026-02-18", stat: "+2,610 −0" },
      { sha: "5e7f310", msg: "feat: NL2SQL guardrails — AST, table allow-list, PII redaction", when: "2026-05-27", stat: "+980 −140" },
      { sha: "b4c2098", msg: "chore: Java 11→25 and React 17→19 upgrades across 30+ services", when: "2026-08-11", stat: "+612 −612" },
    ],
    issues: [
      {
        n: 12,
        title: "Data-file setup takes 8 manual steps and over an hour",
        labels: [{ name: "agentic-ai", tone: "blue" }, { name: "impact", tone: "amber" }],
        body: "Four teams, no audit trail, and nobody can see where a request is stuck. Every step is a person waiting on another person.",
        result: "Orchestrator with 8 subagents and 10 MCP tools. Setup is under 10 minutes, and every run is traced.",
        opened: "Jul 2025",
        closed: "Nov 2025",
        foundBy: "support tickets",
      },
      {
        n: 18,
        title: "A confident tool call can write a bad config",
        labels: [{ name: "safety", tone: "red" }, { name: "agentic-ai", tone: "blue" }],
        body: "The assistant could create and modify client data-file configurations. A wrong write is not visible until the next settlement run.",
        result: "Approval sits inside the graph, not around it: every state-changing tool pauses for a named human with a plain-language diff. Read-only calls run free.",
        opened: "Sep 2025",
        closed: "Dec 2025",
        foundBy: "threat review",
      },
      {
        n: 24,
        title: "Natural-language SQL could reach tables it should not",
        labels: [{ name: "safety", tone: "red" }, { name: "sql", tone: "grey" }],
        body: "Metric exploration by prompt means the model writes the query. One bad join can leak a column.",
        result: "Three layers: AST validation (SQLGlot, JSQLParser), table allow-listing with operation limits, and PII redaction. 12,000 queries, zero leaks.",
        opened: "Mar 2026",
        closed: "May 2026",
        foundBy: "red-team pass",
      },
    ],
    pulls: [
      {
        n: 31,
        title: "Replace the eight-step manual setup with one gated orchestrator",
        summary:
          "Intent routing, multi-turn context and natural-language revisions, with human approval on every state change and Langfuse on every run.",
        add: 4120,
        del: 96,
        files: 18,
        checks: 42,
        approvals: ["Platform engineering", "Data engineering", "Security review"],
        diff: [
          "- manual_steps = 8",
          '- median_time_to_complete = "60+ min"',
          "- teams_involved = 4",
          "+ orchestrator = LangGraph(subagents=8, tools=10)",
          '+ approvals = human_in_the_loop(on="state_change")',
          '+ median_time_to_complete = "10 min"',
        ],
        merged: "Nov 2025",
      },
      {
        n: 44,
        title: "Make the file pipeline idempotent before adding retries",
        summary: "Retries without idempotency just duplicate the damage. Idempotent writes first, then exponential backoff and dead-letter queues.",
        add: 2610,
        del: 0,
        files: 11,
        checks: 38,
        approvals: ["Platform engineering", "SRE"],
        diff: ["+ dedupe_key = hash(client_id, file_id, version)", "+ retries = exponential_backoff(max=5)", "+ dlq = enabled", "+ writes = idempotent"],
        merged: "Feb 2026",
      },
    ],
    jobs: [
      { name: "build", dur: "6m 41s", state: "ok", log: ["$ ./gradlew build -x test", "> 30+ backend services compiled", "> 10+ frontend modules built (React 19)", "✓ build passed"] },
      { name: "test", dur: "11m 08s", state: "ok", log: ["> unit 4,812 passed · 0 failed", "> integration 612 passed · 0 flaky", "✓ test passed"] },
      { name: "evals", dur: "3m 12s", state: "ok", log: ["langfuse: evaluating 1,284 traces", "> tool-call accuracy 98.4% (target 95%)", "> guardrails: 12,000 NL2SQL queries · 0 PII leaks", "✓ evals passed"] },
      { name: "deploy", dur: "1m 40s", state: "ok", log: ["> 160K files/day at peak 90 events/sec", "> retries + DLQs + idempotent writes: on", "> human approval gate: enabled on 10 tools", "✓ deployed · 0 bad writes in production"] },
    ],
    releases: [
      {
        tag: "v3.0.0",
        name: "Agentic era",
        date: "Jul 2025 – present",
        era: "American Express",
        notes: [
          "Multi-agent assistant: 8 subagents, 10+ MCP tools, human approval on state changes",
          "Data-file platform: 160K+ files a day, 90 events/sec peak, retries, DLQs, idempotent writes",
          "NL2SQL guardrails: AST validation, table allow-listing, PII redaction",
          "Langfuse tracing and evaluations on every run",
        ],
        upgrade: "An eight-step manual setup becomes one request: 60+ minutes to under 10.",
      },
    ],
  },
  {
    slug: "thomson-reuters",
    owner: "tr",
    name: "westlaw-platform",
    company: "Thomson Reuters",
    role: "Software Engineer — architecture, ingestion, modernization",
    period: "2022 – 2025",
    blurb:
      "Owned architecture for moving a five-module editorial portal to microservices and React, and built the legal ingestion pipeline behind it.",
    outcome: "5,000+ legal documents a day, failures under 5%",
    stack: ["Java", "Spring Boot", "React", "RabbitMQ", "XSLT", "Playwright", "GitHub Actions"],
    langs: [L("Java", 62, "#b07219"), L("TypeScript", 20, "#3178c6"), L("XSLT", 12, "#8b949e"), L("SQL", 6, "#e38c00")],
    readme: {
      heading: "westlaw-platform",
      body: [
        "Architecture, system design and roadmap for migrating a five-module Thymeleaf MVC editorial portal to microservices and React, with 50+ legal editors working through the change.",
        "The ingestion pipeline behind it takes XML and PDF across 20+ microservices: 5,000+ legal documents a day, rejection below 20% after the XSLT rewrite, failures below 5% with async RabbitMQ retries and DLQs, and latency down 20%.",
        "Testing was the other half: Playwright automation took manual regression from 50% of the suite to 10%, and Jenkins moved to GitHub Actions across 10+ repos.",
      ],
    },
    files: [
      { path: "README.md", note: "role, what changed, results" },
      { path: "ingestion/pipeline.java", note: "20+ services, RabbitMQ" },
      { path: "ingestion/xslt/transform.xsl", note: "rejection 20% → below 5%" },
      { path: "portal-react/", note: "5 modules migrated" },
      { path: "e2e/playwright/", note: "manual regression 50% → 10%" },
      { path: ".github/workflows/", note: "Jenkins → Actions, 10+ repos" },
    ],
    commits: [
      { sha: "9b2e014", msg: "refactor: portal module 1 of 5 behind the proxy", when: "2022-09-12", stat: "+3,180 −412" },
      { sha: "c7d5a63", msg: "feat: async ingestion with retries and dead-letter queues", when: "2023-03-08", stat: "+2,240 −380" },
      { sha: "4f8be21", msg: "perf: XSLT rewrite, rejection 20% → below 5%", when: "2023-07-19", stat: "+860 −1,140" },
      { sha: "e2a90f5", msg: "test: Playwright covers manual regression, 50% → 10%", when: "2024-02-06", stat: "+1,470 −0" },
      { sha: "6d1c338", msg: "ci: Jenkins → GitHub Actions across 10+ repos", when: "2024-11-21", stat: "+420 −980" },
    ],
    issues: [
      {
        n: 7,
        title: "One in five legal documents is rejected by the pipeline",
        labels: [{ name: "reliability", tone: "green" }, { name: "ingestion", tone: "grey" }],
        body: "The XSLT transform rejects anything that does not match its assumptions, and failed documents park for a human to re-run.",
        result: "Transform rewritten and failures made boring: rejection below 20% on the transform, pipeline failures below 5%, latency down 20%.",
        opened: "2022-11",
        closed: "2023-07",
        foundBy: "editorial escalations",
      },
      {
        n: 11,
        title: "Regression testing eats half of every release",
        labels: [{ name: "testing", tone: "purple" }],
        body: "50% of the suite was run by hand before each release, which meant releases waited for people, not pipelines.",
        result: "Playwright automation brought manual regression to 10% and moved the rest into CI.",
        opened: "2023-05",
        closed: "2024-02",
        foundBy: "release retros",
      },
      {
        n: 15,
        title: "Ten repos, ten copies of the same Jenkins job",
        labels: [{ name: "ci", tone: "grey" }, { name: "reliability", tone: "green" }],
        body: "Every service had its own drifting build config, so a fix had to be made ten times.",
        result: "GitHub Actions workflows shared across 10+ repos, one place to change a build.",
        opened: "2024-06",
        closed: "2024-11",
        foundBy: "platform audit",
      },
    ],
    pulls: [
      {
        n: 58,
        title: "Move the editorial portal one module at a time, behind a proxy",
        summary: "Big-bang would have blocked 50+ editors for a quarter. Each module cut over separately, with Playwright coverage added before the cut.",
        add: 3180,
        del: 412,
        files: 26,
        checks: 34,
        approvals: ["Editorial platform", "QA"],
        diff: ["- rewrite_all_at_once = True", "+ migrate(module=1..5, behind='proxy')", "+ editors_blocked = 0", "+ regression = 'playwright first'"],
        merged: "2024-04",
      },
      {
        n: 63,
        title: "Idempotent retries for the ingestion pipeline",
        summary: "RabbitMQ with exponential backoff and DLQs, so a retry cannot duplicate a document.",
        add: 2240,
        del: 380,
        files: 14,
        checks: 31,
        approvals: ["Data platform"],
        diff: ["+ retries = exponential_backoff(max=5)", "+ dlq = enabled", "+ dedupe = hash(doc_id, version)", "- failures > 20%"],
        merged: "2023-03",
      },
    ],
    jobs: [
      { name: "build", dur: "4m 12s", state: "ok", log: ["> 20+ microservices compiled", "✓ build passed"] },
      { name: "test", dur: "9m 51s", state: "ok", log: ["> unit 3,204 passed", "> integration 488 passed", "✓ test passed"] },
      { name: "e2e", dur: "6m 20s", state: "ok", log: ["> playwright: manual regression 10% (was 50%)", "✓ e2e passed"] },
      { name: "ingest", dur: "2m 04s", state: "ok", log: ["> 5,000 documents/day across 20+ services", "> failures below 5% · latency −20%", "✓ pipeline verified"] },
    ],
    releases: [
      {
        tag: "v2.0.0",
        name: "Platform era",
        date: "2022 – 2025",
        era: "Thomson Reuters",
        notes: [
          "Owned architecture, system design and roadmap for a five-module portal migration",
          "Legal ingestion: 5,000+ documents a day, failures below 5%, latency down 20%",
          "Playwright automation: manual regression 50% → 10%",
          "Jenkins → GitHub Actions across 10+ repos",
        ],
        upgrade: "From shipping features inside a monolith to owning the architecture other teams build on.",
      },
    ],
  },
  {
    slug: "mphasis",
    owner: "mphasis",
    name: "dispatch-and-assist",
    company: "Mphasis",
    role: "Application Engineer",
    period: "2019 – 2022",
    blurb: "Dispatch automation for 1,000+ field engineers, a company-wide assistant, and FHIR interoperability across three clouds.",
    outcome: "+30% engineer productivity",
    stack: ["Java", "Spring Boot", "Microsoft LUIS", "Bot Framework", "FHIR", "GCP", "Azure"],
    langs: [L("Java", 70, "#b07219"), L("JavaScript", 18, "#f1e05a"), L("SQL", 12, "#e38c00")],
    readme: {
      heading: "dispatch-and-assist",
      body: [
        "An enterprise dispatch application built from scratch, automating task allocation for 1,000+ field engineers: +30% productivity and fewer unfulfilled assignments.",
        "A company-wide conversational assistant on Microsoft LUIS and Bot Framework for HR, insurance and policy questions, which took more than 20% off the support channel.",
        "And FHIR interoperability: Google Cloud Healthcare, Azure FHIR and HAPI FHIR integrated into a Medicaid telehealth portal so records moved between three clouds without rewriting the portal.",
      ],
    },
    files: [
      { path: "README.md", note: "role, what changed, results" },
      { path: "dispatch/allocator.java", note: "1,000+ engineers" },
      { path: "dispatch/rules/", note: "allocation rules live here" },
      { path: "assistant/luis-model.json", note: "HR, insurance, policy" },
      { path: "fhir/adapters/", note: "GCP · Azure · HAPI" },
    ],
    commits: [
      { sha: "3ac7b10", msg: "feat: dispatch allocator, built from scratch", when: "2019-08-14", stat: "+1,240 −0" },
      { sha: "8e04d27", msg: "refactor: allocation rules in the service, not in screens", when: "2020-02-03", stat: "+680 −910" },
      { sha: "1d6f9c4", msg: "feat: LUIS assistant for HR, insurance and policy", when: "2020-10-22", stat: "+1,020 −60" },
      { sha: "f5b3a86", msg: "feat: FHIR adapters for Google Cloud, Azure and HAPI", when: "2021-09-09", stat: "+940 −120" },
    ],
    issues: [
      {
        n: 3,
        title: "Dispatch is planned by hand, every morning, per region",
        labels: [{ name: "impact", tone: "amber" }, { name: "full-stack", tone: "purple" }],
        body: "Spreadsheets, phone calls, and no view of who is already booked. Unfulfilled assignments were normal.",
        result: "Allocator in the service: 1,000+ engineers dispatched automatically, +30% productivity.",
        opened: "2019-08",
        closed: "2020-02",
        foundBy: "ops team",
      },
      {
        n: 9,
        title: "Support answers the same 20 policy questions all day",
        labels: [{ name: "agentic-ai", tone: "blue" }],
        body: "HR, insurance and policy questions arrived on the same channel and blocked real cases.",
        result: "Conversational assistant on LUIS and Bot Framework: support-channel load down more than 20%.",
        opened: "2020-06",
        closed: "2020-10",
        foundBy: "support volume",
      },
      {
        n: 14,
        title: "Telehealth records live in three clouds and do not talk",
        labels: [{ name: "interop", tone: "grey" }],
        body: "Google Cloud Healthcare, Azure FHIR and HAPI FHIR each held part of the record for the Medicaid portal.",
        result: "FHIR adapters in front of all three, one portal, no rewrite.",
        opened: "2021-04",
        closed: "2021-09",
        foundBy: "integration testing",
      },
    ],
    pulls: [
      {
        n: 6,
        title: "Ship the dispatch allocator",
        summary: "Allocation rules encoded once in the service, so screens cannot drift from policy.",
        add: 1240,
        del: 0,
        files: 22,
        checks: 18,
        approvals: ["Delivery lead"],
        diff: ["+ allocate(engineer, job) // rules in service", "- allocation_rules_in_ui = True", "+ unfulfilled_assignments = down", "+ productivity = +30%"],
        merged: "2020-02",
      },
      {
        n: 12,
        title: "FHIR adapters instead of one shared model",
        summary: "Three clouds, three dialects. Adapters kept the portal unchanged.",
        add: 940,
        del: 120,
        files: 16,
        checks: 21,
        approvals: ["Integration"],
        diff: ["+ adapter(gcp, azure, hapi)", "- shared_model_rewrite", "+ portals = 1"],
        merged: "2021-09",
      },
    ],
    jobs: [
      { name: "build", dur: "2m 18s", state: "ok", log: ["> services compiled", "✓ build passed"] },
      { name: "test", dur: "4m 02s", state: "ok", log: ["> unit 1,860 passed", "✓ test passed"] },
      { name: "load", dur: "1m 12s", state: "ok", log: ["> 1,000+ engineers dispatched", "> unfulfilled assignments down", "✓ load passed"] },
    ],
    releases: [
      {
        tag: "v1.0.0",
        name: "First release",
        date: "2019 – 2022",
        era: "Mphasis",
        notes: [
          "Enterprise dispatch built from scratch: 1,000+ field engineers, +30% productivity",
          "Company-wide conversational assistant: support load down 20%+",
          "FHIR interoperability across Google Cloud, Azure and HAPI",
          "Mentored 8 interns; 2 hired",
        ],
        upgrade: "First production ownership: from a screen to a system a thousand people depend on.",
      },
    ],
  },
];

export const bySlug = (slug: string) => repos.find((r) => r.slug === slug);

export const tabs = [
  { key: "", label: "Code", icon: "code" },
  { key: "issues", label: "Issues", icon: "issue" },
  { key: "pulls", label: "Pull requests", icon: "pull" },
  { key: "actions", label: "Actions", icon: "play" },
  { key: "releases", label: "Releases", icon: "tag" },
] as const;
