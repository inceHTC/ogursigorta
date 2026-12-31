import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import logo from "../../../public/logo.png"

/**
 * Şeffaf arka planlı logo (brand/ klasöründe orijinali duruyor).
 * `onDark`: koyu zeminde beyaz tek renk gösterim.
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
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 rounded-md", className)}
      aria-label="Ogür Sigorta ana sayfa"
    >
      <Image
        src={logo}
        alt="Ogür Sigorta"
        loading={eager ? "eager" : undefined}
        sizes="(min-width: 768px) 220px, 170px"
        className={cn("h-auto w-[170px] md:w-[220px]", onDark && "brightness-0 invert")}
      />
    </Link>
  )
}
