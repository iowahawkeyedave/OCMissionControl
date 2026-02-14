import { NextResponse } from "next/server";
import { readTextFile } from "@/lib/workspace";

export async function GET() {
  const markdown = await readTextFile("state/observations.md", "No observations file found.");
  return NextResponse.json({ markdown });
}
