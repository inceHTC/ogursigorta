import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, PhoneCall, Scale, Sparkles } from "lucide-react"
import { InView } from "@/components/motion/in-view"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Icon } from "@/components/ui/icon"
import { whyUs } from "@/content/home"
import { insurers } from "@/content/insurers"
import { contact } from "@/content/site"
import { withPlaceholders } from "@/lib/placeholder"
import { cn } from "@/lib/utils"

const tile =
  "group relative overflow-hidden rounded-[1.75rem] ring-1 ring-inset transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1"
/** Koyu zeminde yarı saydam kutu; üzerine gelince mavi parlama */
const glass =
  "bg-white/[0.04] ring-white/10 hover:bg-white/[0.07] hover:shadow-[0_0_0_1px_rgb(45_155_240/0.45),0_24px_60px_-24px_rgb(45_155_240/0.45)]"

/**
 * Neden Biz: farklı boyutlarda kutular (bento).
 *  ┌──────────────┬───────┐
 *  │ karşılaştırma │ hasar │
 *  ├───────┬──────┤ (koyu)│
 *  │  30+  │ logo │       │
 *  ├───────┼──────┼───────┤
 *  │ danış.│ yenil│ lisans│
 *  └───────┴──────┴───────┘
 */
export function WhyUs({ intro = true }: { intro?: boolean } = {}) {
  const logos = insurers.filter((i) => i.logo).slice(0, 6)
  const rest = insurers.length - logos.length

  return (
    <section
      id={intro ? whyUs.id : undefined}
      aria-labelledby={intro ? "neden-biz-baslik" : undefined}
      aria-label={intro ? undefined : whyUs.kicker}
      className="relative isolate overflow-hidden bg-ink py-section text-white"
    >
      <div aria-hidden className="why-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/4 -z-10 h-96 w-[40rem] rounded-full bg-brand/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute right-0 bottom-0 -z-10 h-80 w-[30rem] rounded-full bg-sky/15 blur-[120px]"
      />
      <Container>
        {/* Giriş: ayrı sayfada (/neden-biz) sayfa başı zaten gösterdiği için gizlenir */}
        {intro && (
          <Reveal className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white/85 ring-1 ring-white/15 ring-inset">
                <Sparkles className="size-4 text-sky-200" aria-hidden />
                {whyUs.kicker}
              </p>
              <h2 id="neden-biz-baslik" className="mt-6 text-h2 font-semibold text-white">
                {whyUs.title}
              </h2>
            </div>
            <div className="lg:pb-2">
              <p className="text-lead text-white/70">{whyUs.lead}</p>
              <Button href="/iletisim#teklif" variant="secondary" size="lg" className="mt-7">
                {whyUs.cta}
              </Button>
            </div>
          </Reveal>
        )}

        <InView
          className={cn(intro && "mt-14", "grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5")}
        >
          {/* Karşılaştırma */}
          <div className={cn(tile, glass, "p-7 sm:p-9 md:col-span-2")}>
            <div className="grid gap-8 sm:grid-cols-[1fr_1.05fr] sm:items-center">
              <div>
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_12px_24px_-12px_rgb(20_102_214/0.8)]">
                  <Scale className="size-6" aria-hidden />
                </span>
                <h3 className="mt-6 text-[1.625rem] leading-tight font-semibold tracking-tight text-white">
                  {whyUs.compare.title}
                </h3>
                <p className="mt-3 text-white/70">{whyUs.compare.text}</p>
              </div>
              {/* Temsili karşılaştırma görünümü (dekoratif) */}
              <div
                aria-hidden
                className="rounded-2xl bg-white p-5 shadow-[0_24px_48px_-28px_rgb(19_34_61/0.4)] ring-1 ring-line"
              >
                {whyUs.compare.rows.map((r, i) => {
                  const best = i === 1
                  const widths = ["72%", "54%", "86%"]
                  return (
                    <div
                      key={r}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-3",
                        best && "bg-sky-wash ring-1 ring-brand/30",
                      )}
                    >
                      <span
                        className={cn(
                          "w-16 shrink-0 text-sm font-semibold",
                          best ? "text-brand-strong" : "text-ink-soft",
                        )}
                      >
                        {r}
                      </span>
                      <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-line">
                        <span
                          className="trust-line absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-brand to-sky"
                          style={{ width: widths[i], "--d": `${i * 0.15}s` } as React.CSSProperties}
                        />
                      </span>
                      {best ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[0.6875rem] font-semibold text-white">
                          <Check className="size-3" strokeWidth={3} />
                          {whyUs.compare.best}
                        </span>
                      ) : (
                        <span className="w-[5.6rem] shrink-0" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Hasar anında */}
          <div
            className={cn(
              tile,
              "flex flex-col bg-gradient-to-b from-brand to-brand-strong p-7 text-white ring-white/15 hover:shadow-[0_24px_60px_-20px_rgb(20_102_214/0.7)] sm:p-9 lg:row-span-2",
            )}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-sky/40 blur-3xl"
            />
            <span className="relative grid size-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 ring-inset">
              <span className="absolute inset-0 animate-ping rounded-2xl bg-sky/25 [animation-duration:2.6s] [animation-iteration-count:3]" />
              <PhoneCall className="relative size-6 text-sky-200" aria-hidden />
            </span>
            <h3 className="relative mt-6 text-[1.625rem] leading-tight font-semibold tracking-tight">
              {whyUs.claims.title}
            </h3>
            <p className="relative mt-3 text-white/85">{whyUs.claims.text}</p>
            <ol className="relative mt-8 space-y-0">
              {whyUs.claims.steps.map((s, i) => (
                <li key={s} className="relative flex items-center gap-4 pb-6 last:pb-0">
                  {i < whyUs.claims.steps.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-9 bottom-0 left-[1.0625rem] w-px bg-white/15"
                    />
                  )}
                  <span className="grid size-[2.125rem] shrink-0 place-items-center rounded-full bg-white/10 text-sm font-semibold text-sky-200 ring-1 ring-white/20 ring-inset">
                    {i + 1}
                  </span>
                  <span className="font-medium">{s}</span>
                </li>
              ))}
            </ol>
            <div className="relative mt-auto pt-10">
              <Button href={contact.phone.href} variant="secondary" className="w-full">
                <PhoneCall className="size-4" aria-hidden />
                {contact.phone.display}
              </Button>
            </div>
          </div>

          {/* Tecrübe */}
          <div className={cn(tile, glass, "p-7 sm:p-9")}>
            <p className="text-[clamp(4rem,3rem+3vw,5.5rem)] leading-none font-semibold tracking-[-0.05em]">
              <span className="why-number">{whyUs.experience.value}</span>
            </p>
            <h3 className="mt-3 text-h3 font-semibold text-white">{whyUs.experience.title}</h3>
            <p className="mt-2 text-white/70">{whyUs.experience.text}</p>
          </div>

          {/* Anlaşmalı şirketler */}
          <Link href="/acentelikler" className={cn(tile, glass, "flex flex-col p-7 sm:p-9")}>
            <h3 className="text-h3 font-semibold text-white">{whyUs.partners.title}</h3>
            <span className="mt-6 grid grid-cols-3 gap-2.5">
              {logos.map((l) => (
                <span
                  key={l.name}
                  className="grid h-14 place-items-center rounded-xl bg-white px-2 ring-1 ring-line ring-inset"
                >
                  <Image
                    src={l.logo!}
                    alt={l.name}
                    width={120}
                    height={40}
                    className="h-6 w-auto max-w-full object-contain"
                  />
                </span>
              ))}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9375rem] font-semibold text-sky-200">
              {whyUs.partners.link}
              {rest > 0 && <span className="text-white/60">(+{rest})</span>}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>

          {/* Küçük kutular */}
          {whyUs.items.map((item) => (
            <div key={item.title} className={cn(tile, glass, "p-7 sm:p-8")}>
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_12px_24px_-12px_rgb(45_155_240/0.8)] transition-transform duration-300 group-hover:-rotate-6">
                <Icon name={item.icon} className="size-6" />
              </span>
              <h3 className="mt-6 text-h3 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-white/70">{withPlaceholders(item.text)}</p>
            </div>
          ))}
        </InView>
      </Container>
    </section>
  )
}
