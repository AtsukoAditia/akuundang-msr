import { NextResponse } from "next/server";
import { deleteGuest, updateGuest } from "@/lib/saas/store";

interface RouteParams {
  params: Promise<{ id: string; guestId: string }>;
}

export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const { id, guestId } = await params;
    const body = await request.json();

    const patch: Record<string, unknown> = {};
    if (body.markWaSent === true) {
      patch.waSentAt = new Date().toISOString();
    }
    if (body.checkIn === true) {
      patch.checkedInAt = new Date().toISOString();
    } else if (body.checkIn === false) {
      patch.checkedInAt = null;
    }

    const updated = updateGuest(id, guestId, patch);
    if (!updated) {
      return NextResponse.json({ error: "Undangan atau tamu tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json({ invitation: updated });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui tamu" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id, guestId } = await params;
  const updated = deleteGuest(id, guestId);
  if (!updated) {
    return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
  }
  return NextResponse.json({ invitation: updated });
}
