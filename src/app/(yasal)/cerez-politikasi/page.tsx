import type { Metadata } from "next"
import { LegalPage } from "@/components/layout/legal-page"

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description: "Ogür Sigorta web sitesinde kullanılan çerezler.",
  alternates: { canonical: "/cerez-politikasi" },
}

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Çerez Politikası" updated="[TARİH - müşteriden bekleniyor]">
      <p>
        Çerezler, ziyaret ettiğiniz siteler tarafından tarayıcınıza kaydedilen küçük metin
        dosyalarıdır. Bu sayfa ogursigorta.com.tr&apos;de hangi çerezlerin ve benzeri teknolojilerin
        kullanıldığını açıklar.
      </p>

      <h2>Kullandığımız çerezler</h2>
      <p>
        Sitede yalnızca sitenin çalışması için zorunlu olan teknolojiler kullanılır. Analitik,
        reklam ya da ziyaretçi takibi amaçlı çerez kullanılmamaktadır.
      </p>
      <ul>
        <li>
          <strong>Çerez bildirimi tercihi</strong> (tarayıcı depolaması): Bu bildirimi kapattığınızı
          hatırlamak için tarayıcınızda saklanır. Kişisel veri içermez.
        </li>
        <li>
          <strong>Güvenlik doğrulaması</strong>: Formda Cloudflare Turnstile etkinse, otomatik
          gönderimleri ayırt etmek için Cloudflare zorunlu teknik veriler işleyebilir.
        </li>
      </ul>

      <h2>Üçüncü taraf içerikler</h2>
      <p>
        İletişim bölümündeki Google Haritalar, siz &quot;Haritayı göster&quot; düğmesine basana
        kadar yüklenmez. Haritayı gösterdiğinizde Google kendi çerezlerini kullanabilir; bu çerezler
        Google&apos;ın gizlilik politikasına tabidir.
      </p>

      <h2>Çerezleri nasıl yönetebilirsiniz</h2>
      <p>
        Tarayıcınızın ayarlarından çerezleri ve site verilerini silebilir veya engelleyebilirsiniz.
        Zorunlu teknolojileri engellemeniz sitenin bazı bölümlerinin çalışmasını etkileyebilir.
      </p>

      <p>
        İleride analitik veya benzeri çerezler eklenirse, bunlar yalnızca açık onayınızdan sonra
        çalıştırılacak ve bu politika güncellenecektir.
      </p>
    </LegalPage>
  )
}
