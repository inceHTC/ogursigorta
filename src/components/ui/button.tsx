import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { WhatsAppIcon } from "./whatsapp-icon"

type Variant = "primary" | "secondary" | "whatsapp" | "ghost"
type Size = "md" | "lg"

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-control font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-60"

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-strong shadow-[0_10px_24px_-12px_rgb(20_102_214/0.8)]",
  secondary: "bg-surface text-ink ring-1 ring-line ring-inset hover:ring-ink/30 hover:bg-white",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-strong",
  ghost: "text-ink hover:bg-ink/5",
}

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
}

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

type AsLink = Common & { href: string; external?: boolean } & Omit<
    ComponentProps<"a">,
    "href" | "className" | "children"
  >
type AsButton = Common & { href?: undefined } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >

/**
 * Birincil, ikincil ve WhatsApp butonu. `href` verilirse bağlantı olur.
 * `variant="whatsapp"` ikonunu kendisi ekler.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children } = props
  const cls = buttonClass(variant, size, className)
  const content = (
    <>
      {variant === "whatsapp" && <WhatsAppIcon className="size-5 shrink-0" />}
      {children}
    </>
  )

  if (props.href !== undefined) {
    const { href, external, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props
    const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href)
    if (isExternal) {
      const newTab = href.startsWith("http")
      return (
        <a
          href={href}
          className={cls}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {content}
        </a>
      )
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {content}
      </Link>
    )
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type = "button", ...rest } = props
  return (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  )
}
