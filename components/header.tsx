"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary" />
              <span className="text-xl font-bold">AutoElite</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#inventory" className="text-sm font-medium hover:text-primary transition-colors">
              Inventory
            </a>
            <a href="#financing" className="text-sm font-medium hover:text-primary transition-colors">
              Financing
            </a>
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              About Us
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+1234567890" className="flex items-center gap-2 text-sm font-medium">
              <Phone className="h-4 w-4" />
              (123) 456-7890
            </a>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Schedule Test Drive</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a href="#inventory" className="block text-sm font-medium hover:text-primary transition-colors">
              Inventory
            </a>
            <a href="#financing" className="block text-sm font-medium hover:text-primary transition-colors">
              Financing
            </a>
            <a href="#about" className="block text-sm font-medium hover:text-primary transition-colors">
              About Us
            </a>
            <a href="#contact" className="block text-sm font-medium hover:text-primary transition-colors">
              Contact
            </a>
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Schedule Test Drive</Button>
          </div>
        )}
      </div>
    </header>
  )
}
