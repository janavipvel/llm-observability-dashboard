export interface LLMTrace {
  id: string;
  timestamp: string;
  provider: "OpenAI" | "Anthropic" | "Google";
  model: string;
  prompt: string;
  response: string;
  promptTokens: number;
  completionTokens: number;
  latencyMs: number;
  costUsd: number;
  status: "success" | "error";
  evalScore: number; // 0 to 100
}

export const INITIAL_TRACES: LLMTrace[] = [
  {
    id: "tr_8f92a1",
    timestamp: "2026-12-24 21:20:14",
    provider: "Google",
    model: "gemini-2.5-flash",
    prompt: "Summarize Q4 server latency anomalies from the attached JSON.",
    response: "Three latency spikes occurred between 02:00 and 04:15 UTC, peaking at 2,410ms due to DB connection pool exhaustion.",
    promptTokens: 420,
    completionTokens: 128,
    latencyMs: 640,
    costUsd: 0.0004,
    status: "success",
    evalScore: 96,
  },
  {
    id: "tr_7c31b4",
    timestamp: "2026-12-24 21:18:02",
    provider: "Anthropic",
    model: "claude-sonnet-4",
    prompt: "Refactor the authentication middleware to handle expired JWTs gracefully.",
    response: "Updated verifyToken() to return HTTP 401 with code 'TOKEN_EXPIRED' instead of throwing an unhandled exception.",
    promptTokens: 890,
    completionTokens: 340,
    latencyMs: 1420,
    costUsd: 0.0078,
    status: "success",
    evalScore: 94,
  },
  {
    id: "tr_6a10d9",
    timestamp: "2026-12-24 21:15:45",
    provider: "OpenAI",
    model: "gpt-4o",
    prompt: "Extract structured invoice fields (vendor, total, date) from OCR text.",
    response: "TimeoutError: Upstream provider did not respond within 5000ms threshold.",
    promptTokens: 1120,
    completionTokens: 0,
    latencyMs: 5012,
    costUsd: 0.0028,
    status: "error",
    evalScore: 0,
  },
  {
    id: "tr_5e44c2",
    timestamp: "2026-12-24 21:12:30",
    provider: "Google",
    model: "gemini-2.5-pro",
    prompt: "Generate a SQL query to find users with >3 failed logins in 10 mins.",
    response: "SELECT user_id, COUNT(*) FROM auth_logs WHERE status='FAIL' AND created_at > NOW() - INTERVAL '10 minutes' GROUP BY user_id HAVING COUNT(*) > 3;",
    promptTokens: 310,
    completionTokens: 95,
    latencyMs: 1180,
    costUsd: 0.0019,
    status: "success",
    evalScore: 98,
  },
  {
    id: "tr_4b88f1",
    timestamp: "2026-12-24 21:08:11",
    provider: "Anthropic",
    model: "claude-sonnet-4",
    prompt: "Draft a polite escalation email for a delayed enterprise deployment.",
    response: "Subject: Update on Deployment Timeline – We have identified a configuration mismatch in staging and expect resolution within 4 hours.",
    promptTokens: 250,
    completionTokens: 210,
    latencyMs: 980,
    costUsd: 0.0039,
    status: "success",
    evalScore: 91,
  },
];

export const TIMESERIES_DATA = [
  { time: "18:00", avgLatency: 820, p95Latency: 1450, tokens: 12400, cost: 0.14 },
  { time: "18:30", avgLatency: 760, p95Latency: 1320, tokens: 15800, cost: 0.19 },
  { time: "19:00", avgLatency: 1150, p95Latency: 2100, tokens: 22100, cost: 0.28 },
  { time: "19:30", avgLatency: 940, p95Latency: 1680, tokens: 19400, cost: 0.23 },
  { time: "20:00", avgLatency: 880, p95Latency: 1510, tokens: 24500, cost: 0.31 },
  { time: "20:30", avgLatency: 1340, p95Latency: 2490, tokens: 31200, cost: 0.42 },
  { time: "21:00", avgLatency: 910, p95Latency: 1600, tokens: 27800, cost: 0.35 },
];

export const MODEL_DISTRIBUTION = [
  { name: "gemini-2.5-flash", requests: 420, color: "#6366f1" },
  { name: "claude-sonnet-4", requests: 290, color: "#8b5cf6" },
  { name: "gpt-4o", requests: 185, color: "#10b981" },
  { name: "gemini-2.5-pro", requests: 120, color: "#f59e0b" },
];