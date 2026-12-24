"use client";

import { Plus, RotateCcw } from "lucide-react";

const RANGES = ["1H", "24H", "7D", "30D"];

export function Topbar({
  range,
  onRangeChange,
  onSimulate,
  onReset,
}: {
  range: string;
  onRangeChange: (r: string) => void;
  onSimulate: () => void;
  onReset: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-zinc-500">production</span>
        <span className="text-zinc-700">/</span>
        <span className="text-zinc-200 font-medium">observability</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center bg-zinc-900 border border-zinc-800 rounded-md p-0.5">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => onRangeChange(r)}
              className={`px-2 py-1 text-[11px] font-medium rounded cursor-pointer transition-colors ${
                range === r
                  ? "bg-zinc-800 text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <button
          onClick={onReset}
          title="Reset to seed traces"
          className="p-2 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onSimulate}
          className="inline-flex items-center gap-1.5 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-medium px-3 py-1.5 rounded-md transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Simulate Trace
        </button>
      </div>
    </header>
  );
}