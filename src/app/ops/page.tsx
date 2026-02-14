import { PageShell } from "@/components/page-shell";
import { TabBar } from "@/components/tab-bar";
import { OpsView } from "@/components/ops-view";
import { SuggestedTasksView } from "@/components/suggested-tasks-view";
import { CalendarView } from "@/components/calendar-view";

export default async function OpsPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab ?? "operations";

  return (
    <PageShell title="OPS" subtitle="Operations, strategic tasks, and scheduling">
      <div className="mb-3"><TabBar tabs={[{ id: "operations", label: "Operations" }, { id: "tasks", label: "Tasks" }, { id: "calendar", label: "Calendar" }]} /></div>
      {tab === "operations" && <OpsView />}
      {tab === "tasks" && <SuggestedTasksView />}
      {tab === "calendar" && <CalendarView />}
    </PageShell>
  );
}
