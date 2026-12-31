/**
 * Sigorta branşları. Ana sayfadaki kartlar ve teklif formundaki seçim listesi
 * buradan beslenir. Sıra değiştirilirse sitede de değişir.
 *
 * `icon`: lucide-react ikon adı (src/components/ui/product-icon.tsx içinde eşlenir)
 * `image`: public/images altındaki dosya (müşterinin sağladığı görseller).
 *          Değiştirmek için aynı adla yeni dosya koymak yeterli.
 */

export type ProductIcon =
  "car" | "house" | "heart-pulse" | "building" | "plane" | "truck" | "shield-plus" | "gem"

export type ServiceGroup = "arac" | "ev" | "saglik" | "isletme"

/** Açılır menüdeki (mega menü) sütunlar, bu sırayla */
export const serviceGroups: { id: ServiceGroup; label: string }[] = [
  { id: "arac", label: "Araç" },
  { id: "ev", label: "Ev ve yaşam" },
  { id: "saglik", label: "Sağlık ve seyahat" },
  { id: "isletme", label: "İşletme ve ticari" },
]

export type Product = {
  slug: string
  group: ServiceGroup
  /** Açılır menüde başlığın altındaki kısa satır */
  tagline: string
  title: string
  short: string
  description: string
  icon: ProductIcon
  image: { src: string; alt: string }
}

export const products: Product[] = [
  {
    slug: "kasko-trafik",
    tagline: "Kasko ve zorunlu trafik",
    group: "arac",
    title: "Kasko & Trafik",
    short: "Kasko & Trafik Sigortası",
    description:
      "Aracınızı kaza, hırsızlık ve doğal afetlere karşı koruyan kasko ile zorunlu trafik sigortanızın yenilemesini birlikte takip ederiz.",
    icon: "car",
    image: { src: "/images/kasko.webp", alt: "Ağaçlı bir caddede park etmiş siyah bir sedan" },
  },
  {
    slug: "dask-konut",
    tagline: "Deprem, yangın ve hırsızlık",
    group: "ev",
    title: "DASK & Konut",
    short: "DASK & Konut Sigortası",
    description:
      "Zorunlu deprem sigortası DASK'ın yanında evinizi ve eşyalarınızı yangın, su baskını ve hırsızlığa karşı güvenceye alan konut poliçeleri.",
    icon: "house",
    image: { src: "/images/dask.webp", alt: "Taş ve ahşap cepheli, bahçeli bir ev" },
  },
  {
    slug: "tamamlayici-saglik",
    tagline: "Özel hastanede SGK güvencesi",
    group: "saglik",
    title: "Tamamlayıcı Sağlık",
    short: "Tamamlayıcı Sağlık Sigortası",
    description:
      "SGK'lı olarak anlaşmalı özel hastanelerde fark ücreti ödemeden ya da daha az ödeyerek tedavi olmanızı sağlayan poliçeler.",
    icon: "heart-pulse",
    image: {
      src: "/images/tamamlayicisaglik.webp",
      alt: "Aydınlık bir muayene odasında hastasıyla konuşan doktor",
    },
  },
  {
    slug: "is-yeri",
    tagline: "Dükkân, ofis ve depo",
    group: "isletme",
    title: "İş Yeri",
    short: "İş Yeri Sigortası",
    description:
      "Dükkân, ofis ve depolar için yangın, hırsızlık, makine kırılması ve üçüncü kişilere karşı sorumluluk teminatları.",
    icon: "building",
    image: { src: "/images/isyeri.webp", alt: "Şehir manzaralı geniş bir ofis" },
  },
  {
    slug: "seyahat-saglik",
    tagline: "Yurt dışı ve vize başvurusu",
    group: "saglik",
    title: "Seyahat Sağlık",
    short: "Seyahat Sağlık Sigortası",
    description:
      "Yurt dışında acil tedavi ve nakil masraflarını karşılayan, vize başvurusu için istenen teminatlarla düzenlenen poliçeler.",
    icon: "plane",
    image: { src: "/images/seyahat.webp", alt: "Havalimanında uçağı izleyen valizli bir yolcu" },
  },
  {
    slug: "nakliyat",
    tagline: "Yurt içi ve uluslararası yük",
    group: "isletme",
    title: "Nakliyat",
    short: "Nakliyat Sigortası",
    description:
      "Yurt içi ve uluslararası taşımalarda yükünüzü kaza, hasar ve kayba karşı koruyan emtia poliçeleri.",
    icon: "truck",
    image: { src: "/images/nakliyat.webp", alt: "Limanda konteynerlerin önünden geçen bir tır" },
  },
  {
    slug: "ferdi-kaza",
    tagline: "Kazaya karşı siz ve aileniz",
    group: "ev",
    title: "Ferdi Kaza",
    short: "Ferdi Kaza Sigortası",
    description:
      "Kaza sonucu oluşan vefat, kalıcı sakatlık ve tedavi masraflarına karşı sizi ve ailenizi güvenceye alır.",
    icon: "shield-plus",
    image: { src: "/images/ferdikaza.webp", alt: "Parkta çocuğuyla el ele yürüyen bir aile" },
  },
  {
    slug: "ozel-riskler",
    tagline: "İhtiyacınıza özel teminatlar",
    group: "isletme",
    title: "Özel Riskler",
    short: "Özel Riskler",
    description:
      "Standart ürünlerin karşılamadığı ihtiyaçlar için riskinizi dinler, size özel teminat yapısını birlikte kurarız.",
    icon: "gem",
    image: {
      src: "/images/ozelriskler.webp",
      alt: "Ofiste bir çifte poliçe seçeneklerini anlatan sigorta danışmanı",
    },
  },
]

/** Teklif formundaki "Sigorta türü" seçenekleri */
export const quoteOptions = [...products.map((p) => p.short), "Diğer / Emin değilim"] as const
