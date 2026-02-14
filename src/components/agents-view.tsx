"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePolledData } from "@/hooks/use-polled-data";

type Agent = { id: string; name: string; role: string; model: string; level: string; status: string; soulSummary?: string };

export function AgentsView() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const agents = usePolledData<{ agents: Agent[] }>("/api/agents", 15000, { agents: [] });
  const detail = usePolledData<{ soul: string; rules: string; outputs: string[] }>(activeId ? `/api/agents/${activeId}` : "/api/agents/none", 15000, {
    soul: "",
    rules: "",
    outputs: [],
  });

  return (
    <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {agents.loading && <Skeleton className="h-40" />}
        {agents.data.agents.map((agent, idx) => (
          <motion.button
            key={agent.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="text-left"
            onClick={() => setActiveId(agent.id)}
          >
            <Card className={activeId === agent.id ? "border-cyan-300/30" : ""}>
              <CardTitle>{agent.name}</CardTitle>
              <CardDescription>{agent.role}</CardDescription>
              <div className="mt-2 flex gap-1"><Badge>{agent.model}</Badge><Badge>{agent.level}</Badge><Badge>{agent.status}</Badge></div>
            </Card>
          </motion.button>
        ))}
      </div>
      <Card>
        <CardTitle className="mb-2">Agent Detail</CardTitle>
        {!activeId && <CardDescription>Select an agent card to inspect SOUL/RULES/outputs.</CardDescription>}
        {activeId && (
          <div className="space-y-2 text-[11px] text-zinc-300">
            <p className="font-medium text-zinc-100">Personality (SOUL)</p>
            <pre className="max-h-28 overflow-auto whitespace-pre-wrap rounded-xl bg-black/30 p-2">{detail.data.soul || "No SOUL file."}</pre>
            <p className="font-medium text-zinc-100">Capabilities & Rules</p>
            <pre className="max-h-28 overflow-auto whitespace-pre-wrap rounded-xl bg-black/30 p-2">{detail.data.rules || "No RULES file."}</pre>
            <p className="font-medium text-zinc-100">Recent outputs</p>
            <div className="space-y-1">
              {detail.data.outputs.slice(0, 5).map((output, idx) => (
                <div key={idx} className="rounded-xl bg-white/[0.03] px-2 py-1">{output}</div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
