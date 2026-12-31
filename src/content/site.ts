/**
 * Şirket ve iletişim bilgileri.
 *
 * "[... - müşteriden bekleniyor]" biçimindeki değerler sitede sarı/kırmızı
 * işaretli görünür. Canlıya geçmeden önce hepsi gerçek bilgiyle değişmeli.
 * Kontrol için: `npm run check:placeholders`
 */

export const site = {
  name: "Ogür Sigorta",
  legalName: "Ogür Sigorta Aracılık Hizmetleri Ltd. Şti.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ogursigorta.com.tr",
  description:
    "Otuz yılı aşkın deneyimle sigorta danışmanlığı. Kasko, trafik, DASK, konut, tamamlayıcı sağlık ve iş yeri sigortası için anlaşmalı 20 sigorta şirketinin teklifini karşılaştırıp size uygun olanı birlikte seçiyoruz.",
  keywords: [
    "sigorta acentesi İstanbul",
    "kasko",
    "trafik sigortası",
    "DASK",
    "konut sigortası",
    "tamamlayıcı sağlık sigortası",
    "iş yeri sigortası",
    "seyahat sağlık sigortası",
  ],
  /**
   * Arama motorlarından gizle (önizleme ortamları için). Netlify/Vercel önizlemesinde
   * SITE_NOINDEX=1 tanımlayın; gerçek domainde tanımlamayın.
   */
  noindex: process.env.SITE_NOINDEX === "1",
  /** Sitemap'teki genel güncelleme tarihi; içerik değişince güncelleyin */
  updated: "2026-12-31",
  /** Eski sitede "1990'dan bu yana" yazıyor. Müşteriyle doğrulanmalı. */
  foundingYear: 1990,
} as const

export const contact = {
  /** Mevcut sitedeki numara. Müşteriyle doğrulanmalı. */
  phone: { display: "0 (212) 527 21 43", href: "tel:+902125272143", e164: "+902125272143" },
  /** Mevcut sitedeki numara. Müşteriyle doğrulanmalı. */
  whatsapp: {
    display: "0 (535) 943 56 11",
    number: "905359435611",
    defaultMessage: "Merhaba, sigorta teklifi almak istiyorum.",
  },
  /**
   * E-posta HTML'de düz metin olarak yer almaz; istemci tarafında birleştirilir.
   * Mevcut sitedeki adres. Müşteriyle doğrulanmalı.
   */
  email: { user: "info", domain: "ogursigorta.com.tr" },
  address: {
    street: "Sarıdemir Mah. Nakkaşoğlu Han No:4 Kat:3 Büro No:307",
    district: "Eminönü",
    city: "İstanbul",
    country: "TR",
    full: "Sarıdemir Mah. Nakkaşoğlu Han No:4 Kat:3 Büro No:307, Eminönü / İstanbul",
  },
  /** Mevcut sitedeki saatler. Cumartesi durumu müşteriye sorulmalı. */
  hours: [{ days: "Pazartesi – Cuma", time: "09:00 – 18:00" }],
  hoursSchema: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  mapsQuery: "Nakkaşoğlu Han, Sarıdemir Mah., Eminönü, İstanbul",
} as const

/** Yasal ve kayıt bilgileri. Footer'da ve yasal sayfalarda gösterilir. */
export const legal = {
  seddkLicense: "[LİSANS NO - müşteriden bekleniyor]",
  mersis: "[MERSİS NO - müşteriden bekleniyor]",
  taxOffice: "[VERGİ DAİRESİ - müşteriden bekleniyor]",
  taxNumber: "[VERGİ NO - müşteriden bekleniyor]",
  /** Ünvanın tam ticari sicil hâli (örn. "... Ltd. Şti."). */
  tradeName: "OGÜR SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ.",
  kvkkContactEmail: "[KVKK BAŞVURU E-POSTASI - müşteriden bekleniyor]",
} as const

export const nav = [
  { label: "Hizmetlerimiz", href: "/hizmetler" },
  { label: "Neden Biz?", href: "/neden-biz" },
  { label: "Anlaşmalı Şirketler", href: "/acentelikler" },
  { label: "Sigorta Rehberi", href: "/rehber" },
  { label: "İletişim", href: "/iletisim" },
] as const

export const legalLinks = [
  { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
  { label: "Gizlilik Politikası", href: "/gizlilik" },
  { label: "Çerez Politikası", href: "/cerez-politikasi" },
] as const

export function whatsappUrl(message: string = contact.whatsapp.defaultMessage) {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsQuery)}`
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&z=17&hl=tr&output=embed`
