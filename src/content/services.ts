/**
 * Hizmet detay sayfaları (/hizmetler/[slug]) içeriği.
 * Anahtarlar products.ts'teki slug'larla aynıdır; ad, ikon ve görsel oradan gelir.
 *
 * ONAY DURUMU: Metinler genel sigortacılık bilgisine dayanır ve müşteri onayı
 * beklemektedir. Teminatlar şirkete ve pakete göre değişir; sayfalarda da
 * bu belirtilir.
 */

export type ServiceContent = {
  /** Sayfa başlığı (h1) */
  title: string
  /** Arama sonuçları ve paylaşım açıklaması (~155 karakter) */
  metaDescription: string
  lead: string
  coverages: { title: string; text: string }[]
  audience: string[]
  faq: { q: string; a: string }[]
}

export const services: Record<string, ServiceContent> = {
  "kasko-trafik": {
    title: "Kasko ve trafik sigortası",
    metaDescription:
      "Kasko ve zorunlu trafik sigortası için 20 sigorta şirketinin teklifini karşılaştırın. Teminatları birlikte seçelim, yenileme tarihinizi biz hatırlatalım.",
    lead: "Zorunlu trafik sigortası karşı tarafa verdiğiniz zararları, kasko ise kendi aracınızdaki hasarları karşılar. İkisini birlikte, aracınıza ve kullanımınıza uygun teminatlarla düzenleriz.",
    coverages: [
      { title: "Çarpma ve çarpışma", text: "Kaza sonucu aracınızda oluşan hasarların onarımı." },
      {
        title: "Hırsızlık",
        text: "Aracın çalınması ya da çalınmaya teşebbüs sırasında verilen zararlar.",
      },
      {
        title: "Yangın ve doğal afetler",
        text: "Yangın, sel, dolu, fırtına gibi olaylar; deprem ek teminatla eklenebilir.",
      },
      {
        title: "Cam kırılması",
        text: "Ön, yan ve arka camların değişimi, çoğu poliçede muafiyetsiz.",
      },
      {
        title: "Yol yardımı ve ikame araç",
        text: "Çekici, yolda kalma desteği ve onarım süresince ikame araç (pakete göre).",
      },
      {
        title: "Zorunlu trafik sigortası",
        text: "Kazada karşı tarafa verdiğiniz maddi ve bedeni zararlar, yasal limitlere kadar.",
      },
    ],
    audience: [
      "Aracı olan herkes için trafik sigortası yasal zorunluluktur",
      "Yeni ya da kredili araç sahipleri için kasko",
      "Şirket ve filo araçları için toplu poliçeler",
    ],
    faq: [
      {
        q: "Trafik sigortası ile kasko arasındaki fark nedir?",
        a: "Trafik sigortası zorunludur ve kazada karşı tarafa verdiğiniz zararları karşılar. Kasko isteğe bağlıdır ve kendi aracınızdaki hasarları, hırsızlığı ve doğal afetleri güvenceye alır.",
      },
      {
        q: "Şirket değiştirirsem hasarsızlık indirimim korunur mu?",
        a: "Evet. Trafik sigortasındaki basamağınız ortak kayıt sisteminde tutulur ve şirket değişse de korunur. Kaskoda da önceki poliçenizdeki hasarsızlık bilgisi yeni şirkete aktarılır.",
      },
      {
        q: "Kasko fiyatı neye göre belirlenir?",
        a: "Aracın markası, modeli ve yaşı, kullanım şekli, bulunduğunuz il, hasar geçmişiniz ve seçtiğiniz teminatlar fiyatı etkiler. Bu yüzden farklı şirketlerin teklifleri arasında belirgin fark olabilir.",
      },
      {
        q: "Trafik sigortası yaptırmazsam ne olur?",
        a: "Trafik sigortası olmayan araç denetimde trafikten men edilir ve idari para cezası uygulanır. Kaza durumunda karşı tarafın zararını da kendiniz ödemek zorunda kalırsınız.",
      },
    ],
  },

  "dask-konut": {
    title: "DASK ve konut sigortası",
    metaDescription:
      "Zorunlu deprem sigortası DASK ve evinizi yangın, su baskını, hırsızlığa karşı koruyan konut sigortası. Teklifleri karşılaştıralım, eksik teminat kalmasın.",
    lead: "DASK, depremin binanıza verdiği zararı belirli bir limite kadar karşılayan zorunlu sigortadır. Konut sigortası ise evinizi ve eşyalarınızı yangın, su baskını ve hırsızlık gibi risklere karşı korur.",
    coverages: [
      {
        title: "Deprem (DASK)",
        text: "Deprem ve depremin yol açtığı yangın, infilak, tsunami ve yer kayması zararları.",
      },
      {
        title: "Yangın ve infilak",
        text: "Yangın, yıldırım ve patlama sonucu bina ve eşyada oluşan hasar.",
      },
      {
        title: "Su baskını",
        text: "Boru patlaması, tesisat arızası ya da dışarıdan gelen su zararları.",
      },
      { title: "Hırsızlık", text: "Eve zorla girilmesi sonucu çalınan ya da zarar gören eşyalar." },
      {
        title: "Doğal olaylar",
        text: "Fırtına, dolu, kar ağırlığı ve sel gibi olayların verdiği zararlar.",
      },
      {
        title: "Cam ve komşuluk",
        text: "Cam kırılması ve komşunuza verdiğiniz zararlar için sorumluluk teminatı.",
      },
    ],
    audience: [
      "Tapuya kayıtlı konut sahipleri (DASK zorunludur)",
      "Eşyalarını güvenceye almak isteyen kiracılar",
      "Kredili ev alanlar ve site yönetimleri",
    ],
    faq: [
      {
        q: "DASK zorunlu mu?",
        a: "Evet. Tapuya kayıtlı konutlar için zorunludur. Elektrik ve su aboneliği ile tapu işlemlerinde geçerli bir DASK poliçesi istenir.",
      },
      {
        q: "DASK eşyalarımı da karşılar mı?",
        a: "Hayır. DASK yalnızca binayı güvenceye alır. Eşyalarınız ve DASK limitini aşan bina zararları için konut sigortası gerekir.",
      },
      {
        q: "Kiracıyım, konut sigortası yaptırabilir miyim?",
        a: "Evet. Kiracılar eşyalarını ve ev sahibine karşı sorumluluklarını konut sigortasıyla güvenceye alabilir.",
      },
      {
        q: "DASK teminat limiti yeterli değilse ne yapmalıyım?",
        a: "Limitin üzerindeki tutarı konut sigortasına ekleyeceğiniz deprem teminatıyla tamamlayabilirsiniz. Evinizin değerine göre doğru tutarı birlikte hesaplarız.",
      },
    ],
  },

  "tamamlayici-saglik": {
    title: "Tamamlayıcı sağlık sigortası",
    metaDescription:
      "SGK'lılar için tamamlayıcı sağlık sigortası: anlaşmalı özel hastanelerde fark ücreti ödemeden ya da daha az ödeyerek tedavi. Paketleri karşılaştıralım.",
    lead: "SGK'lı çalışanlar ve emekliler için, SGK ile anlaşmalı özel hastanelerde fark ücretini karşılayan bir poliçedir. Özel sağlık sigortasına göre daha ekonomik bir seçenektir.",
    coverages: [
      { title: "Yatarak tedavi", text: "Ameliyat, yoğun bakım ve hastanede yatış giderleri." },
      {
        title: "Ayakta tedavi",
        text: "Muayene, tahlil ve görüntüleme (pakete göre, yıllık kullanım sayısıyla).",
      },
      { title: "Fizik tedavi", text: "Doktor önerisiyle yapılan fizik tedavi seansları." },
      { title: "Acil durumlar", text: "Acil servis başvuruları ve gerekli ambulans hizmetleri." },
      {
        title: "Doğum",
        text: "Bekleme süresi tamamlandıktan sonra doğum giderleri (pakete göre).",
      },
      { title: "Check-up", text: "Bazı paketlerde yılda bir kez kapsamlı sağlık kontrolü." },
    ],
    audience: [
      "SGK kapsamındaki çalışanlar ve emekliler",
      "Özel hastaneyi tercih eden aileler",
      "Çalışanlarına sağlık yan hakkı sunmak isteyen işverenler",
    ],
    faq: [
      {
        q: "Kimler tamamlayıcı sağlık sigortası yaptırabilir?",
        a: "SGK kapsamındaki herkes yaptırabilir. Giriş yaşı ve diğer şartlar şirkete göre değişir; teklif hazırlarken bunları da karşılaştırırız.",
      },
      {
        q: "Özel sağlık sigortasından farkı nedir?",
        a: "Tamamlayıcı sağlık sigortası yalnızca SGK ile anlaşmalı özel hastanelerde geçerlidir ve SGK'nın karşılamadığı fark ücretini öder. Bu yüzden primi özel sağlık sigortasına göre daha düşüktür.",
      },
      {
        q: "Poliçe öncesindeki hastalıklarım karşılanır mı?",
        a: "Poliçe başlangıcından önce var olan hastalıklar genellikle kapsam dışıdır ya da özel şartlara bağlıdır. Başvuru sırasında sağlık durumunuz beyan edilir.",
      },
      {
        q: "Hangi hastanelerde kullanabilirim?",
        a: "Her şirketin anlaşmalı hastane listesi farklıdır. Teklifleri sunarken size yakın hastanelerin hangi poliçede yer aldığını da gösteririz.",
      },
    ],
  },

  "is-yeri": {
    title: "İş yeri sigortası",
    metaDescription:
      "Dükkân, ofis ve depolar için iş yeri sigortası: yangın, hırsızlık, makine kırılması ve sorumluluk teminatları. İşinize uygun poliçeyi birlikte kuralım.",
    lead: "Dükkân, ofis, atölye ve depoları; binayı, demirbaşları ve emtiayı yangın, hırsızlık ve beklenmedik arızalara karşı güvenceye alır. İşinizin bir gün bile durmaması için doğru teminatları birlikte belirleriz.",
    coverages: [
      {
        title: "Yangın ve infilak",
        text: "Bina, demirbaş ve emtiada yangın, yıldırım ve patlama zararları.",
      },
      { title: "Hırsızlık", text: "İş yerine zorla girilerek çalınan ya da zarar gören mallar." },
      { title: "Makine kırılması", text: "Üretim makinelerinde ani ve beklenmedik arızalar." },
      {
        title: "Elektronik cihaz",
        text: "Bilgisayar, kasa ve diğer elektronik cihazlardaki hasarlar.",
      },
      {
        title: "Üçüncü şahıs sorumluluk",
        text: "Müşteri ve ziyaretçilere iş yerinizde verilen zararlar.",
      },
      {
        title: "Kâr kaybı",
        text: "Hasar sonrası işin durduğu sürede oluşan gelir kaybı (ek teminat).",
      },
    ],
    audience: [
      "Dükkân, mağaza ve ofis sahipleri",
      "Atölye, imalathane ve depolar",
      "Kiracı olarak faaliyet gösteren işletmeler",
    ],
    faq: [
      {
        q: "İş yeri sigortası zorunlu mu?",
        a: "Çoğu iş yeri için zorunlu değildir. Ancak faaliyet alanınıza göre zorunlu sorumluluk sigortaları bulunabilir; size hangilerinin gerektiğini birlikte belirleriz.",
      },
      {
        q: "Teminat bedeli nasıl belirlenir?",
        a: "Bina, demirbaş ve emtia ayrı ayrı, güncel değerleriyle sigortalanmalıdır. Düşük bedel yazılırsa hasar anında ödeme de orantılı olarak azalır.",
      },
      {
        q: "Kiracıyım, binayı da sigortalamam gerekir mi?",
        a: "Bina genellikle ev sahibinin sorumluluğundadır. Kiracı olarak demirbaş, emtia ve ev sahibine karşı sorumluluğunuzu sigortalatmanız yeterlidir.",
      },
      {
        q: "Deprem teminatı dahil mi?",
        a: "Deprem çoğu poliçede ek teminat olarak eklenir. İş yerinizin konumuna ve yapısına göre gerekip gerekmediğini birlikte değerlendiririz.",
      },
    ],
  },

  "seyahat-saglik": {
    title: "Seyahat sağlık sigortası",
    metaDescription:
      "Yurt dışı seyahatleri ve vize başvuruları için seyahat sağlık sigortası: acil tedavi, hastaneye yatış ve tıbbi nakil. Poliçenizi hızlıca düzenleyelim.",
    lead: "Yurt dışında hastalık ya da kaza nedeniyle gereken acil tedavi, hastaneye yatış ve tıbbi nakil masraflarını karşılar. Vize başvurularında istenen teminatlarla düzenlenir.",
    coverages: [
      {
        title: "Acil tıbbi tedavi",
        text: "Seyahat sırasında ani hastalık ya da kaza nedeniyle tedavi giderleri.",
      },
      { title: "Hastaneye yatış", text: "Yatarak tedavi ve ameliyat masrafları." },
      { title: "Tıbbi nakil", text: "Uygun hastaneye ya da Türkiye'ye tıbbi nakil." },
      { title: "Cenaze nakli", text: "Vefat durumunda cenazenin Türkiye'ye nakli." },
      { title: "Bagaj", text: "Bagaj kaybı ya da gecikmesi (pakete göre)." },
      { title: "Seyahat iptali", text: "Belirli nedenlerle seyahatin iptali (ek teminat)." },
    ],
    audience: [
      "Schengen ve diğer vize başvurusu yapanlar",
      "İş, eğitim ya da tatil için yurt dışına çıkanlar",
      "Sık seyahat edenler için yıllık poliçeler",
    ],
    faq: [
      {
        q: "Schengen vizesi için hangi şartlar aranır?",
        a: "Schengen vizesi için poliçenin en az 30.000 € teminatlı olması ve tüm Schengen ülkelerini, seyahat süresinin tamamını kapsaması gerekir.",
      },
      {
        q: "Poliçeyi ne zaman yaptırmalıyım?",
        a: "Vize başvurusundan önce yaptırmanız gerekir. Poliçe tarihleri seyahat tarihlerinizi tam olarak kapsamalıdır.",
      },
      {
        q: "Mevcut hastalıklarım karşılanır mı?",
        a: "Seyahat öncesinde var olan kronik hastalıklar genellikle kapsam dışıdır. Poliçe, seyahat sırasında ortaya çıkan acil durumlar içindir.",
      },
      {
        q: "Sık seyahat ediyorum, her seferinde poliçe mi almalıyım?",
        a: "Yıl içinde birden fazla seyahat ediyorsanız yıllık çoklu giriş poliçeleri daha ekonomik olabilir.",
      },
    ],
  },

  nakliyat: {
    title: "Nakliyat sigortası",
    metaDescription:
      "Yurt içi ve uluslararası taşımalarda yükünüzü kaza, hasar ve kayba karşı koruyan nakliyat (emtia) sigortası. Sefer bazlı ya da yıllık poliçe seçenekleri.",
    lead: "Kara, deniz, hava ve demir yolu taşımalarında yükünüzü kaza, hasar ve kayba karşı güvenceye alır. Sefer bazlı ya da yıl boyu tüm sevkiyatlarınızı kapsayan poliçelerle düzenlenir.",
    coverages: [
      {
        title: "Kaza ve devrilme",
        text: "Taşıyıcı aracın kaza yapması, devrilmesi ya da çarpışması.",
      },
      { title: "Yangın", text: "Taşıma sırasında çıkan yangın ve patlama zararları." },
      { title: "Hırsızlık", text: "Yükün ya da bir kısmının çalınması (pakete göre)." },
      {
        title: "Yükleme ve boşaltma",
        text: "Yükleme, boşaltma ve aktarma sırasında oluşan hasarlar.",
      },
      {
        title: "Tüm taşıma türleri",
        text: "Kara, deniz, hava ve demir yolu, yurt içi ve uluslararası.",
      },
      {
        title: "Abonman poliçe",
        text: "Yıl boyu sevkiyatlar için tek poliçe, her sefer için ayrı işlem yok.",
      },
    ],
    audience: [
      "İthalat ve ihracat yapan firmalar",
      "Yurt içinde düzenli sevkiyat yapan işletmeler",
      "Değerli ya da hassas yük taşıyanlar",
    ],
    faq: [
      {
        q: "Taşıyıcının sorumluluğu yeterli değil mi?",
        a: "Taşıyıcının yasal sorumluluğu sınırlıdır ve her durumu kapsamaz. Nakliyat sigortası yükün kendisini gerçek değeriyle güvenceye alır.",
      },
      {
        q: "Sefer bazlı mı, yıllık poliçe mi seçmeliyim?",
        a: "Ara sıra sevkiyat yapıyorsanız sefer bazlı poliçe, düzenli sevkiyat yapıyorsanız yıllık abonman poliçe daha pratik ve ekonomiktir.",
      },
      {
        q: "Teklif için hangi bilgiler gerekir?",
        a: "Yükün cinsi ve değeri, çıkış ve varış noktası, taşıma şekli ve ambalaj bilgisi yeterlidir.",
      },
    ],
  },

  "ferdi-kaza": {
    title: "Ferdi kaza sigortası",
    metaDescription:
      "Kaza sonucu vefat, sürekli sakatlık ve tedavi masraflarına karşı ferdi kaza sigortası. Sizi ve ailenizi uygun primlerle güvenceye alalım.",
    lead: "Beklenmedik bir kaza sonucu oluşabilecek vefat, sürekli sakatlık ve tedavi masraflarına karşı sizi ve ailenizi güvenceye alır. Uygun primlerle yüksek teminat sunan bir poliçedir.",
    coverages: [
      {
        title: "Kaza sonucu vefat",
        text: "Kaza nedeniyle vefat halinde lehtarlara teminat tutarı ödenir.",
      },
      { title: "Sürekli sakatlık", text: "Kalıcı sakatlık oranına göre tazminat." },
      { title: "Tedavi masrafları", text: "Kaza sonrası tedavi giderleri (pakete göre)." },
      {
        title: "Gündelik tazminat",
        text: "Kaza nedeniyle çalışılamayan günler için ödeme (ek teminat).",
      },
    ],
    audience: [
      "Aile geçimini üstlenen kişiler",
      "Riskli mesleklerde çalışanlar",
      "Çalışanlarını güvenceye almak isteyen işverenler",
    ],
    faq: [
      {
        q: "Ferdi kaza sigortası hastalıkları karşılar mı?",
        a: "Hayır. Ferdi kaza sigortası yalnızca kaza sonucu oluşan durumları kapsar. Hastalıklar için sağlık ya da hayat sigortası gerekir.",
      },
      {
        q: "Prim neye göre belirlenir?",
        a: "Mesleğinizin risk grubu ve seçtiğiniz teminat tutarları primi belirler.",
      },
      {
        q: "Ailemi aynı poliçeye ekleyebilir miyim?",
        a: "Birçok şirket aile poliçesi sunar. Eşinizi ve çocuklarınızı tek poliçede güvenceye alabilirsiniz.",
      },
    ],
  },

  "ozel-riskler": {
    title: "Özel riskler",
    metaDescription:
      "Standart poliçelerin karşılamadığı ihtiyaçlar için özel sigorta çözümleri: mesleki sorumluluk, inşaat, montaj, yönetici sorumluluk ve daha fazlası.",
    lead: "Standart ürünlerin karşılamadığı ihtiyaçlar için riskinizi dinler, size özel teminat yapısını birlikte kurarız. Uygun şirketleri bulur, teklifleri karşılaştırırız.",
    coverages: [
      {
        title: "Mesleki sorumluluk",
        text: "Doktor, mühendis, avukat ve danışmanların mesleki hata riskleri.",
      },
      { title: "İnşaat ve montaj", text: "Şantiye ve montaj sürecinde oluşabilecek hasarlar." },
      {
        title: "Yönetici sorumluluk",
        text: "Şirket yöneticilerinin kararlarından doğan kişisel sorumluluklar.",
      },
      { title: "Siber risk", text: "Veri ihlali ve siber saldırı sonrası oluşan zararlar." },
      {
        title: "Etkinlik ve organizasyon",
        text: "Fuar, konser ve organizasyonlara özel teminatlar.",
      },
      {
        title: "Değerli eşya",
        text: "Sanat eseri, mücevher ve koleksiyon gibi değerli varlıklar.",
      },
    ],
    audience: [
      "Serbest meslek sahipleri",
      "Proje bazlı çalışan firmalar",
      "Özel ihtiyaçları olan bireyler ve işletmeler",
    ],
    faq: [
      {
        q: "Hangi riskler için teklif alabilirim?",
        a: "Burada listelenenlerin dışında da birçok özel risk sigortalanabilir. İhtiyacınızı anlatın, uygun şirketleri ve teminatları birlikte araştıralım.",
      },
      {
        q: "Teklif süreci nasıl işler?",
        a: "Riskinizi ayrıntılı dinler, gerekli bilgileri toplar ve uygun şirketlerden teklif alırız. Özel risklerde teklif süresi standart ürünlere göre biraz daha uzun olabilir.",
      },
    ],
  },
}

export const servicesIndex = {
  title: "Hizmetlerimiz",
  metaDescription:
    "Kasko, trafik, DASK, konut, tamamlayıcı sağlık, iş yeri, seyahat, nakliyat ve ferdi kaza sigortası. Tüm hizmetlerimiz ve ücretsiz teklif.",
  lead: "Aracınızdan iş yerinize, sağlığınızdan yurt dışı seyahatinize kadar ihtiyacınızı dinliyor, size uyan poliçeyi birlikte buluyoruz.",
}

export const serviceDetail = {
  coveragesTitle: "Neler güvence altında?",
  coveragesNote:
    "Teminatlar şirkete ve seçtiğiniz pakete göre değişir. Teklifleri sunarken farkları tek tek gösteririz.",
  audienceTitle: "Kimler için uygun?",
  stepsTitle: "Nasıl ilerliyoruz?",
  steps: ["İhtiyacınızı dinliyoruz", "Şirketlerden teklif topluyoruz", "Poliçenizi düzenliyoruz"],
  faqTitle: "Sık sorulan sorular",
  relatedTitle: "Diğer hizmetlerimiz",
  heroCard: { title: "Ücretsiz teklif", text: "20 şirketin teklifi tek yerde" },
  quoteTitle: (name: string) => `${name} teklifi alın`,
}
