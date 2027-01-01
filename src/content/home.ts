/**
 * Ana sayfa metinleri. Bölüm sırası src/app/page.tsx içindedir.
 *
 * ONAY DURUMU: Buradaki metinler eski siteden uyarlanmıştır ve müşteri onayı
 * beklemektedir. "En iyi fiyat garantisi" ve "7/24" ifadeleri bilerek
 * kullanılmamıştır; müşteri onaylarsa eklenebilir.
 */

/**
 * Hero: solda başlık, sağda katmanlı fotoğraf kompozisyonu ve yüzen kartlar.
 * Başlıktaki ilk kelime (`words[].word`) birkaç saniyede bir değişir; büyük
 * fotoğraf ve "teklif" kartı da o hizmete göre güncellenir.
 *
 * `product`: products.ts'teki slug (fotoğraf buradan gelir)
 */
export const hero = {
  kicker: "Bireysel ve kurumsal sigorta çözümleri",
  titleAfter: "güvende",
  /** Ekran okuyucu ve arama motorları için sabit başlık */
  srTitle: "Ogür Sigorta: kasko, DASK, sağlık ve iş yeri sigortası",
  lead: "Otuz yılı aşkın tecrübemizle 20 sigorta şirketinin teklifini sizin için karşılaştırır, ihtiyacınıza en uygun teminatı doğru fiyatla sunarız. Her yenilemede ve her hasarda yanınızdayız.",
  primaryCta: "Ücretsiz teklif al",
  whatsappCta: "WhatsApp'tan yazın",
  /** Başlık altındaki kısa bilgiler */
  facts: ["SEDDK lisanslı acente", "Ücretsiz, bağlayıcı olmayan teklif", "Hasarda birebir takip"],
  /** `image` verilirse hero'da ürün görseli yerine o gösterilir */
  words: [
    {
      word: "Aracınız",
      product: "kasko-trafik",
      quote: "Kasko teklifiniz",
      // Hero eski görselde kalsın; ana sayfa kartı ürünün yeni görselini kullanır
      image: { src: "/images/kasko.webp", alt: "Ağaçlı bir caddede park etmiş siyah bir sedan" },
    },
    { word: "Eviniz", product: "dask-konut", quote: "Konut teklifiniz" },
    {
      word: "Sağlığınız",
      product: "tamamlayici-saglik",
      quote: "Sağlık teklifiniz",
      /** Yalnız hero'da: ürünün kendi görseli yerine */
      image: {
        src: "/images/saglikteklif.webp",
        alt: "Hastane kayıt bankosunda görevli, bir hastaya sağlık sigortası teklifini anlatıyor",
      },
    },
    { word: "İşiniz", product: "is-yeri", quote: "İş yeri teklifiniz" },
  ],
  card: {
    ready: "hazır",
    steps: ["Teminatlar incelendi", "Teklifler karşılaştırıldı", "Poliçe düzenlendi"],
  },
  claimCard: { title: "Hasar anında", text: "Süreci sizin yerinize takip ederiz" },
  badge: "20 sigorta şirketi",
} as const

/** Hizmetlerden sonraki büyük tipografik bant */
export const banner = {
  kicker: "Hasar anında",
  title: "Telefonun ucundayız.",
  text: "Hasar bildiriminden ödemeye kadar süreci sizinle birlikte takip eder, sigorta şirketiyle iletişimi biz yürütürüz.",
  whatsappMessage: "Merhaba, hasar bildirimi için yazıyorum.",
  whatsappCta: "WhatsApp'tan hasar bildirin",
  stepsTitle: "Kaza anında ilk 3 adım",
  steps: [
    {
      icon: "camera",
      title: "Fotoğraf çekin",
      text: "Araçları, hasarı ve plakaları farklı açılardan kaydedin.",
    },
    {
      icon: "file",
      title: "Tutanağı doldurun",
      text: "Anlaşmalı kaza tespit tutanağını karşı tarafla birlikte düzenleyin.",
    },
    {
      icon: "phone",
      title: "Bizi arayın",
      text: "Dosyayı açar, ekspertizden ödemeye kadar süreci sizin yerinize takip ederiz.",
    },
  ],
  guideLink: {
    label: "Kaza sonrası ne yapmalı? Rehberi okuyun",
    href: "/rehber/arac-kazasinda-ilk-yapilacaklar",
  },
} as const

export const productsSection = {
  id: "hizmetlerimiz",
  title: "Hizmetlerimiz",
  lead: "Aracınızdan iş yerinize, sağlığınızdan yurt dışı seyahatinize kadar ihtiyacınızı dinliyor, size uyan poliçeyi birlikte buluyoruz.",
  cardCta: "Detaylı bilgi",
}

/**
 * Neden Biz: farklı boyutlarda kutulardan oluşan (bento) düzen.
 * Kutuların yerleşimi components/sections/why-us.tsx içindedir.
 */
export const whyUs = {
  id: "neden-biz",
  /** Ayrı sayfa (/neden-biz) için başlık ve açıklama */
  metaTitle: "Neden Ogür Sigorta?",
  description:
    "Otuz yılı aşkın tecrübe, anlaşmalı 20 sigorta şirketinin karşılaştırmalı teklifi, size özel danışman ve hasar anında birebir takip.",
  kicker: "Neden Ogür Sigorta?",
  title: "Doğru poliçe, net teminat, şeffaf fiyatlandırma.",
  lead: "Otuz yılı aşkın sektör tecrübemizle yalnızca poliçe düzenlemiyor; risk analizi, yenileme yönetimi ve hasar süreçlerinin tamamında yanınızda yer alıyoruz.",
  cta: "Ücretsiz teklif al",
  compare: {
    title: "Tek başvuru, tüm teklifler önünüzde",
    text: "Aynı teminat için anlaşmalı şirketlerimizin tekliflerini yan yana koyar, farkları açıkça gösteririz. Karar sizin, karşılaştırma bizden.",
    rows: ["Teklif A", "Teklif B", "Teklif C"],
    best: "Size en uygun",
  },
  claims: {
    title: "Hasar anında yalnız değilsiniz",
    text: "Bildirimden ödemeye kadar dosyanızı biz takip eder, sigorta şirketiyle yazışmaları sizin yerinize yürütürüz.",
    steps: ["Hasar bildirimi", "Ekspertiz takibi", "Ödeme ve kapanış"],
    cta: "Hasar hattını arayın",
  },
  experience: {
    value: "30+",
    title: "yıllık tecrübe",
    text: "Binlerce poliçe ve hasar dosyasının birikimiyle, doğru soruları ilk görüşmede sorarız.",
  },
  partners: {
    title: "Yetkili acentesi olduğumuz şirketler",
    link: "Tüm anlaşmalı şirketler",
  },
  items: [
    {
      icon: "headset",
      title: "Size özel danışman",
      text: "Her aradığınızda dosyanızı bilen aynı kişiyle konuşursunuz. Çağrı merkezinde sıra beklemezsiniz.",
    },
    {
      icon: "zap",
      title: "Zamanında Yenileme Takibi",
      text: "Poliçe vadelerinizi düzenli olarak izler, süreniz dolmadan güncel piyasa koşullarını karşılaştırarak yeni tekliflerinizi önceden hazırlarız.",
    },
    {
      icon: "badge-check",
      title: "SEDDK Denetiminde, Açık ve Net",
      text: "Mevzuata tam uyumlu lisanslı acente olarak alternatifleri yazılı sunar; kararınızı kolaylaştıracak tüm kapsam ve muafiyet farklarını şeffaflıkla aktarırız. ",
    },
  ],
} as const

export const processSection = {
  id: "nasil-calisiyoruz",
  kicker: "Nasıl çalışıyoruz",
  title: "Üç adımda poliçeniz hazır",
  lead: "Karmaşık sigorta dünyasında doğru poliçeyi bulmayı sizin için kolaylaştırıyoruz. Süreç boyunca tek bir danışmanla ilerlersiniz.",
  cta: "Ücretsiz teklif al",
  steps: [
    {
      icon: "message",
      title: "Bize ulaşın",
      text: "Telefon, WhatsApp ya da teklif formundan yazın. Neyi, ne kadar güvenceye almak istediğinizi dinleyelim.",
      chips: ["Ücretsiz", "Birkaç dakika"],
    },
    {
      icon: "compare",
      title: "Teklifleri karşılaştırın",
      text: "Anlaşmalı şirketlerden topladığımız teklifleri fiyat ve teminatlarıyla yan yana sunalım; farkları tek tek anlatalım.",
      chips: ["20 şirket", "Bağlayıcı değil"],
    },
    {
      icon: "policy",
      title: "Poliçeniz hazır",
      text: "Seçtiğiniz teklifle poliçeniz düzenlensin. Yenileme ve hasar süreçlerinde de aynı danışmanla yanınızdayız.",
      chips: ["Hasar desteği", "Yenileme takibi"],
    },
  ],
} as const

export const quote = {
  id: "teklif",
  title: "Ücretsiz teklif alın",
  lead: "Bilgilerinizi bırakın, size uygun teklifleri hazırlayıp sizi arayalım. Teklif almak sizi hiçbir şeye bağlamaz.",
  fields: {
    name: "Ad soyad",
    phone: "Telefon",
    type: "Sigorta türü",
    typePlaceholder: "Seçin",
    note: "Notunuz",
    noteHint: "İsteğe bağlı. Örneğin aracınızın modeli ya da poliçe bitiş tarihi.",
    kvkkBefore: "",
    kvkkLink: "KVKK Aydınlatma Metni",
    kvkkAfter: "'ni okudum, bilgilerimin teklif hazırlamak amacıyla işlenmesini kabul ediyorum.",
  },
  submit: "Teklif iste",
  submitting: "Gönderiliyor…",
  successTitle: "Teklif isteğiniz bize ulaştı",
  successText:
    "Teşekkür ederiz. Mesai saatleri içinde sizi arayacağız. Acil bir durum varsa WhatsApp'tan da yazabilirsiniz.",
  successAgain: "Yeni bir istek gönder",
  orWhatsapp: "Formla uğraşmak istemiyorsanız",
  whatsappCta: "WhatsApp'tan yazın",
}

export const contactSection = {
  id: "iletisim",
  kicker: "İletişim",
  title: "Size nasıl yardımcı olabiliriz?",
  lead: "Teklif almak, poliçenizi sormak ya da hasar bildirmek için bize dilediğiniz kanaldan ulaşın. Mesai saatleri içinde en kısa sürede dönüş yaparız.",
  phone: { title: "Bizi arayın", note: "Pazartesi – Cuma, 09:00 – 18:00" },
  whatsapp: { title: "WhatsApp'tan yazın", note: "Mesajınızı bırakın, size dönelim" },
  email: { title: "E-posta gönderin" },
  office: { title: "Ofisimiz", hours: "Çalışma saatleri", directions: "Yol tarifi al" },
  mapLoad: "Haritayı göster",
  mapNote: "Harita Google tarafından sunulur; gösterdiğinizde Google çerezleri yüklenebilir.",
}
