import { NextRequest, NextResponse } from "next/server";
import { defaultProducts } from "@/lib/api-defaults";
import { parseMarkdownSections } from "@/lib/parsers";
import { readTextFile } from "@/lib/workspace";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = defaultProducts.find((p) => p.slug === slug);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const raw = await readTextFile(`ecosystem/${slug}.md`, "# Overview\nNo workspace file found.");
  const sections = parseMarkdownSections(raw);

  return NextResponse.json({
    slug,
    name: product.name,
    tabs: {
      overview: sections.Overview ?? "No overview.",
      brand: sections.Brand ?? "No brand notes.",
      community: sections.Community ?? "No community notes.",
      content: sections.Content ?? "No content notes.",
      legal: sections.Legal ?? "No legal notes.",
      product: sections.Product ?? "No product notes.",
      website: sections.Website ?? "No website notes.",
      actions: sections.Actions ?? "No actions.",
    },
  });
}
