"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import logo from "../../../public/logo.png"

/**
 * Şeffaf arka planlı logo (brand/ klasöründe orijinali duruyor).
 * `onDark`: koyu zeminde beyaz tek renk gösterim.
 * Ana sayfadayken tıklanınca en üste kayar (Next aynı adrese giderken kaydırmaz);
 * yumuşak kaydırma ve hareket azaltma davranışı html'deki CSS'ten gelir.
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
        window.scrollTo({ top: 0 })
      }}
      className={cn("inline-flex shrink-0 rounded-md", className)}
      aria-label="Ogür Sigorta ana sayfa"
    >
      <Image
        src={logo}
        alt="Ogür Sigorta"
        loading={eager ? "eager" : undefined}
        sizes="(min-width: 768px) 220px, 170px"
        className={cn("h-auto w-[170px] max-[374px]:w-[136px] md:w-[220px]", onDark && "brightness-0 invert")}
      />
    </Link>
  )
}
