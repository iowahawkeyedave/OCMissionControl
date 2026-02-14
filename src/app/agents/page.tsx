import { AgentsView } from "@/components/agents-view";
import { ModelsView } from "@/components/models-view";
import { PageShell } from "@/components/page-shell";
import { TabBar } from "@/components/tab-bar";

export default async function AgentsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab ?? "agents";
  return (
    <PageShell title="AGENTS" subtitle="Orchestration layer for autonomous workers">
      <div className="mb-3"><TabBar tabs={[{ id: "agents", label: "Agents" }, { id: "models", label: "Models" }]} /></div>
      {tab === "agents" ? <AgentsView /> : <ModelsView />}
    </PageShell>
  );
}
