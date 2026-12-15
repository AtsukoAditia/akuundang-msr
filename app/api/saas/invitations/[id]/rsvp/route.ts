import { NextResponse } from "next/server";
import { publicRsvpSchema } from "@/lib/saas/schemas";
import { submitPublicRsvp } from "@/lib/saas/store";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = publicRsvpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data RSVP tidak valid",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated = submitPublicRsvp(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json({ invitation: updated });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan RSVP" }, { status: 400 });
  }
}
