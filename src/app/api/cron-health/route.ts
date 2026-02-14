import { NextResponse } from "next/server";
import { defaultCrons } from "@/lib/api-defaults";
import { readJsonFile } from "@/lib/workspace";

export async function GET() {
  const jobs = await readJsonFile("state/crons.json", defaultCrons);
  return NextResponse.json({ jobs });
}
