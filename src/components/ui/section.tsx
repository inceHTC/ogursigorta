import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Container } from "./container"

type Tone = "paper" | "surface" | "ink" | "stone"

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  surface: "bg-surface text-ink",
  ink: "bg-ink text-white",
  stone: "bg-stone text-ink",
}

type SectionProps = ComponentProps<"section"> & {
  tone?: Tone
  /** Container genişliği yerine tam genişlik içerik için false */
  contained?: boolean
}

/** Sayfa bölümü: tutarlı dikey boşluk ve zemin rengi */
export function Section({
  tone = "paper",
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-section", tones[tone], className)} {...props}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  )
}
