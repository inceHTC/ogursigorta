import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import { CookieNotice } from "@/components/layout/cookie-notice"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { JsonLd } from "@/components/ui/json-ld"
import { products } from "@/content/products"
import { contact, site } from "@/content/site"
import "./globals.css"

/** Tek aile: Poppins (başlıklar 600-800, gövde 400, üst etiketler 200) */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["200", "400", "500", "600", "700", "800"],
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
    <html lang="tr" className={`${poppins.variable} antialiased`}>
      <body className="flex min-h-screen flex-col supports-[height:100dvh]:min-h-dvh font-sans">
        <JsonLd data={jsonLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieNotice />
        <SmoothScroll />
      </body>
    </html>
  )
}
