import { Check, FileCheck2, MessagesSquare, Scale, ShieldCheck, Workflow } from "lucide-react"
import { InView } from "@/components/motion/in-view"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { processSection as p } from "@/content/home"

const icons = { message: MessagesSquare, compare: Scale, policy: FileCheck2 }

/**
 * Nasıl Çalışıyoruz: üstte zaman çizgisi (ekrana girince dolar, düğümler
 * sırayla yanar), altında her adım için mini arayüz görselli kart.
 * Görseller dekoratiftir (aria-hidden).
 */
export function Process() {
  return (
    <section id={p.id} aria-labelledby="surec-baslik" className="bg-paper py-section">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft shadow-sm ring-1 ring-line">
              <Workflow className="size-4 text-brand" aria-hidden />
              {p.kicker}
            </p>
            <h2 id="surec-baslik" className="mt-6 text-h2 font-semibold">
              {p.title}
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="text-lead text-muted">{p.lead}</p>
            <Button href="/iletisim#teklif" size="lg" className="mt-7">
              {p.cta}
            </Button>
          </div>
        </Reveal>

        <InView as="div" className="process mt-16">
          {/* Zaman çizgisi (masaüstü) */}
          <div aria-hidden className="relative mb-8 hidden md:block">
            <div className="absolute top-1/2 right-[16.66%] left-[16.66%] h-0.5 -translate-y-1/2 rounded-full bg-line" />
            <div className="process-line absolute top-1/2 right-[16.66%] left-[16.66%] h-0.5 origin-left -translate-y-1/2 rounded-full bg-gradient-to-r from-brand to-sky" />
            <div className="relative grid grid-cols-3">
              {p.steps.map((s, i) => (
                <div key={s.title} className="flex justify-center">
                  <span
                    className="process-node grid size-12 place-items-center rounded-full bg-white text-base font-semibold text-muted ring-2 ring-line"
                    style={{ "--d": `${0.2 + i * 0.45}s` } as React.CSSProperties}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
            {p.steps.map((s, i) => {
              const StepIcon = icons[s.icon]
              return (
                <li key={s.title}>
                  <Reveal delay={i * 0.12} className="h-full">
                    <div className="group flex h-full flex-col rounded-[1.75rem] bg-white p-2.5 ring-1 ring-line transition-[transform,box-shadow] duration-300 ring-inset hover:-translate-y-1 hover:shadow-lift">
                      {/* Mini görsel */}
                      <div
                        aria-hidden
                        className="relative h-44 overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-sky-wash to-paper"
                      >
                        <div className="absolute inset-0 [background:radial-gradient(18rem_10rem_at_80%_0%,rgb(45_155_240/0.18),transparent_70%)]" />
                        {i === 0 && <ChatVisual />}
                        {i === 1 && <CompareVisual />}
                        {i === 2 && <PolicyVisual />}
                      </div>

                      <div className="flex flex-1 flex-col px-4 pt-6 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_10px_20px_-10px_rgb(20_102_214/0.8)]">
                            <StepIcon className="size-5" aria-hidden />
                          </span>
                          <span className="text-sm font-semibold text-brand md:hidden">
                            Adım {i + 1}
                          </span>
                        </div>
                        <h3 className="mt-5 text-[1.375rem] leading-tight font-semibold tracking-tight text-ink">
                          {s.title}
                        </h3>
                        <p className="mt-2.5 text-muted">{s.text}</p>
                        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                          {s.chips.map((c) => (
                            <li
                              key={c}
                              className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink-soft ring-1 ring-line ring-inset"
                            >
                              <Check className="size-3 text-brand" strokeWidth={3} aria-hidden />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </InView>
      </Container>
    </section>
  )
}

/** 1. adım: WhatsApp yazışması */
function ChatVisual() {
  return (
    <div className="absolute inset-x-5 top-5 space-y-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
        <span className="grid size-6 place-items-center rounded-full bg-whatsapp text-white">
          <WhatsAppIcon className="size-3.5" />
        </span>
        Ogür Sigorta
      </div>
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2 text-[0.8125rem] leading-snug text-ink shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5">
        Merhaba, kasko teklifi almak istiyorum.
      </div>
      <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-[0.8125rem] leading-snug text-ink shadow-sm transition-transform delay-75 duration-500 group-hover:-translate-y-0.5">
        Hemen hazırlıyoruz. Ruhsat bilgilerinizi paylaşır mısınız?
      </div>
    </div>
  )
}

/** 2. adım: yan yana teklif kartları */
function CompareVisual() {
  const offers = [
    { name: "Teklif A", w: "70%" },
    { name: "Teklif B", w: "48%", best: true },
    { name: "Teklif C", w: "84%" },
  ]
  return (
    <div className="absolute inset-x-5 top-1/2 flex -translate-y-1/2 items-end justify-center gap-2.5">
      {offers.map((o) => (
        <div
          key={o.name}
          className={
            o.best
              ? "relative w-[34%] -translate-y-2 rounded-2xl bg-white p-3 shadow-[0_16px_32px_-16px_rgb(20_102_214/0.6)] ring-2 ring-brand transition-transform duration-500 group-hover:-translate-y-3.5"
              : "w-[30%] rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-line"
          }
        >
          {o.best && (
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-2 py-0.5 text-[0.625rem] font-semibold whitespace-nowrap text-white">
              En uygun
            </span>
          )}
          <p
            className={
              o.best
                ? "text-xs font-semibold text-brand-strong"
                : "text-xs font-semibold text-ink-soft"
            }
          >
            {o.name}
          </p>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand to-sky"
              style={{ width: o.w }}
            />
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-line" />
            <div className="h-1.5 w-2/3 rounded-full bg-line" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** 3. adım: onaylı poliçe belgesi */
function PolicyVisual() {
  return (
    <div className="absolute top-1/2 left-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2">
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-2xl bg-white/60 ring-1 ring-line" />
      <div className="relative rounded-2xl bg-white p-4 shadow-[0_16px_32px_-18px_rgb(19_34_61/0.45)] ring-1 ring-line transition-transform duration-500 group-hover:-rotate-1">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-sky-wash text-brand">
            <ShieldCheck className="size-4" />
          </span>
          <span className="text-xs font-semibold text-ink">Poliçe</span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-line" />
          <div className="h-1.5 w-5/6 rounded-full bg-line" />
          <div className="h-1.5 w-2/3 rounded-full bg-line" />
        </div>
        <span className="mt-3.5 inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-[0.6875rem] font-semibold text-success">
          <Check className="size-3" strokeWidth={3} />
          Poliçe hazır
        </span>
      </div>
    </div>
  )
}
