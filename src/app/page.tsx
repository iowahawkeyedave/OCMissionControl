import { DashboardOverview } from "@/components/dashboard-overview";
import { PageShell } from "@/components/page-shell";

export default function HomePage() {
  return (
    <PageShell title="HOME" subtitle="Mission-wide telemetry and live status">
      <DashboardOverview />
    </PageShell>
  );
}
