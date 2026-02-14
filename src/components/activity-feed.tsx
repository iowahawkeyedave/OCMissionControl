"use client";

import { Card, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

export function ActivityFeed() {
  const { data } = usePolledData<{ items: Array<{ text: string; time: string }> }>("/api/health", 15000, { items: [] });

  return (
    <Card>
      <CardTitle className="mb-2">Activity</CardTitle>
      <div className="space-y-2 text-[11px] text-zinc-300">
        {data.items.length === 0 && <p className="text-zinc-500">No recent activity.</p>}
        {data.items.map((item, idx) => (
          <div key={`${item.time}-${idx}`} className="flex items-center justify-between rounded-xl bg-white/[0.02] px-2 py-1.5">
            <span>{item.text}</span>
            <span className="text-zinc-500">{item.time}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
