import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { contact } from "@/content/site"

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-section">
      <p className="text-[0.9375rem] font-semibold text-muted">Hata 404</p>
      <h1 className="mt-3 text-h2 font-semibold">Aradığınız sayfa burada değil</h1>
      <p className="mt-5 max-w-prose text-lead text-muted">
        Bağlantı eskimiş ya da adres yanlış yazılmış olabilir. Ana sayfadan devam edebilir veya bizi
        arayabilirsiniz.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button href="/" size="lg">
          Ana sayfaya dön
        </Button>
        <Button href={contact.phone.href} variant="secondary" size="lg">
          {contact.phone.display}
        </Button>
      </div>
    </Container>
  )
}
