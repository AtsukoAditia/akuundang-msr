import { NextResponse } from "next/server";
import { createDraftSchema } from "@/lib/saas/schemas";
import { createDraftInvitation, listInvitations } from "@/lib/saas/store";

export async function GET() {
  const items = listInvitations();
  return NextResponse.json({ invitations: items });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createDraftSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data draf tidak valid",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = createDraftInvitation(parsed.data);
    return NextResponse.json({ invitation: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses permintaan" },
      { status: 400 }
    );
  }
}
