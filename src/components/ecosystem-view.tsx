"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { usePolledData } from "@/hooks/use-polled-data";

type Product = { slug: string; name: string; status: string; health: string; metrics: string[] };

export function EcosystemView() {
  const { data } = usePolledData<{ products: Product[] }>("/api/ecosystem", 15000, { products: [] });

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {data.products.map((p) => (
        <Link key={p.slug} href={`/ecosystem/${p.slug}`}>
          <Card className="h-full transition hover:border-cyan-300/30">
            <div className="mb-2 flex items-center justify-between"><CardTitle>{p.name}</CardTitle><Badge>{p.status}</Badge></div>
            <CardDescription className="mb-2">Health: {p.health}</CardDescription>
            <div className="flex flex-wrap gap-1">{p.metrics.map((m) => <Badge key={m}>{m}</Badge>)}</div>
          </Card>
        </Link>
      ))}
      {data.products.length === 0 && <Card><CardDescription>No ecosystem product records yet.</CardDescription></Card>}
    </div>
  );
}
