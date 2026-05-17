import { NextResponse } from "next/server";
import { alerts, assignments, dashboardStats, guards, webhookEvents } from "@/lib/seed";

export async function GET() {
  return NextResponse.json({
    stats: dashboardStats,
    guards,
    assignments,
    alerts,
    webhookEvents,
    serverTime: new Date().toISOString()
  });
}
