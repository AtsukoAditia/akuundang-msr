import type { PlanTier } from "@/types/saas";

export interface TierPlanDefinition {
  id: PlanTier;
  name: string;
  price: number;
  priceLabel: string;
  billingNote: string;
  summary: string;
  maxGuests: number | null; // null = unlimited
  features: string[];
  highlighted?: boolean;
}

export const TIER_ORDER: Record<PlanTier, number> = {
  free: 0,
  basic: 1,
  plus: 2,
  premium: 3,
  custom: 4,
};

export const TIER_PLANS: TierPlanDefinition[] = [
  {
    id: "free",
    name: "Gratis",
    price: 0,
    priceLabel: "Rp0",
    billingNote: "Aktif selamanya",
    summary: "Coba susun undangan dan bagikan ke lingkaran inti keluarga.",
    maxGuests: 50,
    features: [
      "1 draf undangan aktif",
      "Maksimal 50 tamu undangan",
      "Tema Swiss Editorial gratis",
      "Form RSVP & buku ucapan dasar",
      "Watermark 'Dibuat dengan AkuUndang'",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    price: 20000,
    priceLabel: "Rp20.000",
    billingNote: "Sekali bayar / undangan",
    summary: "Untuk acara dengan daftar tamu besar dan pelacakan kirim WA.",
    maxGuests: null,
    features: [
      "Tamu undangan tanpa batas",
      "Akses tema Basic & ganti tema bebas",
      "Tracking status WA (terkirim & dibuka)",
      "Impor tamu CSV & normalisasi 628",
      "Ekspor rekap RSVP ke CSV",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    price: 50000,
    priceLabel: "Rp50.000",
    billingNote: "Sekali bayar / undangan",
    summary: "Lengkap dengan musik latar, amplop digital, dan tema editorial.",
    maxGuests: null,
    highlighted: true,
    features: [
      "Semua fitur paket Basic",
      "Musik latar undangan",
      "Rekap & konfirmasi amplop digital",
      "Akses tema Warm Ivory & Obsidian",
      "Pesan WhatsApp otomatis per tamu",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 100000,
    priceLabel: "Rp100.000",
    billingNote: "Sekali bayar / undangan",
    summary: "Pengalaman penuh tanpa watermark plus buku tamu check-in hari-H.",
    maxGuests: null,
    features: [
      "Semua fitur paket Plus",
      "Hapus watermark AkuUndang",
      "Mode Buku Tamu Digital (check-in hari-H)",
      "Antrean kirim WA terstruktur",
      "Prioritas dukungan via WhatsApp",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    price: 120000,
    priceLabel: "Mulai Rp120.000",
    billingNote: "Konsultasi desain khusus",
    summary: "Tata letak & tipografi khusus sesuai identitas acara Anda.",
    maxGuests: null,
    features: [
      "Semua fitur paket Premium",
      "Penyesuaian layout & ilustrasi khusus",
      "Bantuan input data tamu & sesi acara",
      "Pendampingan langsung tim desain via WA",
    ],
  },
];

export function getTierPlan(tier: PlanTier): TierPlanDefinition {
  return TIER_PLANS.find((p) => p.id === tier) ?? TIER_PLANS[0];
}

export interface UpgradeCalculation {
  canUpgrade: boolean;
  fromTier: PlanTier;
  toTier: PlanTier;
  targetPrice: number;
  creditApplied: number;
  amountDue: number;
}

/**
 * Menghitung selisih harga saat pengguna melakukan upgrade dari tier yang lebih rendah.
 * Jika pengguna berada di tier yang sama atau lebih tinggi, canUpgrade = false dan amountDue = 0.
 */
export function calculateUpgradeCost(
  fromTier: PlanTier,
  toTier: PlanTier
): UpgradeCalculation {
  const fromPlan = getTierPlan(fromTier);
  const toPlan = getTierPlan(toTier);

  if (TIER_ORDER[toTier] <= TIER_ORDER[fromTier]) {
    return {
      canUpgrade: false,
      fromTier,
      toTier,
      targetPrice: toPlan.price,
      creditApplied: fromPlan.price,
      amountDue: 0,
    };
  }

  const amountDue = Math.max(0, toPlan.price - fromPlan.price);
  return {
    canUpgrade: true,
    fromTier,
    toTier,
    targetPrice: toPlan.price,
    creditApplied: fromPlan.price,
    amountDue,
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function hasTierAccess(currentTier: PlanTier, requiredTier: PlanTier): boolean {
  return TIER_ORDER[currentTier] >= TIER_ORDER[requiredTier];
}

export function getTierCapabilities(tier: PlanTier) {
  return {
    maxGuests: getTierPlan(tier).maxGuests,
    canTrackWa: TIER_ORDER[tier] >= TIER_ORDER.basic,
    canSwitchThemesFreely: TIER_ORDER[tier] >= TIER_ORDER.basic,
    canUseMusic: TIER_ORDER[tier] >= TIER_ORDER.plus,
    canUseEnvelope: TIER_ORDER[tier] >= TIER_ORDER.plus,
    canRemoveWatermark: TIER_ORDER[tier] >= TIER_ORDER.premium,
    canUseCheckIn: TIER_ORDER[tier] >= TIER_ORDER.premium,
  };
}
