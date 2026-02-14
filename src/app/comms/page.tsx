import { CommsView } from "@/components/comms-view";
import { CrmView } from "@/components/crm-view";
import { PageShell } from "@/components/page-shell";
import { TabBar } from "@/components/tab-bar";

export default async function CommsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab ?? "comms";
  return (
    <PageShell title="COMMS" subtitle="Message flow and client pipeline">
      <div className="mb-3"><TabBar tabs={[{ id: "comms", label: "Comms" }, { id: "crm", label: "CRM" }]} /></div>
      {tab === "comms" ? <CommsView /> : <CrmView />}
    </PageShell>
  );
}
