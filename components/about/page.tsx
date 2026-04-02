"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import AboutPage from "@/components/about" 

export default function Home() {
  const [view, setView] = useState("home")
  const [targetSection, setTargetSection] = useState<string | null>(null)

  const handleNavigate = (newView: string) => {
    if (newView === "about" || newView === "blog") {
      setView(newView)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      setTargetSection(newView === "home" ? null : newView)
      setView("home")
      if (newView === "home") window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  useEffect(() => {
    if (view === "home" && targetSection) {
      const timer = setTimeout(() => {
        const element = document.getElementById(targetSection)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
          setTargetSection(null) 
        }
      }, 150) 
      return () => clearTimeout(timer)
    }
  }, [view, targetSection])

  return (
    <main className="relative">
      <Navigation onNavigate={handleNavigate} />

      {/* --- HOME VIEW --- */}
      {view === "home" && (
        <div className="animate-in fade-in duration-700">
          <section id="home"><Hero /></section>
          <section id="skills" className="scroll-mt-24"><Skills /></section>
          <section id="projects" className="scroll-mt-24"><Projects /></section>
          <section id="contact" className="scroll-mt-24"><Contact /></section>
        </div>
      )}

      {/* --- ABOUT VIEW --- */}
      {view === "about" && (
        <div className="animate-in slide-in-from-bottom-4 duration-700">
          <AboutPage onBack={() => handleNavigate("home")} />
        </div>
      )}

      {/* --- BLOG VIEW (The Final Updated Grid) --- */}
      {view === "blog" && (
        <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto animate-in fade-in duration-700">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-px bg-primary" />
            <h2 className="text-sm font-semibold text-primary uppercase tracking-widest">My Blog</h2>
          </div>
          
          <h3 className="text-4xl font-bold mb-12 text-foreground">Latest Articles</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((post) => (
              <div key={post} className="group p-6 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all duration-300 shadow-sm">
                <div className="aspect-video w-full bg-muted rounded-xl mb-6 overflow-hidden">
                   <div className="w-full h-full flex items-center justify-center text-muted-foreground group-hover:scale-110 transition-transform duration-500 font-medium">
                     Coming Soon
                   </div>
                </div>
                <p className="text-primary text-xs font-medium mb-2">Development • April 2026</p>
                <h4 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">Building with Next.js 15</h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">Exploring the new features of the App Router and modern web development...</p>
                <button className="text-sm font-semibold flex items-center gap-2 text-foreground hover:text-primary transition-colors">Read More →</button>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button onClick={() => handleNavigate("home")} className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              Back to Portfolio
            </button>
          </div>
        </div>
      )}
    </main>
  )
}