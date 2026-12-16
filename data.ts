import { ProfileData } from './types';
import { withBase } from './src/lib/base';

export const profileData: ProfileData = {
  name: "Nandan Thakur",
  handle: "Nandan Thakur",
  titles: ["Software Engineer III", "Agentic AI", "Distributed Systems", "Full-Stack Engineering"],
  location: "Bengaluru, India",
  summary: "Full-stack software engineer with nearly 8 years of experience building distributed, event-driven enterprise platforms, now focused on production-grade agentic AI. At American Express, shipped a multi-agent LLM assistant with 8 subagents, 10+ MCP tools, RAG and Langfuse-based evaluations, and engineered Java services processing 160K+ data files daily. At Thomson Reuters, owned the architecture, system design and roadmap for microservices and React modernization, and built a legal document ingestion pipeline processing 5K documents daily.",
  socials: [
    { name: "Email", url: "nandanthakur.in@gmail.com", badgeUrl: "https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" },
    { name: "LinkedIn", url: "https://linkedin.com/in/nandan-thakur", badgeUrl: "https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" },
    { name: "GitHub", url: "https://github.com/nandan-thakur", badgeUrl: "https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" }
  ],
  currentWork: {
    company: "American Express",
    role: "Software Engineer III | Full-Stack & Agentic AI Developer",
    period: "July 2025 – Present · Global Tech and Commercial Data",
    stats: [
      { label: "Files processed daily", value: "160K+", icon: "https://img.shields.io/badge/Files_Per_Day-160K%2B-success?style=flat-square&logo=database" },
      { label: "Agent subagents", value: "8", icon: "https://img.shields.io/badge/Agent_Subagents-8-blue?style=flat-square&logo=openai" },
      { label: "MCP tools", value: "10+", icon: "https://img.shields.io/badge/MCP_Tools-10%2B-purple?style=flat-square&logo=mcp" },
      { label: "Manual workflow reduction", value: "60min to under 10min", icon: "https://img.shields.io/badge/Workflow-60min_%E2%86%92_%3C10min-orange?style=flat-square&logo=clock" }
    ],
    description: [
      "Shipped a production multi-agent assistant (LangGraph, LangChain, FastMCP) orchestrating 8 subagents and 10+ MCP tools — intent routing, multi-turn context, natural-language revisions and human-in-the-loop approvals cut an eight-step manual setup from over 60 minutes to under 10.",
      "Architected a conversational analytics agent with AG-UI streaming and A2UI-driven generative UI in React, backed by FastAPI and Vert.x services for natural-language metric exploration.",
      "Engineered Java, Spring Boot and Vert.x services and REST APIs for data-file lifecycle management — event-driven pipelines processing 160K+ files daily (peak 90 events/sec) with exponential-backoff retries, DLQs and idempotent Elasticsearch updates.",
      "Designed a RAG pipeline (OpenAI text-embedding-3, pgvector, bge-reranker) routing across Gemini Flash and GPT models, with Langfuse tracing/evaluations, plus defence-in-depth NL2SQL guardrails (AST validation, table allow-listing, PII redaction).",
      "Automated Java 11–25 and React 17–19 upgrades, vulnerability remediation and CI/CD modernization across 30+ backend services and 10+ frontend modules using agentic skills/plugins; drove Codex and GitHub Copilot adoption team-wide."
    ]
  },
  certifications: [
    { name: "American Express Growth Hack - Top 5 of 700 Teams", issuer: "American Express", date: "2026", badgeUrl: "https://img.shields.io/badge/Amex_Growth_Hack-Top_5_of_700-2E77BC?style=for-the-badge&logo=americanexpress&logoColor=white" },
    { name: "Google Cloud Fest Hackathon - 2nd Runner-Up", issuer: "Google Cloud", date: "2022", badgeUrl: "https://img.shields.io/badge/Google_Cloud_Hackathon-2nd_Runner_Up-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white" },
    { name: "Mphasis Curious Bot Challenge - 3rd Place", issuer: "Mphasis", date: "2021", badgeUrl: "https://img.shields.io/badge/Mphasis_Curious_Bot-3rd_Place-0077B5?style=for-the-badge&logo=mphasis&logoColor=white" }
  ],
  achievements: [
    "Top 5 of 700 Teams, American Express Growth Hack (2026) — led an 8-member team prototyping Amex Compass, an AI assistant for small businesses",
    "Multi-agent assistant at Amex cut an eight-step manual data-file setup from over 60 minutes to under 10 minutes",
    "Event-driven Java pipelines processing 160K+ files daily (peak 90 events/sec) with retries, DLQs and idempotent updates",
    "Thomson Reuters: 5,000+ legal documents/day across 20+ microservices — failures below 5%, latency down 20%, Playwright regression cut from 50% to 10%",
    "Mphasis: enterprise dispatch app automating allocation for 1,000+ engineers (+30% productivity) and a company-wide conversational AI assistant reducing support-channel load by over 20%",
    "Medicaid telehealth interoperability across Google Cloud Healthcare, Azure FHIR and HAPI FHIR; mentored 8 interns, two securing pre-placement offers"
  ],
  projects: [
    {
      title: "@Work Multi-Agent Assistant — American Express",
      url: "https://americanexpress.com",
      description: "Production multi-agent LLM assistant (LangGraph, LangChain, FastMCP) orchestrating 8 subagents and 10+ MCP tools for commercial data-file setup and corporate client enrolment. Intent routing, multi-turn context, natural-language revisions and human-in-the-loop approvals for state-changing operations cut an eight-step manual workflow from over 60 minutes to under 10. Backed by a RAG pipeline (OpenAI text-embedding-3, pgvector, bge-reranker) with Langfuse tracing and evaluations.",
      techStack: ["LangGraph", "LangChain", "FastMCP", "MCP", "FastAPI", "PostgreSQL", "pgvector", "Langfuse", "Java", "Spring Boot", "Vert.x"]
    },
    {
      title: "Conversational Analytics & NL2SQL Guardrails — American Express",
      url: "https://americanexpress.com",
      description: "Conversational analytics agent combining AG-UI streaming and A2UI-driven generative UI in React with Vert.x services for natural-language metric exploration and interactive visualization. Defence-in-depth guardrails for NL-to-SQL across agent, MCP and Java layers: AST-based validation (SQLGlot, JSQLParser), table allow-listing, operation restrictions, authorization and PII redaction. Also delivered consent/API-enrolment workflows and a product admin analytics dashboard (React/Redux, AG Chart, Spring Boot, Vert.x).",
      techStack: ["React", "Redux", "TypeScript", "AG-UI", "A2UI", "Vert.x", "Spring Boot", "SQLGlot", "Elasticsearch"]
    },
    {
      title: "Westlaw Legal Document Ingestion Pipeline — Thomson Reuters",
      url: "https://content.next.westlaw.com/practical-law/global/countries/european-union",
      description: "Owned architecture, system design and roadmap for migrating a five-module Thymeleaf MVC editorial portal to microservices and React (50+ legal editors). Architected XML/PDF ingestion across 20+ microservices processing 5,000+ legal documents daily — optimized XSLT brought rejection below 20%, async RabbitMQ pipelines with retries/DLQs cut failures below 5% and latency by 20%. Led Playwright automation (manual regression 50% → 10%) and Jenkins-to-GitHub Actions migration across 10+ repos.",
      techStack: ["Java", "Spring Boot", "React", "RabbitMQ", "XSLT", "Playwright", "GitHub Actions", "Microservices"]
    },
    {
      title: "Enterprise Dispatch, Conversational AI & FHIR Telehealth — Mphasis",
      url: "https://www.mphasis.com/home/services/cognitive/cognitive-guru-solution.html",
      description: "Built an enterprise dispatch application from scratch automating task allocation for 1,000+ engineers (+30% productivity, fewer unfulfilled assignments), and a company-wide conversational AI assistant (Microsoft LUIS, Bot Framework) for HR, insurance and policy support that reduced support-channel load by over 20%. Integrated Google Cloud Healthcare API, Azure FHIR and HAPI FHIR into a Medicaid telehealth portal for cross-platform interoperability.",
      techStack: ["Java", "Spring Boot", "Microsoft LUIS", "Bot Framework", "FHIR", "Google Cloud Healthcare", "Azure FHIR", "HAPI FHIR"]
    },
  ],
  skills: [
    { name: "LangGraph", category: "AI", badgeUrl: "https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langgraph&logoColor=white" },
    { name: "LangChain", category: "AI", badgeUrl: "https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" },
    { name: "FastMCP / MCP", category: "AI", badgeUrl: "https://img.shields.io/badge/FastMCP_%2F_MCP-000000?style=for-the-badge&logo=mcp&logoColor=white" },
    { name: "RAG & LLM Evals", category: "AI", badgeUrl: "https://img.shields.io/badge/RAG_%26_LLM_Evals-412991?style=for-the-badge&logo=openai&logoColor=white" },
    { name: "Langfuse", category: "AI", badgeUrl: "https://img.shields.io/badge/Langfuse-000000?style=for-the-badge&logo=langfuse&logoColor=white" },
    { name: "Java", category: "Language", badgeUrl: "https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" },
    { name: "Python", category: "Language", badgeUrl: "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" },
    { name: "TypeScript", category: "Language", badgeUrl: "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" },
    { name: "JavaScript", category: "Language", badgeUrl: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" },
    { name: "Spring Boot", category: "Framework", badgeUrl: "https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" },
    { name: "Vert.x", category: "Framework", badgeUrl: "https://img.shields.io/badge/Vert.x-000000?style=for-the-badge&logo=vertx&logoColor=white" },
    { name: "FastAPI", category: "Framework", badgeUrl: "https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" },
    { name: "React", category: "Framework", badgeUrl: "https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" },
    { name: "Redux", category: "Framework", badgeUrl: "https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white" },
    { name: "PostgreSQL / pgvector", category: "Database", badgeUrl: "https://img.shields.io/badge/PostgreSQL_%2F_pgvector-336791?style=for-the-badge&logo=postgresql&logoColor=white" },
    { name: "MongoDB", category: "Database", badgeUrl: "https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" },
    { name: "Redis", category: "Database", badgeUrl: "https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" },
    { name: "Elasticsearch / OpenSearch", category: "Database", badgeUrl: "https://img.shields.io/badge/Elasticsearch_%2F_OpenSearch-005571?style=for-the-badge&logo=elasticsearch&logoColor=white" },
    { name: "RabbitMQ", category: "Messaging", badgeUrl: "https://img.shields.io/badge/RabbitMQ-FF6600?style=for-the-badge&logo=rabbitmq&logoColor=white" },
    { name: "AWS", category: "Cloud", badgeUrl: "https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white" },
    { name: "Docker", category: "DevOps", badgeUrl: "https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" },
    { name: "GitHub Actions / Jenkins", category: "DevOps", badgeUrl: "https://img.shields.io/badge/GitHub_Actions_%2F_Jenkins-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" },
    { name: "JUnit / Jest", category: "Tool", badgeUrl: "https://img.shields.io/badge/JUnit_%2F_Jest-25A162?style=for-the-badge&logo=junit5&logoColor=white" },
    { name: "pytest / Playwright", category: "Tool", badgeUrl: "https://img.shields.io/badge/pytest_%2F_Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white" }
  ],
  specializations: [
    "Agentic AI & Multi-Agent Orchestration",
    "MCP Tool Calling & RAG / LLM Evals",
    "Distributed & Event-Driven Systems",
    "Microservices Architecture & Modernization",
    "Full-Stack Engineering (Java · React · TypeScript)",
    "Generative UI (AG-UI / A2UI)",
    "High-Volume Transaction Systems",
    "Cloud & CI/CD Automation (AWS · Docker · GitHub Actions)"
  ],
  interests: [
    "Building scalable SAAS platforms",
    "Automation and productivity tools",
    "Security research",
    "AI integration and working with automation tools",
    "Chrome extensions and browser tools",
    "Anything Tech that has Research Involved :)"
  ],
  openSource: {
    projects: {
      title: "Github Projects",
      subtitle: "Contributions to the community",
      categories: [
        {
          "name": "AI & LLM Applications",
          "items": [
            {
              "name": "Gemini AI Chat",
              "url": "https://github.com/nandan-thakur/gemini-ai",
              "description": "Streamlit chat application powered by Google's Gemini Pro and Vision models"
            },
            {
              "name": "GenAI Cold Email Generator",
              "url": "https://github.com/nandan-thakur/genai-cold-email-generator",
              "description": "Cold email generator for services companies using Groq, LangChain, and Streamlit"
            },
            {
              "name": "Log Classification",
              "url": "https://github.com/nandan-thakur/log-classification",
              "description": "Hybrid classification framework using Regex, Sentence Transformers, and LLMs"
            }
          ]
        },
        {
          "name": "Web Applications",
          "items": [
            {
              "name": "Bharat Sathi",
              "url": "https://github.com/nandan-thakur/bharat-sathi",
              "description": "Next.js application for accessing and visualizing government data from data.gov.in APIs"
            },
            {
              "name": "FinTrack",
              "url": "https://github.com/nandan-thakur/fintrack",
              "description": "Personal finance manager built with React and Firebase for tracking income and expenses"
            },
            {
              "name": "Salary Tax Calculator",
              "url": "https://github.com/nandan-thakur/salary-tax-calculator",
              "description": "React application to calculate and compare Indian income tax under Old vs New regimes"
            },
            {
              "name": "TaskFlow",
              "url": "https://github.com/nandan-thakur/task-tracker",
              "description": "Modern task management application built with React, Vite, and Tailwind CSS"
            }
          ]
        },
        {
          "name": "Utilities & Developer Tools",
          "items": [
            {
              "name": "Google Scraper",
              "url": "https://github.com/nandan-thakur/google-scraper",
              "description": "A web scraping tool written in Go"
            },
            {
              "name": "File Flattener",
              "url": "https://github.com/nandan-thakur/file-flattener",
              "description": "Python utility to recursively extract and flatten files from nested directories"
            },
            {
              "name": "React Learning Lab",
              "url": "https://github.com/nandan-thakur/react-learning-lab",
              "description": "React + TypeScript + Vite template for experimenting with modern web development"
            }
          ]
        }
      ]
    },
  },
  images: [
     {
      title: "First Day at New Job",
      url: withBase("/images/first-day-at-new-job.jpeg"),
      source: "Amex",
      contextLink: "https://larapush.com"
    },
    {
      title: "Nandan at First Job",
      url: withBase("/images/my-first-job.jpeg"),
      source: "Mphasis",
      contextLink: "https://nandan-thakur.github.io"
    },
    {
      title: "First Job Outing",
      url: withBase("/images/first-job-outing.jpeg"),
      source: "Chittardurga Trip",
      contextLink: "https://nandan-thakur.github.io"
    },
    {
      title: "At My Second Job",
      url: withBase("/images/my-second-job.jpeg"),
      source: "TR",
      contextLink: "https://nandan-thakur.github.io"
    },
    {
      title: "Nandan on Going to College",
      url: withBase("/images/me-going-college.png"),
      source: "College Days",
      contextLink: "https://nandan-thakur.github.io"
    },
  ]
};