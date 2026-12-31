// Canlıya geçmeden önce: "[... - müşteriden bekleniyor]" yer tutucularını listeler.
// Kullanım: npm run check:placeholders  (yer tutucu varsa çıkış kodu 1)
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const RE = /\[[^\]\n]*müşteriden bekleniyor\]/g
const hits = []
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.(tsx?|mdx?)$/.test(f) && !p.endsWith("placeholder.tsx")) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((line, i) => {
          for (const m of line.matchAll(RE)) hits.push(`${p}:${i + 1}  ${m[0]}`)
        })
    }
  }
}
walk("src")
if (hits.length) {
  console.log(`${hits.length} yer tutucu bulundu:\n` + hits.join("\n"))
  process.exit(1)
}
console.log("Yer tutucu kalmadı.")
