export function KpiCard({
  label,
  value,
  delta,
  positive = true,
  sub,
}: {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  sub: string;
}) {
  return (
    <div className="bg-[#0e0e11] border border-zinc-800/80 rounded-lg p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>{label}</span>
        <span
          className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
            positive
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-rose-500/10 text-rose-400"
          }`}
        >
          {delta}
        </span>
      </div>
      <div className="text-2xl font-semibold tracking-tight font-mono tabular-nums text-zinc-100 mt-2">
        {value}
      </div>
      <div className="text-[11px] text-zinc-500 mt-1">{sub}</div>
    </div>
  );
}