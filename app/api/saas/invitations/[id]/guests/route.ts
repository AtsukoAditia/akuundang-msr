import { NextResponse } from "next/server";
import { addGuestSchema } from "@/lib/saas/schemas";
import { addGuestsToInvitation } from "@/lib/saas/store";
import { parseGuestsCsv } from "@/lib/saas/whatsapp";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (typeof body.csvText === "string") {
      const parsedRows = parseGuestsCsv(body.csvText);
      if (parsedRows.length === 0) {
        return NextResponse.json(
          { error: "Tidak ada baris tamu yang valid di CSV" },
          { status: 400 }
        );
      }
      const res = addGuestsToInvitation(id, parsedRows);
      if (!res) {
        return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
      }
      return NextResponse.json(res, { status: 201 });
    }

    const parsed = addGuestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data tamu tidak valid",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const res = addGuestsToInvitation(id, [parsed.data]);
    if (!res) {
      return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json(res, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal menambah tamu" }, { status: 400 });
  }
}
