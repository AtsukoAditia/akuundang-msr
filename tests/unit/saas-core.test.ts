import { describe, expect, it } from "vitest";
import {
  calculateUpgradeCost,
  getTierCapabilities,
} from "@/lib/saas/pricing";
import {
  normalizeIndonesianPhone,
  parseGuestsCsv,
} from "@/lib/saas/whatsapp";
import { publicRsvpSchema } from "@/lib/saas/schemas";

describe("SaaS Pricing & Upgrade Selisih", () => {
  it("calculates exact price difference when upgrading from lower tier", () => {
    const freeToBasic = calculateUpgradeCost("free", "basic");
    expect(freeToBasic.canUpgrade).toBe(true);
    expect(freeToBasic.amountDue).toBe(20000);

    const basicToPlus = calculateUpgradeCost("basic", "plus");
    expect(basicToPlus.canUpgrade).toBe(true);
    expect(basicToPlus.creditApplied).toBe(20000);
    expect(basicToPlus.amountDue).toBe(30000);

    const plusToPremium = calculateUpgradeCost("plus", "premium");
    expect(plusToPremium.canUpgrade).toBe(true);
    expect(plusToPremium.creditApplied).toBe(50000);
    expect(plusToPremium.amountDue).toBe(50000);
  });

  it("blocks upgrade when target tier is same or lower", () => {
    const same = calculateUpgradeCost("plus", "plus");
    expect(same.canUpgrade).toBe(false);
    expect(same.amountDue).toBe(0);

    const downgrade = calculateUpgradeCost("premium", "basic");
    expect(downgrade.canUpgrade).toBe(false);
    expect(downgrade.amountDue).toBe(0);
  });

  it("enforces tier capabilities accurately", () => {
    expect(getTierCapabilities("free").maxGuests).toBe(50);
    expect(getTierCapabilities("free").canRemoveWatermark).toBe(false);
    expect(getTierCapabilities("basic").maxGuests).toBeNull();
    expect(getTierCapabilities("plus").canUseEnvelope).toBe(true);
    expect(getTierCapabilities("premium").canRemoveWatermark).toBe(true);
    expect(getTierCapabilities("premium").canUseCheckIn).toBe(true);
  });
});

describe("WhatsApp Normalization & CSV Guest Parser", () => {
  it("normalizes Indonesian phone formats to 628...", () => {
    expect(normalizeIndonesianPhone("0812-3456-7890")).toBe("6281234567890");
    expect(normalizeIndonesianPhone("+62 856 1122 3344")).toBe("6285611223344");
    expect(normalizeIndonesianPhone("81399887766")).toBe("6281399887766");
    expect(normalizeIndonesianPhone("620811223344")).toBe("62811223344");
  });

  it("parses CSV guest list with optional header and mixed delimiters", () => {
    const csv = [
      "Nama,Nomor WA,Grup",
      "Budi Santoso,08123456789,Keluarga",
      '"Siti Aminah",085611223344,Tetangga',
    ].join("\n");

    const parsed = parseGuestsCsv(csv);
    expect(parsed).toHaveLength(2);
    expect(parsed[0]).toEqual({
      name: "Budi Santoso",
      phone: "08123456789",
      normalizedPhone: "628123456789",
      group: "Keluarga",
    });
    expect(parsed[1].name).toBe("Siti Aminah");
    expect(parsed[1].normalizedPhone).toBe("6285611223344");
  });
});

describe("Public RSVP & Envelope Schema", () => {
  it("validates valid RSVP + envelope payload", () => {
    const res = publicRsvpSchema.safeParse({
      token: "fauzi-01",
      guestName: "Bapak Ahmad Fauzi",
      rsvpStatus: "hadir",
      pax: 2,
      wishMessage: "Selamat menempuh hidup baru",
      envelopeConfirmed: true,
      envelopeAmount: 500000,
      envelopeAccount: "Bank BCA",
    });
    expect(res.success).toBe(true);
  });

  it("rejects empty guest name", () => {
    const res = publicRsvpSchema.safeParse({
      guestName: "",
      rsvpStatus: "hadir",
      pax: 1,
    });
    expect(res.success).toBe(false);
  });
});
