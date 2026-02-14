import { EcosystemView } from "@/components/ecosystem-view";
import { PageShell } from "@/components/page-shell";

export default function EcosystemPage() {
  return (
    <PageShell title="ECOSYSTEM" subtitle="Product and app nodes in your network">
      <EcosystemView />
    </PageShell>
  );
}
