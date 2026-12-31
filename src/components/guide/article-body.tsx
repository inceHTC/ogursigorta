import { Info } from "lucide-react"
import type { Block } from "@/content/guide"

/** Rehber yazısı gövdesi: içerik bloklarını tipografik olarak çizer. */
export function ArticleBody({
  blocks,
  after,
}: {
  blocks: Block[]
  after?: { index: number; node: React.ReactNode }
}) {
  return (
    <div className="article">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} extra={after && after.index === i ? after.node : null} />
      ))}
    </div>
  )
}

function BlockView({ block: b, extra }: { block: Block; extra: React.ReactNode }) {
  const el = (() => {
    switch (b.type) {
      case "p":
        return <p>{b.text}</p>
      case "h2":
        return <h2 id={b.id}>{b.text}</h2>
      case "h3":
        return <h3>{b.text}</h3>
      case "ul":
        return (
          <ul>
            {b.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )
      case "ol":
        return (
          <ol>
            {b.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        )
      case "table":
        return (
          <div className="article-table">
            <table>
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r.join("|")}>
                    {r.map((c, j) =>
                      j === 0 ? (
                        <th key={j} scope="row">
                          {c}
                        </th>
                      ) : (
                        <td key={j}>{c}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      case "note":
        return (
          <div role="note" className="article-note">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
            <p>{b.text}</p>
          </div>
        )
    }
  })()
  return (
    <>
      {el}
      {extra}
    </>
  )
}
