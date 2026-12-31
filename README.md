# Ogür Sigorta web sitesi

Ogür Sigorta Aracılık Hizmetleri'nin kurumsal sitesi. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, lucide-react ve zod ile yapıldı.

## Kurulum

```bash
npm install
cp .env.example .env.local   # değerleri doldurun
npm run dev                  # http://localhost:3000
```

| Komut                                                   | Ne yapar                                                       |
| ------------------------------------------------------- | -------------------------------------------------------------- |
| `npm run dev`                                           | Geliştirme sunucusu                                            |
| `npm run build` / `npm start`                           | Üretim derlemesi / çalıştırma                                  |
| `npm run lint` · `npm run typecheck` · `npm run format` | Kalite kontrolleri                                             |
| `npm run check:placeholders`                            | Müşteriden bekleyen yer tutucuları listeler (varsa hata verir) |

## Ortam değişkenleri

| Değişken                                                 | Açıklama                                                                                                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                   | Canlı adres (sitemap, Open Graph, canonical)                                                                                                |
| `SITE_NOINDEX`                                           | `1` ise site arama motorlarına kapatılır (robots `disallow`, sayfalarda `noindex`). Netlify önizlemesinde `1`, gerçek domainde boş bırakın. |
| `RESEND_API_KEY`                                         | [Resend](https://resend.com) API anahtarı                                                                                                   |
| `QUOTE_TO_EMAIL`                                         | Teklif bildirimlerinin gideceği adres (virgülle birden fazla)                                                                               |
| `QUOTE_FROM_EMAIL`                                       | Gönderici. Resend'de doğrulanmış alan adından olmalı                                                                                        |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | İsteğe bağlı Cloudflare Turnstile. İkisi de doluysa form CAPTCHA ister                                                                      |

Geliştirmede e-posta anahtarları boşsa form gönderimi sunucu loguna yazılır. **Üretimde boşsa form hata verir** (talepler sessizce kaybolmasın diye).

## Sayfalar

| Adres                                                      | İçerik                                                                            |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `/`                                                        | Ana sayfa                                                                         |
| `/hizmetler`, `/hizmetler/[slug]`                          | Hizmet listesi ve her hizmetin detay sayfası (teklif formu o hizmet seçili gelir) |
| `/rehber`, `/rehber/kategori/[kategori]`, `/rehber/[slug]` | Sigorta rehberi: liste, kategori ve yazı sayfaları                                |
| `/acentelikler`                                            | Anlaşmalı sigorta şirketleri                                                      |
| `/kvkk`, `/gizlilik`, `/cerez-politikasi`                  | Yasal metinler                                                                    |

Tüm dinamik sayfalar build sırasında statik üretilir. Yapılandırılmış veri: `InsuranceAgency` (tüm sayfalar), `BreadcrumbList`, `Service` + `FAQPage` (hizmetler), `Article` + `FAQPage` (rehber). Bilinmeyen dinamik adresler `src/proxy.ts` ile gerçek 404 döner.

## Klasör yapısı

```
src/
  app/                 sayfalar, layout, sitemap, robots, OG görseli, 404
    (yasal)/           /kvkk, /gizlilik, /cerez-politikasi
    actions/quote.ts   teklif formu Server Action'ı
  components/
    layout/            header, footer, çerez bildirimi, yasal sayfa düzeni
    sections/          ana sayfa bölümleri
    motion/            animasyon yardımcıları (Reveal, CountUp, SmoothScroll)
    ui/                Button, Container, Section, SectionHeading, Card, Badge, Logo…
  content/             TÜM metinler ve veriler (aşağıya bakın)
  lib/                 zod şeması, rate limit, yer tutucu yardımcısı
public/                logo ve görseller
brand/                 logonun orijinali ve şeffaf sürümleri (yayına çıkmaz)
eski-site-yedegi/      eski sitenin HTML'i ve logosu (geri dönüş için)
```

## İçerik değiştirme rehberi

Metinler bileşenlere gömülü değildir; hepsi `src/content` altındadır:

- **`site.ts`**: telefon, WhatsApp, e-posta, adres, çalışma saatleri, menü, SEDDK / MERSİS / vergi bilgileri.
- **`home.ts`**: hero metni ve bölümleri, Neden Biz kutuları, 3 adım, form ve iletişim metinleri.
- **`services.ts`**: her hizmetin detay sayfası (`/hizmetler/[slug]`): başlık, açıklama, teminatlar, kimler için, SSS. Anahtarlar `products.ts`'teki slug'larla aynıdır. Yeni hizmet için iki dosyaya da kayıt ekleyin.
- **`guide.ts`**: Sigorta rehberi (`/rehber`). Kategoriler ve yazılar burada; yazı gövdesi bloklardan oluşur (paragraf, `h2`, liste, tablo, not). `h2`'ler İçindekiler'e, yazılar sitemap'e otomatik eklenir; okuma süresi kelime sayısından hesaplanır. Yeni yazı: `articles` dizisine bir kayıt ekleyin, `published`/`updated` tarihlerini girin.
- **`insurers.ts`**: `/acentelikler` (Anlaşmalı şirketler) sayfasındaki sigorta şirketleri ve sayfa metinleri. Her şirket için `name` ve isteğe bağlı `logo` (`public/logos/` altında, SVG tercih edilir; şirketlerin resmi kurumsal kimlik sayfalarından alınmalı). Logo yoksa kartta şirket adı yazılır. Başlıktaki "N sigorta şirketinin yetkili acentesi" sayısı listeden otomatik hesaplanır.
- **`products.ts`**: sigorta branşları. Kartlar ve formdaki "Sigorta türü" listesi buradan gelir.

Görsel değiştirmek için `public/images` altındaki dosyayı aynı adla değiştirmeniz yeterli. Hero, ürün kartlarıyla aynı görselleri kullanır.

### Yer tutucular

`[... - müşteriden bekleniyor]` biçimindeki her değer sitede **sarı zemin ve kırmızı kesikli çerçeveyle** görünür. Canlıya geçmeden önce `npm run check:placeholders` sıfır sonuç vermelidir.

## Müşteri onayı bekleyen konular

- **Bilerek kullanılmayanlar:** "En iyi fiyat garantisi" ve "7/24" ifadeleri eski sitede vardı. Onay gelmeden yeni siteye eklenmedi. Eski sitede "7/24" ile "Pzt–Cuma 09:00–18:00" çelişiyordu.
- **Sayılar:** 30+ yıl eski siteden alındı; anlaşmalı şirket sayısı (20) müşteriden geldi. Eski sitede "1990'dan beri" de yazıyor; bu 2026'da 36 yıl eder.
- **Eski sitedeki "Hiçbir sigorta şirketiyle bağlantılı değiliz" cümlesi** kullanılmadı. Acenteler şirketlerle sözleşmeli çalışır, bu yüzden hukuki açıdan sorunlu olabilir.
- **İletişim:** telefon, WhatsApp (`905359435611`), e-posta (`info@…`) ve çalışma saatleri eski siteden alındı. Doğrulanmalı. Cumartesi durumu da sorulmalı.
- **Anlaşmalı şirketler:** Ogür'ün yetkili acentesi olduğu şirketlerin listesi ve logoları (`src/content/insurers.ts`, şu an 8 yer tutucu).
- **Yasal bilgiler:** SEDDK lisans no, MERSİS, vergi dairesi/no, tam ticari ünvan ve KVKK başvuru adresi.
- **Yasal metinler:** `/kvkk`, `/gizlilik` ve `/cerez-politikasi` taslaktır. Hukukçu onayına kadar altlarında "Taslak, hukuki onay bekliyor" uyarısı durur. Onaydan sonra `LegalPage` bileşenine `draft={false}` verin.
- **Fotoğraflar:** sitedeki tüm fotoğraflar müşterinin sağladığı ürün görselleridir (`public/images/*.webp`). Hero da bunları kullanır; stok fotoğraf yoktur.
- **Logo:** müşterinin verdiği PNG beyaz zeminliydi. Şeffaf sürüm `brand/` altında üretildi. Vektör (SVG) gelirse `public/logo.png` ile değiştirin.

## Tasarım sistemi

Tokenlar `src/app/globals.css` içindeki `@theme` bloğundadır. Tailwind v4'te `tailwind.config` yerine bu yöntem kullanılır.

| Token               | Değer              | Kullanım                                               |
| ------------------- | ------------------ | ------------------------------------------------------ |
| `ink`               | `#13223d`          | Logodaki lacivert. Başlıklar ve koyu yüzeyler          |
| `brand`             | `#1466d6`          | Logodaki mavi. Birincil butonlar (beyaz üstünde 5.4:1) |
| `sky`               | `#2d9bf0`          | Logodaki açık mavi. Yalnız dekoratif                   |
| `paper` / `surface` | `#f4f7fb` / `#fff` | Zeminler                                               |
| `muted`             | `#51627a`          | İkincil metin (AA uyumlu)                              |
| `whatsapp`          | `#0e7a3f`          | WhatsApp butonu (beyaz metinle AA)                     |

Yazı tipi Geist'tir (`latin-ext` alt kümesiyle, Türkçe karakterler tam). `next/font` ile kendi sunucumuzdan yüklenir.

## Animasyonlar

- **Hero:** solda başlık, sağda katmanlı fotoğraf kompozisyonu ve yüzen kartlar. Başlıktaki kelime (Aracınız / Eviniz / Sağlığınız / İşiniz), büyük fotoğraf ve "teklifiniz hazır" kartı birlikte değişir (durdurma düğmesi var). Katmanlar kaydırmayla farklı hızda kayar (`--s`, `globals.css` > Hero). Metinler `content/home.ts` > `hero` içindedir.
- **Güven bandı:** kartlar ekrana girince ikon belirir, halka yayılır, sayı sayar, alt çizgi çizilir (`components/motion/in-view.tsx` + CSS).
- **Bölümler:** görünür olunca bir kez fade + yukarı kayma (`motion/reveal.tsx`).
- **Diğerleri:** sayaçlar, "Nasıl Çalışıyoruz"da kaydırmayla dolan çizgi, kart hover efektleri ve header bulanıklığı.

Tümü `prefers-reduced-motion` tercihine uyar. Hero bu tercihte döngüyü ve süzülmeyi durdurur. İçerik sunucuda görünür render edilir; gizleme yalnızca JS yüklendikten sonra ve öğe ekranda değilse yapılır. Performans için animasyon kütüphanesi kullanılmaz: `motion` ve Lenis kaldırıldı (görev dosyasında önerilmişlerdi). Tüm hareketler CSS, Web Animations API ve IntersectionObserver ile yapılır; bu sayede mobil Lighthouse TBT'si ~750 ms'den ~150 ms'ye indi.

## Form ve spam koruması

- Zod şeması (`lib/quote-schema.ts`) hem tarayıcıda hem Server Action'da çalışır.
- Honeypot alanı (`website`) vardır.
- IP başına 10 dakikada 5 istek sınırı uygulanır (`lib/rate-limit.ts`). Bellek içi olduğu için Vercel'de her sunucu örneği ayrı sayar. Trafik artarsa Upstash Redis veya Vercel KV ile değiştirin.
- Turnstile isteğe bağlıdır (yukarıdaki ortam değişkenlerine bakın).
- E-posta adresi HTML'de düz metin olarak yer almaz; tıklanınca birleştirilir.

## Çerezler

Sitede analitik veya reklam çerezi yoktur. Bildirim yalnızca bilgilendirir. Google Haritalar, ziyaretçi "Haritayı göster" dediğinde yüklenir. Analitik eklenirse `components/layout/cookie-notice.tsx` "Kabul et / Reddet"e çevrilmeli ve analitik yalnız onaydan sonra yüklenmelidir.

## Deploy (Netlify)

1. Netlify'da **Add new site → Import an existing project** ile GitHub'daki `inceHTC/ogursigorta` deposunu seçin.
2. Build ayarları `netlify.toml` dosyasından okunur (komut `npm run build`, Node 22). Ekranda değiştirmeyin.
3. **Site configuration → Environment variables** altına `.env.example`'daki değişkenleri girin. En az `NEXT_PUBLIC_SITE_URL` gerekir. Formun e-posta göndermesi için `RESEND_API_KEY`, `QUOTE_TO_EMAIL` ve `QUOTE_FROM_EMAIL` de gerekir; bunlar yoksa canlıda form hata verir.
4. Deploy sonrası önizleme adresinde (`*.netlify.app`) özellikle şunları kontrol edin: hizmet ve rehber sayfaları, bilinmeyen adreslerin 404 dönmesi (`src/proxy.ts`), teklif formunun gönderimi.

### Domain bağlama (Netlify + Cloudflare)

Netlify → **Domain management → Add a domain** ile `ogursigorta.com.tr` ekleyin. Cloudflare DNS'te Netlify'ın gösterdiği kayıtları girin (genelde `www` için `CNAME` → `<site-adı>.netlify.app`, kök alan adı için Netlify'ın verdiği `A` kaydı). Cloudflare proxy'si açık kalacaksa SSL/TLS modunu **Full (strict)** yapın.

## Deploy (Vercel)

1. Depoyu GitHub'a gönderin ve Vercel'de "Import Project" ile ekleyin (Framework: Next.js, ayar gerekmez).
2. **Settings → Environment Variables** altına `.env.example`'daki değişkenleri girin.
3. İlk deploy sonrası önizleme linkini (`*.vercel.app`) müşteriye gönderin.

### Domain bağlama (Cloudflare)

1. Vercel → Project → **Settings → Domains** altına `ogursigorta.com.tr` ve `www.ogursigorta.com.tr` ekleyin.
2. Cloudflare → DNS bölümünde:
   - `A` kaydı: `@` → `76.76.21.21`
   - `CNAME` kaydı: `www` → `cname.vercel-dns.com`
   - Değerler Vercel'in Domains ekranında gösterdiğiyle aynı olmalı; farklıysa Vercel'inkini kullanın.
3. Proxy durumu (turuncu bulut) için iki seçenek var:
   - **Önerilen:** "DNS only" (gri bulut). Vercel SSL'i kendisi yönetir.
   - **Proxy açık kalacaksa:** Cloudflare SSL/TLS modunu **Full (strict)** yapın. Yoksa yönlendirme döngüsü oluşur.
4. Eski hostingdeki kayıtları ancak yeni site doğrulandıktan sonra silin. Eski sitenin HTML yedeği `eski-site-yedegi/` altındadır.

## Teslim öncesi kontrol listesi

- [ ] `npm run check:placeholders` sıfır sonuç veriyor
- [ ] Yasal metinler hukukçu tarafından onaylandı, `draft={false}` yapıldı
- [ ] Form üretimde gerçekten e-posta gönderiyor (Resend alan adı doğrulandı)
- [ ] Telefon, WhatsApp, harita ve sayfa içi bağlantılar test edildi
- [ ] 360, 390 ve 430 px; tablet; masaüstü; Safari, Chrome ve Firefox kontrolleri yapıldı
- [ ] Lighthouse (mobil) raporu alındı
