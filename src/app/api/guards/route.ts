import { NextResponse } from "next/server";
import { z } from "zod";
import { guards } from "@/lib/seed";

const createGuardSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
  assignedLocations: z.array(z.string()).default([])
});

export async function GET() {
  return NextResponse.json({ guards });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createGuardSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid guard payload", details: parsed.error.flatten() }, { status: 400 });
  }

  return NextResponse.json(
    {
      guard: {
        id: `grd-${Date.now()}`,
        status: "AVAILABLE",
        documents: [],
        rating: 0,
        ...parsed.data
      }
    },
    { status: 201 }
  );
}
