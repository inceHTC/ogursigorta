import { NextResponse, type NextRequest } from "next/server"
import { articles, guideCategories } from "@/content/guide"
import { products } from "@/content/products"

/**
 * Bilinmeyen dinamik adresler için gerçek 404 durumu.
 *
 * Cache Components'te notFound() sayfayı doğru gösterir ama yanıt akış hâlinde
 * başladığı için HTTP durumu 200 kalır. Arama motorları için bilinmeyen
 * slug'ları eşleşmeyen bir yola yönlendiriyoruz; Next.js bunu 404 ile döner.
 */
const serviceSlugs = new Set(products.map((p) => p.slug))
const articleSlugs = new Set(articles.map((a) => a.slug))
const categorySlugs = new Set(guideCategories.map((c) => c.slug))

export function proxy(request: NextRequest) {
  const [, section, slug, sub] = request.nextUrl.pathname.split("/")
  const unknown =
    (section === "hizmetler" && slug && !serviceSlugs.has(slug)) ||
    (section === "rehber" && slug === "kategori" && sub && !categorySlugs.has(sub)) ||
    (section === "rehber" && slug && slug !== "kategori" && !articleSlugs.has(slug))
  if (unknown) return NextResponse.rewrite(new URL("/_bulunamadi", request.url))
  return NextResponse.next()
}

export const config = {
  matcher: ["/hizmetler/:slug", "/rehber/:slug", "/rehber/kategori/:slug"],
}
