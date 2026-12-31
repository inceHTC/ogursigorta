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

          <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
            {p.steps.map((s, i) => {
              const StepIcon = icons[s.icon]
              return (
                <li key={s.title} className="relative">
                  {/* Mobil: kartları birbirine bağlayan kesik çizgi */}
                  {i > 0 && (
                    <span
                      aria-hidden
                      className="absolute -top-10 left-1/2 flex h-10 -translate-x-1/2 flex-col items-center md:hidden"
                    >
                      <span className="w-0 flex-1 border-l-2 border-dashed border-brand/30" />
                      <span className="size-2 rounded-full bg-brand/50" />
                      <span className="w-0 flex-1 border-l-2 border-dashed border-brand/30" />
                    </span>
                  )}
                  <Reveal delay={i * 0.12} className="h-full">
                    <div className="group flex h-full flex-col rounded-[1.75rem] bg-white p-2.5 ring-1 ring-line transition max-md:shadow-[0_18px_40px_-22px_rgb(19_34_61/0.45)] max-md:ring-ink/12-[transform,box-shadow] duration-300 ring-inset hover:-translate-y-1 hover:shadow-lift">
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
                          <span className="rounded-full bg-sky-wash px-2.5 py-1 text-xs font-semibold text-brand md:hidden">
                            Adım {i + 1} / {p.steps.length}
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

/** Görseller için ortak telefon çerçevesi (alttan taşar) */
function Phone({ screen, children }: { screen: string; children: React.ReactNode }) {
  return (
    <div className="absolute top-4 left-1/2 w-[72%] max-w-[16rem] -translate-x-1/2 rounded-t-[1.9rem] bg-ink p-[5px] pb-0 shadow-[0_24px_48px_-20px_rgb(19_34_61/0.6)] transition-transform duration-500 group-hover:-translate-y-1.5">
      <div className={`relative h-[11.5rem] overflow-hidden rounded-t-[1.6rem] ${screen}`}>
        <span className="absolute top-1.5 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  )
}

/** Uygulama başlığı: ikon + iki satır metin */
function PhoneHeader({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="flex items-center gap-2 bg-white px-3 pt-7 pb-2 shadow-[0_1px_0_rgb(19_34_61/0.06)]">
      {icon}
      <span className="leading-none">
        <span className="block text-[0.6875rem] font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-[0.5625rem] text-muted">{sub}</span>
      </span>
    </div>
  )
}

/**
 * 1. adım: WhatsApp yazışması. Görünür olunca müşteri mesajı gelir, "yazıyor"
 * noktaları belirir, ardından yanıt düşer (CSS: .chat-*).
 */
function ChatVisual() {
  return (
    <InView className="chat absolute inset-0">
      <Phone screen="bg-[#efeae2]">
        <PhoneHeader
          icon={
            <span className="grid size-6 place-items-center rounded-full bg-whatsapp text-white">
              <WhatsAppIcon className="size-3.5" />
            </span>
          }
          title="Ogür Sigorta"
          sub="çevrimiçi"
        />
        <div className="space-y-1.5 px-2.5 pt-2.5">
          <div className="chat-msg ml-auto w-fit max-w-[88%] origin-bottom-right rounded-xl rounded-br-sm bg-[#d9fdd3] px-2.5 py-1.5 text-[0.6875rem] leading-snug text-ink shadow-sm">
            Merhaba, kasko teklifi almak istiyorum.
          </div>
          <div className="relative">
            <span className="chat-typing absolute top-0 left-0 inline-flex gap-1 rounded-xl rounded-bl-sm bg-white px-2.5 py-2 shadow-sm">
              <span className="size-1.5 rounded-full bg-muted/60" />
              <span className="size-1.5 rounded-full bg-muted/60" />
              <span className="size-1.5 rounded-full bg-muted/60" />
            </span>
            <div className="chat-reply w-fit max-w-[88%] origin-bottom-left rounded-xl rounded-bl-sm bg-white px-2.5 py-1.5 text-[0.6875rem] leading-snug text-ink shadow-sm">
              Hemen hazırlıyoruz. Ruhsat bilgilerinizi paylaşır mısınız?
            </div>
          </div>
        </div>
      </Phone>
    </InView>
  )
}

/**
 * 2. adım: yan yana teklif kartları. Görünür olunca kartlar sırayla yükselir,
 * çubuklar dolar, en uygun teklif öne çıkar ve etiketi belirir (CSS: .offer-*).
 */
function CompareVisual() {
  const offers = [
    { name: "A", price: "w-[78%]", cover: "w-[60%]" },
    { name: "B", price: "w-[52%]", cover: "w-[90%]", best: true },
    { name: "C", price: "w-[88%]", cover: "w-[72%]" },
  ]
  return (
    <InView className="offers absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-end justify-center gap-2">
      {offers.map((o, i) => (
        <div
          key={o.name}
          className={
            o.best
              ? "offer offer-best relative w-[36%] max-w-[8.5rem] rounded-2xl bg-white p-2.5 ring-2 ring-brand transition-transform duration-500 group-hover:-translate-y-1"
              : "offer w-[30%] max-w-[7rem] rounded-2xl bg-white/85 p-2.5 shadow-sm ring-1 ring-line"
          }
          style={{ "--d": `${0.15 + i * 0.12}s` } as React.CSSProperties}
        >
          {o.best && (
            <span className="offer-badge absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-2 py-0.5 text-[0.5625rem] font-semibold whitespace-nowrap text-white shadow-sm">
              En uygun
            </span>
          )}
          <div className="flex items-center gap-1.5">
            <span
              className={
                o.best
                  ? "grid size-5 place-items-center rounded-md bg-gradient-to-br from-brand to-sky text-[0.5625rem] font-bold text-white"
                  : "grid size-5 place-items-center rounded-md bg-paper text-[0.5625rem] font-bold text-ink-soft ring-1 ring-line"
              }
            >
              {o.name}
            </span>
            <span
              className={
                o.best
                  ? "text-[0.625rem] font-semibold text-brand-strong"
                  : "text-[0.625rem] font-semibold text-ink-soft"
              }
            >
              Teklif {o.name}
            </span>
          </div>
          <p className="mt-2.5 text-[0.5rem] font-semibold tracking-wide text-muted uppercase">
            Fiyat
          </p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
            <span
              className={`offer-bar block h-full origin-left rounded-full bg-gradient-to-r from-brand to-sky ${o.price}`}
            />
          </div>
          <p className="mt-2 text-[0.5rem] font-semibold tracking-wide text-muted uppercase">
            Teminat
          </p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
            <span
              className={`offer-bar block h-full origin-left rounded-full ${o.best ? "bg-success" : "bg-ink-soft/40"} ${o.cover}`}
            />
          </div>
          <div className="mt-2.5 space-y-1">
            <div className="h-1 w-full rounded-full bg-line" />
            <div className="h-1 w-2/3 rounded-full bg-line" />
          </div>
        </div>
      ))}
    </InView>
  )
}

/**
 * 3. adım: kâğıt poliçe. Görünür olunca belge yukarı kayar, satırlar dolar,
 * imza çizilir ve "ONAYLANDI" mührü basılır (CSS: .policy-*).
 */
function PolicyVisual() {
  const rows = [
    { label: "Sigortalı", w: "w-[70%]" },
    { label: "Teminat", w: "w-[55%]" },
    { label: "Vade", w: "w-[40%]" },
  ]
  return (
    <InView className="policy absolute inset-0">
      {/* Arkadaki sayfa */}
      <div className="absolute top-6 left-1/2 h-[12rem] w-[62%] max-w-[15rem] -translate-x-[46%] rotate-[4deg] rounded-md bg-white/70 ring-1 ring-line" />
      <div className="policy-sheet absolute top-3 left-1/2 h-[12rem] w-[62%] max-w-[15rem] -translate-x-1/2 -rotate-[2deg] rounded-md bg-white px-3.5 pt-3 shadow-[0_24px_48px_-22px_rgb(19_34_61/0.55)] ring-1 ring-line transition-transform duration-500 group-hover:rotate-0">
        {/* Belge başlığı */}
        <div className="flex items-start justify-between gap-2 border-b border-line pb-2">
          <div className="flex items-center gap-1.5">
            <span className="grid size-5 place-items-center rounded bg-gradient-to-br from-brand to-sky text-white">
              <ShieldCheck className="size-3" />
            </span>
            <span className="leading-none">
              <span className="block text-[0.5625rem] font-bold tracking-[0.12em] text-ink">
                KASKO POLİÇESİ
              </span>
              <span className="mt-0.5 block text-[0.5rem] text-muted">Ogür Sigorta</span>
            </span>
          </div>
          <span className="text-[0.5rem] font-medium text-muted tabular-nums">No: 2026-04817</span>
        </div>

        {/* Bilgi satırları */}
        <dl className="mt-2 space-y-1.5">
          {rows.map((r, i) => (
            <div key={r.label} className="flex items-center gap-2">
              <dt className="w-12 shrink-0 text-[0.5rem] font-semibold tracking-wide text-ink-soft uppercase">
                {r.label}
              </dt>
              <dd className="flex-1">
                <span
                  className={`policy-line block h-1.5 origin-left rounded-full bg-line ${r.w}`}
                  style={{ "--d": `${0.35 + i * 0.12}s` } as React.CSSProperties}
                />
              </dd>
            </div>
          ))}
        </dl>

        {/* İmza ve mühür */}
        <div className="mt-2 flex items-end justify-between">
          <div>
            <svg viewBox="0 0 80 26" className="h-6 w-[4.5rem] text-brand-strong" fill="none">
              <path
                className="policy-sign"
                d="M2 18 C 8 4, 14 4, 13 16 S 22 22, 26 10 C 28 4, 31 18, 36 14 S 46 6, 50 15 C 53 20, 60 12, 66 13 L 78 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
              />
            </svg>
            <span className="block w-[4.5rem] border-t border-line pt-0.5 text-[0.4375rem] text-muted">
              Yetkili imza
            </span>
          </div>
          <span className="policy-stamp mb-1 inline-flex -rotate-[10deg] items-center gap-1 rounded-md border-2 border-success/75 px-1.5 py-0.5 text-[0.5625rem] font-bold tracking-[0.12em] text-success">
            <Check className="size-3" strokeWidth={3} />
            ONAYLANDI
          </span>
        </div>
      </div>
    </InView>
  )
}
