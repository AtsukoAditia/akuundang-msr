import { z } from "zod";

export const planTierSchema = z.enum(["free", "basic", "plus", "premium", "custom"]);
export const eventTypeSchema = z.enum([
  "pernikahan",
  "aqiqah",
  "ulang-tahun",
  "pengajian",
]);
export const themeIdSchema = z.enum([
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
]);

export const eventSessionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(80),
  date: z.string().min(8).max(20),
  startTime: z.string().min(3).max(10),
  endTime: z.string().min(1).max(15),
  timezone: z.string().min(2).max(10),
  venueName: z.string().min(1).max(120),
  address: z.string().min(1).max(240),
  mapsUrl: z.string().max(400),
});

export const storyMilestoneSchema = z.object({
  id: z.string().min(1),
  year: z.string().min(1).max(20),
  title: z.string().min(1).max(80),
  description: z.string().min(1).max(320),
});

export const bankAccountSchema = z.object({
  id: z.string().min(1),
  bankName: z.string().min(1).max(60),
  accountNumber: z.string().min(3).max(40),
  accountHolder: z.string().min(1).max(100),
});

export const personSchema = z.object({
  fullName: z.string().min(1).max(120),
  nickname: z.string().min(1).max(60),
  parentLine: z.string().max(180),
  childOrder: z.string().max(60).optional(),
  photoUrl: z.string().max(400).optional(),
});

export const invitationPayloadSchema = z.object({
  eventType: eventTypeSchema,
  eventLabel: z.string().min(1).max(80),
  headline: z.string().min(1).max(120),
  coverImage: z.string().max(400).optional(),
  dressCode: z.string().max(120).optional(),
  primaryPerson: personSchema,
  secondaryPerson: personSchema.optional(),
  eventDate: z.string().min(8).max(20),
  city: z.string().min(1).max(80),
  openingGreeting: z.string().min(1).max(300),
  quote: z.object({
    text: z.string().max(500),
    source: z.string().max(120),
  }),
  sessions: z.array(eventSessionSchema).min(1).max(6),
  stories: z.array(storyMilestoneSchema).max(8),
  gallery: z.array(z.string().max(400)).max(12),
  bankAccounts: z.array(bankAccountSchema).max(5),
  musicTitle: z.string().max(120).optional(),
  musicUrl: z.string().max(400).optional(),
  closingNote: z.string().max(300),
  hostWhatsApp: z.string().max(30),
});

export const createDraftSchema = z.object({
  slug: z
    .string()
    .min(3)
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan tanda hubung"),
  eventType: eventTypeSchema,
  headline: z.string().min(2).max(120),
  primaryName: z.string().min(2).max(100),
  secondaryName: z.string().max(100).optional(),
  eventDate: z.string().min(8).max(20),
  city: z.string().min(2).max(80),
  venueName: z.string().min(2).max(120),
  themeId: themeIdSchema.optional(),
});

export const addGuestSchema = z.object({
  name: z.string().min(1, "Nama tamu wajib diisi").max(120),
  phone: z.string().max(30).optional().default(""),
  group: z.string().max(60).optional().default("Umum"),
});

export const publicRsvpSchema = z.object({
  token: z.string().max(60).optional(),
  guestName: z.string().min(1, "Nama wajib diisi").max(120),
  rsvpStatus: z.enum(["hadir", "tidak-hadir", "ragu"]),
  pax: z.coerce.number().int().min(1).max(10).default(1),
  wishMessage: z.string().max(500).optional().default(""),
  envelopeConfirmed: z.boolean().optional().default(false),
  envelopeAmount: z.coerce.number().int().min(0).max(500000000).optional().default(0),
  envelopeAccount: z.string().max(80).optional().default(""),
});

export const upgradeRequestSchema = z.object({
  toTier: planTierSchema,
  method: z.enum(["qris", "bca", "mandiri"]).default("qris"),
  action: z.enum(["create", "confirm"]).default("create"),
  orderId: z.string().optional(),
});
