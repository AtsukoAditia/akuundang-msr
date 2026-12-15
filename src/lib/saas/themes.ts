import type { ThemeMeta } from "@/types/saas";

export const SAAS_THEMES: ThemeMeta[] = [
  {
    id: "kampung-senja",
    name: "Senja Nusantara",
    style: "adat",
    eventTypes: ["pernikahan", "pengajian"],
    minTier: "basic",
    tagline: "Hangat bernuansa senja & adat Nusantara yang akrab.",
    description:
      "Terinspirasi suasana sore yang hangat di kampung halaman. Memadukan warna terakota senja, kertas krem lembut, dan linimasa cerita yang intim.",
    palette: {
      bg: "#F6EDE2",
      surface: "#FFFBF5",
      ink: "#2A1E17",
      accent: "#B54E2F",
    },
    sampleSlug: "raka-nadira",
  },
  {
    id: "sakinah",
    name: "Teduh Safa",
    style: "islami",
    eventTypes: ["aqiqah", "pengajian", "pernikahan"],
    minTier: "free",
    tagline: "Bersih, sakral, dan menenangkan untuk tasyakuran & akad.",
    description:
      "Dirancang khusus untuk acara aqiqah, walimah, maupun pengajian keluarga dengan palet hijau sage lembut dan lengkung arch editorial.",
    palette: {
      bg: "#F3F6F1",
      surface: "#FFFFFF",
      ink: "#18241E",
      accent: "#2D6A4F",
    },
    sampleSlug: "aqiqah-arsya",
  },
  {
    id: "istana-putri",
    name: "Pustaka Ceria",
    style: "playful",
    eventTypes: ["ulang-tahun", "aqiqah"],
    minTier: "plus",
    tagline: "Ceria bak buku cerita dengan aksen mawar & emas.",
    description:
      "Cocok untuk ulang tahun anak maupun syukuran keluarga. Menggabungkan bingkai serif klasik, warna roseberry hangat, dress code, dan galeri momen ceria.",
    palette: {
      bg: "#FDF5F8",
      surface: "#FFFFFF",
      ink: "#2B1922",
      accent: "#A83B68",
    },
    sampleSlug: "ulang-tahun-alya",
  },
  {
    id: "noir-celebration",
    name: "Malam Kencana",
    style: "dark",
    eventTypes: ["ulang-tahun", "pernikahan"],
    minTier: "plus",
    tagline: "Kontras gelap elegan dengan aksen kuningan matte.",
    description:
      "Untuk perayaan ulang tahun dewasa, gala dinner, atau resepsi malam hari. Latar arang pekat dipadukan tipografi tegas dan aksen emas hangat.",
    palette: {
      bg: "#131416",
      surface: "#1B1D20",
      ink: "#F4F1EA",
      accent: "#C8A464",
    },
    sampleSlug: "syukuran-pak-budi",
  },
  {
    id: "swiss-editorial",
    name: "Swiss Editorial",
    style: "minimalis",
    eventTypes: ["pernikahan", "aqiqah", "ulang-tahun", "pengajian"],
    minTier: "free",
    tagline: "Grid tegas, tipografi editorial, ruang baca lega.",
    description:
      "Tata letak majalah cetak modern dengan garis batas 1px, kontras tinta arang di atas kertas putih tulang, dan aksen hijau hutan.",
    palette: {
      bg: "#FAF9F6",
      surface: "#FFFFFF",
      ink: "#141413",
      accent: "#1F4E3D",
    },
    sampleSlug: "pengajian-keluarga-hendra",
  },
  {
    id: "embun-botani",
    name: "Embun Botani",
    style: "floral",
    eventTypes: ["pernikahan", "aqiqah"],
    minTier: "plus",
    tagline: "Nuansa taman pagi dengan hijau daun dan krem lembut.",
    description:
      "Menonjolkan kesegaran botani yang lembut dan natural untuk resepsi taman (garden party) maupun acara keluarga di siang hari.",
    palette: {
      bg: "#F4F7F2",
      surface: "#FFFFFF",
      ink: "#1D2B22",
      accent: "#3F6B4E",
    },
    sampleSlug: "raka-nadira",
  },
  {
    id: "mawar-klasik",
    name: "Mawar Klasik",
    style: "floral",
    eventTypes: ["pernikahan"],
    minTier: "plus",
    tagline: "Romantis bernuansa merah marun lembut dan gading.",
    description:
      "Kombinasi warna mawar tua dan kertas gading yang hangat, memberikan kesan klasik yang tetap bersih dan mudah dibaca di ponsel.",
    palette: {
      bg: "#FAF2F0",
      surface: "#FFFFFF",
      ink: "#2D1B1E",
      accent: "#8C3B4A",
    },
    sampleSlug: "raka-nadira",
  },
  {
    id: "zamrud-anggun",
    name: "Zamrud Anggun",
    style: "elegan",
    eventTypes: ["pernikahan", "ulang-tahun"],
    minTier: "premium",
    tagline: "Kesan formal dan berwibawa dengan hijau zamrud.",
    description:
      "Dirancang untuk resepsi gedung atau jamuan resmi dengan palet hijau zamrud pekat, garis struktur tegas, dan tipografi berkelas.",
    palette: {
      bg: "#EEF3F0",
      surface: "#FFFFFF",
      ink: "#12231B",
      accent: "#1B5E42",
    },
    sampleSlug: "raka-nadira",
  },
  {
    id: "gading-ningrat",
    name: "Gading Ningrat",
    style: "elegan",
    eventTypes: ["pernikahan", "pengajian"],
    minTier: "plus",
    tagline: "Putih gading dan aksen perunggu hangat yang berkelas.",
    description:
      "Menghadirkan suasana formal yang tenang tanpa hiasan berlebihan, cocok untuk acara keluarga besar dan resepsi klasik.",
    palette: {
      bg: "#F9F5EC",
      surface: "#FFFDF8",
      ink: "#241E16",
      accent: "#8B6B2E",
    },
    sampleSlug: "raka-nadira",
  },
  {
    id: "terakota-lengka",
    name: "Terakota Lengka",
    style: "minimalis",
    eventTypes: ["pernikahan", "pengajian"],
    minTier: "basic",
    tagline: "Minimalis hangat dengan bingkai lengkung arsitektural.",
    description:
      "Menggabungkan kesederhanaan tata letak minimalis dengan warna tanah liat terakota yang akrab dan modern.",
    palette: {
      bg: "#F7F1EB",
      surface: "#FFFFFF",
      ink: "#261C16",
      accent: "#A8543A",
    },
    sampleSlug: "raka-nadira",
  },
  {
    id: "pelangi-kecil",
    name: "Pelangi Kecil",
    style: "playful",
    eventTypes: ["ulang-tahun", "aqiqah"],
    minTier: "basic",
    tagline: "Hangat, cerah, dan ramah untuk pesta ulang tahun anak.",
    description:
      "Palet kuning mentega lembut dengan aksen jingga hangat yang ceria namun tetap nyaman dipandang di layar ponsel.",
    palette: {
      bg: "#FFF9EE",
      surface: "#FFFFFF",
      ink: "#1E2430",
      accent: "#D96B27",
    },
    sampleSlug: "ulang-tahun-alya",
  },
  {
    id: "nur-hikmah",
    name: "Nur Hikmah",
    style: "islami",
    eventTypes: ["pengajian", "aqiqah"],
    minTier: "basic",
    tagline: "Biru teduh dan krem untuk pengajian & walimatussafar.",
    description:
      "Pilihan warna biru sabak yang tenang dan khidmat untuk acara pengajian, doa bersama, maupun syukuran keberangkatan ibadah.",
    palette: {
      bg: "#F5F3EC",
      surface: "#FFFFFF",
      ink: "#1A2228",
      accent: "#2B5B6C",
    },
    sampleSlug: "pengajian-keluarga-hendra",
  },
];

export function getThemeMeta(themeId: string): ThemeMeta {
  if (themeId === "warm-ivory") {
    return SAAS_THEMES.find((t) => t.id === "kampung-senja") ?? SAAS_THEMES[0];
  }
  if (themeId === "obsidian-modern") {
    return (
      SAAS_THEMES.find((t) => t.id === "noir-celebration") ?? SAAS_THEMES[0]
    );
  }
  return SAAS_THEMES.find((t) => t.id === themeId) ?? SAAS_THEMES[0];
}
