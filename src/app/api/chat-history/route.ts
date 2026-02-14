import path from "node:path";
import { promises as fs } from "node:fs";
import { NextRequest, NextResponse } from "next/server";
import { resolveWorkspacePath } from "@/lib/workspace";

async function readJsonl(filePath: string) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  } catch {
    return [] as Array<{ id: string; role: string; content: string; channel: string; ts: string; session: string }>;
  }
}

export async function GET(req: NextRequest) {
  const session = req.nextUrl.searchParams.get("session") ?? "default";
  const channel = req.nextUrl.searchParams.get("channel");
  const limit = Number(req.nextUrl.searchParams.get("limit") ?? "100");
  const dir = resolveWorkspacePath("state/transcripts");

  let sessions: string[] = [];
  try {
    sessions = (await fs.readdir(dir)).filter((f) => f.endsWith(".jsonl")).map((f) => f.replace(/\.jsonl$/, ""));
  } catch {
    sessions = ["default"];
  }

  const allMessages = (await readJsonl(path.join(dir, `${session}.jsonl`))) as Array<{ id: string; role: "user" | "assistant"; content: string; channel: string; ts: string; session: string }>;
  const filtered = allMessages
    .filter((msg) => (channel ? msg.channel === channel : true))
    .slice(-limit)
    .map((msg, idx) => ({ ...msg, id: msg.id ?? `${session}-${idx}` }));

  return NextResponse.json({ sessions, messages: filtered });
}
