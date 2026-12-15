import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type {
  EventType,
  GuestRecord,
  InvitationPayload,
  PlanTier,
  SaasInvitation,
  ThemeId,
  UpgradeOrder,
} from "@/types/saas";
import { calculateUpgradeCost, getTierCapabilities } from "./pricing";
import { normalizeIndonesianPhone } from "./whatsapp";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "saas-store.json");

function makeToken(prefix = "tamu"): string {
  return `${prefix}-${crypto.randomBytes(3).toString("hex")}`;
}

function ph(
  size: string,
  label: string,
  bg = "F3EFE7",
  fg = "2A1E17"
): string {
  return `https://placehold.co/${size}/${bg}/${fg}.svg?text=${encodeURIComponent(
    `${label}\n(${size})`
  )}`;
}

function createInitialSeed(): SaasInvitation[] {
  const now = new Date().toISOString();

  // 1. Pernikahan — Tema Kampung Senja
  const weddingPayload: InvitationPayload = {
    eventType: "pernikahan",
    eventLabel: "Walimatul 'Urs · Adat Sunda & Modern",
    headline: "Raka Pratama & Nadira Kusuma",
    coverImage: ph("1200x800", "Foto Sampul Prewedding", "EFE4D6", "B54E2F"),
    dressCode: "Kebaya / Batik Nuansa Bumi & Krem",
    primaryPerson: {
      fullName: "Raka Pratama, S.T.",
      nickname: "Raka",
      parentLine: "Putra pertama Bapak Hendra Wijaya & Ibu Ratna Sari",
      childOrder: "Mempelai Pria",
      photoUrl: ph("600x800", "Foto Mempelai Pria", "EFE4D6", "2A1E17"),
    },
    secondaryPerson: {
      fullName: "Nadira Kusuma, S.Psi.",
      nickname: "Nadira",
      parentLine: "Putri kedua Bapak Bambang Kusuma & Ibu Dewi Anggraini",
      childOrder: "Mempelai Wanita",
      photoUrl: ph("600x800", "Foto Mempelai Wanita", "EFE4D6", "2A1E17"),
    },
    eventDate: "2027-02-14",
    city: "Bandung",
    openingGreeting:
      "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri akad nikah dan resepsi pernikahan kami.",
    quote: {
      text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu merasa tenteram di sampingnya.",
      source: "QS. Ar-Rum: 21",
    },
    sessions: [
      {
        id: "akad",
        title: "Akad Nikah",
        date: "2027-02-14",
        startTime: "08:00",
        endTime: "10:00",
        timezone: "WIB",
        venueName: "Masjid Agung Al-Ukhuwah",
        address: "Jl. Wastukencana No. 27, Babakan Ciamis, Kota Bandung",
        mapsUrl: "https://maps.google.com/?q=Masjid+Agung+Al+Ukhuwah+Bandung",
      },
      {
        id: "resepsi",
        title: "Resepsi Siang & Ramah Tamah",
        date: "2027-02-14",
        startTime: "11:00",
        endTime: "14:00",
        timezone: "WIB",
        venueName: "Gedung Sate Paviliun Timur",
        address: "Jl. Diponegoro No. 22, Citarum, Kota Bandung",
        mapsUrl: "https://maps.google.com/?q=Gedung+Sate+Bandung",
      },
    ],
    stories: [
      {
        id: "s1",
        year: "2022",
        title: "Pertama Bertemu di Bandung",
        description:
          "Berawal dari proyek desain komunitas di kawasan Dago, kami mulai sering berdiskusi dan berbagi cerita.",
      },
      {
        id: "s2",
        year: "2025",
        title: "Lamaran Keluarga",
        description:
          "Kedua keluarga bertemu secara hangat di rumah Nadira untuk menyepakati niat baik menuju pernikahan.",
      },
      {
        id: "s3",
        year: "2027",
        title: "Hari Bahagia",
        description:
          "Memulai babak baru sebagai suami istri dengan doa restu keluarga dan sahabat.",
      },
    ],
    gallery: [
      ph("800x1000", "Galeri Prewedding 1", "EFE4D6", "B54E2F"),
      ph("800x1000", "Galeri Prewedding 2", "E7DBC9", "2A1E17"),
      ph("800x600", "Galeri Lamaran 3", "EFE4D6", "B54E2F"),
      ph("800x600", "Galeri Keluarga 4", "E7DBC9", "2A1E17"),
    ],
    bankAccounts: [
      {
        id: "bca-1",
        bankName: "Bank BCA",
        accountNumber: "7770891234",
        accountHolder: "Raka Pratama",
      },
      {
        id: "mandiri-1",
        bankName: "Bank Mandiri",
        accountNumber: "1310019283746",
        accountHolder: "Nadira Kusuma",
      },
    ],
    musicTitle: "Senja di Kampung Halaman (Instrumen Akustik)",
    musicUrl: "",
    closingNote:
      "Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan terbesar bagi keluarga kami.",
    hostWhatsApp: "6281234567890",
  };

  // 2. Aqiqah — Tema Sakinah
  const aqiqahPayload: InvitationPayload = {
    eventType: "aqiqah",
    eventLabel: "Tasyakuran Aqiqah & Tasmiyah",
    headline: "Arsya Malik Rahman",
    coverImage: ph("1200x800", "Foto Utama Bayi & Keluarga", "E8EFE6", "2D6A4F"),
    dressCode: "Busana Muslim Putih / Hijau Sage",
    primaryPerson: {
      fullName: "Arsya Malik Rahman",
      nickname: "Arsya",
      parentLine: "Putra pertama Bapak Dimas Rahman & Ibu Nadia Putri",
      childOrder: "Lahir 18 November 2026 · Jakarta Selatan",
      photoUrl: ph("600x600", "Foto Ananda Arsya", "E8EFE6", "18241E"),
    },
    eventDate: "2027-01-17",
    city: "Jakarta Selatan",
    openingGreeting:
      "Puji syukur ke hadirat Allah SWT atas kelahiran putra pertama kami. Kami mengundang Bapak/Ibu/Saudara/i dalam acara tasyakuran aqiqah, pencukuran rambut, dan doa bersama.",
    quote: {
      text: "Setiap anak tergadai dengan aqiqahnya yang disembelih pada hari ketujuh, dicukur rambutnya, dan diberi nama.",
      source: "HR. Abu Dawud",
    },
    sessions: [
      {
        id: "tasyakuran",
        title: "Pembacaan Doa & Marhaban",
        date: "2027-01-17",
        startTime: "09:30",
        endTime: "11:30",
        timezone: "WIB",
        venueName: "Kediaman Keluarga Rahman",
        address: "Jl. Kemang Timur No. 48, Jakarta Selatan",
        mapsUrl: "https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan",
      },
      {
        id: "jamuan",
        title: "Ramah Tamah & Santap Siang",
        date: "2027-01-17",
        startTime: "11:30",
        endTime: "13:30",
        timezone: "WIB",
        venueName: "Teras Pendopo Kemang",
        address: "Jl. Kemang Timur No. 48, Jakarta Selatan",
        mapsUrl: "https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan",
      },
    ],
    stories: [],
    gallery: [
      ph("800x600", "Momen Lahiran", "E8EFE6", "2D6A4F"),
      ph("800x600", "Keluarga Kecil", "E8EFE6", "18241E"),
    ],
    bankAccounts: [
      {
        id: "bsi-1",
        bankName: "Bank Syariah Indonesia (BSI)",
        accountNumber: "7182930456",
        accountHolder: "Dimas Rahman",
      },
    ],
    musicTitle: "Sholawat Badar Instrumen Lembut",
    closingNote:
      "Terima kasih atas doa terbaik untuk tumbuh kembang ananda Arsya menjadi anak yang sholeh.",
    hostWhatsApp: "6281298765432",
  };

  // 3. Ulang Tahun Anak — Tema Istana Putri
  const birthdayKidPayload: InvitationPayload = {
    eventType: "ulang-tahun",
    eventLabel: "Perayaan Ulang Tahun ke-5",
    headline: "Alya Kirana Putri",
    coverImage: ph("1200x800", "Banner Ulang Tahun Alya", "FCEBF2", "A83B68"),
    dressCode: "Pastel / Pink / Putih Ceria",
    primaryPerson: {
      fullName: "Alya Kirana Putri",
      nickname: "Alya",
      parentLine: "Putri dari Ayah Fajar Nugroho & Bunda Sari Puspita",
      childOrder: "Ulang Tahun ke-5",
      photoUrl: ph("600x800", "Foto Putri Alya", "FCEBF2", "2B1922"),
    },
    eventDate: "2027-03-06",
    city: "Surabaya",
    openingGreeting:
      "Halo teman-teman dan Bapak/Ibu semua! Yuk ikut merayakan hari ulang tahun Alya yang ke-5 bersama cerita dongeng, permainan seru, dan tiup lilin bersama.",
    quote: {
      text: "Semoga Alya tumbuh menjadi anak yang ceria, pemberani, sehat selalu, dan penuh rasa ingin tahu.",
      source: "Doa Ayah & Bunda",
    },
    sessions: [
      {
        id: "pesta-anak",
        title: "Dongeng, Games & Tiup Lilin",
        date: "2027-03-06",
        startTime: "15:00",
        endTime: "17:30",
        timezone: "WIB",
        venueName: "Taman Kaca Ciputra World",
        address: "Jl. Mayjen Sungkono No. 89, Surabaya",
        mapsUrl: "https://maps.google.com/?q=Ciputra+World+Surabaya",
      },
    ],
    stories: [
      {
        id: "u1",
        year: "15:00",
        title: "Registrasi & Foto Booth Istana",
        description: "Penukaran suvenir topi mahkota dan foto bersama di pintu masuk.",
      },
      {
        id: "u2",
        year: "15:45",
        title: "Pertunjukan Dongeng & Sulap",
        description: "Sesi interaktif untuk anak-anak bersama Kak Bimo.",
      },
      {
        id: "u3",
        year: "16:45",
        title: "Tiup Lilin & Potong Kue",
        description: "Menyanyi bersama dan pembagian goodie bag.",
      },
    ],
    gallery: [
      ph("800x1000", "Foto Alya ke-1", "FCEBF2", "A83B68"),
      ph("800x1000", "Foto Alya ke-2", "F7E1EA", "2B1922"),
      ph("800x600", "Momen Bersama Keluarga", "FCEBF2", "A83B68"),
    ],
    bankAccounts: [
      {
        id: "bca-alya",
        bankName: "Bank BCA",
        accountNumber: "0881239988",
        accountHolder: "Sari Puspita",
      },
    ],
    musicTitle: "Kotak Musik Dongeng Ceria",
    closingNote:
      "Kehadiran teman-teman akan membuat hari ulang tahun Alya terasa jauh lebih meriah!",
    hostWhatsApp: "6281333445566",
  };

  // 4. Ulang Tahun Dewasa / Gala — Tema Noir Celebration
  const noirPayload: InvitationPayload = {
    eventType: "ulang-tahun",
    eventLabel: "Syukuran 50 Tahun & Makan Malam",
    headline: "Budi Santoso, M.B.A.",
    coverImage: ph("1200x800", "Potret Gala Dinner 50th", "22252A", "C8A464"),
    dressCode: "Smart Casual / Sentuhan Hitam & Emas",
    primaryPerson: {
      fullName: "Ir. Budi Santoso, M.B.A.",
      nickname: "Pak Budi",
      parentLine: "Bersama Ibu Ratih & Keluarga Besar Santoso",
      childOrder: "Golden Milestone 50th",
      photoUrl: ph("600x800", "Portrait Pak Budi", "22252A", "F4F1EA"),
    },
    eventDate: "2027-04-10",
    city: "Jakarta Pusat",
    openingGreeting:
      "Mengucap syukur atas perjalanan lima dekade penuh karya dan persahabatan. Kami mengundang kolega dan sahabat terdekat dalam jamuan makan malam intim.",
    quote: {
      text: "Usia adalah catatan waktu, namun sahabat dan keluarga adalah makna di setiap tahunnya.",
      source: "Budi Santoso",
    },
    sessions: [
      {
        id: "dinner",
        title: "Cocktail Reception & Makan Malam",
        date: "2027-04-10",
        startTime: "18:30",
        endTime: "21:30",
        timezone: "WIB",
        venueName: "The Hermitage Ballroom Menteng",
        address: "Jl. Cilacap No. 1, Menteng, Jakarta Pusat",
        mapsUrl: "https://maps.google.com/?q=The+Hermitage+Menteng+Jakarta",
      },
    ],
    stories: [],
    gallery: [
      ph("800x600", "Momen Kebersamaan 1", "22252A", "C8A464"),
      ph("800x600", "Momen Kebersamaan 2", "1B1D20", "F4F1EA"),
    ],
    bankAccounts: [],
    musicTitle: "Jazz Malam Akustik",
    closingNote:
      "Kehadiran Anda di malam syukuran ini sudah merupakan hadiah terbaik bagi kami.",
    hostWhatsApp: "628118877665",
  };

  // 5. Pengajian & Walimatussafar — Tema Swiss Editorial
  const pengajianPayload: InvitationPayload = {
    eventType: "pengajian",
    eventLabel: "Pengajian & Walimatussafar Umrah",
    headline: "Keluarga H. Hendra Wijaya",
    coverImage: ph("1200x800", "Banner Pengajian Keluarga", "EFECE4", "1F4E3D"),
    dressCode: "Busana Muslim Rapi / Putih",
    primaryPerson: {
      fullName: "H. Hendra Wijaya & Hj. Ratna Sari",
      nickname: "Keluarga Wijaya",
      parentLine: "Mohon doa kelancaran ibadah ke Tanah Suci",
      childOrder: "Keberangkatan 20 Mei 2027",
      photoUrl: ph("600x800", "Foto Keluarga Wijaya", "EFECE4", "141413"),
    },
    eventDate: "2027-05-09",
    city: "Yogyakarta",
    openingGreeting:
      "Assalamu'alaikum Wr. Wb. Dengan memohon keikhlasan doa Bapak/Ibu/Saudara/i, kami mengundang kehadiran dalam acara pengajian dan pamitan keberangkatan ibadah umrah keluarga kami.",
    quote: {
      text: "Semoga Allah mempermudah setiap langkah ibadah, melimpahkan keselamatan, dan menerima amal kebaikan kita semua.",
      source: "Doa Safar",
    },
    sessions: [
      {
        id: "pengajian-pagi",
        title: "Pembacaan Yasin, Tausiyah & Doa Bersama",
        date: "2027-05-09",
        startTime: "09:00",
        endTime: "11:30",
        timezone: "WIB",
        venueName: "Pendopo Griya Palagan",
        address: "Jl. Palagan Tentara Pelajar KM 8, Sleman, Yogyakarta",
        mapsUrl: "https://maps.google.com/?q=Jalan+Palagan+Yogyakarta",
      },
    ],
    stories: [],
    gallery: [
      ph("800x600", "Foto Kebersamaan Keluarga", "EFECE4", "1F4E3D"),
    ],
    bankAccounts: [],
    musicTitle: "Instrumen Tenang",
    closingNote:
      "Atas keikhlasan waktu dan doa restu Bapak/Ibu/Saudara/i, kami haturkan terima kasih.",
    hostWhatsApp: "628122778899",
  };

  const sampleGuests: GuestRecord[] = [
    {
      id: "g-1",
      name: "Bapak H. Ahmad Fauzi",
      phone: "081234567801",
      normalizedPhone: "6281234567801",
      group: "Keluarga Besar",
      token: "fauzi-01",
      waSentAt: "2026-12-08T09:15:00.000Z",
      firstOpenedAt: "2026-12-08T10:02:00.000Z",
      rsvpStatus: "hadir",
      pax: 2,
      wishMessage:
        "Barakallahu lakuma, semoga menjadi keluarga sakinah mawaddah warahmah.",
      rsvpAt: "2026-12-08T10:05:00.000Z",
      envelopeConfirmed: true,
      envelopeAmount: 500000,
      envelopeAccount: "Bank BCA",
      checkedInAt: null,
    },
    {
      id: "g-2",
      name: "Rina Wulandari",
      phone: "085611223344",
      normalizedPhone: "6285611223344",
      group: "Rekan Kantor",
      token: "rina-02",
      waSentAt: "2026-12-09T13:30:00.000Z",
      firstOpenedAt: "2026-12-09T14:10:00.000Z",
      rsvpStatus: "hadir",
      pax: 1,
      wishMessage:
        "Selamat menempuh hidup baru Raka & Nadira! Sampai ketemu di Bandung.",
      rsvpAt: "2026-12-09T14:12:00.000Z",
      envelopeConfirmed: false,
      envelopeAmount: 0,
      envelopeAccount: "",
      checkedInAt: null,
    },
    {
      id: "g-3",
      name: "Bagas Setiawan & Partner",
      phone: "081399887766",
      normalizedPhone: "6281399887766",
      group: "Sahabat Kuliah",
      token: "bagas-03",
      waSentAt: "2026-12-10T08:00:00.000Z",
      firstOpenedAt: null,
      rsvpStatus: "pending",
      pax: 2,
      wishMessage: "",
      rsvpAt: null,
      envelopeConfirmed: false,
      envelopeAmount: 0,
      envelopeAccount: "",
      checkedInAt: null,
    },
    {
      id: "g-4",
      name: "Ibu Siti Aminah",
      phone: "081122334455",
      normalizedPhone: "628112233455",
      group: "Tetangga",
      token: "siti-04",
      waSentAt: null,
      firstOpenedAt: null,
      rsvpStatus: "ragu",
      pax: 1,
      wishMessage: "InsyaAllah diusahakan hadir ya nak.",
      rsvpAt: "2026-12-10T11:20:00.000Z",
      envelopeConfirmed: false,
      envelopeAmount: 0,
      envelopeAccount: "",
      checkedInAt: null,
    },
  ];

  return [
    {
      id: "inv-raka-nadira",
      slug: "raka-nadira",
      tier: "plus",
      themeId: "kampung-senja",
      payload: weddingPayload,
      guests: sampleGuests,
      orders: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "inv-aqiqah-arsya",
      slug: "aqiqah-arsya",
      tier: "plus",
      themeId: "sakinah",
      payload: aqiqahPayload,
      guests: [
        {
          id: "g-a1",
          name: "Om Teguh & Tante Maya",
          phone: "081277889900",
          normalizedPhone: "628127788900",
          group: "Keluarga",
          token: "teguh-01",
          waSentAt: now,
          firstOpenedAt: now,
          rsvpStatus: "hadir",
          pax: 2,
          wishMessage: "Selamat atas kelahiran Arsya, semoga sehat selalu dan jadi anak sholeh.",
          rsvpAt: now,
          envelopeConfirmed: false,
          envelopeAmount: 0,
          envelopeAccount: "",
          checkedInAt: null,
        },
      ],
      orders: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "inv-ulang-tahun-alya",
      slug: "ulang-tahun-alya",
      tier: "plus",
      themeId: "istana-putri",
      payload: birthdayKidPayload,
      guests: [
        {
          id: "g-u1",
          name: "Nayla & Mama",
          phone: "081244556677",
          normalizedPhone: "6281244556677",
          group: "Teman TK",
          token: "nayla-01",
          waSentAt: now,
          firstOpenedAt: now,
          rsvpStatus: "hadir",
          pax: 2,
          wishMessage: "Happy birthday Alya ke-5! Nayla pasti datang bawa kado.",
          rsvpAt: now,
          envelopeConfirmed: false,
          envelopeAmount: 0,
          envelopeAccount: "",
          checkedInAt: null,
        },
      ],
      orders: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "inv-syukuran-pak-budi",
      slug: "syukuran-pak-budi",
      tier: "premium",
      themeId: "noir-celebration",
      payload: noirPayload,
      guests: [
        {
          id: "g-n1",
          name: "Direktur Utama PT Nusantara",
          phone: "081199001122",
          normalizedPhone: "6281199001122",
          group: "Kolega VIP",
          token: "vip-01",
          waSentAt: now,
          firstOpenedAt: now,
          rsvpStatus: "hadir",
          pax: 2,
          wishMessage: "Selamat ulang tahun ke-50 Pak Budi, sukses dan sehat selalu.",
          rsvpAt: now,
          envelopeConfirmed: false,
          envelopeAmount: 0,
          envelopeAccount: "",
          checkedInAt: null,
        },
      ],
      orders: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "inv-pengajian-hendra",
      slug: "pengajian-keluarga-hendra",
      tier: "free",
      themeId: "swiss-editorial",
      payload: pengajianPayload,
      guests: [
        {
          id: "g-p1",
          name: "Ustadz H. Mansur",
          phone: "081355667788",
          normalizedPhone: "6281355667788",
          group: "Tokoh Masyarakat",
          token: "mansur-01",
          waSentAt: now,
          firstOpenedAt: now,
          rsvpStatus: "hadir",
          pax: 1,
          wishMessage: "InsyaAllah hadir memimpin doa safar, semoga umrahnya mabrur.",
          rsvpAt: now,
          envelopeConfirmed: false,
          envelopeAmount: 0,
          envelopeAccount: "",
          checkedInAt: null,
        },
      ],
      orders: [],
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function readStore(): SaasInvitation[] {
  const seed = createInitialSeed();
  try {
    if (!fs.existsSync(STORE_PATH)) {
      writeStore(seed);
      return seed;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Ensure new demo seeds are merged and existing seeds get coverImage if missing
      const existing = parsed as SaasInvitation[];
      let changed = false;
      const merged = existing.map((item) => {
        const seedMatch = seed.find((s) => s.slug === item.slug);
        if (seedMatch && !item.payload.coverImage) {
          changed = true;
          return {
            ...item,
            themeId: seedMatch.themeId,
            payload: {
              ...seedMatch.payload,
              ...item.payload,
              coverImage: seedMatch.payload.coverImage,
              gallery:
                item.payload.gallery.length > 0
                  ? item.payload.gallery
                  : seedMatch.payload.gallery,
              primaryPerson: {
                ...seedMatch.payload.primaryPerson,
                ...item.payload.primaryPerson,
                photoUrl:
                  item.payload.primaryPerson.photoUrl ??
                  seedMatch.payload.primaryPerson.photoUrl,
              },
              secondaryPerson: item.payload.secondaryPerson
                ? {
                    ...seedMatch.payload.secondaryPerson,
                    ...item.payload.secondaryPerson,
                    photoUrl:
                      item.payload.secondaryPerson.photoUrl ??
                      seedMatch.payload.secondaryPerson?.photoUrl,
                  }
                : undefined,
            },
          };
        }
        return item;
      });
      for (const s of seed) {
        if (!merged.some((m) => m.slug === s.slug)) {
          merged.push(s);
          changed = true;
        }
      }
      if (changed) {
        writeStore(merged);
      }
      return merged;
    }
    writeStore(seed);
    return seed;
  } catch {
    return seed;
  }
}

function writeStore(items: SaasInvitation[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(items, null, 2), "utf-8");
  fs.renameSync(tmpPath, STORE_PATH);
}

export function listInvitations(): SaasInvitation[] {
  return readStore();
}

export function getInvitationByIdOrSlug(idOrSlug: string): SaasInvitation | null {
  const key = idOrSlug.trim().toLowerCase();
  const items = readStore();
  return (
    items.find(
      (item) => item.id.toLowerCase() === key || item.slug.toLowerCase() === key
    ) ?? null
  );
}

export function createDraftInvitation(input: {
  slug: string;
  eventType: EventType;
  headline: string;
  primaryName: string;
  secondaryName?: string;
  eventDate: string;
  city: string;
  venueName: string;
  themeId?: ThemeId;
}): SaasInvitation {
  const items = readStore();
  const cleanSlug = input.slug.trim().toLowerCase();
  const exists = items.some((i) => i.slug.toLowerCase() === cleanSlug);
  const finalSlug = exists
    ? `${cleanSlug}-${crypto.randomBytes(2).toString("hex")}`
    : cleanSlug;

  const now = new Date().toISOString();
  const eventLabelMap: Record<EventType, string> = {
    pernikahan: "Walimatul 'Urs",
    aqiqah: "Tasyakuran Aqiqah",
    "ulang-tahun": "Syukuran Ulang Tahun",
    pengajian: "Pengajian & Doa Bersama",
  };

  const newInv: SaasInvitation = {
    id: `inv-${crypto.randomBytes(4).toString("hex")}`,
    slug: finalSlug,
    tier: "free",
    themeId: input.themeId ?? "swiss-editorial",
    payload: {
      eventType: input.eventType,
      eventLabel: eventLabelMap[input.eventType],
      headline: input.headline,
      coverImage: ph("1200x800", "Foto Sampul Acara", "EFECE4", "1F4E3D"),
      primaryPerson: {
        fullName: input.primaryName,
        nickname: input.primaryName.split(" ")[0] || input.primaryName,
        parentLine: "",
        photoUrl: ph("600x800", "Foto Utama", "EFECE4", "141413"),
      },
      secondaryPerson:
        input.eventType === "pernikahan" && input.secondaryName
          ? {
              fullName: input.secondaryName,
              nickname: input.secondaryName.split(" ")[0] || input.secondaryName,
              parentLine: "",
              photoUrl: ph("600x800", "Foto Pasangan", "EFECE4", "141413"),
            }
          : undefined,
      eventDate: input.eventDate,
      city: input.city,
      openingGreeting:
        "Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara kami.",
      quote: {
        text: "Semoga setiap langkah yang kita mulai hari ini membawa keberkahan dan kebahagiaan.",
        source: "Doa Bersama",
      },
      sessions: [
        {
          id: "sesi-1",
          title:
            input.eventType === "pernikahan"
              ? "Akad & Resepsi"
              : eventLabelMap[input.eventType],
          date: input.eventDate,
          startTime: "10:00",
          endTime: "13:00",
          timezone: "WIB",
          venueName: input.venueName,
          address: `${input.venueName}, ${input.city}`,
          mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(
            `${input.venueName} ${input.city}`
          )}`,
        },
      ],
      stories: [],
      gallery: [
        ph("800x600", "Galeri Foto 1", "EFECE4", "1F4E3D"),
        ph("800x600", "Galeri Foto 2", "EFECE4", "141413"),
      ],
      bankAccounts: [],
      musicTitle: "Instrumen Akustik Hangat",
      closingNote:
        "Atas kehadiran serta doa restu Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.",
      hostWhatsApp: "6281234567890",
    },
    guests: [],
    orders: [],
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(newInv);
  writeStore(items);
  return newInv;
}

export function updateInvitation(
  idOrSlug: string,
  patch: {
    themeId?: ThemeId;
    tier?: PlanTier;
    payload?: InvitationPayload;
  }
): SaasInvitation | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const updated: SaasInvitation = {
    ...current,
    themeId: patch.themeId ?? current.themeId,
    tier: patch.tier ?? current.tier,
    payload: patch.payload ?? current.payload,
    updatedAt: new Date().toISOString(),
  };
  items[idx] = updated;
  writeStore(items);
  return updated;
}

export function addGuestsToInvitation(
  idOrSlug: string,
  newGuests: Array<{ name: string; phone?: string; group?: string }>
): { invitation: SaasInvitation; added: GuestRecord[]; rejectedLimit: boolean } | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const caps = getTierCapabilities(current.tier);
  const maxGuests = caps.maxGuests;

  let allowedCount = newGuests.length;
  let rejectedLimit = false;
  if (maxGuests !== null) {
    const remaining = Math.max(0, maxGuests - current.guests.length);
    if (newGuests.length > remaining) {
      allowedCount = remaining;
      rejectedLimit = true;
    }
  }

  const created: GuestRecord[] = newGuests.slice(0, allowedCount).map((g) => {
    const rawPhone = g.phone ?? "";
    return {
      id: `g-${crypto.randomBytes(4).toString("hex")}`,
      name: g.name.trim(),
      phone: rawPhone.trim(),
      normalizedPhone: normalizeIndonesianPhone(rawPhone),
      group: (g.group ?? "Umum").trim() || "Umum",
      token: makeToken(
        g.name
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "")
          .slice(0, 6) || "tamu"
      ),
      waSentAt: null,
      firstOpenedAt: null,
      rsvpStatus: "pending",
      pax: 1,
      wishMessage: "",
      rsvpAt: null,
      envelopeConfirmed: false,
      envelopeAmount: 0,
      envelopeAccount: "",
      checkedInAt: null,
    };
  });

  const updated: SaasInvitation = {
    ...current,
    guests: [...created, ...current.guests],
    updatedAt: new Date().toISOString(),
  };
  items[idx] = updated;
  writeStore(items);
  return { invitation: updated, added: created, rejectedLimit };
}

export function updateGuest(
  idOrSlug: string,
  guestId: string,
  patch: Partial<GuestRecord>
): SaasInvitation | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const guests = current.guests.map((g) =>
    g.id === guestId ? { ...g, ...patch } : g
  );
  const updated: SaasInvitation = {
    ...current,
    guests,
    updatedAt: new Date().toISOString(),
  };
  items[idx] = updated;
  writeStore(items);
  return updated;
}

export function deleteGuest(
  idOrSlug: string,
  guestId: string
): SaasInvitation | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const updated: SaasInvitation = {
    ...current,
    guests: current.guests.filter((g) => g.id !== guestId),
    updatedAt: new Date().toISOString(),
  };
  items[idx] = updated;
  writeStore(items);
  return updated;
}

export function recordGuestOpen(
  idOrSlug: string,
  token?: string
): SaasInvitation | null {
  if (!token) return getInvitationByIdOrSlug(idOrSlug);
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const now = new Date().toISOString();
  let changed = false;

  const guests = current.guests.map((g) => {
    if (g.token === token && !g.firstOpenedAt) {
      changed = true;
      return { ...g, firstOpenedAt: now };
    }
    return g;
  });

  if (!changed) return current;

  const updated: SaasInvitation = {
    ...current,
    guests,
    updatedAt: now,
  };
  items[idx] = updated;
  writeStore(items);
  return updated;
}

export function submitPublicRsvp(
  idOrSlug: string,
  input: {
    token?: string;
    guestName: string;
    rsvpStatus: "hadir" | "tidak-hadir" | "ragu";
    pax: number;
    wishMessage: string;
    envelopeConfirmed: boolean;
    envelopeAmount: number;
    envelopeAccount: string;
  }
): SaasInvitation | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const now = new Date().toISOString();

  const matchIdx = current.guests.findIndex(
    (g) =>
      (input.token && g.token === input.token) ||
      g.name.toLowerCase() === input.guestName.trim().toLowerCase()
  );

  let updatedGuests: GuestRecord[];
  if (matchIdx !== -1) {
    updatedGuests = current.guests.map((g, i) =>
      i === matchIdx
        ? {
            ...g,
            firstOpenedAt: g.firstOpenedAt ?? now,
            rsvpStatus: input.rsvpStatus,
            pax: input.rsvpStatus === "tidak-hadir" ? 0 : input.pax,
            wishMessage: input.wishMessage || g.wishMessage,
            rsvpAt: now,
            envelopeConfirmed: input.envelopeConfirmed || g.envelopeConfirmed,
            envelopeAmount: input.envelopeConfirmed
              ? input.envelopeAmount
              : g.envelopeAmount,
            envelopeAccount: input.envelopeConfirmed
              ? input.envelopeAccount
              : g.envelopeAccount,
          }
        : g
    );
  } else {
    const newGuest: GuestRecord = {
      id: `g-${crypto.randomBytes(4).toString("hex")}`,
      name: input.guestName.trim(),
      phone: "",
      normalizedPhone: "",
      group: "Tamu Umum",
      token: makeToken("pub"),
      waSentAt: null,
      firstOpenedAt: now,
      rsvpStatus: input.rsvpStatus,
      pax: input.rsvpStatus === "tidak-hadir" ? 0 : input.pax,
      wishMessage: input.wishMessage,
      rsvpAt: now,
      envelopeConfirmed: input.envelopeConfirmed,
      envelopeAmount: input.envelopeConfirmed ? input.envelopeAmount : 0,
      envelopeAccount: input.envelopeConfirmed ? input.envelopeAccount : "",
      checkedInAt: null,
    };
    updatedGuests = [newGuest, ...current.guests];
  }

  const updated: SaasInvitation = {
    ...current,
    guests: updatedGuests,
    updatedAt: now,
  };
  items[idx] = updated;
  writeStore(items);
  return updated;
}

export function createUpgradeOrder(
  idOrSlug: string,
  toTier: PlanTier,
  method: "qris" | "bca" | "mandiri"
): { invitation: SaasInvitation; order: UpgradeOrder } | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const calc = calculateUpgradeCost(current.tier, toTier);
  const uniqueCode = calc.amountDue > 0 ? Math.floor(111 + Math.random() * 880) : 0;

  const order: UpgradeOrder = {
    id: `ord-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    invitationId: current.id,
    fromTier: current.tier,
    toTier,
    targetPrice: calc.targetPrice,
    creditApplied: calc.creditApplied,
    amountDue: calc.amountDue,
    uniqueCode,
    totalPayable: calc.amountDue + uniqueCode,
    method,
    status: "menunggu-pembayaran",
    createdAt: new Date().toISOString(),
    paidAt: null,
  };

  const updated: SaasInvitation = {
    ...current,
    orders: [order, ...current.orders],
    updatedAt: new Date().toISOString(),
  };
  items[idx] = updated;
  writeStore(items);
  return { invitation: updated, order };
}

export function confirmUpgradeOrder(
  idOrSlug: string,
  orderId: string
): SaasInvitation | null {
  const items = readStore();
  const idx = items.findIndex(
    (i) =>
      i.id.toLowerCase() === idOrSlug.toLowerCase() ||
      i.slug.toLowerCase() === idOrSlug.toLowerCase()
  );
  if (idx === -1) return null;

  const current = items[idx];
  const targetOrder = current.orders.find((o) => o.id === orderId);
  if (!targetOrder) return null;

  const now = new Date().toISOString();
  const updated: SaasInvitation = {
    ...current,
    tier: targetOrder.toTier,
    orders: current.orders.map((o) =>
      o.id === orderId ? { ...o, status: "lunas", paidAt: now } : o
    ),
    updatedAt: now,
  };
  items[idx] = updated;
  writeStore(items);
  return updated;
}
