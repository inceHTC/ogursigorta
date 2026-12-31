import Link from "next/link"
import { ArrowUpRight, Camera, FileText, PhoneCall, Siren } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { banner } from "@/content/home"
import { contact, whatsappUrl } from "@/content/site"

const icons = { camera: Camera, file: FileText, phone: PhoneCall }

/** Hasar bandı: telefonla hızlı ulaşım + kaza anında ilk 3 adım */
export function Banner() {
  return (
    <section aria-labelledby="bant-baslik" className="bg-surface py-section">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-strong to-ink p-8 text-white sm:p-12 lg:p-14">
            {/* Dekor */}
            <div
              aria-hidden
              className="absolute -top-32 -right-24 -z-10 size-[28rem] rounded-full bg-sky/30 blur-[100px]"
            />
            <svg
              aria-hidden
              className="absolute -bottom-40 -left-40 -z-10 size-[34rem] text-white/[0.07]"
              viewBox="0 0 600 600"
              fill="none"
            >
              <circle cx="300" cy="300" r="290" stroke="currentColor" strokeWidth="2" />
              <circle cx="300" cy="300" r="210" stroke="currentColor" strokeWidth="2" />
              <circle cx="300" cy="300" r="130" stroke="currentColor" strokeWidth="2" />
            </svg>

            <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold ring-1 ring-white/20 ring-inset">
                  <Siren className="size-4 text-sky-200" aria-hidden />
                  {banner.kicker}
                </p>
                <h2
                  id="bant-baslik"
                  className="mt-6 text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] leading-[1] font-semibold tracking-[-0.045em]"
                >
                  {banner.title}
                </h2>
                <p className="mt-5 max-w-lg text-lead text-white/80">{banner.text}</p>

                <a
                  href={contact.phone.href}
                  className="group mt-10 flex w-full items-center gap-4 rounded-2xl bg-white/10 py-3 pr-6 pl-3 ring-1 ring-white/20 backdrop-blur transition-colors ring-inset hover:bg-white/15 sm:w-fit"
                >
                  <span className="relative grid size-14 place-items-center rounded-xl bg-white text-brand">
                    <span className="absolute inset-0 animate-ping rounded-xl bg-white/40 [animation-duration:2.4s] [animation-iteration-count:3]" />
                    <PhoneCall className="relative size-6" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-white/70">Hasar hattı</span>
                    <span className="block text-[clamp(1.375rem,1rem+1.4vw,2.25rem)] leading-tight font-semibold tracking-tight whitespace-nowrap">
                      {contact.phone.display}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="ml-2 hidden size-5 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white sm:block"
                  />
                </a>
                <div className="mt-4">
                  <Button href={whatsappUrl(banner.whatsappMessage)} variant="whatsapp" size="lg">
                    {banner.whatsappCta}
                  </Button>
                </div>
              </div>

              {/* İlk 3 adım */}
              <div className="rounded-[1.5rem] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] sm:p-8">
                <p className="text-lg font-semibold tracking-tight">{banner.stepsTitle}</p>
                <ol className="mt-6 space-y-5">
                  {banner.steps.map((s, i) => {
                    const StepIcon = icons[s.icon]
                    return (
                      <li key={s.title} className="relative flex gap-4">
                        {i < banner.steps.length - 1 && (
                          <span
                            aria-hidden
                            className="absolute top-12 bottom-[-1.25rem] left-[1.4375rem] w-px bg-line"
                          />
                        )}
                        <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-wash text-brand">
                          <StepIcon className="size-5" aria-hidden />
                          <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-ink text-[0.6875rem] font-semibold text-white ring-2 ring-white">
                            {i + 1}
                          </span>
                        </span>
                        <span className="pt-0.5">
                          <span className="block font-semibold">{s.title}</span>
                          <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">
                            {s.text}
                          </span>
                        </span>
                      </li>
                    )
                  })}
                </ol>
                <Link
                  href={banner.guideLink.href}
                  className="group mt-7 inline-flex items-center gap-1.5 border-t border-line pt-5 text-[0.9375rem] font-semibold text-brand"
                >
                  {banner.guideLink.label}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
