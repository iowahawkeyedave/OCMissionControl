"use client";

import { useMemo, useState } from "react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { usePolledData } from "@/hooks/use-polled-data";
import { EcosystemView } from "@/components/ecosystem-view";

export function KnowledgeBase({ ecosystemMode = false }: { ecosystemMode?: boolean }) {
  const [query, setQuery] = useState("");
  const { data } = usePolledData<{ files: Array<{ path: string; snippet: string }> }>(`/api/knowledge?q=${encodeURIComponent(query)}`, 15000, { files: [] });
  const filtered = useMemo(() => data.files.slice(0, 40), [data.files]);

  if (ecosystemMode) return <EcosystemView />;

  return (
    <Card>
      <CardTitle className="mb-2">Knowledge Search</CardTitle>
      <Input placeholder="Search all workspace files" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="mt-3 space-y-2">
        {filtered.length === 0 && <CardDescription>No knowledge matches found yet.</CardDescription>}
        {filtered.map((f) => (
          <div key={f.path} className="rounded-xl border border-white/10 bg-white/[0.02] p-2">
            <p className="text-[10px] text-cyan-200">{f.path}</p>
            <p className="text-[11px] text-zinc-300">{f.snippet}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
