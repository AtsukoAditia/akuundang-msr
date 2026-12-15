import type { EventType } from "@/types/saas";

/**
 * Menormalkan nomor WhatsApp Indonesia ke format internasional `628...`.
 */
export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";

  if (digits.startsWith("620")) {
    return "62" + digits.slice(3);
  }
  if (digits.startsWith("62")) {
    return digits;
  }
  if (digits.startsWith("0")) {
    return "62" + digits.slice(1);
  }
  if (digits.startsWith("8")) {
    return "62" + digits;
  }
  return digits;
}

export interface ParsedCsvGuest {
  name: string;
  phone: string;
  normalizedPhone: string;
  group: string;
}

/**
 * Mengurai teks CSV daftar tamu (kolom: nama, nomor_wa, grup).
 * Mendukung pemisah koma (,) atau titik koma (;), serta header opsional.
 */
export function parseGuestsCsv(csvText: string): ParsedCsvGuest[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return [];

  const results: ParsedCsvGuest[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const delimiter = line.includes(";") && !line.includes(",") ? ";" : ",";
    const cols = line
      .split(delimiter)
      .map((cell) => cell.replace(/^["']|["']$/g, "").trim());

    if (cols.length === 0 || !cols[0]) continue;

    // Skip header row
    const firstLower = cols[0].toLowerCase();
    if (
      i === 0 &&
      (firstLower === "nama" ||
        firstLower === "name" ||
        firstLower === "tamu" ||
        firstLower === "nama tamu")
    ) {
      continue;
    }

    const name = cols[0];
    const phone = cols[1] ?? "";
    const normalizedPhone = normalizeIndonesianPhone(phone);
    const group = cols[2] || "Umum";

    results.push({
      name,
      phone,
      normalizedPhone,
      group,
    });
  }

  return results;
}

export function buildGuestInviteUrl(
  baseUrl: string,
  slug: string,
  guestName: string,
  token: string
): string {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const params = new URLSearchParams({
    to: guestName,
    token,
  });
  return `${cleanBase}/u/${slug}?${params.toString()}`;
}

export function generateWaInviteMessage(params: {
  guestName: string;
  eventType: EventType;
  headline: string;
  eventDateLabel: string;
  inviteUrl: string;
}): string {
  const { guestName, eventType, headline, eventDateLabel, inviteUrl } = params;

  const eventWord =
    eventType === "pernikahan"
      ? "pernikahan"
      : eventType === "aqiqah"
        ? "tasyakuran aqiqah"
        : eventType === "ulang-tahun"
          ? "syukuran ulang tahun"
          : "pengajian & doa bersama";

  return [
    `Assalamu'alaikum / Salam sejahtera Bapak/Ibu/Saudara/i *${guestName}*,`,
    "",
    `Tanpa mengurangi rasa hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara ${eventWord} *${headline}* pada ${eventDateLabel}.`,
    "",
    `Detail acara dan konfirmasi kehadiran dapat diakses melalui tautan berikut:`,
    inviteUrl,
    "",
    `Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
  ].join("\n");
}

export function buildWaSendLink(normalizedPhone: string, message: string): string {
  const encoded = encodeURIComponent(message);
  if (!normalizedPhone) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${normalizedPhone}?text=${encoded}`;
}
