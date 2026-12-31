"use server"

import { headers } from "next/headers"
import { Resend } from "resend"
import { formatPhone, readQuoteForm, validateQuote, type FieldErrors } from "@/lib/quote-schema"
import { rateLimit } from "@/lib/rate-limit"

export type QuoteState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error"
      message: string
      fieldErrors?: FieldErrors
      values?: Record<string, string | undefined>
    }

const GENERIC_ERROR =
  "Teklif isteğiniz şu an gönderilemedi. Lütfen birazdan tekrar deneyin ya da bizi telefonla arayın."

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const raw = readQuoteForm(formData)
  const values = { name: raw.name, phone: raw.phone, type: raw.type, note: raw.note }

  // 1. Honeypot: gerçek kullanıcılar bu alanı görmez ve doldurmaz.
  //    Botu uyarmamak için başarılı gibi davranıyoruz.
  const trap = formData.get("website")
  if (typeof trap === "string" && trap.length > 0) return { status: "success" }

  // 2. Rate limit
  const h = await headers()
  const ip =
    h.get("cf-connecting-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    "unknown"
  const limited = rateLimit(`quote:${ip}`)
  if (!limited.ok) {
    return {
      status: "error",
      message:
        "Kısa sürede çok fazla istek gönderildi. Birkaç dakika sonra tekrar deneyin ya da bizi arayın.",
      values,
    }
  }

  // 3. Doğrulama (tarayıcıdaki kontrolün aynısı; atlanabileceği için burada tekrar)
  const { data, errors } = validateQuote(raw)
  if (!data) {
    return {
      status: "error",
      message: "Formdaki işaretli alanları kontrol edin.",
      fieldErrors: errors,
      values,
    }
  }

  // 4. Turnstile (yalnız anahtarlar tanımlıysa)
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (secret && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
    const token = formData.get("cf-turnstile-response")
    const ok = typeof token === "string" && (await verifyTurnstile(secret, token, ip))
    if (!ok) {
      return {
        status: "error",
        message: "Güvenlik doğrulaması tamamlanamadı. Sayfayı yenileyip tekrar deneyin.",
        values,
      }
    }
  }

  // 5. E-posta
  const phone = formatPhone(data.phone)
  const subject = `Teklif isteği: ${data.type} – ${data.name}`
  const text = [
    `Ad soyad: ${data.name}`,
    `Telefon: ${phone}`,
    `Sigorta türü: ${data.type}`,
    `Not: ${data.note ?? "-"}`,
    "",
    `KVKK onayı: verildi (${new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })})`,
  ].join("\n")

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.QUOTE_TO_EMAIL
  const from = process.env.QUOTE_FROM_EMAIL

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[teklif formu] E-posta servisi ayarlı değil, istek yalnızca loglandı:\n" + text)
      return { status: "success" }
    }
    console.error(
      "[teklif formu] RESEND_API_KEY / QUOTE_TO_EMAIL / QUOTE_FROM_EMAIL eksik. İstek gönderilemedi.",
    )
    return { status: "error", message: GENERIC_ERROR, values }
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject,
      text,
      html: renderHtml(data.name, phone, data.type, data.note),
    })
    if (error) throw new Error(error.message)
  } catch (err) {
    console.error("[teklif formu] Gönderim hatası:", err)
    return { status: "error", message: GENERIC_ERROR, values }
  }

  return { status: "success" }
}

async function verifyTurnstile(secret: string, token: string, ip: string) {
  try {
    const body = new URLSearchParams({ secret, response: token })
    if (ip !== "unknown") body.set("remoteip", ip)
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    })
    const json = (await res.json()) as { success?: boolean }
    return json.success === true
  } catch {
    return false
  }
}

function esc(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  )
}

function renderHtml(name: string, phone: string, type: string, note?: string) {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:8px 16px 8px 0;color:#51627a;vertical-align:top">${k}</td><td style="padding:8px 0;color:#13223d;font-weight:600">${v}</td></tr>`
  return `<div style="font-family:Arial,sans-serif;font-size:15px">
<h2 style="color:#13223d;margin:0 0 16px">Yeni teklif isteği</h2>
<table style="border-collapse:collapse">
${row("Ad soyad", esc(name))}
${row("Telefon", `<a href="tel:+90${phone.replace(/\D/g, "").slice(1)}">${esc(phone)}</a>`)}
${row("Sigorta türü", esc(type))}
${row("Not", esc(note ?? "-").replace(/\n/g, "<br>"))}
</table>
<p style="color:#51627a;font-size:13px;margin-top:24px">Bu e-posta ogursigorta.com.tr teklif formundan gönderildi. Kişi KVKK aydınlatma metnini onayladı.</p>
</div>`
}
