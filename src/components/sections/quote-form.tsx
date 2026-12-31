"use client"

import Link from "next/link"
import Script from "next/script"
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  LoaderCircle,
  Lock,
  Phone,
  UserRound,
} from "lucide-react"
import { useActionState, useEffect, useId, useRef, useState, type FormEvent } from "react"
import { submitQuote, type QuoteState } from "@/app/actions/quote"
import { Button } from "@/components/ui/button"
import { quote } from "@/content/home"
import { Icon } from "@/components/ui/icon"
import { products, quoteOptions } from "@/content/products"
import { whatsappUrl } from "@/content/site"
import type { FieldErrors, QuoteField } from "@/lib/quote-schema"
import { cn } from "@/lib/utils"

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

/** Seçim kartlarında kısa ad + ikon; değer, şemadaki uzun addır */
const typeChoices = quoteOptions.map((value) => {
  const p = products.find((x) => x.short === value)
  return { value, label: p ? p.title : "Diğer", icon: p?.icon }
})

const inputClass =
  "block w-full rounded-control border-0 bg-paper px-4 py-3.5 text-base text-ink ring-1 ring-line ring-inset placeholder:text-muted/70 transition-shadow focus:bg-white focus:ring-2 focus:ring-brand focus:outline-none aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-danger"

/** `defaultType`: hizmet sayfalarında sigorta türü önceden seçili gelir */
export function QuoteForm({ defaultType }: { defaultType?: string } = {}) {
  const [state, formAction, pending] = useActionState<QuoteState, FormData>(submitQuote, {
    status: "idle",
  })
  const [clientErrors, setClientErrors] = useState<FieldErrors>({})
  const [dismissed, setDismissed] = useState<QuoteState | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const uid = useId()

  const fresh = dismissed === state
  const serverErrors = state.status === "error" && !fresh ? (state.fieldErrors ?? {}) : {}
  const errors: FieldErrors = { ...serverErrors, ...clientErrors }
  const values = state.status === "error" && !fresh ? (state.values ?? {}) : {}

  // Ürün kartındaki "Teklif iste" tıklanınca sigorta türünü önceden seç
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLElement>("[data-quote-type]")
      const radios = formRef.current?.elements.namedItem("type") as RadioNodeList | null
      if (link && radios) radios.value = link.dataset.quoteType ?? ""
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  // Gönderim sonucunu ekran okuyuculara ve görsel olarak duyur
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus()
  }, [state])

  // Doğrulama şeması (zod) ilk etkileşimde yüklenir; sayfa açılışını yavaşlatmaz.
  // Yüklenmeden gönderilirse doğrulamayı sunucu yapar.
  const schemaRef = useRef<typeof import("@/lib/quote-schema") | null>(null)
  const loadSchema = () => {
    if (!schemaRef.current) import("@/lib/quote-schema").then((mod) => (schemaRef.current = mod))
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const schema = schemaRef.current
    if (!schema) return
    const { errors: found } = schema.validateQuote(
      schema.readQuoteForm(new FormData(e.currentTarget)),
    )
    if (found) {
      e.preventDefault()
      setClientErrors(found)
      const first = Object.keys(found)[0]
      const el = e.currentTarget.elements.namedItem(first)
      ;((el instanceof RadioNodeList ? el[0] : el) as HTMLElement | null)?.focus()
      return
    }
    setClientErrors({})
  }

  function clearError(field: QuoteField) {
    if (clientErrors[field]) setClientErrors(({ [field]: _, ...rest }) => rest)
  }

  if (state.status === "success" && dismissed !== state) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start py-6 outline-none"
      >
        <span className="grid size-14 place-items-center rounded-full bg-success/10 text-success">
          <CircleCheck className="size-8" aria-hidden />
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight">{quote.successTitle}</h3>
        <p className="mt-3 max-w-md text-muted">{quote.successText}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button variant="secondary" onClick={() => setDismissed(state)}>
            {quote.successAgain}
          </Button>
          <Button href={whatsappUrl()} variant="whatsapp">
            {quote.whatsappCta}
          </Button>
        </div>
      </div>
    )
  }

  const id = (f: string) => `${uid}-${f}`
  const describedBy = (f: QuoteField, hint?: boolean) =>
    [hint && id(`${f}-hint`), errors[f] && id(`${f}-error`)].filter(Boolean).join(" ") || undefined

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      onFocus={loadSchema}
      onPointerEnter={loadSchema}
      noValidate
      className="flex flex-col gap-5"
      aria-describedby={state.status === "error" ? id("status") : undefined}
    >
      {state.status === "error" && (
        <div
          id={id("status")}
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="flex gap-3 rounded-control bg-danger/8 p-4 text-[0.9375rem] font-medium text-danger outline-none"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={id("name")}
          label={quote.fields.name}
          error={errors.name}
          icon={<UserRound className="size-5" />}
        >
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Adınız ve soyadınız"
            required
            defaultValue={values.name}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            onInput={() => clearError("name")}
            className={cn(inputClass, "pl-11")}
          />
        </Field>
        <Field
          id={id("phone")}
          label={quote.fields.phone}
          error={errors.phone}
          icon={<Phone className="size-5" />}
        >
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="05xx xxx xx xx"
            required
            defaultValue={values.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            onInput={() => clearError("phone")}
            className={cn(inputClass, "pl-11")}
          />
        </Field>
      </div>

      <fieldset aria-describedby={describedBy("type")} aria-invalid={!!errors.type || undefined}>
        <legend className="mb-3 text-[0.9375rem] font-semibold text-ink">
          {quote.fields.type}
        </legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {typeChoices.map((c) => (
            <label
              key={c.value}
              className="group relative flex cursor-pointer items-center gap-2.5 rounded-control bg-paper px-3 py-3 text-sm font-semibold text-ink-soft ring-1 ring-line transition-[background-color,box-shadow,color] ring-inset hover:ring-ink/25 has-[:checked]:bg-sky-wash has-[:checked]:text-brand-strong has-[:checked]:ring-2 has-[:checked]:ring-brand has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand"
            >
              <input
                type="radio"
                name="type"
                value={c.value}
                required
                defaultChecked={(values.type ?? defaultType) === c.value}
                onChange={() => clearError("type")}
                className="sr-only"
              />
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-brand ring-1 ring-line transition-colors ring-inset group-has-[:checked]:bg-brand group-has-[:checked]:text-white group-has-[:checked]:ring-brand">
                {c.icon ? (
                  <Icon name={c.icon} className="size-4" />
                ) : (
                  <CircleHelp className="size-4" aria-hidden />
                )}
              </span>
              <span className="leading-tight">{c.label}</span>
            </label>
          ))}
        </div>
        {errors.type && <FieldError id={id("type-error")}>{errors.type}</FieldError>}
      </fieldset>

      <Field
        id={id("note")}
        label={quote.fields.note}
        error={errors.note}
        hint={quote.fields.noteHint}
        hintId={id("note-hint")}
      >
        <textarea
          id={id("note")}
          name="note"
          rows={3}
          maxLength={1000}
          defaultValue={values.note}
          aria-invalid={!!errors.note}
          aria-describedby={describedBy("note", true)}
          onInput={() => clearError("note")}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      {/* Honeypot: ekranda ve ekran okuyucularda görünmez */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Web siteniz</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={id("kvkk")}
            name="kvkk"
            type="checkbox"
            required
            aria-invalid={!!errors.kvkk}
            aria-describedby={describedBy("kvkk")}
            onChange={() => clearError("kvkk")}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-brand"
          />
          <label
            htmlFor={id("kvkk")}
            className="cursor-pointer text-[0.9375rem] leading-snug text-muted"
          >
            {quote.fields.kvkkBefore}
            <Link
              href="/kvkk"
              target="_blank"
              className="font-semibold text-ink underline underline-offset-4"
            >
              {quote.fields.kvkkLink}
            </Link>
            {quote.fields.kvkkAfter}
          </label>
        </div>
        {errors.kvkk && <FieldError id={id("kvkk-error")}>{errors.kvkk}</FieldError>}
      </div>

      {TURNSTILE_KEY && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-language="tr" />
        </>
      )}

      <div>
        <Button type="submit" size="lg" disabled={pending} className="w-full">
          {pending ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden />
              {quote.submitting}
            </>
          ) : (
            <>
              {quote.submit}
              <ArrowRight
                className="size-5 transition-transform group-hover/btn:translate-x-0.5"
                aria-hidden
              />
            </>
          )}
        </Button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm text-muted">
          <Lock className="size-3.5 shrink-0" aria-hidden />
          Bilgileriniz yalnızca teklif hazırlamak için kullanılır.
        </p>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  hint,
  hintId,
  icon,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  hintId?: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.9375rem] font-semibold text-ink">
        {label}
      </label>
      {icon ? (
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
          >
            {icon}
          </span>
          {children}
        </div>
      ) : (
        children
      )}
      {hint && (
        <p id={hintId} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  )
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-danger">
      <CircleAlert className="size-4 shrink-0" aria-hidden />
      {children}
    </p>
  )
}
