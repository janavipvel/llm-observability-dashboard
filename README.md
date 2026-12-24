# LLM Observability Dashboard

A lightweight web dashboard for monitoring LLM API calls across OpenAI, Anthropic, and Google models. It tracks latency, token usage, estimated spend, error rates, and individual prompt/response logs in one place, backed by a simple REST API for live ingestion.

- **Repository:** https://github.com/janavipvel/llm-observability-dashboard
- **Live Demo:** https://YOUR-VERCEL-URL.vercel.app

## Problem

When an app uses multiple LLM providers, three issues show up quickly:
- Latency spikes (especially P95) are hard to spot across models without a time-series view.
- Token usage and API spend add up with no per-request breakdown.
- Debugging timeouts or bad responses means digging through raw server logs.

## Solution

This project gives you a single Next.js app that aggregates key metrics, plots latency and traffic trends, lets you inspect individual traces in a slide-over drawer, and exposes `POST /api/traces` so any Python or Node.js script can send real telemetry.

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Charts & Icons:** Recharts, Lucide React
- **Hosting:** GitHub + Vercel

## Structure

```text
src/
├── app/
│   ├── api/traces/route.ts   # GET (fetch) and POST (ingest) trace logs
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Dashboard layout, KPI cards, live simulation
├── components/
│   ├── Charts.tsx            # Latency area chart & model traffic bar chart
│   └── TraceTable.tsx        # Searchable table & trace inspector drawer
└── data/
    └── mockData.ts           # LLMTrace type and initial seed data
