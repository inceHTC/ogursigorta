"use client"

import { useSyncExternalStore } from "react"
import { contact } from "@/content/site"
import { cn } from "@/lib/utils"

const noop = () => () => {}
const address = () => [contact.email.user, contact.email.domain].join("@")

/**
 * E-posta adresi doğrudan görünür ve tıklanınca e-posta uygulamasını açar.
 * Spam botlarına karşı adres sunucu HTML'inde düz metin olarak bulunmaz;
 * tarayıcıda birleştirilir. (JS yoksa yalnızca "E-posta" yazar.)
 */
export function EmailLink({ className }: { label?: string; className?: string }) {
  const email = useSyncExternalStore(noop, address, () => null)

  if (!email) return <span className={className}>E-posta</span>
  return (
    <a href={`mailto:${email}`} className={cn("underline-offset-4 hover:underline", className)}>
      {email}
    </a>
  )
}
