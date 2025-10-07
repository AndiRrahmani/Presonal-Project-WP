import { Button } from "@/components/ui/button"
import { ArrowRight, Search } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />

      <div className="container mx-auto px-4 py-24 md:py-32 relative">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-4 py-2 bg-accent/20 rounded-full text-sm font-medium">
            🚗 Over 500+ Premium Vehicles Available
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            Find Your Dream Car Today
          </h1>

          <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Discover the perfect vehicle from our extensive collection of new and certified pre-owned cars. Competitive
            pricing, flexible financing, and exceptional service guaranteed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-base">
              Browse Inventory
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base"
            >
              <Search className="mr-2 h-5 w-5" />
              Search Vehicles
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-1">500+</div>
              <div className="text-sm text-primary-foreground/80">Vehicles in Stock</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-1">15+</div>
              <div className="text-sm text-primary-foreground/80">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-1">98%</div>
              <div className="text-sm text-primary-foreground/80">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-10 hidden lg:block">
        <img src="/luxury-sports-car-silhouette.jpg" alt="" className="w-full h-full object-contain" />
      </div>
    </section>
  )
}
