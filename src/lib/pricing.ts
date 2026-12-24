const RATES_PER_1K: Record<string, { input: number; output: number }> = {
  "gemini-2.5-flash": { input: 0.0001, output: 0.0004 },
  "gemini-2.5-pro": { input: 0.00125, output: 0.005 },
  "claude-sonnet-4": { input: 0.003, output: 0.015 },
  "gpt-4o": { input: 0.0025, output: 0.01 },
};

export function calculateCostUsd(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  const rate = RATES_PER_1K[model] || { input: 0.001, output: 0.002 };
  return (promptTokens / 1000) * rate.input + (completionTokens / 1000) * rate.output;
}
