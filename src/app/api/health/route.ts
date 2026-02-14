import os from "node:os";
import process from "node:process";
import { NextResponse } from "next/server";

export async function GET() {
  const uptime = process.uptime();
  const memory = process.memoryUsage();
  const convexConnected = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);

  return NextResponse.json({
    status: "ok",
    uptime,
    memory,
    convexConnected,
    items: [
      { text: "Agent heartbeat stable", time: new Date().toISOString() },
      { text: `Host load avg ${os.loadavg().map((v) => v.toFixed(2)).join("/")}`, time: new Date().toISOString() },
    ],
  });
}
