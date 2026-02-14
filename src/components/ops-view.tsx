"use client";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

export function OpsView() {
  const system = usePolledData<{ services: Array<{ name: string; status: string; port: number; lastCheck: string }>; branch: { branch: string; dirty: boolean; ahead: number; behind: number } }>("/api/system-state", 15000, {
    services: [],
    branch: { branch: "main", dirty: false, ahead: 0, behind: 0 },
  });
  const observations = usePolledData<{ markdown: string }>("/api/observations", 15000, { markdown: "" });
  const priorities = usePolledData<{ markdown: string }>("/api/priorities", 15000, { markdown: "" });

  return (
    <div className="grid gap-3 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardTitle className="mb-2">Operations</CardTitle>
        <table className="w-full text-left text-[11px] text-zinc-300">
          <thead className="text-zinc-500">
            <tr>
              <th className="py-1">Service</th><th>Port</th><th>Status</th><th>Last Check</th>
            </tr>
          </thead>
          <tbody>
            {system.data.services.map((s) => (
              <tr key={s.name} className="border-t border-white/5">
                <td className="py-1.5">{s.name}</td><td>{s.port}</td>
                <td>{s.status}</td><td>{s.lastCheck}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <CardDescription className="mt-3">Branch: {system.data.branch.branch} | Dirty: {String(system.data.branch.dirty)} | Ahead/Behind: {system.data.branch.ahead}/{system.data.branch.behind}</CardDescription>
      </Card>
      <Card>
        <CardTitle className="mb-2">Observations</CardTitle>
        <pre className="max-h-52 overflow-auto whitespace-pre-wrap text-[11px] text-zinc-300">{observations.data.markdown || "No observations."}</pre>
      </Card>
      <Card className="lg:col-span-3">
        <CardTitle className="mb-2">System Priorities</CardTitle>
        <pre className="max-h-60 overflow-auto whitespace-pre-wrap text-[11px] text-zinc-300">{priorities.data.markdown || "No priorities available."}</pre>
      </Card>
    </div>
  );
}
