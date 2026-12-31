/**
 * Sigorta rehberi (/rehber) yazıları ve kategorileri.
 *
 * Yeni yazı eklemek için `articles` dizisine bir kayıt ekleyin. Gövde,
 * blok listesi olarak yazılır: paragraf, ara başlık, liste, tablo, not.
 * `h2` başlıkları "İçindekiler"e otomatik eklenir. Okuma süresi kelime
 * sayısından hesaplanır.
 *
 * ONAY DURUMU: Yazılar genel bilgilendirme amaçlıdır ve müşteri onayı
 * beklemektedir. Kesin oran, süre ve limit içeren ifadelerden bilerek
 * kaçınılmıştır; bunlar mevzuata ve şirkete göre değişir.
 */

export type GuideCategory = { slug: string; label: string; description: string }

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string }

export type Article = {
  slug: string
  title: string
  /** Arama sonuçları açıklaması (~155 karakter) */
  description: string
  category: string
  /** İlgili hizmet (products.ts slug) */
  service: string
  image: string
  published: string
  updated: string
  lead: string
  body: Block[]
  faq: { q: string; a: string }[]
}

export const guideCategories: GuideCategory[] = [
  {
    slug: "arac",
    label: "Araç sigortası",
    description: "Kasko, trafik sigortası ve hasarsızlık indirimi üzerine rehberler.",
  },
  {
    slug: "konut-dask",
    label: "Konut ve DASK",
    description: "Zorunlu deprem sigortası ve konut sigortası hakkında bilmeniz gerekenler.",
  },
  {
    slug: "saglik",
    label: "Sağlık",
    description: "Tamamlayıcı ve özel sağlık sigortası rehberleri.",
  },
  {
    slug: "seyahat",
    label: "Seyahat",
    description: "Yurt dışı seyahat ve vize başvurusu için sigorta rehberleri.",
  },
  {
    slug: "hasar",
    label: "Hasar işlemleri",
    description: "Kaza ve hasar anında adım adım yapılması gerekenler.",
  },
  {
    slug: "is-yeri",
    label: "İş yeri",
    description: "Dükkân, ofis ve depolar için iş yeri sigortası rehberleri.",
  },
]

export const guidePage = {
  title: "Sigorta rehberi",
  metaTitle: "Sigorta Rehberi",
  description:
    "Kasko, trafik sigortası, DASK, sağlık ve seyahat sigortası hakkında sade ve anlaşılır rehberler. Poliçe seçerken ve hasar anında bilmeniz gerekenler.",
  lead: "Poliçe seçerken, yenilerken ve hasar anında aklınıza takılan soruları sade bir dille yanıtlıyoruz. Aradığınızı bulamazsanız bize yazın.",
  all: "Tümü",
  readMore: "Yazıyı oku",
  author: "Ogür Sigorta ekibi",
  tocTitle: "İçindekiler",
  faqTitle: "Sık sorulan sorular",
  relatedTitle: "Bunları da okuyabilirsiniz",
  disclaimer:
    "Bu yazı genel bilgilendirme amaçlıdır. Teminatlar, oranlar ve şartlar sigorta şirketine, ürüne ve güncel mevzuata göre değişebilir. Size özel durum için bize danışın.",
  midCta: {
    title: "Size özel teklifi hazırlayalım",
    text: "Birden fazla şirketin teklifini karşılaştırıp size sunalım.",
  },
}

export const articles: Article[] = [
  {
    slug: "is-yeri-sigortasi-sik-yapilan-hatalar",
    title: "İş yeri sigortası yaptırırken en sık yapılan 6 hata",
    description:
      "Eksik bedel, unutulan stoklar, atlanan kâr kaybı ve deprem teminatı... İş yeri sigortasında hasar anında sürpriz yaşamamak için kaçınmanız gereken 6 hata.",
    category: "is-yeri",
    service: "is-yeri",
    image: "/images/isyerisigorta.webp",
    published: "2026-12-31",
    updated: "2026-12-31",
    lead: "Birçok işletme iş yeri sigortasını yaptırdığı için kendini güvende hisseder; asıl sürpriz ise hasar anında, ödemenin beklenenden düşük çıkmasıyla yaşanır. Dükkân, ofis ve depo sahiplerinin en sık yaptığı altı hatayı ve nasıl önleneceklerini derledik.",
    body: [
      { type: "h2", id: "eksik-bedel", text: "1. Değerleri eksik göstermek" },
      {
        type: "p",
        text: "Primi düşürmek için bina, demirbaş ya da makineleri gerçek değerinin altında sigortalatmak en yaygın hatadır. Hasar anında sigorta şirketi, beyan edilen değer ile gerçek değeri karşılaştırır. Eksik sigorta varsa ödeme aynı oranda azalır; yani değerin yarısını beyan ettiyseniz, zararın da yaklaşık yarısını alırsınız.",
      },
      {
        type: "note",
        text: "Değerleri her yıl yenileme döneminde güncelleyin. Fiyatların hızla değiştiği dönemlerde eski bedellerle devam etmek, farkında olmadan eksik sigortalı kalmanız demektir.",
      },
      { type: "h2", id: "stok", text: "2. Stokları (emtiayı) unutmak ya da sabit göstermek" },
      {
        type: "p",
        text: "Bina ve demirbaş sigortalanır, raflardaki mallar ise unutulur. Oysa yangın ya da su baskınında en büyük kayıp çoğu zaman emtiadır. Stok değeriniz sezona göre değişiyorsa, en yüksek döneme göre ya da dönemsel beyanla çalışan bir yapı kurmak gerekir.",
      },
      { type: "h2", id: "kar-kaybi", text: "3. Kâr kaybı teminatını atlamak" },
      {
        type: "p",
        text: "Hasar sonrası iş yeri onarılana kadar geçen sürede kira, maaşlar ve diğer sabit giderler ödenmeye devam eder, ama gelir durur. Kâr kaybı (iş durması) teminatı bu süredeki gelir kaybını karşılar. Küçük işletmeler için bir hasarın asıl yıkıcı etkisi çoğu zaman buradadır.",
      },
      { type: "h2", id: "sorumluluk", text: "4. Üçüncü şahıs sorumluluğunu önemsememek" },
      {
        type: "p",
        text: "İş yerinizde bir müşterinin kayıp düşmesi ya da tavandan düşen bir parçanın ziyaretçiye zarar vermesi, işletmeyi beklenmedik tazminat talepleriyle karşı karşıya bırakabilir. Üçüncü şahıs mali sorumluluk teminatı, iş yerinizde başkalarına verilen zararları güvenceye alır.",
      },
      { type: "h2", id: "deprem", text: "5. Deprem teminatını eklememek" },
      {
        type: "p",
        text: "Zorunlu deprem sigortası DASK yalnızca konutları kapsar; iş yerleri DASK kapsamında değildir. Dükkân, ofis ve depoların deprem riski için iş yeri poliçesine ayrıca deprem teminatı eklenmesi gerekir. Türkiye'nin deprem gerçeği düşünüldüğünde bu teminat, poliçenin en kritik parçalarından biridir.",
      },
      { type: "h2", id: "beyan", text: "6. Güvenlik önlemlerini ve faaliyeti doğru beyan etmemek" },
      {
        type: "p",
        text: "Alarm, kamera, yangın söndürme sistemi ya da kepenk gibi önlemler doğru beyan edildiğinde teklif fiyatına olumlu yansıyabilir. Faaliyet konusunun ya da riskin yanlış beyan edilmesi ise hasar anında ödemenin reddedilmesine veya azaltılmasına yol açabilir.",
      },
      { type: "h2", id: "ozet", text: "Hangi risk, hangi teminatla karşılanır?" },
      {
        type: "table",
        head: ["Risk", "İlgili teminat"],
        rows: [
          ["Yangın, yıldırım, patlama", "Yangın (ana teminat)"],
          ["Hırsızlık", "Hırsızlık teminatı"],
          ["Deprem", "Deprem ek teminatı (DASK iş yerlerini kapsamaz)"],
          ["Makine arızası", "Makine kırılması"],
          ["Hasar sonrası gelir kaybı", "Kâr kaybı / iş durması"],
          ["Ziyaretçiye verilen zarar", "Üçüncü şahıs mali sorumluluk"],
        ],
      },
      {
        type: "note",
        text: "Kiracıysanız bina genellikle ev sahibinin sorumluluğundadır. Siz demirbaş, emtia ve ev sahibine karşı sorumluluğunuzu sigortalatmalısınız.",
      },
    ],
    faq: [
      {
        q: "İş yeri sigortası zorunlu mu?",
        a: "Çoğu iş yeri için zorunlu değildir. Ancak faaliyet alanına göre zorunlu sorumluluk sigortaları bulunabilir; hangilerinin gerektiğini birlikte belirleriz.",
      },
      {
        q: "Sigorta bedelini nasıl belirlemeliyim?",
        a: "Bina, demirbaş, makine ve emtiayı ayrı ayrı, güncel değerleriyle belirleyin. Emin değilseniz birlikte bir değer listesi çıkarabiliriz; eksik sigortanın önüne geçmenin en sağlam yolu budur.",
      },
      {
        q: "Evden çalışıyorum, iş yeri sigortası gerekir mi?",
        a: "Evde ticari faaliyet yürütüyorsanız konut sigortası iş ekipmanlarınızı ve ticari riskleri kapsamayabilir. Durumunuza uygun çözümü birlikte değerlendirelim.",
      },
    ],
  },
  {
    slug: "hasarsizlik-indirimi-nedir",
    title: "Hasarsızlık indirimi nedir? Trafik sigortası ve kaskoda nasıl işler?",
    description:
      "Hasarsızlık indirimi trafik sigortasında basamak sistemiyle, kaskoda şirketlerin kademeleriyle işler. Şirket değiştirirken indiriminizi nasıl korursunuz?",
    category: "arac",
    service: "kasko-trafik",
    image: "/images/kasko.webp",
    published: "2026-12-20",
    updated: "2026-12-20",
    lead: "Hasarsız geçen her yıl, araç sigortanızın primini düşürür. Ancak bu indirim trafik sigortasında ve kaskoda farklı kurallarla işler. Bu rehberde ikisinin farkını ve indiriminizi nasıl koruyacağınızı anlatıyoruz.",
    body: [
      { type: "h2", id: "nedir", text: "Hasarsızlık indirimi nedir?" },
      {
        type: "p",
        text: "Hasarsızlık indirimi, poliçe döneminde sigorta şirketine hasar ödetmeyen sürücülere bir sonraki yıl uygulanan prim indirimidir. Amaç, dikkatli sürücüleri ödüllendirmek ve primleri risk geçmişine göre adil hâle getirmektir.",
      },
      { type: "h2", id: "trafik", text: "Trafik sigortasında basamak sistemi" },
      {
        type: "p",
        text: "Zorunlu trafik sigortasında indirim, basamak sistemiyle belirlenir. İlk kez poliçe yaptıran araçlar başlangıç basamağından başlar. Hasarsız geçen her yıl bir üst basamağa çıkılır ve prim düşer; hasar ödendiğinde basamak geriler ve prim artar.",
      },
      {
        type: "ul",
        items: [
          "Basamak bilgisi tüm şirketlerin ortak kullandığı kayıt sisteminde tutulur.",
          "Şirket değiştirdiğinizde basamağınız kaybolmaz.",
          "Basamak sayısı ve oranlar resmi düzenlemelerle belirlenir.",
        ],
      },
      { type: "h2", id: "kasko", text: "Kaskoda hasarsızlık kademeleri" },
      {
        type: "p",
        text: "Kaskoda tek tip bir sistem yoktur; her şirket kendi kademe ve oranlarını belirler. Genel olarak hasarsız yıl sayısı arttıkça indirim oranı da yükselir. Hasar ödendiğinde indirim kısmen ya da tamamen kaybedilebilir.",
      },
      {
        type: "p",
        text: "Bazı hasarlar indirimi etkilemeyebilir. Örneğin karşı tarafın tamamen kusurlu olduğu ve zararın onun sigortasından tahsil edildiği durumlar ya da yalnızca cam değişimi gibi işlemler, poliçe şartlarına göre indiriminizi korumanızı sağlayabilir.",
      },
      { type: "h2", id: "karsilastirma", text: "Trafik ve kasko indirimi karşılaştırması" },
      {
        type: "table",
        head: ["Özellik", "Trafik sigortası", "Kasko"],
        rows: [
          ["Sistem", "Resmi basamak sistemi", "Şirkete özel kademeler"],
          ["Şirket değişince", "Ortak kayıtla korunur", "Önceki poliçe bilgisiyle aktarılır"],
          ["Oranları kim belirler", "Resmi düzenleme", "Sigorta şirketi"],
          ["Hasar sonrası", "Basamak geriler", "İndirim azalır ya da sıfırlanır"],
        ],
      },
      { type: "h2", id: "korumak", text: "İndiriminizi korumanın yolları" },
      {
        type: "ol",
        items: [
          "Küçük hasarlarda, onarım maliyetini indirim kaybıyla karşılaştırın.",
          "Kusursuz olduğunuz kazalarda karşı tarafın sigortasına başvurun.",
          "Şirket değiştirirken önceki poliçe bilgilerinizi eksiksiz iletin.",
          "Poliçenizi süresinde yenileyin; arada boşluk kalmasın.",
          "Kaskoda indirim koruma teminatı sunan paketleri değerlendirin.",
        ],
      },
      {
        type: "note",
        text: "Hasar bildirmeden önce bize danışın. Hasarı dosyalamanın mı yoksa kendiniz karşılamanızın mı daha avantajlı olduğunu birlikte hesaplayalım.",
      },
    ],
    faq: [
      {
        q: "Aracımı satarsam hasarsızlık indirimim ne olur?",
        a: "Trafik sigortasındaki indirim araca değil size aittir ve belirli şartlarla yeni aracınıza aktarılabilir. Kaskoda ise yeni şirkete önceki poliçe bilginizi ileterek indiriminizi taşıyabilirsiniz.",
      },
      {
        q: "Cam değişimi indirimimi düşürür mü?",
        a: "Birçok kasko poliçesinde cam değişimi hasarsızlık indirimini etkilemez. Ancak bu poliçeden poliçeye değişir; teklifleri karşılaştırırken bu şartı da kontrol ederiz.",
      },
      {
        q: "Şirket değiştirmek indirimimi sıfırlar mı?",
        a: "Hayır. Trafik sigortasında basamağınız ortak kayıtla, kaskoda ise önceki poliçe bilgisiyle korunur.",
      },
    ],
  },

  {
    slug: "kasko-ile-trafik-sigortasi-farki",
    title: "Kasko ile trafik sigortası arasındaki farklar",
    description:
      "Trafik sigortası zorunludur ve karşı tarafın zararını, kasko isteğe bağlıdır ve kendi aracınızı karşılar. İki poliçenin farklarını tablo ile anlattık.",
    category: "arac",
    service: "kasko-trafik",
    image: "/images/kaskofark.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    lead: "Araç sahiplerinin en sık sorduğu soru: trafik sigortam varken kaskoya gerek var mı? Kısa cevap: iki poliçe farklı riskleri karşılar. Hangisinin neyi kapsadığını adım adım açıklıyoruz.",
    body: [
      { type: "h2", id: "trafik", text: "Trafik sigortası neyi karşılar?" },
      {
        type: "p",
        text: "Zorunlu trafik sigortası, kusurlu olduğunuz bir kazada karşı tarafa verdiğiniz maddi ve bedeni zararları yasal limitlere kadar karşılar. Kendi aracınızdaki hasarı karşılamaz.",
      },
      {
        type: "ul",
        items: [
          "Karşı aracın onarım masrafları",
          "Kazada yaralanan kişilerin tedavi giderleri",
          "Vefat ve sürekli sakatlık tazminatları",
        ],
      },
      { type: "h2", id: "kasko", text: "Kasko neyi karşılar?" },
      {
        type: "p",
        text: "Kasko, kendi aracınızı güvenceye alan isteğe bağlı bir poliçedir. Kaza, hırsızlık, yangın ve doğal afetler gibi risklere karşı aracınızdaki zararları karşılar. Ek teminatlarla kapsamı genişletilebilir.",
      },
      {
        type: "ul",
        items: [
          "Çarpma, çarpışma ve devrilme",
          "Hırsızlık ve hırsızlık girişimi",
          "Yangın, sel, dolu gibi doğal olaylar",
          "Cam kırılması, yol yardımı ve ikame araç (pakete göre)",
        ],
      },
      { type: "h2", id: "tablo", text: "Karşılaştırma tablosu" },
      {
        type: "table",
        head: ["Özellik", "Trafik sigortası", "Kasko"],
        rows: [
          ["Zorunluluk", "Yasal zorunluluk", "İsteğe bağlı"],
          ["Kimin zararı", "Karşı tarafın", "Kendi aracınızın"],
          ["Hırsızlık", "Karşılamaz", "Karşılar"],
          ["Doğal afetler", "Karşılamaz", "Karşılar"],
          ["Fiyat", "Basamağa göre belirlenir", "Araca ve teminatlara göre değişir"],
        ],
      },
      { type: "h2", id: "hangisi", text: "Hangisini yaptırmalıyım?" },
      {
        type: "p",
        text: "Trafik sigortası her araç için zorunludur, bu yüzden tercih meselesi değildir. Kasko ise aracınızın değeri, kullanım sıklığı ve olası bir hasarı kendi bütçenizden karşılayıp karşılayamayacağınıza göre değerlendirilmelidir. Yeni, kredili ya da değeri yüksek araçlar için kasko güçlü bir şekilde önerilir.",
      },
    ],
    faq: [
      {
        q: "Kasko trafik sigortasının yerine geçer mi?",
        a: "Hayır. Kasko yalnızca kendi aracınızı güvenceye alır. Trafik sigortası yasal zorunluluktur ve ayrıca yaptırılmalıdır.",
      },
      {
        q: "İkisini aynı şirketten yaptırmak zorunda mıyım?",
        a: "Hayır. İki poliçeyi farklı şirketlerden yaptırabilirsiniz. Biz her ikisi için de teklifleri ayrı ayrı karşılaştırırız.",
      },
    ],
  },

  {
    slug: "dask-nedir",
    title: "DASK nedir ve neden gereklidir? Zorunlu deprem sigortası rehberi",
    description:
      "DASK, depremin binanıza verdiği zararı karşılayan zorunlu sigortadır. Neyi kapsar, neyi kapsamaz, primi nasıl belirlenir ve konut sigortasıyla farkı nedir?",
    category: "konut-dask",
    service: "dask-konut",
    image: "/images/dasknedir.webp",
    published: "2026-12-12",
    updated: "2026-12-12",
    lead: "Türkiye bir deprem ülkesi ve DASK, ev sahiplerinin ilk güvencesidir. Bu rehberde DASK'ın neyi karşıladığını, neyi karşılamadığını ve konut sigortasıyla nasıl tamamlanması gerektiğini anlatıyoruz.",
    body: [
      { type: "h2", id: "nedir", text: "DASK nedir?" },
      {
        type: "p",
        text: "DASK, Doğal Afet Sigortaları Kurumu tarafından sunulan zorunlu deprem sigortasıdır. Tapuya kayıtlı konutların depremden ve depremin yol açtığı yangın, infilak, tsunami ve yer kayması gibi olaylardan zarar görmesi hâlinde binayı belirli bir limite kadar güvenceye alır.",
      },
      { type: "h2", id: "zorunluluk", text: "DASK zorunlu mu?" },
      {
        type: "p",
        text: "Evet. Tapuya kayıtlı konutlar için zorunludur. Tapu işlemlerinde, elektrik ve su aboneliklerinde geçerli bir DASK poliçesi istenir. Poliçeyi her yıl yenilemek gerekir.",
      },
      { type: "h2", id: "kapsam", text: "DASK neyi karşılar, neyi karşılamaz?" },
      {
        type: "table",
        head: ["Karşılar", "Karşılamaz"],
        rows: [
          ["Binanın temel ve taşıyıcı unsurları", "Ev eşyaları"],
          ["Duvarlar, çatı, merdivenler", "Kira kaybı ve geçici konaklama"],
          ["Deprem kaynaklı yangın ve infilak", "Limitin üzerindeki bina zararı"],
        ],
      },
      { type: "h2", id: "prim", text: "DASK primi nasıl belirlenir?" },
      {
        type: "ul",
        items: [
          "Binanın bulunduğu il ve deprem risk bölgesi",
          "Yapı tarzı (betonarme, yığma vb.)",
          "Konutun brüt metrekaresi",
        ],
      },
      {
        type: "p",
        text: "Teminat limiti ve tarifeler her yıl güncellenir. Hasar ödemelerinde belirli oranda muafiyet uygulanır.",
      },
      { type: "h2", id: "konut", text: "DASK yeterli mi? Konut sigortası ile tamamlayın" },
      {
        type: "p",
        text: "DASK yalnızca binayı ve belirli bir limite kadar güvenceye alır. Evinizin gerçek değeri bu limitin üzerindeyse ya da eşyalarınızı da korumak istiyorsanız konut sigortasına deprem teminatı eklemeniz gerekir. Konut sigortası ayrıca yangın, su baskını ve hırsızlık gibi riskleri de kapsar.",
      },
      {
        type: "note",
        text: "Kiracıysanız DASK ev sahibinin sorumluluğundadır; ancak eşyalarınız için kendi konut sigortanızı yaptırabilirsiniz.",
      },
    ],
    faq: [
      {
        q: "DASK'ı nereden yaptırabilirim?",
        a: "DASK poliçesi yetkili sigorta şirketleri ve acenteler aracılığıyla düzenlenir. Fiyat tarifeye göre belirlendiği için şirketler arasında fark yoktur; biz poliçenizi düzenleyip yenileme tarihini hatırlatırız.",
      },
      {
        q: "Site ya da apartman yönetimi DASK yaptırır mı?",
        a: "DASK her bağımsız bölüm için ayrı ayrı yaptırılır. Daire sahibi kendi dairesinin poliçesinden sorumludur.",
      },
    ],
  },

  {
    slug: "tamamlayici-saglik-ozel-saglik-farki",
    title: "Tamamlayıcı sağlık sigortası ile özel sağlık sigortası arasındaki fark",
    description:
      "Tamamlayıcı sağlık sigortası SGK anlaşmalı özel hastanelerde fark ücretini karşılar, özel sağlık sigortası SGK'dan bağımsızdır. Hangisi size uygun?",
    category: "saglik",
    service: "tamamlayici-saglik",
    image: "/images/sagliksigortafark.webp",
    published: "2026-12-08",
    updated: "2026-12-08",
    lead: "İki poliçe de özel hastanede tedavi olmanızı sağlar, ancak çalışma şekilleri ve fiyatları farklıdır. Hangisinin size daha uygun olduğunu anlamanız için temel farkları özetledik.",
    body: [
      { type: "h2", id: "tamamlayici", text: "Tamamlayıcı sağlık sigortası nasıl çalışır?" },
      {
        type: "p",
        text: "Tamamlayıcı sağlık sigortası, SGK'lı kişilerin SGK ile anlaşmalı özel hastanelerde ödediği fark ücretini karşılar. SGK kendi payını öder, kalan fark ücretini sigorta şirketi üstlenir. Bu yapı sayesinde primler özel sağlık sigortasına göre daha düşüktür.",
      },
      { type: "h2", id: "ozel", text: "Özel sağlık sigortası nasıl çalışır?" },
      {
        type: "p",
        text: "Özel sağlık sigortası SGK'dan bağımsızdır. Sigorta şirketinin anlaşmalı olduğu tüm kurumlarda, poliçe limitleri dahilinde tedavi giderlerini karşılar. Daha geniş bir hastane ağı ve kapsam sunar, buna bağlı olarak primi daha yüksektir.",
      },
      { type: "h2", id: "tablo", text: "Karşılaştırma tablosu" },
      {
        type: "table",
        head: ["Özellik", "Tamamlayıcı sağlık", "Özel sağlık"],
        rows: [
          ["SGK şartı", "SGK'lı olmak gerekir", "Gerekmez"],
          ["Geçerli hastaneler", "SGK anlaşmalı özel hastaneler", "Şirketin anlaşmalı kurumları"],
          ["Prim", "Daha ekonomik", "Daha yüksek"],
          ["Kapsam", "SGK'nın karşıladığı tedaviler", "Daha geniş, pakete göre"],
        ],
      },
      { type: "h2", id: "secim", text: "Hangisini seçmeliyim?" },
      {
        type: "ul",
        items: [
          "SGK'lıysanız ve ekonomik bir çözüm arıyorsanız: tamamlayıcı sağlık",
          "SGK'nız yoksa ya da en geniş kapsamı istiyorsanız: özel sağlık",
          "Tercih ettiğiniz hastane hangi poliçede yer alıyor, mutlaka kontrol edin",
        ],
      },
      {
        type: "note",
        text: "Poliçe öncesinde var olan hastalıklar her iki poliçede de genellikle kapsam dışıdır ya da özel şartlara bağlıdır.",
      },
    ],
    faq: [
      {
        q: "Emekliler tamamlayıcı sağlık sigortası yaptırabilir mi?",
        a: "Evet, SGK kapsamındaki emekliler yaptırabilir. Giriş yaşı sınırları şirkete göre değişir; teklifleri karşılaştırırken bunu da göz önüne alırız.",
      },
      {
        q: "Ailemi aynı poliçeye ekleyebilir miyim?",
        a: "Evet. Eşinizi ve çocuklarınızı aynı poliçeye ekleyebilirsiniz; aile poliçeleri çoğu zaman kişi başı daha avantajlıdır.",
      },
    ],
  },

  {
    slug: "arac-kazasinda-ilk-yapilacaklar",
    title: "Araç kazalarında ilk ne yapılmalı? Adım adım hasar süreci",
    description:
      "Trafik kazası sonrası güvenliği sağlamaktan kaza tespit tutanağına ve sigortaya bildirime kadar adım adım yapılması gerekenler.",
    category: "hasar",
    service: "kasko-trafik",
    image: "/images/hasarislem.webp",
    published: "2026-12-04",
    updated: "2026-12-04",
    lead: "Kaza anında heyecanla atlanan küçük bir adım, hasar sürecini haftalarca uzatabilir. Bu kontrol listesiyle kaza sonrası neleri, hangi sırayla yapmanız gerektiğini özetledik.",
    body: [
      { type: "h2", id: "guvenlik", text: "1. Güvenliği sağlayın" },
      {
        type: "p",
        text: "Önce kendinizin ve diğerlerinin güvenliğini sağlayın. Dörtlü flaşörleri yakın, reflektör ya da üçgen işaret koyun. Yaralı varsa hemen 112'yi arayın ve yaralıları zorunlu olmadıkça hareket ettirmeyin.",
      },
      { type: "h2", id: "kanit", text: "2. Kanıt toplayın" },
      {
        type: "ul",
        items: [
          "Araçların konumunu, hasarları ve plakaları farklı açılardan fotoğraflayın",
          "Yol, işaret ve hava koşullarını da kaydedin",
          "Varsa tanıkların iletişim bilgilerini alın",
        ],
      },
      { type: "h2", id: "tutanak", text: "3. Kaza tespit tutanağını doldurun" },
      {
        type: "p",
        text: "Yalnızca maddi hasar varsa ve taraflar anlaşıyorsa anlaşmalı kaza tespit tutanağını birlikte doldurabilirsiniz. Tutanak kâğıt olarak ya da resmi mobil uygulama üzerinden düzenlenebilir. Yaralanma varsa ya da taraflar anlaşamıyorsa polis veya jandarmayı çağırın.",
      },
      { type: "h2", id: "bildirim", text: "4. Sigortaya bildirin" },
      {
        type: "p",
        text: "Hasarı en kısa sürede sigorta şirketinize ya da acentenize bildirin. Poliçe şartlarında belirtilen bildirim süresini kaçırmamak önemlidir. Bizi aradığınızda dosyanın açılmasından ekspertize kadar süreci sizin yerinize takip ederiz.",
      },
      { type: "h2", id: "onarim", text: "5. Onarım ve ekspertiz" },
      {
        type: "p",
        text: "Aracınızı onarıma göndermeden önce eksperin incelemesini bekleyin. Anlaşmalı servisler genellikle süreci hızlandırır. Onarım sonrası faturaları ve ekspertiz raporunu saklayın.",
      },
      {
        type: "note",
        text: "Kaza yerinde karşı tarafla kusur konusunda yazılı bir kabul yapmayın; kusur oranı tutanak ve ekspertiz ile belirlenir.",
      },
    ],
    faq: [
      {
        q: "Karşı taraf sigortasızsa ne olur?",
        a: "Karşı aracın trafik sigortası yoksa bedeni zararlar için Güvence Hesabı'na başvurulabilir. Kendi aracınızdaki hasar için kaskonuz varsa kaskodan karşılanır.",
      },
      {
        q: "Tek taraflı kazada ne yapmalıyım?",
        a: "Tek taraflı kazalarda trafik sigortası devreye girmez; hasar kaskonuz varsa kaskodan karşılanır. Yine fotoğraf çekip hasarı en kısa sürede bildirin.",
      },
    ],
  },

  {
    slug: "schengen-seyahat-sigortasi",
    title: "Seyahat sigortası neleri kapsar? Schengen vizesi rehberi",
    description:
      "Schengen vizesi için seyahat sağlık sigortasında aranan şartlar: en az 30.000 € teminat, tüm Schengen ülkeleri ve seyahat süresinin tamamı.",
    category: "seyahat",
    service: "seyahat-saglik",
    image: "/images/seyahatsigorta.webp",
    published: "2026-11-30",
    updated: "2026-11-30",
    lead: "Vize başvurusunda en sık eksik çıkan belgelerden biri seyahat sağlık sigortasıdır. Schengen başvurusu için poliçede aranan şartları ve seyahat sigortasının kapsamını özetledik.",
    body: [
      { type: "h2", id: "sartlar", text: "Schengen vizesi için şartlar" },
      {
        type: "ul",
        items: [
          "En az 30.000 € tutarında tıbbi teminat",
          "Tüm Schengen ülkelerinde geçerlilik",
          "Seyahat süresinin tamamını kapsayan tarih aralığı",
          "Acil tedavi, hastaneye yatış ve ülkeye geri dönüş teminatları",
        ],
      },
      { type: "h2", id: "kapsam", text: "Seyahat sigortası neleri kapsar?" },
      {
        type: "p",
        text: "Seyahat sağlık sigortası, yurt dışında ani hastalık ya da kaza nedeniyle gereken acil tedavi ve hastaneye yatış masraflarını karşılar. Tıbbi nakil ve vefat hâlinde cenaze nakli de temel teminatlar arasındadır. Pakete göre bagaj kaybı ve seyahat iptali gibi ek teminatlar eklenebilir.",
      },
      { type: "h2", id: "kapsam-disi", text: "Neler kapsam dışıdır?" },
      {
        type: "ul",
        items: [
          "Seyahat öncesinde var olan kronik hastalıklar",
          "Planlı tedaviler ve kontroller",
          "Riskli sporlar (ek teminat alınmadıysa)",
        ],
      },
      { type: "h2", id: "ipuclari", text: "Başvuru öncesi ipuçları" },
      {
        type: "ol",
        items: [
          "Poliçe tarihlerini uçuş tarihlerinize birkaç gün pay bırakarak seçin.",
          "Poliçenin vize başvurusunda istenen dilde düzenlendiğini kontrol edin.",
          "Yıl içinde birden fazla seyahat edecekseniz yıllık poliçeyi değerlendirin.",
        ],
      },
    ],
    faq: [
      {
        q: "Vize reddedilirse poliçe ücreti iade edilir mi?",
        a: "Birçok şirket, vize reddi belgesiyle başvurulduğunda poliçeyi iptal edip ücreti iade eder. Şartlar şirkete göre değiştiği için poliçeyi düzenlerken bunu da belirtiriz.",
      },
      {
        q: "Schengen dışındaki ülkeler için de geçerli mi?",
        a: "Poliçeyi gideceğiniz ülkelere göre düzenleriz. Tüm dünyayı kapsayan poliçeler de mevcuttur.",
      },
    ],
  },
]

/** Okuma süresi (dakika), dakikada ~200 kelime */
export function readingMinutes(a: Article) {
  const text = [
    a.lead,
    ...a.body.map((b) =>
      "text" in b ? b.text : "items" in b ? b.items.join(" ") : b.rows.flat().join(" "),
    ),
    ...a.faq.map((f) => f.q + " " + f.a),
  ].join(" ")
  return Math.max(2, Math.round(text.split(/\s+/).length / 200))
}

const fmt = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Istanbul",
})
export function formatDate(iso: string) {
  return fmt.format(new Date(`${iso}T12:00:00+03:00`))
}

/** En yeni yazı önce */
export const sortedArticles = [...articles].sort((a, b) => b.published.localeCompare(a.published))

export function categoryOf(slug: string) {
  return guideCategories.find((c) => c.slug === slug)
}
