"use client";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

const lanes = ["Draft", "Review", "Approved", "Published"];

export function ContentView() {
  const { data } = usePolledData<{ counts: Record<string, number>; drafts: Array<{ id: string; title: string; platform: string; text: string; status: string; createdAt: string }> }>("/api/content-pipeline", 15000, {
    counts: {},
    drafts: [],
  });

  return (
    <div className="grid gap-3 lg:grid-cols-4">
      {lanes.map((lane) => (
        <Card key={lane}>
          <CardTitle>{lane}</CardTitle>
          <CardDescription className="mb-2">{data.counts[lane] ?? 0} items</CardDescription>
          <div className="space-y-2">
            {data.drafts.filter((d) => d.status === lane).map((draft) => (
              <div key={draft.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-2">
                <p className="text-[11px] text-zinc-100">{draft.title}</p>
                <p className="text-[10px] text-zinc-500">{draft.platform}</p>
                <p className="mt-1 line-clamp-3 text-[10px] text-zinc-400">{draft.text}</p>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
