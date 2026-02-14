import path from "node:path";
import { promises as fs } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { NextRequest, NextResponse } from "next/server";

const exec = promisify(execFile);

async function listFiles(dir: string, prefix = "", out: string[] = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries.slice(0, 120)) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const rel = path.join(prefix, entry.name);
    out.push(rel);
    if (entry.isDirectory()) {
      await listFiles(path.join(dir, entry.name), rel, out);
    }
    if (out.length > 300) break;
  }
  return out;
}

export async function GET(req: NextRequest) {
  const repoPath = req.nextUrl.searchParams.get("path");
  if (!repoPath) return NextResponse.json({ commits: [], files: [], prs: [] });

  const commitsRaw = await exec("git", ["-C", repoPath, "log", "-5", "--pretty=%H|%an|%s"]).then((r) => r.stdout.trim()).catch(() => "");
  const commits = commitsRaw
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [hash, author, message] = line.split("|");
      return { hash, author, message };
    });

  const files = await listFiles(repoPath).catch(() => []);
  return NextResponse.json({ commits, files, prs: [] });
}
