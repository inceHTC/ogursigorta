import type { Metadata } from "next"
import { LegalPage } from "@/components/layout/legal-page"
import { contact, legal, site } from "@/content/site"
import { withPlaceholders } from "@/lib/placeholder"

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Ogür Sigorta kişisel verilerin korunması aydınlatma metni.",
  alternates: { canonical: "/kvkk" },
}

export default function KvkkPage() {
  return (
    <LegalPage title="KVKK Aydınlatma Metni" updated="[TARİH - müşteriden bekleniyor]">
      <p>
        Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) madde 10
        uyarınca, ogursigorta.com.tr üzerinden bizimle paylaştığınız kişisel verilerin nasıl
        işlendiği hakkında sizi bilgilendirmek için hazırlanmıştır.
      </p>

      <h2>1. Veri sorumlusu</h2>
      <p>
        {site.legalName} ({withPlaceholders(legal.tradeName)}), {contact.address.full}. MERSİS no:{" "}
        {withPlaceholders(legal.mersis)}.
      </p>

      <h2>2. İşlenen kişisel veriler</h2>
      <ul>
        <li>Kimlik bilgisi: ad ve soyad</li>
        <li>İletişim bilgisi: telefon numarası</li>
        <li>Talep bilgisi: ilgilendiğiniz sigorta türü ve forma yazdığınız not</li>
        <li>
          İşlem güvenliği bilgisi: form gönderimi sırasında IP adresi ve tarih/saat (kötüye
          kullanımı önlemek için)
        </li>
      </ul>
      <p>
        Not alanına sağlık bilgisi gibi özel nitelikli kişisel veri yazmamanızı rica ederiz. Bu tür
        bilgiler gerekirse teklif aşamasında ayrıca ve açık rızanızla alınır.
      </p>

      <h2>3. İşleme amaçları</h2>
      <ul>
        <li>Talep ettiğiniz sigorta ürünü için teklif hazırlamak ve sizinle iletişime geçmek</li>
        <li>Sigorta şirketlerinden teklif almak</li>
        <li>Web sitesinin ve formun güvenliğini sağlamak, spam ve kötüye kullanımı önlemek</li>
        <li>Mevzuattan doğan yükümlülükleri yerine getirmek</li>
      </ul>

      <h2>4. Hukuki sebepler ve toplama yöntemi</h2>
      <p>
        Verileriniz, web sitesindeki teklif formu aracılığıyla elektronik ortamda toplanır ve KVKK
        madde 5/2 kapsamında; bir sözleşmenin kurulmasıyla doğrudan ilgili olması (c), hukuki
        yükümlülüğün yerine getirilmesi (ç) ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla
        meşru menfaatimiz (f) hukuki sebeplerine dayanılarak işlenir.
      </p>

      <h2>5. Aktarım</h2>
      <p>
        Verileriniz, teklif hazırlamak amacıyla yalnızca gerekli olduğu ölçüde, birlikte
        çalıştığımız sigorta şirketlerine ve yasal olarak yetkili kamu kurumlarına aktarılabilir.
      </p>
      <p>
        Form bildirimleri e-posta hizmet sağlayıcısı aracılığıyla iletilmekte ve web sitesi bulut
        altyapısında barındırılmaktadır. Bu hizmet sağlayıcıların sunucuları yurt dışında
        bulunabilir. Yurt dışına aktarım KVKK madde 9 kapsamındaki şartlara uygun şekilde yapılır.{" "}
        {withPlaceholders("[YURT DIŞI AKTARIM DAYANAĞI - müşteriden bekleniyor]")}
      </p>

      <h2>6. Saklama süresi</h2>
      <p>
        Teklif talebiniz poliçeye dönüşmezse verileriniz{" "}
        {withPlaceholders("[SÜRE - müşteriden bekleniyor]")} sonra silinir veya anonim hâle
        getirilir. Poliçe düzenlenirse sigortacılık mevzuatında öngörülen süreler boyunca saklanır.
      </p>

      <h2>7. Haklarınız</h2>
      <p>KVKK madde 11 uyarınca veri sorumlusuna başvurarak:</p>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini, şartları oluşmuşsa silinmesini isteme,</li>
        <li>Bu işlemlerin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>
          Otomatik sistemlerle analiz sonucu aleyhinize bir sonuç çıkmasına itiraz etme ve kanuna
          aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme
        </li>
      </ul>
      <p>haklarına sahipsiniz.</p>

      <h2>8. Başvuru</h2>
      <p>
        Başvurularınızı yazılı olarak {contact.address.full} adresine veya{" "}
        {withPlaceholders(legal.kvkkContactEmail)} adresine iletebilirsiniz. Başvurular en geç 30
        gün içinde ücretsiz olarak sonuçlandırılır.
      </p>
    </LegalPage>
  )
}
