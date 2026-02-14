import { NextResponse } from "next/server";
import { parseContentQueue } from "@/lib/parsers";
import { readTextFile } from "@/lib/workspace";

const fallback = `- [Draft] New launch thread\n- [Review] Feature page copy\n- [Approved] Client case study\n- [Published] Weekly recap`;

export async function GET() {
  const markdown = await readTextFile("content/queue.md", fallback);
  const counts = parseContentQueue(markdown);
  const drafts = markdown
    .split("\n")
    .filter((line) => line.trim().startsWith("-"))
    .map((line, idx) => {
      const status = ["Draft", "Review", "Approved", "Published"].find((s) => line.toLowerCase().includes(s.toLowerCase())) ?? "Draft";
      return {
        id: `draft-${idx}`,
        title: line.replace(/^-\s*\[[^\]]+\]\s*/, ""),
        platform: "X",
        text: line,
        status,
        createdAt: new Date().toISOString(),
      };
    });
  return NextResponse.json({ counts, drafts });
}
