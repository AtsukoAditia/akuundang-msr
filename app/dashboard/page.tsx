import { EditorialFooter, EditorialNav } from "@/components/saas/EditorialNav";
import DashboardClient from "@/components/saas/DashboardClient";
import { listInvitations } from "@/lib/saas/store";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ id?: string; tab?: string }>;
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const invitations = listInvitations();
  const validTabs = ["tamu", "editor", "checkin", "upgrade"] as const;
  const initialTab = validTabs.includes(
    query.tab as (typeof validTabs)[number]
  )
    ? (query.tab as (typeof validTabs)[number])
    : "tamu";

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413] flex flex-col">
      <EditorialNav activePath="/dashboard" />
      <main className="flex-1">
        <DashboardClient
          initialInvitations={invitations}
          initialSelectedSlug={query.id}
          initialTab={initialTab}
        />
      </main>
      <EditorialFooter />
    </div>
  );
}
