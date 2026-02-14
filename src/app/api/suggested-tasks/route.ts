import { NextRequest, NextResponse } from "next/server";
import { defaultSuggestedTasks } from "@/lib/api-defaults";
import { readJsonFile, writeTextFile } from "@/lib/workspace";

export async function GET() {
  const tasks = await readJsonFile("state/suggested-tasks.json", defaultSuggestedTasks);
  return NextResponse.json({ tasks });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { id: string; action: "approved" | "rejected" };
  const tasks = await readJsonFile("state/suggested-tasks.json", defaultSuggestedTasks);
  const next = tasks.map((task: { id: string; status: string }) => (task.id === body.id ? { ...task, status: body.action } : task));
  await writeTextFile("state/suggested-tasks.json", JSON.stringify(next, null, 2));
  return NextResponse.json({ ok: true, tasks: next });
}
