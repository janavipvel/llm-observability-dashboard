"use client";

import { useState } from "react";
import { Search, CheckCircle2, XCircle, X, Download } from "lucide-react";
import { LLMTrace } from "@/data/mockData";
import { ProviderBadge } from "@/components/ProviderBadge";

export function TraceTable({ traces }: { traces: LLMTrace[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "success" | "error">("all");
  const [selected, setSelected] = useState<LLMTrace | null>(null);

  const filtered = traces.filter((t) => {
    const matchesSearch =
      t.model.toLowerCase().includes(search.toLowerCase()) ||
      t.prompt.toLowerCase().includes(search.toLowerCase()) ||
      t.provider.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const exportCsv = () => {
    const header = "id,timestamp,provider,model,promptTokens,completionTokens,latencyMs,costUsd,status,evalScore";
    const rows = filtered.map(
      (t) => `${t.id},${t.timestamp},${t.provider},${t.model},${t.promptTokens},${t.completionTokens},${t.latencyMs},${t.costUsd},${t.status},${t.evalScore}`
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "llm-traces.csv";
    a.click();
  };

  return (
    <div className="bg-[#0e0e11] border border-zinc-800/80 rounded-lg p-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">Recent Traces</h2>
          <p className="text-xs text-zinc-500">Click any row to inspect prompt, output, and span metadata</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-md p-0.5 text-[11px]">
            {(["all", "success", "error"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2 py-1 rounded capitalize cursor-pointer transition-colors ${
                  statusFilter === s ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {s === "success" ? "OK" : s === "error" ? "ERR" : "All"}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Filter traces..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 rounded-md pl-8 pr-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600 w-48"
            />
          </div>

          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-zinc-800 text-xs text-zinc-300 hover:bg-zinc-800 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500">
              <th className="py-2.5 px-2 font-medium">Trace ID</th>
              <th className="py-2.5 px-2 font-medium">Provider</th>
              <th className="py-2.5 px-2 font-medium">Model</th>
              <th className="py-2.5 px-2 font-medium">Prompt</th>
              <th className="py-2.5 px-2 font-medium">Tokens</th>
              <th className="py-2.5 px-2 font-medium">Latency</th>
              <th className="py-2.5 px-2 font-medium">Cost</th>
              <th className="py-2.5 px-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {filtered.map((trace) => (
              <tr
                key={trace.id}
                onClick={() => setSelected(trace)}
                className="hover:bg-zinc-900/70 cursor-pointer transition-colors"
              >
                <td className="py-3 px-2 font-mono text-zinc-300">{trace.id}</td>
                <td className="py-3 px-2"><ProviderBadge provider={trace.provider} /></td>
                <td className="py-3 px-2 font-mono text-zinc-400">{trace.model}</td>
                <td className="py-3 px-2 text-zinc-300 max-w-xs truncate">{trace.prompt}</td>
                <td className="py-3 px-2 font-mono tabular-nums text-zinc-400">
                  {trace.promptTokens + trace.completionTokens}
                </td>
                <td className={`py-3 px-2 font-mono tabular-nums ${trace.latencyMs > 2000 ? "text-amber-400" : "text-zinc-200"}`}>
                  {trace.latencyMs}ms
                </td>
                <td className="py-3 px-2 font-mono tabular-nums text-zinc-300">${trace.costUsd.toFixed(4)}</td>
                <td className="py-3 px-2">
                  {trace.status === "success" ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> OK
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-rose-400">
                      <XCircle className="w-3.5 h-3.5" /> ERR
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-end z-50">
          <div className="bg-[#0c0c0f] border-l border-zinc-800 w-full max-w-lg h-full p-6 overflow-y-auto flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-mono text-emerald-400">{selected.id}</span>
                <h3 className="text-sm font-semibold text-zinc-100 mt-0.5">Trace Inspector</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigator.clipboard.writeText(JSON.stringify(selected, null, 2))}
                  className="text-[11px] px-2.5 py-1 rounded-md border border-zinc-800 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
                >
                  Copy JSON
                </button>
                <button onClick={() => setSelected(null)} className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-zinc-900/70 p-3 rounded-md border border-zinc-800">
                <p className="text-zinc-500">Model</p>
                <p className="text-zinc-100 font-mono mt-1">{selected.model}</p>
              </div>
              <div className="bg-zinc-900/70 p-3 rounded-md border border-zinc-800">
                <p className="text-zinc-500">Latency</p>
                <p className="text-zinc-100 font-mono mt-1">{selected.latencyMs}ms</p>
              </div>
              <div className="bg-zinc-900/70 p-3 rounded-md border border-zinc-800">
                <p className="text-zinc-500">Tokens</p>
                <p className="text-zinc-100 font-mono mt-1">
                  {selected.promptTokens} in / {selected.completionTokens} out
                </p>
              </div>
              <div className="bg-zinc-900/70 p-3 rounded-md border border-zinc-800">
                <p className="text-zinc-500">Cost</p>
                <p className="text-zinc-100 font-mono mt-1">${selected.costUsd.toFixed(4)}</p>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Prompt</h4>
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-md p-3.5 text-xs text-zinc-200 whitespace-pre-wrap">
                {selected.prompt}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Model Output</h4>
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-md p-3.5 text-xs font-mono text-zinc-200 whitespace-pre-wrap">
                {selected.response}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}