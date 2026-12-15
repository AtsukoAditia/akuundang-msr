import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicInvitationClient from "@/components/saas/PublicInvitationClient";
import { getInvitationByIdOrSlug, recordGuestOpen } from "@/lib/saas/store";
import type { ThemeId } from "@/types/saas";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string; token?: string; theme?: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const inv = getInvitationByIdOrSlug(slug);
  if (!inv) {
    return { title: "Undangan Tidak Ditemukan — AkuUndang" };
  }
  return {
    title: `${inv.payload.headline} — ${inv.payload.eventLabel}`,
    description: inv.payload.openingGreeting,
  };
}

export default async function PublicSaasInvitationPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const query = await searchParams;

  const inv = query.token
    ? recordGuestOpen(slug, query.token)
    : getInvitationByIdOrSlug(slug);

  if (!inv) {
    notFound();
  }

  const matchedGuest = query.token
    ? inv.guests.find((g) => g.token === query.token)
    : undefined;

  const guestName =
    query.to?.trim() || matchedGuest?.name || "Tamu Undangan";

  const validThemes: ThemeId[] = [
    "swiss-editorial",
    "kampung-senja",
    "sakinah",
    "istana-putri",
    "noir-celebration",
    "embun-botani",
    "mawar-klasik",
    "zamrud-anggun",
    "gading-ningrat",
    "terakota-lengka",
    "pelangi-kecil",
    "nur-hikmah",
    "warm-ivory",
    "obsidian-modern",
  ];
  const themeOverride =
    query.theme && validThemes.includes(query.theme as ThemeId)
      ? (query.theme as ThemeId)
      : inv.themeId;

  const invitationToRender = {
    ...inv,
    themeId: themeOverride,
  };

  return (
    <PublicInvitationClient
      initialInvitation={invitationToRender}
      guestName={guestName}
      guestToken={query.token}
    />
  );
}
