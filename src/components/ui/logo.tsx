"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { scrollToY } from "@/lib/smooth-scroll"
import { cn } from "@/lib/utils"
import logo from "../../../public/logo.png"

/**
 * Şeffaf arka planlı logo (brand/ klasöründe orijinali duruyor).
 * Altında "Aracılık Hizmetleri" satırı durur.
 * `onDark`: koyu zeminde beyaz tek renk gösterim.
 * Ana sayfadayken tıklanınca en üste kayar (Next aynı adrese giderken kaydırmaz);
 * yumuşak kaydırma html'deki CSS'ten gelir.
 */
export function Logo({
  className,
  eager,
  onDark,
}: {
  className?: string
  eager?: boolean
  onDark?: boolean
}) {
  const pathname = usePathname()
  return (
    <Link
      href="/"
      onClick={(e) => {
        if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        if (window.location.hash) history.replaceState(null, "", "/")
        scrollToY(0)
      }}
      className={cn("inline-flex shrink-0 flex-col rounded-md", className)}
      aria-label="Ogür Sigorta ana sayfa"
    >
      <Image
        src={logo}
        alt="Ogür Sigorta"
        loading={eager ? "eager" : undefined}
        sizes="(min-width: 768px) 220px, 170px"
        className={cn(
          "h-auto w-[170px] max-[374px]:w-[136px] md:w-[220px]",
          onDark && "brightness-0 invert",
        )}
      />
      {/* Alt satır: logodaki "OGÜR SİGORTA" yazısının altına hizalı */}
      <span
        className={cn(
          "mt-1 pl-[21%] text-[0.5625rem] leading-none font-semibold tracking-[0.2em] whitespace-nowrap uppercase md:text-[0.6875rem] md:tracking-[0.22em]",
          "text-accent",
        )}
      >
        Aracılık Hizmetleri
      </span>
    </Link>
  )
}
