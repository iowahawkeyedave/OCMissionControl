"use client";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

const lanes = ["Prospect", "Contacted", "Meeting", "Proposal", "Active"];

type Client = { id: string; name: string; status: string; contacts: string[]; lastInteraction: string; nextAction: string };

export function CrmView() {
  const { data } = usePolledData<{ clients: Client[] }>("/api/clients", 15000, { clients: [] });

  return (
    <div className="grid gap-3 lg:grid-cols-5">
      {lanes.map((lane) => (
        <Card key={lane}>
          <CardTitle>{lane}</CardTitle>
          <div className="mt-2 space-y-2">
            {data.clients.filter((c) => c.status === lane).map((c) => (
              <div key={c.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-2">
                <p className="text-[11px] text-zinc-100">{c.name}</p>
                <CardDescription>{c.contacts.join(", ")}</CardDescription>
                <CardDescription>Last: {c.lastInteraction}</CardDescription>
                <CardDescription>Next: {c.nextAction}</CardDescription>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
