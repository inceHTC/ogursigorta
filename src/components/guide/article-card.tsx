import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react"
import { categoryOf, formatDate, readingMinutes, type Article } from "@/content/guide"
import { cn } from "@/lib/utils"

/** Tarih ve okuma süresi satırı */
export function ArticleMeta({ article, className }: { article: Article; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted", className)}>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays aria-hidden className="size-4" />
        <time dateTime={article.updated}>{formatDate(article.updated)}</time>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock aria-hidden className="size-4" />
        {readingMinutes(article)} dk okuma
      </span>
    </p>
  )
}

/** Rehber yazı kartı. `featured`: listenin başındaki büyük, yatay kart */
export function ArticleCard({
  article,
  featured = false,
}: {
  article: Article
  featured?: boolean
}) {
  const category = categoryOf(article.category)
  return (
    <Link
      href={`/rehber/${article.slug}`}
      className={cn(
        "group flex h-full overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-line transition-[transform,box-shadow] duration-300 ring-inset hover:-translate-y-1 hover:shadow-lift",
        featured ? "flex-col lg:grid lg:grid-cols-[1.15fr_1fr]" : "flex-col",
      )}
    >
      <div
        className={cn(
          "relative block overflow-hidden bg-stone",
          featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]" : "aspect-[16/10]",
        )}
      >
        <Image
          src={article.image}
          alt=""
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 40rem, 92vw"
              : "(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div
        className={cn("flex flex-1 flex-col", featured ? "p-7 sm:p-10 lg:justify-center" : "p-6")}
      >
        <span className="inline-flex w-fit items-center rounded-full bg-sky-wash px-3 py-1 text-xs font-semibold text-brand-strong">
          {category?.label}
        </span>
        <h2
          className={cn(
            "mt-4 font-semibold tracking-tight text-ink",
            featured ? "text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-[1.1]" : "text-h3",
          )}
        >
          {article.title}
        </h2>
        <p
          className={cn(
            "mt-3 text-muted",
            featured ? "text-lead" : "line-clamp-2 text-[0.9375rem]",
          )}
        >
          {featured ? article.lead : article.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ArticleMeta article={article} />
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink ring-1 ring-line transition-colors group-hover:bg-brand group-hover:text-white">
            <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}
