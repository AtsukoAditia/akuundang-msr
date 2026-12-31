import { EditorialFooter, EditorialNav } from "@/components/saas/EditorialNav";
import ThemeCatalogClient from "@/components/saas/ThemeCatalogClient";
import { listInvitations } from "@/lib/saas/store";

export const dynamic = "force-dynamic";

export default function TemaPage() {
  const samples = listInvitations();
  return (
    <div className="min-h-screen bg-[#FDF6F3] text-[#2D161E] flex flex-col">
      <EditorialNav activePath="/tema" />
      <main className="flex-1">
        <ThemeCatalogClient sampleInvitations={samples} />
      </main>
      <EditorialFooter />
    </div>
  );
}
