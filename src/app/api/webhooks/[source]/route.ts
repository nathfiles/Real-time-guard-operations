import { NextResponse } from "next/server";
import { isValidWebhookSignature } from "@/lib/webhook";

export async function POST(request: Request, { params }: { params: Promise<{ source: string }> }) {
  const { source } = await params;
  const payload = await request.text();
  const signature = request.headers.get("x-ncr-signature");
  const secret = process.env.WEBHOOK_SIGNING_SECRET ?? "";

  if (!isValidWebhookSignature(payload, signature, secret)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  const event = JSON.parse(payload) as { type?: string };

  return NextResponse.json(
    {
      queued: true,
      source,
      type: event.type ?? "unknown",
      message: "Webhook accepted for queue processing"
    },
    { status: 202 }
  );
}
