"use client";

import { Activity, Layers, DollarSign, Terminal, ShieldCheck } from "lucide-react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "traces", label: "Traces", icon: Layers },
  { id: "costs", label: "Cost & Tokens", icon: DollarSign },
  { id: "api", label: "API Docs", icon: Terminal },
];

export function Sidebar({
  activeTab,
  onSelect,
}: {
  activeTab: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="hidden md:flex w-56 shrink-0 flex-col border-r border-zinc-800/80 bg-[#0c0c0f] min-h-screen px-3 py-5">
      <div className="flex items-center gap-2.5 px-2 mb-8">
        <div className="w-6 h-6 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <span className="text-sm font-semibold tracking-tight text-zinc-100">
          llm.trace
        </span>
      </div>

      <nav className="space-y-1 flex-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-zinc-800/80 text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800/80 pt-4 px-2 space-y-2">
        <div className="flex items-center gap-2 text-[11px] text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Ingestion API Online
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
          <ShieldCheck className="w-3.5 h-3.5" />
          In-Memory Mode
        </div>
      </div>
    </aside>
  );
}