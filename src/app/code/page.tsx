import { CodePipeline } from "@/components/code-pipeline";
import { PageShell } from "@/components/page-shell";

export default function CodePage() {
  return (
    <PageShell title="CODE" subtitle="Repository health, commits, and change velocity">
      <CodePipeline />
    </PageShell>
  );
}
