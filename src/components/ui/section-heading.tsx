import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Props = {
  id?: string
  title: ReactNode
  lead?: ReactNode
  /** h2 varsayılan; sayfada tek h1 hero'dadır */
  as?: "h2" | "h1"
  tone?: "dark" | "light"
  className?: string
}

export function SectionHeading({
  id,
  title,
  lead,
  as: Tag = "h2",
  tone = "dark",
  className,
}: Props) {
  return (
    <div className={cn("max-w-prose", className)}>
      <Tag id={id} className="text-h2 font-semibold">
        {title}
      </Tag>
      {lead && (
        <p className={cn("mt-5 text-lead", tone === "dark" ? "text-muted" : "text-white/75")}>
          {lead}
        </p>
      )}
    </div>
  )
}
