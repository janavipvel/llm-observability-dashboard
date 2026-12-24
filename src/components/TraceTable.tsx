"use client";

import { useState } from "react";
import { Search, CheckCircle2, XCircle, X } from "lucide-react";
import { LLMTrace } from "@/data/mockData";

export function TraceTable({ traces }: { traces: LLMTrace[] }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<LLMTrace | null>(null);

  const filtered = traces.filter(
    (t) =>
      t.model.toLowerCase().includes(search.toLowerCase()) ||
      t.prompt.toLowerCase().includes(search.toLowerCase()) ||
      t.provider.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-sm font-semibold text-zinc-100">Recent Traces</h2>
          <p className="text-xs text-zinc-400">
            Click any row to inspect the full prompt, response, and span metadata
          </p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Filter model, prompt, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500 w-full sm:w-64"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400">
              <th className="py-3 px-2 font-medium">Trace ID</th>
              <th className="py-3 px-2 font-medium">Model</th>
              <th className="py-3 px-2 font-medium">Prompt Preview</th>
              <th className="py-3 px-2 font-medium">Tokens</th>
              <th className="py-3 px-2 font-medium">Latency</th>
              <th className="py-3 px-2 font-medium">Cost</th>
              <th className="py-3 px-2 font-medium">Eval</th>
              <th className="py-3 px-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {filtered.map((trace) => (
              <tr
                key={trace.id}
                onClick={() => setSelected(trace)}
                className="hover:bg-zinc-800/50 cursor-pointer transition-colors"
              >
                <td className="py-3 px-2 font-mono text-indigo-400">{trace.id}</td>
                <td className="py-3 px-2">
                  <span className="bg-zinc-800 text-zinc-200 px-2 py-0.5 rounded font-medium">
                    {trace.model}
                  </span>
                </td>
                <td className="py-3 px-2 text-zinc-300 max-w-xs truncate">
                  {trace.prompt}
                </td>
                <td className="py-3 px-2 text-zinc-400">
                  {trace.promptTokens + trace.completionTokens}
                </td>
                <td
                  className={`py-3 px-2 font-medium ${
                    trace.latencyMs > 2000 ? "text-amber-400" : "text-zinc-200"
                  }`}
                >
                  {trace.latencyMs} ms
                </td>
                <td className="py-3 px-2 text-zinc-300">
                  ${trace.costUsd.toFixed(4)}
                </td>
                <td className="py-3 px-2 text-zinc-300">{trace.evalScore}%</td>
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
          <div className="bg-zinc-950 border-l border-zinc-800 w-full max-w-lg h-full p-6 overflow-y-auto flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-mono text-indigo-400">
                  {selected.id}
                </span>
                <h3 className="text-base font-semibold text-zinc-100">
                  Trace Inspector
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                <p className="text-zinc-400">Provider / Model</p>
                <p className="text-zinc-100 font-medium mt-1">
                  {selected.provider} · {selected.model}
                </p>
              </div>
              <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                <p className="text-zinc-400">Latency</p>
                <p className="text-zinc-100 font-medium mt-1">
                  {selected.latencyMs} ms
                </p>
              </div>
              <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                <p className="text-zinc-400">Token Breakdown</p>
                <p className="text-zinc-100 font-medium mt-1">
                  {selected.promptTokens} in / {selected.completionTokens} out
                </p>
              </div>
              <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                <p className="text-zinc-400">Estimated Cost</p>
                <p className="text-zinc-100 font-medium mt-1">
                  ${selected.costUsd.toFixed(4)}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                Prompt
              </h4>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 text-sm text-zinc-200 whitespace-pre-wrap">
                {selected.prompt}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                Model Output
              </h4>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 text-sm text-zinc-200 whitespace-pre-wrap">
                {selected.response}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}