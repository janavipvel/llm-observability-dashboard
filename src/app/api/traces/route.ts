import { NextResponse } from "next/server";
import { INITIAL_TRACES, LLMTrace } from "@/data/mockData";

let traces: LLMTrace[] = [...INITIAL_TRACES];

export async function GET() {
  return NextResponse.json({ traces });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newTrace: LLMTrace = {
    id: `tr_${Math.random().toString(36).substring(2, 8)}`,
    timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
    provider: body.provider || "Google",
    model: body.model || "gemini-2.5-flash",
    prompt: body.prompt || "",
    response: body.response || "",
    promptTokens: Number(body.promptTokens) || 0,
    completionTokens: Number(body.completionTokens) || 0,
    latencyMs: Number(body.latencyMs) || 0,
    costUsd: Number(body.costUsd) || 0,
    status: body.status === "error" ? "error" : "success",
    evalScore: Number(body.evalScore) || 95,
  };

  traces = [newTrace, ...traces];
  return NextResponse.json({ trace: newTrace }, { status: 201 });
}

export async function DELETE() {
  traces = [...INITIAL_TRACES];
  return NextResponse.json({ traces });
}