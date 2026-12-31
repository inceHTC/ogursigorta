import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

type Tone = "brand" | "stone" | "light"

const tones: Record<Tone, string> = {
  brand: "bg-sky-wash text-brand-strong",
  stone: "bg-stone text-ink",
  light: "bg-white/10 text-white ring-1 ring-white/20 ring-inset",
}

export function Badge({
  tone = "brand",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold",
        tones[tone],
        className,
      )}
      {...props}
    />
  )
}
