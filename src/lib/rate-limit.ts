/**
 * Basit, bellek içi rate limit (IP başına pencere).
 *
 * Not: Vercel'de her sunucu örneği kendi belleğini tutar; bu yüzden sınır
 * kesin değil, kaba bir korumadır. Trafik artarsa Upstash Redis veya
 * Vercel KV ile değiştirilmeli (README > Spam koruması).
 */
const hits = new Map<string, number[]>()

export function rateLimit(key: string, { limit = 5, windowMs = 10 * 60_000 } = {}) {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return { ok: false as const, retryAfterMs: windowMs - (now - recent[0]) }
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k)
  }
  return { ok: true as const }
}
