import { NextResponse } from "next/server";
import { readTextFile } from "@/lib/workspace";

export async function GET() {
  const markdown = await readTextFile("shared-context/priorities.md", "No priorities file found.");
  return NextResponse.json({ markdown });
}
