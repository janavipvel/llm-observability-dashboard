const STYLES: Record<string, string> = {
  Google: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Anthropic: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  OpenAI: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export function ProviderBadge({ provider }: { provider: string }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-medium ${
        STYLES[provider] || "bg-zinc-800 text-zinc-300 border-zinc-700"
      }`}
    >
      {provider}
    </span>
  );
}