# LLM Observability Dashboard

A lightweight web dashboard for monitoring LLM API calls across OpenAI, Anthropic, and Google models. It tracks latency, token usage, estimated spend, error rates, and individual prompt/response logs in one place, backed by a simple REST API for live ingestion.

- **Repository:** https://github.com/janavipvel/llm-observability-dashboard
- **Live Demo:** https://llm-observability-dashboard-eight.vercel.app

## Problem

When an app uses multiple LLM providers, three issues show up quickly:
- Latency spikes (especially P95) are hard to spot across models without a time-series view.
- Token usage and API spend add up with no per-request breakdown.
- Debugging timeouts or bad responses means digging through raw server logs.

## Solution

This project gives you a single Next.js app that aggregates key metrics, switches between **Overview**, **Traces**, **Cost & Tokens**, and **API Docs** views, plots latency and traffic trends, lets you search/filter/export traces and inspect individual logs in a slide-over drawer, and exposes `GET` / `POST` / `DELETE` `/api/traces` so any Python or Node.js script can send real telemetry.

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Charts & Icons:** Recharts, Lucide React
- **CI/CD & Hosting:** GitHub Actions + Vercel

## Structure

```text
├── .github/workflows/
│   └── ci.yml                # Lint and production build workflow
├── scripts/
│   └── log_trace.py          # Python helper to post traces to /api/traces
└── src/
    ├── app/
    │   ├── api/traces/route.ts   # GET (fetch), POST (ingest), DELETE (reset)
    │   ├── globals.css           # Dark theme styling and font setup
    │   ├── layout.tsx            # Root layout and metadata
    │   └── page.tsx              # Dashboard shell, tab switching, KPI cards
    ├── components/
    │   ├── Charts.tsx            # Latency area chart & model traffic bar chart
    │   ├── KpiCard.tsx           # Metric cards with delta badges
    │   ├── ProviderBadge.tsx     # Provider pill badge (Google, OpenAI, Anthropic)
    │   ├── Sidebar.tsx           # Navigation sidebar (Overview, Traces, Cost & Tokens, API Docs)
    │   ├── Topbar.tsx            # Timeframe switch, Reset & Simulate Trace controls
    │   └── TraceTable.tsx        # Search, status filters, CSV export, inspector drawer & Copy JSON
    └── data/
        └── mockData.ts           # LLMTrace type and initial seed data
