import { NextResponse } from "next/server";
import { readJsonFile } from "@/lib/workspace";

export async function GET() {
  const data = await readJsonFile("state/revenue.json", { revenue: 125000, monthlyBurn: 41000, net: 84000 });
  return NextResponse.json(data);
}
