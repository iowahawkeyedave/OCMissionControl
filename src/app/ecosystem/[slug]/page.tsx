import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { TabBar } from "@/components/tab-bar";

async function getProduct(slug: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/api/ecosystem/${slug}`, { cache: "no-store" });
  if (!res.ok) return null;
  return (await res.json()) as { name: string; tabs: Record<string, string> };
}

export default async function EcosystemDetailPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { slug } = await params;
  const tab = (await searchParams).tab ?? "overview";
  const product = await getProduct(slug);
  if (!product) notFound();

  const tabs = ["overview", "brand", "community", "content", "legal", "product", "website", "actions"];

  return (
    <PageShell title={product.name.toUpperCase()} subtitle="Ecosystem detail node">
      <div className="mb-3"><TabBar tabs={tabs.map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1) }))} /></div>
      <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-4 text-[11px] text-zinc-300 backdrop-blur-xl whitespace-pre-wrap">
        {product.tabs[tab] ?? "No data for this tab."}
      </div>
    </PageShell>
  );
}
