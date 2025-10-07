import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Fuel, Gauge, Calendar } from "lucide-react"

const featuredCars = [
  {
    id: 1,
    name: "2024 Tesla Model S",
    price: "$89,990",
    image: "/tesla-model-s-luxury-electric-sedan.jpg",
    year: "2024",
    mileage: "1,200 mi",
    fuel: "Electric",
    badge: "New Arrival",
  },
  {
    id: 2,
    name: "2023 BMW M4",
    price: "$74,500",
    image: "/bmw-m4-sports-coupe-blue.jpg",
    year: "2023",
    mileage: "8,500 mi",
    fuel: "Gasoline",
    badge: "Hot Deal",
  },
  {
    id: 3,
    name: "2024 Mercedes-Benz GLE",
    price: "$68,900",
    image: "/mercedes-benz-gle-suv-silver.jpg",
    year: "2024",
    mileage: "2,100 mi",
    fuel: "Hybrid",
    badge: "Featured",
  },
]

export function FeaturedVehicles() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Vehicles</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Handpicked premium vehicles with exceptional value and quality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCars.map((car) => (
            <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={car.image || "/placeholder.svg"} alt={car.name} className="w-full h-56 object-cover" />
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">{car.badge}</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{car.name}</h3>
                <div className="text-2xl font-bold text-accent mb-4">{car.price}</div>

                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {car.year}
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="h-4 w-4" />
                    {car.mileage}
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="h-4 w-4" />
                    {car.fuel}
                  </div>
                </div>

                <Button className="w-full bg-transparent" variant="outline">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View All Inventory
          </Button>
        </div>
      </div>
    </section>
  )
}
