import type { ReactNode } from "react"
import { TriangleAlert } from "lucide-react"
import { Container } from "@/components/ui/container"
import { withPlaceholders } from "@/lib/placeholder"

/**
 * Yasal metin sayfası düzeni. Metinler taslaktır; müşterinin hukukçusu
 * onaylayana kadar altta "Taslak" uyarısı görünür kalmalı.
 */
export function LegalPage({
  title,
  updated,
  children,
  draft = true,
}: {
  title: string
  /** Verilmezse "Son güncelleme" satırı gösterilmez */
  updated?: string
  children: ReactNode
  draft?: boolean
}) {
  return (
    <Container className="py-16 lg:py-24">
      <article className="mx-auto max-w-prose">
        <h1 className="text-h2 font-semibold">{title}</h1>
        {updated && (
          <p className="mt-4 text-[0.9375rem] text-muted">
            Son güncelleme: {withPlaceholders(updated)}
          </p>
        )}
        <div className="legal mt-10">{children}</div>
        {draft && (
          <p className="placeholder mt-12 flex items-start gap-2 p-4 text-[0.9375rem]">
            <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            Taslak, hukuki onay bekliyor.
          </p>
        )}
      </article>
    </Container>
  )
}
