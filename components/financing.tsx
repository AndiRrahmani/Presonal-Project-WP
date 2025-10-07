import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const benefits = [
  "Flexible payment plans tailored to your budget",
  "Competitive interest rates starting at 2.9% APR",
  "Quick approval process in under 24 hours",
  "Trade-in options to reduce your down payment",
  "No prepayment penalties",
  "Expert financing advisors to guide you",
]

export function Financing() {
  return (
    <section id="financing" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Flexible Financing Options</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We work with multiple lenders to find you the best financing solution. Whether you have excellent credit
              or are rebuilding, we can help you drive away in your dream car.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get Pre-Approved Now
            </Button>
          </div>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Calculate Your Payment</h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Vehicle Price</label>
                  <input
                    type="text"
                    placeholder="$50,000"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Down Payment</label>
                  <input
                    type="text"
                    placeholder="$10,000"
                    className="w-full px-4 py-3 rounded-lg bg-primary-foreground text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Loan Term (months)</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-primary-foreground text-primary">
                    <option>36 months</option>
                    <option>48 months</option>
                    <option>60 months</option>
                    <option>72 months</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-primary-foreground/20">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">Estimated Monthly Payment</span>
                  </div>
                  <div className="text-4xl font-bold">$689/mo</div>
                  <p className="text-sm text-primary-foreground/80 mt-2">Based on 2.9% APR for 60 months</p>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
                  Apply for Financing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
