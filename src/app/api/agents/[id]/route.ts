import { NextRequest, NextResponse } from "next/server";
import { listFiles, readTextFile } from "@/lib/workspace";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === "none") return NextResponse.json({ soul: "", rules: "", outputs: [] });
  const soul = await readTextFile(`agents/${id}/SOUL.md`, "");
  const rules = await readTextFile(`agents/${id}/RULES.md`, "");
  const files = await listFiles("shared-context/agent-outputs");
  const outputs = files.filter((file) => file.includes(id)).slice(0, 10);
  return NextResponse.json({ soul, rules, outputs });
}
