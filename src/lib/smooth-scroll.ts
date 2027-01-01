import type Lenis from "lenis"

/**
 * Lenis örneğine erişim. Lenis yüklenmemişse (ilk çizim, hata) tarayıcının
 * kendi kaydırması kullanılır.
 */
let instance: Lenis | null = null

export function setLenis(l: Lenis | null) {
  instance = l
}

/** Sayfayı verilen konuma kaydırır (Lenis varsa yumuşak) */
export function scrollToY(y: number, opts: { immediate?: boolean } = {}) {
  if (instance) instance.scrollTo(y, { immediate: opts.immediate })
  else window.scrollTo({ top: y })
}

/** Açılır menü gibi durumlarda sayfa kaydırmasını durdurur / sürdürür */
export function lockScroll(locked: boolean) {
  if (locked) instance?.stop()
  else instance?.start()
}
