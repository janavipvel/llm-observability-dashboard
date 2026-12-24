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
  const avgLatency = Math.round(traces.reduce((sum, t) => sum + t.latencyMs, 0) / (totalRequests || 1));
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

  const resetTraces = async () => {
    const res = await fetch("/api/traces", { method: "DELETE" });
    const data = await res.json();
    if (data.traces) setTraces(data.traces);
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] text-zinc-100">
      <Sidebar activeTab={activeTab} onSelect={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar range={range} onRangeChange={setRange} onSimulate={simulateTrace} onReset={resetTraces} />
        <main className="flex-1 p-6 space-y-6 max-w-7xl w-full mx-auto">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-zinc-100">Overview</h1>
            <p className="text-xs text-zinc-500 mt-0.5">Telemetry window: last {range} · Real-time multi-provider logs</p>
          </div>
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard label="Total Traces" value={totalRequests.toString()} delta="+12.4%" sub="Captured spans" />
            <KpiCard label="Avg Latency" value={`${avgLatency} ms`} delta="-8.1%" sub="Target < 1200 ms" />
            <KpiCard label="Total Spend" value={`$${totalCost.toFixed(4)}`} delta="+2.3%" sub="USD across models" />
            <KpiCard label="Error Rate" value={`${errorRate}%`} delta={`${errorCount} err`} positive={errorCount === 0} sub="Failed or timed out" />
          </section>
          <DashboardCharts />
          <TraceTable traces={traces} />
        </main>
      </div>
    </div>
  );
}