import { KnowledgeBase } from "@/components/knowledge-base";
import { PageShell } from "@/components/page-shell";
import { TabBar } from "@/components/tab-bar";

export default async function KnowledgePage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab ?? "knowledge";
  return (
    <PageShell title="KNOWLEDGE" subtitle="Search memory and inspect ecosystem state">
      <div className="mb-3"><TabBar tabs={[{ id: "knowledge", label: "Knowledge" }, { id: "ecosystem", label: "Ecosystem" }]} /></div>
      {tab === "knowledge" ? <KnowledgeBase /> : <KnowledgeBase ecosystemMode />}
    </PageShell>
  );
}
