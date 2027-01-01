"use client"

import Lenis from "lenis"
import { useEffect } from "react"
import { setLenis } from "@/lib/smooth-scroll"

/**
 * Yumuşak, ataletli sayfa kaydırması (Lenis). Yerel kaydırmayı kullanır;
 * `position: sticky` ve kaydırma olayları aynen çalışır.
 * Dokunmatik ekranlarda cihazın kendi kaydırması korunur.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -88 },
    })
    setLenis(lenis)
    let id = 0
    const raf = (time: number) => {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      setLenis(null)
      lenis.destroy()
    }
  }, [])

  return null
}
