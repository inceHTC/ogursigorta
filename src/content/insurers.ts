/**
 * Anlaşmalı (acentesi olunan) sigorta şirketleri — /acentelikler sayfası.
 *
 * DİKKAT: Şimdilik örnek liste (gerçek şirketler). Eski sitede hangi
 * şirketlerle çalışıldığı yazmıyordu; müşteriden gelecek listeyle
 * değiştirilecek. Logolar şirketlerin kendi resmi web sitelerinden alındı,
 * PNG'ye çevrildi (public/logos).
 *
 * Her kayıt:
 *  - name: şirketin resmi adı (örn. "Örnek Sigorta")
 *  - logo: public/logos altındaki dosya (SVG tercih edilir), örn. "/logos/ornek.svg".
 *          Logolar şirketlerin resmi kurumsal kimlik/medya sayfalarından alınmalı.
 *          Logo yoksa kartta şirket adı yazılır.
 */
export type Insurer = { name: string; logo?: string }

export const insurers: Insurer[] = [
  { name: "AXA Sigorta", logo: "/logos/axa.png" },
  { name: "Ethica Sigorta", logo: "/logos/ethica.png" },
  { name: "Allianz Sigorta", logo: "/logos/allianz.png" },
  { name: "Türkiye Sigorta", logo: "/logos/turkiye-sigorta.png" },
  { name: "Aksigorta", logo: "/logos/aksigorta.png" },
  { name: "HDI Sigorta", logo: "/logos/hdi.png" },
  { name: "Ray Sigorta", logo: "/logos/ray.png" },
  { name: "Unico Sigorta", logo: "/logos/unico.png" },
  { name: "Neova Sigorta", logo: "/logos/neova.png" },
  { name: "Mapfre Sigorta", logo: "/logos/mapfre.png" },
  { name: "Ankara Sigorta", logo: "/logos/ankara.png" },
  { name: "Zurich Sigorta", logo: "/logos/zurich.png" },
  { name: "Bereket Sigorta", logo: "/logos/bereket.png" },
  { name: "Türkiye Katılım Sigorta", logo: "/logos/turkiye-katilim.png" },
  { name: "Quick Sigorta", logo: "/logos/quick.png" },
  { name: "Orient Sigorta", logo: "/logos/orient.png" },
  { name: "Koru Sigorta", logo: "/logos/koru.png" },
  { name: "Atlas Mutuel Sigorta", logo: "/logos/atlas.png" },
  { name: "Hepiyi Sigorta", logo: "/logos/hepiyi.png" },
  { name: "GIG Sigorta", logo: "/logos/gig.png" },
]

export const agenciesPage = {
  title: "Anlaşmalı sigorta şirketlerimiz",
  metaTitle: "Anlaşmalı Sigorta Şirketleri",
  description:
    "Ogür Sigorta'nın yetkili acentesi olduğu sigorta şirketleri. Aynı poliçe için farklı şirketlerin tekliflerini tek yerden karşılaştırın.",
  lead: "Birden fazla sigorta şirketinin yetkili acentesiyiz. Aynı poliçe için farklı şirketlerin tekliflerini tek yerden görür, fiyatı ve teminatı yan yana karşılaştırırsınız.",
  benefitsTitle: "Çok şirketle çalışan bir acentenin farkı",
  benefitsLead:
    "Tek şirketle çalışan bir acente yalnızca o şirketin ürününü sunabilir. Biz birden fazla şirketten teklif alır; fiyatı, teminatı, servis ağını ve hasar hizmetini birlikte değerlendiririz.",
  benefits: [
    {
      icon: "scale",
      title: "Her yenilemede yeniden karşılaştırma",
      text: "Poliçeniz yenilenirken teklifleri baştan karşılaştırırız. Şirket değiştirmek gerekirse süreci biz yürütürüz.",
    },
    {
      icon: "badge-check",
      title: "Hasarsızlık indiriminiz korunur",
      text: "Şirket değiştirdiğinizde birikmiş hasarsızlık indiriminiz yeni poliçenize taşınır.",
    },
    {
      icon: "layers",
      title: "Tüm poliçeleriniz tek noktada",
      text: "Aracınız, eviniz, sağlığınız ve iş yeriniz farklı şirketlerde olsa da hepsini tek danışmanla takip edersiniz.",
    },
  ],
  ctaTitle: "Sizin için en uygun teklifi birlikte bulalım",
  ctaText: "İhtiyacınızı anlatın, anlaşmalı şirketlerimizden teklifleri toplayıp size sunalım.",
  ctaPrimary: "Teklifleri karşılaştıralım",
  ctaWhatsapp: "WhatsApp'tan yazın",
  whatsappMessage: "Merhaba, sigorta teklifi karşılaştırmak istiyorum.",
} as const
