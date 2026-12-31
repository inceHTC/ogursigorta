/** Yapılandırılmış veri (schema.org) betiği. `<` kaçışı XSS'e karşı. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  )
}
