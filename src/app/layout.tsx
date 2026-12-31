import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import { CookieNotice } from "@/components/layout/cookie-notice"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { contact, site } from "@/content/site"
import "./globals.css"

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
})

const title = "Ogür Sigorta | Kasko, DASK, Sağlık ve İş Yeri Sigortası"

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
  robots: { index: true, follow: true },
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
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: contact.phone.e164,
      contactType: "customer service",
      availableLanguage: "Turkish",
    },
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${geist.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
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
