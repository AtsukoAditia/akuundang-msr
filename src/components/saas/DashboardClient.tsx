"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  MessageSquare,
  Printer,
  Search,
  Trash2,
  Upload,
  UserCheck,
  UserPlus,
} from "lucide-react";
import type {
  PlanTier,
  SaasInvitation,
  ThemeId,
  UpgradeOrder,
} from "@/types/saas";
import {
  TIER_ORDER,
  TIER_PLANS,
  calculateUpgradeCost,
  formatRupiah,
  getTierCapabilities,
  getTierPlan,
} from "@/lib/saas/pricing";
import { SAAS_THEMES } from "@/lib/saas/themes";
import {
  buildGuestInviteUrl,
  buildWaSendLink,
  generateWaInviteMessage,
} from "@/lib/saas/whatsapp";

type DashboardTab = "tamu" | "editor" | "checkin" | "upgrade";

export default function DashboardClient({
  initialInvitations,
  initialSelectedSlug,
  initialTab = "tamu",
}: {
  initialInvitations: SaasInvitation[];
  initialSelectedSlug?: string;
  initialTab?: DashboardTab;
}) {
  const [invitations, setInvitations] =
    useState<SaasInvitation[]>(initialInvitations);
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialSelectedSlug) {
      const found = initialInvitations.find(
        (i) =>
          i.slug.toLowerCase() === initialSelectedSlug.toLowerCase() ||
          i.id.toLowerCase() === initialSelectedSlug.toLowerCase()
      );
      if (found) return found.id;
    }
    return initialInvitations[0]?.id ?? "";
  });

  const [tab, setTab] = useState<DashboardTab>(initialTab);
  const [notice, setNotice] = useState<string | null>(null);

  // Guest form & filters
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestGroup, setGuestGroup] = useState("Keluarga");
  const [csvText, setCsvText] = useState("");
  const [showCsvBox, setShowCsvBox] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [rsvpFilter, setRsvpFilter] = useState("all");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Check-in search
  const [checkinQuery, setCheckinQuery] = useState("");

  // Upgrade state
  const [upgradeMethod, setUpgradeMethod] = useState<"qris" | "bca" | "mandiri">(
    "qris"
  );
  const [activeOrder, setActiveOrder] = useState<UpgradeOrder | null>(null);

  const current = useMemo(
    () => invitations.find((i) => i.id === selectedId) ?? invitations[0],
    [invitations, selectedId]
  );

  // Editor state synced when switching invitation
  const [editorHeadline, setEditorHeadline] = useState(
    current?.payload.headline ?? ""
  );
  const [editorCity, setEditorCity] = useState(current?.payload.city ?? "");
  const [editorDate, setEditorDate] = useState(
    current?.payload.eventDate ?? ""
  );
  const [editorGreeting, setEditorGreeting] = useState(
    current?.payload.openingGreeting ?? ""
  );
  const [editorClosing, setEditorClosing] = useState(
    current?.payload.closingNote ?? ""
  );
  const [editorTheme, setEditorTheme] = useState<ThemeId>(
    current?.themeId ?? "swiss-editorial"
  );
  const [savingEditor, setSavingEditor] = useState(false);

  const syncSelected = (inv: SaasInvitation) => {
    setSelectedId(inv.id);
    setEditorHeadline(inv.payload.headline);
    setEditorCity(inv.payload.city);
    setEditorDate(inv.payload.eventDate);
    setEditorGreeting(inv.payload.openingGreeting);
    setEditorClosing(inv.payload.closingNote);
    setEditorTheme(inv.themeId);
    setActiveOrder(inv.orders.find((o) => o.status === "menunggu-pembayaran") ?? null);
  };

  const replaceInvitation = (updated: SaasInvitation) => {
    setInvitations((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  if (!current) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center space-y-4">
        <p className="text-sm text-[#6B5058]">Belum ada draf undangan.</p>
        <Link
          href="/buat"
          className="inline-block bg-[#2D161E] text-white px-4 py-2 font-mono text-xs uppercase tracking-wider"
        >
          Buat Draf Baru
        </Link>
      </div>
    );
  }

  const caps = getTierCapabilities(current.tier);
  const plan = getTierPlan(current.tier);
  const originUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://akuundang.my.id";

  // Metrics
  const totalGuests = current.guests.length;
  const waSentCount = current.guests.filter((g) => g.waSentAt).length;
  const openedCount = current.guests.filter((g) => g.firstOpenedAt).length;
  const hadirGuests = current.guests.filter((g) => g.rsvpStatus === "hadir");
  const totalPax = hadirGuests.reduce((sum, g) => sum + g.pax, 0);
  const totalEnvelope = current.guests.reduce(
    (sum, g) => sum + (g.envelopeConfirmed ? g.envelopeAmount : 0),
    0
  );
  const checkedInCount = current.guests.filter((g) => g.checkedInAt).length;

  const filteredGuests = current.guests.filter((g) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesText =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.group.toLowerCase().includes(q) ||
      g.normalizedPhone.includes(q) ||
      g.token.toLowerCase().includes(q);
    const matchesRsvp = rsvpFilter === "all" || g.rsvpStatus === rsvpFilter;
    return matchesText && matchesRsvp;
  });

  const checkinGuests = current.guests.filter((g) => {
    const q = checkinQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      g.name.toLowerCase().includes(q) ||
      g.token.toLowerCase().includes(q) ||
      g.group.toLowerCase().includes(q)
    );
  });

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setNotice(null);
    const res = await fetch(`/api/saas/invitations/${current.id}/guests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: guestName.trim(),
        phone: guestPhone.trim(),
        group: guestGroup.trim() || "Umum",
      }),
    });
    const data = await res.json();
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
      setGuestName("");
      setGuestPhone("");
      setNotice(
        data.rejectedLimit
          ? `Sebagian tamu tidak ditambahkan karena batas paket ${plan.name} (maks. ${plan.maxGuests} tamu).`
          : "Tamu berhasil ditambahkan."
      );
    } else {
      setNotice(data.error || "Gagal menambah tamu.");
    }
  };

  const handleImportCsv = async () => {
    if (!csvText.trim()) return;
    setNotice(null);
    const res = await fetch(`/api/saas/invitations/${current.id}/guests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ csvText }),
    });
    const data = await res.json();
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
      setCsvText("");
      setShowCsvBox(false);
      setNotice(
        `Berhasil mengimpor ${data.added?.length ?? 0} tamu.${
          data.rejectedLimit ? " Sebagian melebihi batas paket Gratis." : ""
        }`
      );
    } else {
      setNotice(data.error || "Gagal mengimpor CSV.");
    }
  };

  const handleSendWa = async (guestId: string) => {
    const g = current.guests.find((x) => x.id === guestId);
    if (!g) return;
    const inviteUrl = buildGuestInviteUrl(
      originUrl,
      current.slug,
      g.name,
      g.token
    );
    const msg = generateWaInviteMessage({
      guestName: g.name,
      eventType: current.payload.eventType,
      headline: current.payload.headline,
      eventDateLabel: current.payload.eventDate,
      inviteUrl,
    });
    const waUrl = buildWaSendLink(g.normalizedPhone, msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    const res = await fetch(
      `/api/saas/invitations/${current.id}/guests/${guestId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markWaSent: true }),
      }
    );
    const data = await res.json();
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
    }
  };

  const handleCheckInToggle = async (guestId: string, currentlyCheckedIn: boolean) => {
    const res = await fetch(
      `/api/saas/invitations/${current.id}/guests/${guestId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkIn: !currentlyCheckedIn }),
      }
    );
    const data = await res.json();
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
    }
  };

  const handleDeleteGuest = async (guestId: string) => {
    const res = await fetch(
      `/api/saas/invitations/${current.id}/guests/${guestId}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Nama",
      "Grup",
      "Nomor WA",
      "Token",
      "WA Terkirim",
      "Pertama Dibuka",
      "Status RSVP",
      "Pax",
      "Amplop (Rp)",
      "Check-In",
      "Ucapan",
    ];
    const rows = current.guests.map((g) => [
      `"${g.name.replace(/"/g, '""')}"`,
      `"${g.group.replace(/"/g, '""')}"`,
      g.normalizedPhone,
      g.token,
      g.waSentAt || "",
      g.firstOpenedAt || "",
      g.rsvpStatus,
      String(g.pax),
      String(g.envelopeConfirmed ? g.envelopeAmount : 0),
      g.checkedInAt || "",
      `"${(g.wishMessage || "").replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rekap-tamu-${current.slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveEditor = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEditor(true);
    setNotice(null);
    const res = await fetch(`/api/saas/invitations/${current.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        themeId: editorTheme,
        payload: {
          ...current.payload,
          headline: editorHeadline,
          city: editorCity,
          eventDate: editorDate,
          openingGreeting: editorGreeting,
          closingNote: editorClosing,
        },
      }),
    });
    const data = await res.json();
    setSavingEditor(false);
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
      setNotice("Perubahan konten & tema tersimpan. Data tamu tetap utuh.");
    } else {
      setNotice(data.error || "Gagal menyimpan perubahan.");
    }
  };

  const handleCreateUpgrade = async (toTier: PlanTier) => {
    const res = await fetch(`/api/saas/invitations/${current.id}/upgrade`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create",
        toTier,
        method: upgradeMethod,
      }),
    });
    const data = await res.json();
    if (res.ok && data.order) {
      replaceInvitation(data.invitation);
      setActiveOrder(data.order);
      setNotice(`Invoice ${data.order.id} dibuat. Silakan selesaikan pembayaran.`);
    }
  };

  const handleConfirmUpgrade = async (orderId: string) => {
    const res = await fetch(`/api/saas/invitations/${current.id}/upgrade`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "confirm",
        toTier: activeOrder?.toTier ?? "plus",
        orderId,
      }),
    });
    const data = await res.json();
    if (res.ok && data.invitation) {
      replaceInvitation(data.invitation);
      setActiveOrder(null);
      setNotice(`Upgrade berhasil! Paket aktif sekarang: ${getTierPlan(data.invitation.tier).name}.`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-8">
      {/* Top Bar */}
      <div className="border-b border-[#EEDFD9] pb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9D174D]">
              Dashboard Tuan Rumah
            </span>
            <span className="border border-[#9D174D] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9D174D]">
              Paket {plan.name}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={current.id}
              onChange={(e) => {
                const found = invitations.find((i) => i.id === e.target.value);
                if (found) syncSelected(found);
              }}
              className="w-full sm:w-auto max-w-full min-w-0 font-serif text-xl sm:text-3xl bg-transparent border-b border-[#2D161E] pr-6 py-1 focus:outline-none truncate"
            >
              {invitations.map((inv) => (
                <option key={inv.id} value={inv.id}>
                  {inv.payload.headline} (/u/{inv.slug})
                </option>
              ))}
            </select>
            <Link
              href={`/u/${current.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-[#EEDFD9] bg-white px-3 py-1.5 font-mono text-xs hover:border-[#2D161E]"
            >
              Lihat Undangan
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 border border-[#EEDFD9] bg-white px-3 py-2 font-mono text-xs hover:border-[#2D161E]"
          >
            <Download className="w-3.5 h-3.5" />
            Ekspor CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 border border-[#EEDFD9] bg-white px-3 py-2 font-mono text-xs hover:border-[#2D161E]"
          >
            <Printer className="w-3.5 h-3.5" />
            Cetak Rekap
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 border-t border-l border-[#EEDFD9]">
        <div className="border-r border-b border-[#EEDFD9] bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058]">
            Total Tamu
          </div>
          <div className="font-mono text-2xl mt-1">
            {totalGuests}
            {plan.maxGuests ? (
              <span className="text-xs text-[#6B5058]"> / {plan.maxGuests}</span>
            ) : null}
          </div>
        </div>
        <div className="border-r border-b border-[#EEDFD9] bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058]">
            WA Terkirim / Dibuka
          </div>
          <div className="font-mono text-2xl mt-1">
            {waSentCount}{" "}
            <span className="text-sm text-[#9D174D]">/ {openedCount}</span>
          </div>
        </div>
        <div className="border-r border-b border-[#EEDFD9] bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058]">
            RSVP Hadir
          </div>
          <div className="font-mono text-2xl mt-1">
            {hadirGuests.length}{" "}
            <span className="text-xs text-[#6B5058]">({totalPax} pax)</span>
          </div>
        </div>
        <div className="border-r border-b border-[#EEDFD9] bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058]">
            Rekap Amplop
          </div>
          <div className="font-mono text-xl mt-1">
            {formatRupiah(totalEnvelope)}
          </div>
        </div>
        <div className="border-r border-b border-[#EEDFD9] bg-white p-4 col-span-2 md:col-span-1">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B5058]">
            Check-In Hari-H
          </div>
          <div className="font-mono text-2xl mt-1">
            {checkedInCount}{" "}
            <span className="text-xs text-[#6B5058]">tamu</span>
          </div>
        </div>
      </div>

      {notice && (
        <div className="border border-[#9D174D] bg-white px-4 py-3 text-xs text-[#9D174D] flex items-center justify-between">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="font-mono uppercase"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto border-b border-[#EEDFD9] gap-2 no-scrollbar">
        {(
          [
            { id: "tamu", label: "01. Tamu, WA & RSVP" },
            { id: "editor", label: "02. Editor Konten & Tema" },
            { id: "checkin", label: "03. Buku Tamu Hari-H" },
            { id: "upgrade", label: "04. Paket & Upgrade Tier" },
          ] as Array<{ id: DashboardTab; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-3 font-mono text-xs uppercase tracking-wider border-b-2 whitespace-nowrap shrink-0 transition-colors ${
              tab === item.id
                ? "border-[#2D161E] text-[#2D161E] font-medium"
                : "border-transparent text-[#6B5058] hover:text-[#2D161E]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: TAMU, WA & RSVP */}
      {tab === "tamu" && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddGuest}
              className="lg:col-span-8 border border-[#EEDFD9] bg-white p-5 grid sm:grid-cols-4 gap-3 items-end"
            >
              <div className="sm:col-span-1">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1">
                  Nama Tamu
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ibu Dewi"
                  className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1">
                  Nomor WA (08 / 628)
                </label>
                <input
                  type="text"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="081234567890"
                  className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B5058] mb-1">
                  Grup
                </label>
                <input
                  type="text"
                  value={guestGroup}
                  onChange={(e) => setGuestGroup(e.target.value)}
                  className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-[#2D161E] text-white py-2 px-4 font-mono text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 hover:bg-[#9D174D]"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Tambah
              </button>
            </form>

            <div className="lg:col-span-4 border border-[#EEDFD9] bg-white p-5 flex flex-col justify-between gap-3">
              <div className="text-xs text-[#6B5058]">
                Punya daftar tamu di Excel/Spreadsheet? Tempel CSV berformat{" "}
                <code className="font-mono text-[#2D161E]">nama,nomor,grup</code>.
              </div>
              <button
                type="button"
                onClick={() => setShowCsvBox((v) => !v)}
                className="border border-[#2D161E] py-2 px-3 font-mono text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 hover:bg-[#2D161E] hover:text-white"
              >
                <Upload className="w-3.5 h-3.5" />
                {showCsvBox ? "Tutup Impor CSV" : "Impor Massal CSV"}
              </button>
            </div>
          </div>

          {showCsvBox && (
            <div className="border border-[#2D161E] bg-white p-5 space-y-3">
              <textarea
                rows={4}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder={`Nama,Nomor WA,Grup\nBudi Santoso,08123456789,Rekan Kantor\nSari Wulandari,08567890123,Sahabat`}
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] p-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={handleImportCsv}
                className="bg-[#9D174D] text-white px-4 py-2 font-mono text-xs uppercase tracking-wider"
              >
                Proses Impor CSV
              </button>
            </div>
          )}

          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#6B5058] absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, grup, nomor, token..."
                className="w-full border border-[#EEDFD9] bg-white pl-9 pr-3 py-2 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { val: "all", label: "Semua" },
                { val: "hadir", label: "Hadir" },
                { val: "pending", label: "Belum Konfirmasi" },
                { val: "ragu", label: "Ragu" },
                { val: "tidak-hadir", label: "Berhalangan" },
              ].map((f) => (
                <button
                  key={f.val}
                  type="button"
                  onClick={() => setRsvpFilter(f.val)}
                  className={`px-3 py-1.5 font-mono text-[11px] border ${
                    rsvpFilter === f.val
                      ? "border-[#2D161E] bg-[#2D161E] text-white"
                      : "border-[#EEDFD9] bg-white text-[#6B5058]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Guest Table */}
          <div className="border border-[#EEDFD9] bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#EEDFD9] bg-[#FDF6F3] font-mono text-[10px] uppercase tracking-wider text-[#6B5058]">
                  <th className="p-3">Tamu &amp; Grup</th>
                  <th className="p-3">WA (628)</th>
                  <th className="p-3">Status Link</th>
                  <th className="p-3">RSVP &amp; Pax</th>
                  <th className="p-3">Amplop</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEDFD9]">
                {filteredGuests.map((g) => {
                  const link = buildGuestInviteUrl(
                    originUrl,
                    current.slug,
                    g.name,
                    g.token
                  );
                  return (
                    <tr key={g.id} className="hover:bg-[#FDF6F3]/60">
                      <td className="p-3">
                        <div className="font-medium text-[#2D161E]">{g.name}</div>
                        <div className="font-mono text-[11px] text-[#6B5058]">
                          {g.group} · #{g.token}
                        </div>
                      </td>
                      <td className="p-3 font-mono text-xs text-[#6B5058]">
                        {g.normalizedPhone || "—"}
                      </td>
                      <td className="p-3 font-mono text-[11px]">
                        <div>
                          {g.waSentAt ? (
                            <span className="text-[#9D174D]">WA Terkirim</span>
                          ) : (
                            <span className="text-[#6B5058]">Belum dikirim</span>
                          )}
                        </div>
                        <div className="text-[#6B5058]">
                          {g.firstOpenedAt ? "Sudah dibuka" : "Belum dibuka"}
                        </div>
                      </td>
                      <td className="p-3 font-mono text-xs">
                        <span className="uppercase">{g.rsvpStatus}</span>
                        {g.rsvpStatus === "hadir" ? ` (${g.pax} pax)` : ""}
                      </td>
                      <td className="p-3 font-mono text-xs">
                        {g.envelopeConfirmed
                          ? formatRupiah(g.envelopeAmount)
                          : "—"}
                      </td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSendWa(g.id)}
                            className="border border-[#9D174D] text-[#9D174D] px-2.5 py-1 font-mono text-[11px] inline-flex items-center gap-1 hover:bg-[#9D174D] hover:text-white"
                            title="Buka WhatsApp & tandai terkirim"
                          >
                            <MessageSquare className="w-3 h-3" />
                            Kirim WA
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(link).catch(() => {});
                              setCopiedToken(g.token);
                              setTimeout(() => setCopiedToken(null), 1500);
                            }}
                            className="border border-[#EEDFD9] px-2.5 py-1 font-mono text-[11px] inline-flex items-center gap-1 hover:border-[#2D161E]"
                          >
                            {copiedToken === g.token ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            Link
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteGuest(g.id)}
                            className="border border-[#EEDFD9] p-1.5 text-[#6B5058] hover:text-red-700 hover:border-red-300"
                            aria-label="Hapus tamu"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: EDITOR KONTEN & TEMA */}
      {tab === "editor" && (
        <form
          onSubmit={handleSaveEditor}
          className="border border-[#EEDFD9] bg-white p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#9D174D]">
              Pilih Tema (Data Tamu &amp; RSVP Tidak Akan Hilang)
            </label>
            <div className="grid md:grid-cols-3 gap-4">
              {SAAS_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setEditorTheme(t.id)}
                  className={`border p-4 text-left transition-colors ${
                    editorTheme === t.id
                      ? "border-[#9D174D] bg-[#FDF6F3]"
                      : "border-[#EEDFD9] hover:border-[#2D161E]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg">{t.name}</span>
                    {editorTheme === t.id && (
                      <Check className="w-4 h-4 text-[#9D174D]" />
                    )}
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[#6B5058] mt-1">
                    {t.style} · {t.minTier === "free" ? "Gratis" : `Min. ${t.minTier}`}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1">
                Judul Utama / Mempelai
              </label>
              <input
                type="text"
                value={editorHeadline}
                onChange={(e) => setEditorHeadline(e.target.value)}
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1">
                Tanggal Utama
              </label>
              <input
                type="date"
                value={editorDate}
                onChange={(e) => setEditorDate(e.target.value)}
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1">
                Kota
              </label>
              <input
                type="text"
                value={editorCity}
                onChange={(e) => setEditorCity(e.target.value)}
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1">
                Kalimat Pembuka
              </label>
              <textarea
                rows={3}
                value={editorGreeting}
                onChange={(e) => setEditorGreeting(e.target.value)}
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#6B5058] mb-1">
                Catatan Penutup
              </label>
              <textarea
                rows={3}
                value={editorClosing}
                onChange={(e) => setEditorClosing(e.target.value)}
                className="w-full border border-[#EEDFD9] bg-[#FDF6F3] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingEditor}
            className="bg-[#2D161E] text-white px-6 py-2.5 font-mono text-xs uppercase tracking-wider hover:bg-[#9D174D] disabled:opacity-60"
          >
            {savingEditor ? "Menyimpan..." : "Simpan Perubahan Konten & Tema"}
          </button>
        </form>
      )}

      {/* TAB 3: BUKU TAMU HARI-H */}
      {tab === "checkin" && (
        <div className="space-y-5">
          {!caps.canUseCheckIn && (
            <div className="border border-[#9C4A32] bg-white p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span>
                Mode Buku Tamu Digital hari-H tersedia di paket{" "}
                <strong>Premium</strong>. Anda tetap bisa mencoba alurnya di bawah
                ini.
              </span>
              <button
                type="button"
                onClick={() => setTab("upgrade")}
                className="bg-[#2D161E] text-white px-3 py-1.5 font-mono text-[11px] uppercase"
              >
                Lihat Upgrade Premium
              </button>
            </div>
          )}

          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#6B5058] absolute left-3 top-3" />
            <input
              type="text"
              value={checkinQuery}
              onChange={(e) => setCheckinQuery(e.target.value)}
              placeholder="Ketik nama tamu atau kode token untuk check-in..."
              className="w-full border border-[#2D161E] bg-white pl-9 pr-3 py-2.5 text-sm"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {checkinGuests.map((g) => {
              const checked = Boolean(g.checkedInAt);
              return (
                <div
                  key={g.id}
                  className="border border-[#EEDFD9] bg-white p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-medium text-base">{g.name}</div>
                    <div className="font-mono text-xs text-[#6B5058]">
                      {g.group} · #{g.token} · RSVP {g.rsvpStatus} ({g.pax} pax)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCheckInToggle(g.id, checked)}
                    className={`px-3.5 py-2 font-mono text-xs uppercase tracking-wider inline-flex items-center gap-1.5 border ${
                      checked
                        ? "border-[#9D174D] bg-[#9D174D] text-white"
                        : "border-[#2D161E] text-[#2D161E] hover:bg-[#2D161E] hover:text-white"
                    }`}
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    {checked ? "Hadir di Lokasi" : "Check-In"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: PAKET & UPGRADE TIER */}
      {tab === "upgrade" && (
        <div className="space-y-6">
          <div className="border border-[#EEDFD9] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#6B5058]">
                Paket Aktif Saat Ini
              </div>
              <div className="font-serif text-3xl mt-1">
                {plan.name} ({plan.priceLabel})
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#6B5058]">Metode:</span>
              {(["qris", "bca", "mandiri"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setUpgradeMethod(m)}
                  className={`px-3 py-1.5 font-mono text-xs uppercase border ${
                    upgradeMethod === m
                      ? "border-[#2D161E] bg-[#2D161E] text-white"
                      : "border-[#EEDFD9] bg-[#FDF6F3]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {activeOrder && (
            <div className="border border-[#9D174D] bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEDFD9] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#9D174D]">
                  Menunggu Pembayaran · {activeOrder.id}
                </span>
                <span className="font-mono text-xs uppercase">
                  Metode: {activeOrder.method}
                </span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4 font-mono text-xs">
                <div>
                  <div className="text-[#6B5058]">Selisih Paket</div>
                  <div className="text-base mt-1">
                    {formatRupiah(activeOrder.amountDue)}
                  </div>
                </div>
                <div>
                  <div className="text-[#6B5058]">Kode Unik</div>
                  <div className="text-base mt-1">+{activeOrder.uniqueCode}</div>
                </div>
                <div>
                  <div className="text-[#6B5058]">Total Transfer</div>
                  <div className="text-lg font-bold text-[#9D174D] mt-1">
                    {formatRupiah(activeOrder.totalPayable)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleConfirmUpgrade(activeOrder.id)}
                className="bg-[#9D174D] text-white px-5 py-2.5 font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Simulasi Verifikasi Pembayaran (Aktifkan Tier)
              </button>
            </div>
          )}

          <div className="grid md:grid-cols-4 gap-4">
            {TIER_PLANS.filter((p) => p.id !== "free").map((target) => {
              const calc = calculateUpgradeCost(current.tier, target.id);
              const isCurrent = current.tier === target.id;
              const isLower = TIER_ORDER[target.id] < TIER_ORDER[current.tier];

              return (
                <div
                  key={target.id}
                  className="border border-[#EEDFD9] bg-white p-5 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2">
                    <div className="font-mono text-xs uppercase tracking-wider text-[#9D174D]">
                      {target.name}
                    </div>
                    <div className="font-serif text-2xl">
                      {calc.canUpgrade
                        ? `Bayar ${formatRupiah(calc.amountDue)}`
                        : target.priceLabel}
                    </div>
                    {calc.canUpgrade && calc.creditApplied > 0 && (
                      <div className="font-mono text-[11px] text-[#6B5058]">
                        Harga {formatRupiah(calc.targetPrice)} − kredit{" "}
                        {formatRupiah(calc.creditApplied)}
                      </div>
                    )}
                    <p className="text-xs text-[#6B5058] pt-2">
                      {target.summary}
                    </p>
                  </div>

                  {isCurrent ? (
                    <div className="border border-[#9D174D] py-2 text-center font-mono text-xs uppercase text-[#9D174D]">
                      Paket Aktif
                    </div>
                  ) : isLower ? (
                    <div className="border border-[#EEDFD9] py-2 text-center font-mono text-xs uppercase text-[#6B5058]">
                      Sudah Tercakup
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCreateUpgrade(target.id)}
                      className="bg-[#2D161E] text-white py-2 px-3 font-mono text-xs uppercase tracking-wider hover:bg-[#9D174D]"
                    >
                      Upgrade ke {target.name}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
