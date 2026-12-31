"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"
import { Button } from "@/components/ui/button"

const KEY = "ogur-cerez-bildirimi-v1"

/**
 * Basit çerez bildirimi. Sitede şu an analitik ya da reklam çerezi yok;
 * yalnızca zorunlu tercihler tarayıcıda saklanır. İleride analitik eklenirse
 * bu bileşen "Kabul et / Reddet" seçeneğine çevrilmeli ve analitik yalnız
 * onaydan sonra yüklenmeli (README > Çerezler).
 */
const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}
let dismissedInMemory = false // depolama engelliyse oturum boyunca hatırla
const readDismissed = () => {
  if (dismissedInMemory) return true
  try {
    return !!localStorage.getItem(KEY)
  } catch {
    return false
  }
}

export function CookieNotice() {
  // Sunucuda gizli; tarayıcıda localStorage'a göre gösterilir
  const dismissed = useSyncExternalStore(subscribe, readDismissed, () => true)

  if (dismissed) return null

  const dismiss = () => {
    dismissedInMemory = true
    try {
      localStorage.setItem(KEY, new Date().toISOString())
    } catch {}
    listeners.forEach((l) => l())
  }

  return (
    <div
      role="region"
      aria-label="Çerez bildirimi"
      className="fixed inset-x-3 bottom-3 z-40 flex flex-col gap-3 rounded-card bg-ink p-4 text-white shadow-lift sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-md sm:flex-row sm:items-center sm:gap-5"
    >
      <p className="text-sm leading-relaxed text-white/85">
        Yalnızca zorunlu çerezler kullanılır.{" "}
        <Link
          href="/cerez-politikasi"
          className="font-semibold text-white underline underline-offset-4"
        >
          Çerez Politikası
        </Link>
        .
      </p>
      <Button
        onClick={dismiss}
        variant="secondary"
        className="h-10 shrink-0 self-start sm:self-auto"
      >
        Anladım
      </Button>
    </div>
  )
}
