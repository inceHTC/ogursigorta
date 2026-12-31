import { Fragment, type ReactNode } from "react"

/** "[... - müşteriden bekleniyor]" biçimindeki yer tutucuları yakalar. */
export const PLACEHOLDER_RE = /\[[^\]]*müşteriden bekleniyor\]/g

export function isPlaceholder(value: string) {
  return new RegExp(PLACEHOLDER_RE.source).test(value)
}

/**
 * Metin içindeki yer tutucuları sarı/kırmızı işaretle gösterir.
 * Canlıya geçmeden önce hiçbiri kalmamalı.
 */
export function withPlaceholders(text: string): ReactNode {
  const parts: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(PLACEHOLDER_RE)) {
    const i = match.index ?? 0
    if (i > last) parts.push(text.slice(last, i))
    parts.push(
      <mark key={i} className="placeholder" title="Müşteriden bekleniyor">
        {match[0]}
      </mark>,
    )
    last = i + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)
}
