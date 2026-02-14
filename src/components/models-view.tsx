import { Card, CardTitle } from "@/components/ui/card";

const models = [
  { model: "gpt-5", routes: "strategy, synthesis, planning", cost: "$", failover: "claude-sonnet-4" },
  { model: "gpt-4.1-mini", routes: "ops automation, transforms", cost: "$$", failover: "gpt-4o-mini" },
  { model: "claude-sonnet-4", routes: "long-form writing, legal", cost: "$$", failover: "gpt-5" },
  { model: "o3-mini", routes: "code checks, risk review", cost: "$", failover: "gpt-4.1-mini" },
];

export function ModelsView() {
  return (
    <Card>
      <CardTitle className="mb-2">Model Inventory</CardTitle>
      <table className="w-full text-left text-[11px] text-zinc-300">
        <thead className="text-zinc-500"><tr><th className="py-1">Model</th><th>Routing</th><th>Cost</th><th>Failover</th></tr></thead>
        <tbody>
          {models.map((m) => (
            <tr key={m.model} className="border-t border-white/5"><td className="py-1.5">{m.model}</td><td>{m.routes}</td><td>{m.cost}</td><td>{m.failover}</td></tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
