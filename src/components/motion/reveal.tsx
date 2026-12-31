"use client"

import { useEffect, useRef, type ReactNode } from "react"

type Props = {
  children: ReactNode
  className?: string
  /** saniye */
  delay?: number
  /** dikey kayma miktarı (px) */
  y?: number
}

/**
 * Görünür olunca hafif fade + yukarı kayma, yalnız bir kez.
 *
 * İçerik sunucuda tamamen görünür render edilir. Gizleme yalnızca JS
 * yüklendikten sonra ve öğe henüz ekranda değilse yapılır; böylece JS
 * olmadan da metin ve butonlar okunur/tıklanır. Hareket azaltma tercihine uyar.
 *
 * Performans: konum IntersectionObserver'ın ilk bildirimiyle okunur (zorunlu
 * layout yok), animasyon tarayıcının Web Animations API'siyle yapılır.
 */
export function Reveal({ children, className, delay = 0, y = 24 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let first = true
    let hidden = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false
          if (entry.isIntersecting) {
            io.disconnect() // zaten ekranda: dokunma
            return
          }
          hidden = true
          el.style.opacity = "0"
          el.style.transform = `translateY(${y}px)`
          return
        }
        if (entry.isIntersecting && hidden) {
          io.disconnect()
          el.style.opacity = ""
          el.style.transform = ""
          el.animate(
            [
              { opacity: 0, transform: `translateY(${y}px)` },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 700,
              delay: delay * 1000,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          )
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      el.style.opacity = ""
      el.style.transform = ""
    }
  }, [delay, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
