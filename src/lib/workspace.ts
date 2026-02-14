import os from "node:os";
import path from "node:path";
import { promises as fs } from "node:fs";

export const WORKSPACE_ROOT = process.env.OPENCLAW_WORKSPACE_DIR ?? "~/.openclaw/workspace";

export function resolveWorkspacePath(...parts: string[]) {
  const expanded = WORKSPACE_ROOT.startsWith("~")
    ? path.join(os.homedir(), WORKSPACE_ROOT.slice(1))
    : WORKSPACE_ROOT;
  return path.join(expanded, ...parts);
}

export async function readJsonFile<T>(relPath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(resolveWorkspacePath(relPath), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function readTextFile(relPath: string, fallback = ""): Promise<string> {
  try {
    return await fs.readFile(resolveWorkspacePath(relPath), "utf8");
  } catch {
    return fallback;
  }
}

export async function listFiles(relPath: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(resolveWorkspacePath(relPath));
    return entries;
  } catch {
    return [];
  }
}

export async function writeTextFile(relPath: string, content: string) {
  const absolute = resolveWorkspacePath(relPath);
  await fs.mkdir(path.dirname(absolute), { recursive: true });
  await fs.writeFile(absolute, content, "utf8");
}
