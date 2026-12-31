import type { Metadata, Viewport } from "next"
import { Geist, Plus_Jakarta_Sans } from "next/font/google"
import { CookieNotice } from "@/components/layout/cookie-notice"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { JsonLd } from "@/components/ui/json-ld"
import { products } from "@/content/products"
import { contact, site } from "@/content/site"
import "./globals.css"

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
})

/** Başlıklar: geometrik, sıcak bir sans (gövde metni Geist) */
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  display: "swap",
})

const title = "Ogür Sigorta | Sigorta Acentesi – Kasko, DASK, Sağlık ve İş Yeri Sigortası"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Ogür Sigorta" },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  formatDetection: { telephone: false },
  robots: site.noindex
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  "@id": `${site.url}/#agency`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/opengraph-image.png`,
  description: site.description,
  telephone: contact.phone.e164,
  foundingDate: String(site.foundingYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address.street,
    addressLocality: contact.address.district,
    addressRegion: contact.address.city,
    addressCountry: contact.address.country,
  },
  areaServed: { "@type": "City", name: "İstanbul" },
  openingHoursSpecification: contact.hoursSchema.map((h) => ({
    "@type": "OpeningHoursSpecification",
    ...h,
  })),
  knowsAbout: products.map((p) => p.short),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Sigorta hizmetleri",
    itemListElement: products.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: p.short, url: `${site.url}/hizmetler/${p.slug}` },
    })),
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: contact.phone.e164,
      contactType: "customer service",
      availableLanguage: "Turkish",
    },
  ],
}

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "tr-TR",
  publisher: { "@id": `${site.url}/#agency` },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${jakarta.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans">
        <JsonLd data={jsonLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieNotice />
      </body>
    </html>
  )
}
