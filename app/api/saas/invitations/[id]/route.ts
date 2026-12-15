import { NextResponse } from "next/server";
import { invitationPayloadSchema, themeIdSchema } from "@/lib/saas/schemas";
import { getInvitationByIdOrSlug, updateInvitation } from "@/lib/saas/store";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const invitation = getInvitationByIdOrSlug(id);
  if (!invitation) {
    return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
  }
  return NextResponse.json({ invitation });
}

export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();

    const patch: {
      themeId?: ReturnType<typeof themeIdSchema.parse>;
      payload?: ReturnType<typeof invitationPayloadSchema.parse>;
    } = {};

    if (body.themeId !== undefined) {
      const parsedTheme = themeIdSchema.safeParse(body.themeId);
      if (!parsedTheme.success) {
        return NextResponse.json({ error: "Tema tidak valid" }, { status: 400 });
      }
      patch.themeId = parsedTheme.data;
    }

    if (body.payload !== undefined) {
      const parsedPayload = invitationPayloadSchema.safeParse(body.payload);
      if (!parsedPayload.success) {
        return NextResponse.json(
          {
            error: "Konten undangan tidak valid",
            details: parsedPayload.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }
      patch.payload = parsedPayload.data;
    }

    const updated = updateInvitation(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json({ invitation: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui undangan" },
      { status: 400 }
    );
  }
}
