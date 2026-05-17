import { NextResponse } from "next/server";
import { z } from "zod";
import { assignments } from "@/lib/seed";

const createAssignmentSchema = z.object({
  title: z.string().min(3),
  location: z.string().min(2),
  supervisor: z.string().optional(),
  startTime: z.string(),
  endTime: z.string(),
  guards: z.array(z.string()).default([])
});

export async function GET() {
  return NextResponse.json({ assignments });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createAssignmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid assignment payload", details: parsed.error.flatten() }, { status: 400 });
  }

  return NextResponse.json(
    {
      assignment: {
        id: `job-${Date.now()}`,
        status: parsed.data.guards.length ? "ASSIGNED" : "PENDING",
        ...parsed.data
      }
    },
    { status: 201 }
  );
}
