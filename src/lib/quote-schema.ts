import { z } from "zod"
import { quoteOptions } from "@/content/products"

/**
 * Teklif formu şeması. Hem tarayıcıda (anında geri bildirim) hem sunucuda
 * (asıl güvenlik) aynı kurallar kullanılır.
 */

/** "0532 123 45 67", "+90 532...", "(212) 527 21 43" → "5321234567" */
export function normalizePhone(raw: string) {
  let d = raw.replace(/\D/g, "")
  if (d.startsWith("90") && d.length === 12) d = d.slice(2)
  if (d.startsWith("0") && d.length === 11) d = d.slice(1)
  return d
}

export const quoteSchema = z.object({
  name: z
    .string({ error: "Adınızı ve soyadınızı yazın." })
    .trim()
    .min(3, { error: "Adınızı ve soyadınızı yazın." })
    .max(80, { error: "Ad soyad en fazla 80 karakter olabilir." }),
  phone: z
    .string({ error: "Telefon numaranızı yazın." })
    .transform(normalizePhone)
    .refine((v) => /^[2-5]\d{9}$/.test(v), {
      error: "Telefon numarasını alan koduyla birlikte yazın, örneğin 0532 123 45 67.",
    }),
  type: z.enum(quoteOptions, { error: "Bir sigorta türü seçin." }),
  note: z
    .string()
    .trim()
    .max(1000, { error: "Not en fazla 1000 karakter olabilir." })
    .optional()
    .transform((v) => v || undefined),
  kvkk: z.literal("on", { error: "Devam etmek için aydınlatma metnini onaylayın." }),
})

export type QuoteInput = z.input<typeof quoteSchema>
export type QuoteData = z.output<typeof quoteSchema>
export type QuoteField = keyof QuoteInput
export type FieldErrors = Partial<Record<QuoteField, string>>

export function readQuoteForm(formData: FormData) {
  const get = (k: string) => {
    const v = formData.get(k)
    return typeof v === "string" ? v : undefined
  }
  return {
    name: get("name"),
    phone: get("phone"),
    type: get("type"),
    note: get("note"),
    kvkk: get("kvkk"),
  }
}

export function validateQuote(input: ReturnType<typeof readQuoteForm>) {
  const result = quoteSchema.safeParse(input)
  if (result.success) return { data: result.data, errors: null }
  const flat = z.flattenError(result.error).fieldErrors as Record<string, string[] | undefined>
  const errors: FieldErrors = {}
  for (const [k, v] of Object.entries(flat)) if (v?.[0]) errors[k as QuoteField] = v[0]
  return { data: null, errors }
}

export function formatPhone(d: string) {
  return `0${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`
}
