export type PlanTier = "free" | "basic" | "plus" | "premium" | "custom";

export type EventType = "pernikahan" | "aqiqah" | "ulang-tahun" | "pengajian";

export type ThemeStyle =
  | "editorial"
  | "minimalis"
  | "floral"
  | "elegan"
  | "playful"
  | "islami"
  | "adat"
  | "dark";

export type ThemeId =
  | "swiss-editorial"
  | "kampung-senja"
  | "sakinah"
  | "istana-putri"
  | "noir-celebration"
  | "embun-botani"
  | "mawar-klasik"
  | "zamrud-anggun"
  | "gading-ningrat"
  | "terakota-lengka"
  | "pelangi-kecil"
  | "nur-hikmah"
  | "warm-ivory"
  | "obsidian-modern";

export type RsvpStatus = "pending" | "hadir" | "tidak-hadir" | "ragu";

export interface EventSession {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  timezone: string; // WIB | WITA | WIT
  venueName: string;
  address: string;
  mapsUrl: string;
}

export interface StoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface InvitationPerson {
  fullName: string;
  nickname: string;
  parentLine: string;
  childOrder?: string;
  photoUrl?: string;
}

export interface InvitationPayload {
  eventType: EventType;
  eventLabel: string; // e.g., "Walimatul 'Urs", "Tasyakuran Aqiqah"
  headline: string;
  coverImage?: string;
  dressCode?: string;
  primaryPerson: InvitationPerson;
  secondaryPerson?: InvitationPerson;
  eventDate: string; // YYYY-MM-DD
  city: string;
  openingGreeting: string;
  quote: {
    text: string;
    source: string;
  };
  sessions: EventSession[];
  stories: StoryMilestone[];
  gallery: string[];
  bankAccounts: BankAccount[];
  musicTitle?: string;
  musicUrl?: string;
  closingNote: string;
  hostWhatsApp: string;
}

export interface GuestRecord {
  id: string;
  name: string;
  phone: string;
  normalizedPhone: string;
  group: string; // e.g. "Keluarga", "Rekan Kerja", "Sahabat"
  token: string;
  waSentAt: string | null;
  firstOpenedAt: string | null;
  rsvpStatus: RsvpStatus;
  pax: number;
  wishMessage: string;
  rsvpAt: string | null;
  envelopeConfirmed: boolean;
  envelopeAmount: number;
  envelopeAccount: string;
  checkedInAt: string | null;
}

export interface UpgradeOrder {
  id: string;
  invitationId: string;
  fromTier: PlanTier;
  toTier: PlanTier;
  targetPrice: number;
  creditApplied: number;
  amountDue: number;
  uniqueCode: number;
  totalPayable: number;
  method: "qris" | "bca" | "mandiri";
  status: "menunggu-pembayaran" | "lunas";
  createdAt: string;
  paidAt: string | null;
}

export interface SaasInvitation {
  id: string;
  slug: string;
  tier: PlanTier;
  themeId: ThemeId;
  payload: InvitationPayload;
  guests: GuestRecord[];
  orders: UpgradeOrder[];
  createdAt: string;
  updatedAt: string;
}

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  style: ThemeStyle;
  eventTypes: EventType[];
  minTier: PlanTier;
  tagline: string;
  description: string;
  palette: {
    bg: string;
    surface: string;
    ink: string;
    accent: string;
  };
  sampleSlug: string;
}
