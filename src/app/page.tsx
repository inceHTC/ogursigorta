import { Banner } from "@/components/sections/banner"
import { Hero } from "@/components/sections/hero"
import { Process } from "@/components/sections/process"
import { Products } from "@/components/sections/products"
import { WhyUs } from "@/components/sections/why-us"

/** Ana sayfa bölüm sırası */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <WhyUs />
      <Banner />
      <Process />
    </>
  )
}
