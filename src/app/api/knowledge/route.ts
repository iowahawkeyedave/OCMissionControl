import path from "node:path";
import { promises as fs } from "node:fs";
import { NextRequest, NextResponse } from "next/server";
import { resolveWorkspacePath } from "@/lib/workspace";

async function walk(dir: string, files: string[] = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, files);
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".json") || entry.name.endsWith(".txt")) files.push(full);
  }
  return files;
}

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").toLowerCase();
  const root = resolveWorkspacePath("");
  try {
    const files = await walk(root);
    const out: Array<{ path: string; snippet: string }> = [];
    for (const file of files.slice(0, 300)) {
      const raw = await fs.readFile(file, "utf8");
      if (!q || raw.toLowerCase().includes(q)) {
        out.push({ path: file.replace(root, "~"), snippet: raw.slice(0, 180).replace(/\n+/g, " ") });
      }
      if (out.length >= 80) break;
    }
    return NextResponse.json({ files: out });
  } catch {
    return NextResponse.json({ files: [{ path: "~/README.md", snippet: "Workspace not found. Set OPENCLAW_WORKSPACE_DIR." }] });
  }
}
