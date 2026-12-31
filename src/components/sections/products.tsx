import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Icon } from "@/components/ui/icon"
import { Section } from "@/components/ui/section"
import { SectionHeading } from "@/components/ui/section-heading"
import { productsSection } from "@/content/home"
import { products, type Product } from "@/content/products"
import { cn } from "@/lib/utils"

/** Sigorta branşları. Kartlar src/content/products.ts'den gelir. */

export function Products() {
  return (
    <Section id={productsSection.id} aria-labelledby="hizmetler-baslik">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <SectionHeading
            id="hizmetler-baslik"
            title={productsSection.title}
            lead={productsSection.lead}
          />
        </Reveal>
      </div>
      <ProductGrid className="mt-14" />
    </Section>
  )
}

/** Hizmet kartları ızgarası (ana sayfa ve /hizmetler) */
export function ProductGrid({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5", className)}>
      {products.map((p, i) => (
        <li key={p.slug} id={p.slug} className="flex scroll-mt-28">
          <Reveal delay={(i % 4) * 0.06} className="flex w-full">
            <ProductCard product={p} />
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={`/hizmetler/${product.slug}`}
      className="group flex w-full flex-col rounded-[1.75rem] bg-surface p-2.5 ring-1 ring-line transition-[transform,box-shadow] duration-300 ease-out ring-inset hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-stone">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 19rem, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
        />
        <span className="absolute top-3 left-3 grid size-11 place-items-center rounded-2xl bg-white/85 text-brand shadow-sm ring-1 ring-white/60 backdrop-blur-md transition-[background-color,color,transform] duration-300 ring-inset group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
          <Icon name={product.icon} className="size-5" />
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur-md">
          {product.tagline}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-5 pb-3">
        <h3 className="text-h3 font-semibold text-ink">{product.title}</h3>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">
          {product.description}
        </p>
        <span className="mt-auto flex items-center justify-between pt-5">
          <span className="text-[0.9375rem] font-semibold text-brand">
            {productsSection.cardCta}
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-paper text-ink ring-1 ring-line transition-[background-color,color,transform] duration-300 group-hover:-rotate-45 group-hover:bg-brand group-hover:text-white">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </span>
      </div>
    </a>
  )
}
