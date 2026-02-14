import path from "node:path";
import { promises as fs } from "node:fs";
import { NextResponse } from "next/server";
import { resolveWorkspacePath } from "@/lib/workspace";

export async function GET() {
  const dir = resolveWorkspacePath("clients");
  try {
    const files = (await fs.readdir(dir)).filter((f) => f.endsWith(".md"));
    const clients = await Promise.all(
      files.map(async (file, idx) => {
        const raw = await fs.readFile(path.join(dir, file), "utf8");
        const name = raw.match(/^#\s+(.+)$/m)?.[1] ?? file.replace(/\.md$/, "");
        const status = raw.match(/status:\s*(.+)$/im)?.[1] ?? "Prospect";
        const lastInteraction = raw.match(/last interaction:\s*(.+)$/im)?.[1] ?? "N/A";
        const nextAction = raw.match(/next action:\s*(.+)$/im)?.[1] ?? "N/A";
        return { id: `client-${idx}`, name, status, contacts: ["email"], lastInteraction, nextAction };
      }),
    );
    return NextResponse.json({ clients });
  } catch {
    return NextResponse.json({
      clients: [
        { id: "c-1", name: "Northwind Ventures", status: "Prospect", contacts: ["amy@northwind.com"], lastInteraction: "2026-02-12", nextAction: "Book intro" },
        { id: "c-2", name: "Helix Labs", status: "Proposal", contacts: ["ops@helix.io"], lastInteraction: "2026-02-10", nextAction: "Send SOW" },
      ],
    });
  }
}
