import { NextResponse } from "next/server";
import { defaultBranch, defaultSystemServices } from "@/lib/api-defaults";
import { readJsonFile } from "@/lib/workspace";

export async function GET() {
  const services = await readJsonFile("state/servers.json", defaultSystemServices);
  const branch = await readJsonFile("state/branch-check.json", defaultBranch);
  return NextResponse.json({ services, branch });
}
