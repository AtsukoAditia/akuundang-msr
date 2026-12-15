import { NextResponse } from "next/server";
import { upgradeRequestSchema } from "@/lib/saas/schemas";
import { confirmUpgradeOrder, createUpgradeOrder } from "@/lib/saas/store";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = upgradeRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Permintaan upgrade tidak valid" },
        { status: 400 }
      );
    }

    if (parsed.data.action === "confirm") {
      if (!parsed.data.orderId) {
        return NextResponse.json(
          { error: "orderId wajib diisi untuk konfirmasi" },
          { status: 400 }
        );
      }
      const updated = confirmUpgradeOrder(id, parsed.data.orderId);
      if (!updated) {
        return NextResponse.json(
          { error: "Order atau undangan tidak ditemukan" },
          { status: 404 }
        );
      }
      return NextResponse.json({ invitation: updated });
    }

    const result = createUpgradeOrder(id, parsed.data.toTier, parsed.data.method);
    if (!result) {
      return NextResponse.json({ error: "Undangan tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal memproses upgrade" }, { status: 400 });
  }
}
