import { NextRequest, NextResponse } from "next/server";
import { readTextFile, writeTextFile } from "@/lib/workspace";

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { session: string; text: string; channel: string };
  const entry = JSON.stringify({
    id: crypto.randomUUID(),
    role: "user",
    content: body.text,
    channel: body.channel,
    session: body.session,
    ts: new Date().toISOString(),
  });
  const relPath = `state/transcripts/${body.session || "default"}.jsonl`;
  const existing = await readTextFile(relPath, "");
  await writeTextFile(relPath, `${existing}${existing ? "\n" : ""}${entry}`);

  const queuePath = "state/queues/chat-send.jsonl";
  const queue = await readTextFile(queuePath, "");
  await writeTextFile(queuePath, `${queue}${queue ? "\n" : ""}${entry}`);

  return NextResponse.json({ ok: true });
}
