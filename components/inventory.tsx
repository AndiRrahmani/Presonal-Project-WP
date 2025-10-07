"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Fuel, Gauge, Calendar } from "lucide-react"

const allCars = [
  {
    id: 1,
    name: "2024 Audi A6",
    price: "$62,900",
    image: "/audi-a6-sedan-black.jpg",
    year: "2024",
    mileage: "3,200 mi",
    fuel: "Gasoline",
    type: "Sedan",
  },
  {
    id: 2,
    name: "2023 Porsche Cayenne",
    price: "$79,500",
    image: "/porsche-cayenne-suv-white.jpg",
    year: "2023",
    mileage: "12,400 mi",
    fuel: "Hybrid",
    type: "SUV",
  },
  {
    id: 3,
    name: "2024 Ford Mustang",
    price: "$45,900",
    image: "/ford-mustang-sports-car-red.jpg",
    year: "2024",
    mileage: "500 mi",
    fuel: "Gasoline",
    type: "Sports",
  },
  {
    id: 4,
    name: "2023 Lexus RX 350",
    price: "$52,800",
    image: "/lexus-rx-suv-silver.jpg",
    year: "2023",
    mileage: "15,200 mi",
    fuel: "Hybrid",
    type: "SUV",
  },
  {
    id: 5,
    name: "2024 Honda Accord",
    price: "$32,500",
    image: "/honda-accord-sedan-blue.jpg",
    year: "2024",
    mileage: "1,800 mi",
    fuel: "Gasoline",
    type: "Sedan",
  },
  {
    id: 6,
    name: "2023 Chevrolet Corvette",
    price: "$68,900",
    image: "/chevrolet-corvette-sports-car-yellow.jpg",
    year: "2023",
    mileage: "6,500 mi",
    fuel: "Gasoline",
    type: "Sports",
  },
]

const categories = ["All", "Sedan", "SUV", "Sports", "Electric"]

export function Inventory() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredCars = selectedCategory === "All" ? allCars : allCars.filter((car) => car.type === selectedCategory)

  return (
    <section id="inventory" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Browse Our Inventory</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Explore our wide selection of quality vehicles
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-primary" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={car.image || "/placeholder.svg"} alt={car.name} className="w-full h-56 object-cover" />
                <Badge className="absolute top-4 right-4 bg-card text-card-foreground">{car.type}</Badge>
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

                <div className="flex gap-2">
                  <Button className="flex-1 bg-transparent" variant="outline">
                    View Details
                  </Button>
                  <Button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground">Test Drive</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
