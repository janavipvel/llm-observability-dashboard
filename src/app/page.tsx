"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { KpiCard } from "@/components/KpiCard";
import { DashboardCharts } from "@/components/Charts";
import { TraceTable } from "@/components/TraceTable";
import { INITIAL_TRACES, LLMTrace } from "@/data/mockData";

export default function Home() {
  const [traces, setTraces] = useState<LLMTrace[]>(INITIAL_TRACES);
  const [activeTab, setActiveTab] = useState("overview");
  const [range, setRange] = useState("24H");

  useEffect(() => {
    fetch("/api/traces")
      .then((res) => res.json())
      .then((data) => {
        if (data.traces) setTraces(data.traces);
      })
      .catch(() => {});
  }, []);

  const totalRequests = traces.length;
  const avgLatency = Math.round(
    traces.reduce((sum, t) => sum + t.latencyMs, 0) / (totalRequests || 1)
  );
  const totalCost = traces.reduce((sum, t) => sum + t.costUsd, 0);
  const totalPromptTokens = traces.reduce((sum, t) => sum + t.promptTokens, 0);
  const totalCompletionTokens = traces.reduce(
    (sum, t) => sum + t.completionTokens,
    0
  );
  const errorCount = traces.filter((t) => t.status === "error").length;
  const errorRate = ((errorCount / (totalRequests || 1)) * 100).toFixed(1);

  const simulateTrace = async () => {
    const res = await fetch("/api/traces", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        provider: "Google",
        model: "gemini-2.5-flash",
        prompt: "Test observability ping: Check token throughput.",
        response: "Throughput healthy. All spans captured via API.",
        promptTokens: Math.floor(Math.random() * 400) + 100,
        completionTokens: Math.floor(Math.random() * 200) + 50,
        latencyMs: Math.floor(Math.random() * 800) + 350,
        costUsd: 0.0006,
        status: "success",
        evalScore: 97,
      }),
    });
    const data = await res.json();
    if (data.trace) setTraces((prev) => [data.trace, ...prev]);
  };

  const resetTraces = async () => {
    const res = await fetch("/api/traces", { method: "DELETE" });
    const data = await res.json();
    if (data.traces) setTraces(data.traces);
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] text-zinc-100">
      <Sidebar activeTab={activeTab} onSelect={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          range={range}
          onRangeChange={setRange}
          onSimulate={simulateTrace}
          onReset={resetTraces}
        />

        <main className="flex-1 p-6 space-y-6 max-w-7xl w-full mx-auto">
          {activeTab === "overview" && (
            <>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                  Overview
                </h1>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Telemetry window: last {range} · Real-time multi-provider logs
                </p>
              </div>
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                  label="Total Traces"
                  value={totalRequests.toString()}
                  delta="+12.4%"
                  sub="Captured spans"
                />
                <KpiCard
                  label="Avg Latency"
                  value={`${avgLatency} ms`}
                  delta="-8.1%"
                  sub="Target < 1200 ms"
                />
                <KpiCard
                  label="Total Spend"
                  value={`$${totalCost.toFixed(4)}`}
                  delta="+2.3%"
                  sub="USD across models"
                />
                <KpiCard
                  label="Error Rate"
                  value={`${errorRate}%`}
                  delta={`${errorCount} err`}
                  positive={errorCount === 0}
                  sub="Failed or timed out"
                />
              </section>
              <DashboardCharts />
              <TraceTable traces={traces} />
            </>
          )}

          {activeTab === "traces" && (
            <>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                  Traces
                </h1>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Full log of captured LLM requests, prompts, and outputs
                </p>
              </div>
              <TraceTable traces={traces} />
            </>
          )}

          {activeTab === "costs" && (
            <>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                  Cost & Tokens
                </h1>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Token usage and spend breakdown across models
                </p>
              </div>
              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <KpiCard
                  label="Total Spend"
                  value={`$${totalCost.toFixed(4)}`}
                  delta={range}
                  sub="Estimated USD"
                />
                <KpiCard
                  label="Prompt Tokens"
                  value={totalPromptTokens.toLocaleString()}
                  delta="Input"
                  sub="Across all traces"
                />
                <KpiCard
                  label="Completion Tokens"
                  value={totalCompletionTokens.toLocaleString()}
                  delta="Output"
                  sub="Across all traces"
                />
              </section>
              <div className="bg-[#0e0e11] border border-zinc-800/80 rounded-lg p-5 overflow-x-auto">
                <h2 className="text-sm font-semibold text-zinc-100 mb-3">
                  Spend by Trace
                </h2>
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-500">
                      <th className="py-2 px-2">Model</th>
                      <th className="py-2 px-2">Provider</th>
                      <th className="py-2 px-2">Input Tokens</th>
                      <th className="py-2 px-2">Output Tokens</th>
                      <th className="py-2 px-2">Cost (USD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {traces.map((t) => (
                      <tr key={t.id} className="hover:bg-zinc-900/60">
                        <td className="py-2.5 px-2 font-mono text-zinc-200">{t.model}</td>
                        <td className="py-2.5 px-2 text-zinc-400">{t.provider}</td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-zinc-300">{t.promptTokens}</td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-zinc-300">{t.completionTokens}</td>
                        <td className="py-2.5 px-2 font-mono tabular-nums text-emerald-400">${t.costUsd.toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "api" && (
            <>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                  API Docs
                </h1>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Send live traces to your dashboard from Python or cURL
                </p>
              </div>
              <div className="bg-[#0e0e11] border border-zinc-800/80 rounded-lg p-5 space-y-4 text-xs">
                <div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono mr-2">
                    POST
                  </span>
                  <span className="font-mono text-zinc-200">/api/traces</span>
                </div>
                <pre className="bg-zinc-950 border border-zinc-800 rounded-md p-4 overflow-x-auto font-mono text-zinc-300">
{`curl -X POST http://localhost:3000/api/traces \\
  -H "Content-Type: application/json" \\
  -d '{
    "provider": "Google",
    "model": "gemini-2.5-flash",
    "prompt": "Hello",
    "response": "Hi there!",
    "promptTokens": 10,
    "completionTokens": 12,
    "latencyMs": 320,
    "costUsd": 0.0002,
    "status": "success",
    "evalScore": 98
  }'`}
                </pre>
                <div>
                  <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 font-mono mr-2">
                    DELETE
                  </span>
                  <span className="font-mono text-zinc-200">/api/traces</span>
                  <span className="text-zinc-500 ml-2">— Resets traces to seed data</span>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}