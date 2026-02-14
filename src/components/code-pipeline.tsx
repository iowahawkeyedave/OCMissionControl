"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

type Repo = { name: string; path: string; branch: string; lastCommit: string; dirtyCount: number; languages: Record<string, number> };

export function CodePipeline() {
  const [selected, setSelected] = useState<string | null>(null);
  const { data } = usePolledData<{ repos: Repo[] }>("/api/repos", 15000, { repos: [] });
  const details = usePolledData<{ commits: Array<{ hash: string; message: string; author: string }>; files: string[]; prs: Array<{ title: string; url: string }> }>(
    selected ? `/api/repos/detail?path=${encodeURIComponent(selected)}` : "/api/repos/detail",
    15000,
    { commits: [], files: [], prs: [] },
  );

  return (
    <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {data.repos.map((repo) => (
          <button key={repo.path} onClick={() => setSelected(repo.path)} className="text-left">
            <Card className={selected === repo.path ? "border-cyan-300/30" : ""}>
              <CardTitle>{repo.name}</CardTitle>
              <CardDescription>{repo.branch} · dirty {repo.dirtyCount}</CardDescription>
              <CardDescription>{repo.lastCommit}</CardDescription>
              <div className="mt-2 flex flex-wrap gap-1">{Object.keys(repo.languages).map((lang) => <Badge key={lang}>{lang}</Badge>)}</div>
            </Card>
          </button>
        ))}
      </div>
      <Card>
        <CardTitle className="mb-2">Repository Detail</CardTitle>
        {!selected && <CardDescription>Select a repository card.</CardDescription>}
        {selected && (
          <div className="space-y-3 text-[11px]">
            <div>
              <p className="mb-1 text-zinc-500">Recent commits</p>
              {details.data.commits.map((c) => <div key={c.hash} className="rounded-lg bg-white/[0.03] px-2 py-1 text-zinc-300">{c.hash.slice(0, 7)} {c.message}</div>)}
            </div>
            <div>
              <p className="mb-1 text-zinc-500">File tree</p>
              <pre className="max-h-32 overflow-auto whitespace-pre-wrap rounded-lg bg-black/30 p-2 text-zinc-300">{details.data.files.slice(0, 80).join("\n") || "No files."}</pre>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
