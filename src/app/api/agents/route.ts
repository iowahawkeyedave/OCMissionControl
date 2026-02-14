import { NextResponse } from "next/server";
import { defaultAgents } from "@/lib/api-defaults";
import { readJsonFile } from "@/lib/workspace";

export async function GET() {
  const agents = await readJsonFile("agents/registry.json", defaultAgents);
  const healthyAgents = agents.filter((a: { status: string }) => a.status === "healthy").length;
  const unhealthyAgents = agents.length - healthyAgents;
  return NextResponse.json({
    agents,
    activeAgents: agents.length,
    healthyAgents,
    unhealthyAgents,
    activeSubAgents: Math.max(0, agents.length * 2 - 1),
  });
}
