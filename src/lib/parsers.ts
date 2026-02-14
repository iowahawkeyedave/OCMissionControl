export type ContentLane = "Draft" | "Review" | "Approved" | "Published";

export function parseContentQueue(markdown: string) {
  const counts: Record<ContentLane, number> = { Draft: 0, Review: 0, Approved: 0, Published: 0 };
  for (const line of markdown.split("\n")) {
    const lower = line.toLowerCase();
    if (lower.includes("draft")) counts.Draft += 1;
    if (lower.includes("review")) counts.Review += 1;
    if (lower.includes("approved")) counts.Approved += 1;
    if (lower.includes("published")) counts.Published += 1;
  }
  return counts;
}

export function parseMarkdownSections(markdown: string) {
  const sections: Record<string, string> = {};
  let current = "Overview";
  sections[current] = "";

  for (const line of markdown.split("\n")) {
    const match = line.match(/^#{1,3}\s+(.*)$/);
    if (match) {
      current = match[1].trim();
      sections[current] = "";
      continue;
    }
    sections[current] = `${sections[current]}${line}\n`.trim();
  }
  return sections;
}
