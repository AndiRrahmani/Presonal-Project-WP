import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedVehicles } from "@/components/featured-vehicles"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Inventory } from "@/components/inventory"
import { Financing } from "@/components/financing"
import { Testimonials } from "@/components/testimonials"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturedVehicles />
        <WhyChooseUs />
        <Inventory />
        <Financing />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
