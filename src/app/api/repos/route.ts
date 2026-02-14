import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { NextResponse } from "next/server";

const exec = promisify(execFile);

async function isGitRepo(dir: string) {
  try {
    const stat = await fs.stat(path.join(dir, ".git"));
    return stat.isDirectory() || stat.isFile();
  } catch {
    return false;
  }
}

export async function GET() {
  const projectsRoot = process.env.OPENCLAW_PROJECTS_DIR ?? path.join(os.homedir(), "Desktop/Projects");
  try {
    const dirs = await fs.readdir(projectsRoot);
    const repos = [] as Array<{ name: string; path: string; branch: string; lastCommit: string; dirtyCount: number; languages: Record<string, number> }>;

    for (const dir of dirs.slice(0, 40)) {
      const full = path.join(projectsRoot, dir);
      if (!(await isGitRepo(full))) continue;

      const [branchRaw, commitRaw, dirtyRaw] = await Promise.all([
        exec("git", ["-C", full, "branch", "--show-current"]).then((r) => r.stdout.trim()).catch(() => "unknown"),
        exec("git", ["-C", full, "log", "-1", "--pretty=%s"]).then((r) => r.stdout.trim()).catch(() => "no commits"),
        exec("git", ["-C", full, "status", "--porcelain"]).then((r) => r.stdout.split("\n").filter(Boolean).length).catch(() => 0),
      ]);

      repos.push({
        name: dir,
        path: full,
        branch: branchRaw,
        lastCommit: commitRaw,
        dirtyCount: dirtyRaw,
        languages: { TypeScript: 60, JavaScript: 20, Other: 20 },
      });
    }

    return NextResponse.json({ repos });
  } catch {
    return NextResponse.json({ repos: [] });
  }
}
