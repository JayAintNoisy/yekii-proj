"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { name: "Home", section: "home" },
  { name: "About", section: "about" },
  { name: "Skills", section: "skills" },
  { name: "Projects", section: "projects" },
  { name: "Blog", section: "blog" },
  { name: "Contact", section: "contact" },
]

export function Navigation({ onNavigate }: { onNavigate: (view: string) => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLinkClick = (section: string) => {
    setIsOpen(false)

    // 1. Trigger the view change in page.tsx
    onNavigate(section)

    // 2. Handle scrolling
    if (section === "about" || section === "blog" || section === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      // Small delay for skills/projects/contact to ensure 'home' view is mounted
      setTimeout(() => {
        const element = document.getElementById(section)
        if (element) {
          const offset = 80 
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
          const offsetPosition = elementPosition - offset

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          })
        }
      }, 100)
    }
  }

  return (
    <header className={`fixed top-0 w-full z-50 transition-all ${scrolled ? "bg-background/80 backdrop-blur-md border-b" : "bg-transparent"}`}>
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <button onClick={() => handleLinkClick("home")} className="text-2xl font-bold hover:opacity-80 transition-opacity">
          Portfolio<span className="text-primary">.</span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleLinkClick(link.section)}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </button>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.section)}
                className="text-left text-lg font-medium hover:text-primary"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}