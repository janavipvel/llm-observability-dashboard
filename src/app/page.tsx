"use client";

import { useEffect, useState } from "react";
import { Activity, Clock, Coins, AlertTriangle, Plus } from "lucide-react";
import { DashboardCharts } from "@/components/Charts";
import { TraceTable } from "@/components/TraceTable";
import { INITIAL_TRACES, LLMTrace } from "@/data/mockData";

export default function Home() {
  const [traces, setTraces] = useState<LLMTrace[]>(INITIAL_TRACES);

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

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2.5">
              <Activity className="w-6 h-6 text-indigo-500" />
              LLM Observability Dashboard
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Real-time monitoring for traces, latency, token spend, and evaluations
            </p>
          </div>
          <button
            onClick={simulateTrace}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Simulate Live Trace
          </button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            title="Total Traces"
            value={totalRequests.toString()}
            sub="Live API & seed logs"
            icon={<Activity className="w-4 h-4 text-indigo-400" />}
          />
          <KpiCard
            title="Avg Latency"
            value={`${avgLatency} ms`}
            sub="Target < 1200 ms"
            icon={<Clock className="w-4 h-4 text-emerald-400" />}
          />
          <KpiCard
            title="Total Spend"
            value={`$${totalCost.toFixed(4)}`}
            sub="Across all models"
            icon={<Coins className="w-4 h-4 text-amber-400" />}
          />
          <KpiCard
            title="Error Rate"
            value={`${errorRate}%`}
            sub={`${errorCount} failed request(s)`}
            icon={<AlertTriangle className="w-4 h-4 text-rose-400" />}
          />
        </section>

        <DashboardCharts />
        <TraceTable traces={traces} />
      </div>
    </main>
  );
}

function KpiCard({
  title,
  value,
  sub,
  icon,
}: {
  title: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>{title}</span>
        {icon}
      </div>
      <div className="text-2xl font-bold text-zinc-100">{value}</div>
      <div className="text-xs text-zinc-500">{sub}</div>
    </div>
  );
}