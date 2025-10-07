import { Shield, DollarSign, Wrench, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Certified Quality",
    description: "Every vehicle undergoes rigorous 150-point inspection for your peace of mind",
  },
  {
    icon: DollarSign,
    title: "Best Prices",
    description: "Competitive pricing with transparent fees and no hidden charges",
  },
  {
    icon: Wrench,
    title: "Free Maintenance",
    description: "Complimentary maintenance for the first year with every purchase",
  },
  {
    icon: Award,
    title: "Warranty Included",
    description: "Comprehensive warranty coverage on all certified pre-owned vehicles",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose AutoElite</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're committed to providing exceptional service and quality vehicles
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
