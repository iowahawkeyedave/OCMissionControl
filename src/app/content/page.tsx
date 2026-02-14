import { ContentView } from "@/components/content-view";
import { PageShell } from "@/components/page-shell";

export default function ContentPage() {
  return (
    <PageShell title="CONTENT" subtitle="Draft workflow from ideation to publish">
      <ContentView />
    </PageShell>
  );
}
