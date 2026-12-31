import type { Metadata } from "next"
import Link from "next/link"
import { LegalPage } from "@/components/layout/legal-page"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Ogür Sigorta web sitesi gizlilik politikası.",
  alternates: { canonical: "/gizlilik" },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Gizlilik Politikası" updated="[TARİH - müşteriden bekleniyor]">
      <p>
        {site.legalName} olarak ogursigorta.com.tr web sitesini ziyaret edenlerin gizliliğine önem
        veriyoruz. Bu sayfa, sitede hangi bilgilerin toplandığını ve nasıl kullanıldığını özetler.
        Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi için{" "}
        <Link href="/kvkk">KVKK Aydınlatma Metni</Link>&apos;ni inceleyebilirsiniz.
      </p>

      <h2>Topladığımız bilgiler</h2>
      <ul>
        <li>Teklif formunu doldurduğunuzda paylaştığınız ad soyad, telefon, sigorta türü ve not</li>
        <li>
          Sunucu kayıtları: IP adresi, tarayıcı türü ve ziyaret zamanı gibi teknik bilgiler
          (güvenlik ve hata takibi için, sınırlı süreyle)
        </li>
      </ul>
      <p>
        Sitede reklam, yeniden pazarlama ya da ziyaretçi takibi yapan bir araç kullanılmamaktadır.
      </p>

      <h2>Bilgileri nasıl kullanıyoruz</h2>
      <p>
        Form bilgilerinizi yalnızca talep ettiğiniz teklifi hazırlamak ve sizinle iletişime geçmek
        için kullanırız. Bilgilerinizi satmayız ve pazarlama amacıyla üçüncü kişilerle paylaşmayız.
      </p>

      <h2>Üçüncü taraf hizmetler</h2>
      <ul>
        <li>Barındırma: web sitesi bir bulut altyapısında barındırılır.</li>
        <li>E-posta: form bildirimleri bir e-posta hizmet sağlayıcısı aracılığıyla bize ulaşır.</li>
        <li>
          Google Haritalar: harita, yalnızca &quot;Haritayı göster&quot; düğmesine bastığınızda
          yüklenir.
        </li>
        <li>
          WhatsApp: WhatsApp bağlantılarına tıkladığınızda WhatsApp&apos;ın kendi koşulları
          geçerlidir.
        </li>
      </ul>

      <h2>Güvenlik</h2>
      <p>
        Site HTTPS ile şifrelenir. Formda otomatik gönderimlere karşı koruma ve istek sınırlaması
        uygulanır.
      </p>

      <h2>Değişiklikler</h2>
      <p>Bu politika gerektiğinde güncellenebilir. Güncel sürüm her zaman bu sayfada yayımlanır.</p>
    </LegalPage>
  )
}
