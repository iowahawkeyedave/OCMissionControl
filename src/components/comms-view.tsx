"use client";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

export function CommsView() {
  const { data } = usePolledData<{ messages: Array<{ id: string; channel: string; content: string; ts: string }> }>("/api/chat-history?limit=20", 15000, { messages: [] });

  return (
    <Card>
      <CardTitle className="mb-2">Recent Communications</CardTitle>
      <div className="space-y-2">
        {data.messages.length === 0 && <CardDescription>No communication history found.</CardDescription>}
        {data.messages.map((m) => (
          <div key={m.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-2">
            <div className="mb-1 flex items-center justify-between text-[10px] text-zinc-500"><span>{m.channel}</span><span>{m.ts}</span></div>
            <p className="text-[11px] text-zinc-200">{m.content}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
