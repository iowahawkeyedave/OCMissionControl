import { NextResponse } from "next/server";
import { defaultProducts } from "@/lib/api-defaults";

export async function GET() {
  return NextResponse.json({ products: defaultProducts });
}
