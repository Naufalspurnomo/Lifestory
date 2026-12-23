export const situsPages = {
  beranda: {
    still: "awal",
    path: "/",
    title: "Lifestory, studio biografi keluarga",
    description:
      "Kami merekam wawancara, merapikan foto lama, lalu menyusunnya menjadi buku dan film yang bisa diwariskan keluarga Anda.",
  },
  galeri: {
    still: "galeri0",
    path: "/gallery",
    title: "Galeri sampul, Lifestory",
    description:
      "Arah sampul buku biografi Lifestory dan contoh naskah yang bisa dibaca.",
  },
  "pohon-keluarga": {
    still: "pk",
    path: "/pohon-keluarga",
    title: "Pohon keluarga digital, Lifestory",
    description:
      "Kumpulkan nama, foto, dan cerita keluarga di satu tempat. Gratis, dengan atau tanpa paket studio.",
  },
  tentang: {
    still: "tentang",
    path: "/about",
    title: "Tentang kami, Lifestory",
    description:
      "Studio di Sidoarjo yang menyusun percakapan, album, dan nama yang jarang disebut menjadi buku, film pendek, dan arsip keluarga.",
  },
  kontak: {
    still: "kontak",
    path: "/contact",
    title: "Kontak, Lifestory",
    description:
      "Konsultasi pertama gratis, 30 menit. Hubungi studio Lifestory lewat WhatsApp, email, atau formulir.",
  },
} as const;

export type SitusPageId = keyof typeof situsPages;

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderSitusHtml(
  template: string,
  pageId: SitusPageId,
  turnstileSiteKey?: string,
  version = "dev"
): string {
  const page = situsPages[pageId];
  const values: Record<string, string> = {
    HALAMAN: pageId,
    DIAM: page.still,
    V: version.replace(/[^\w-]/g, ""),
    TURNSTILE: turnstileSiteKey?.trim() ?? "",
    JUDUL: page.title,
    RINGKASAN: page.description,
    ALAMAT: page.path === "/" ? "" : page.path,
  };

  return template
    .replace(/\{\{SEMBUNYI:([a-z-]+)\}\}/g, (_match, id: string) =>
      id === pageId ? "" : " hidden"
    )
    .replace(/\{\{([A-Z]+)\}\}/g, (_match, key: string) =>
      escapeAttribute(values[key] ?? "")
    );
}
