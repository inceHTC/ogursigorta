"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * Görünür olunca kapsayıcıya `data-inview` ekler. CSS animasyonları bu
 * özniteliğe bağlanır; JS yoksa ya da hareket azaltma açıksa öğeler son
 * hâlinde (statik) görünür.
 */
export function InView({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode
  className?: string
  as?: "div" | "ul" | "dl"
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-inview", "")
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    // @ts-expect-error -- ref türü etikete göre değişiyor; hepsi HTMLElement
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
