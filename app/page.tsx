"use client"

import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { About } from "@/components/about" 
import { BlogList } from "@/components/blog-list"

function MainContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentView = searchParams.get("view") || "home"

  const handleNavigate = (id: string) => {
    router.push(`/?view=${id}`, { scroll: true })
  }

  return (
    <main className="relative min-h-screen flex flex-col bg-background text-foreground">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <Navigation onNavigate={handleNavigate} />

      <div className="flex-grow relative z-10 pt-20">
        <div className="animate-in fade-in duration-700">
          {currentView === "home" && <Hero />}
          
          {currentView === "about" && (
            <div className="animate-in slide-in-from-bottom-4">
              <About onBack={() => handleNavigate("home")} />
            </div>
          )}

          {currentView === "skills" && (
            <div className="px-6 max-w-6xl mx-auto py-20">
              <Skills onBack={() => handleNavigate("home")} />
            </div>
          )}

          {currentView === "projects" && (
            <div className="px-6 max-w-7xl mx-auto py-20">
              <Projects onBack={() => handleNavigate("home")} />
            </div>
          )}

          {currentView === "blog" && (
            <div className="animate-in slide-in-from-bottom-4">
              <BlogList onBack={() => handleNavigate("home")} />
            </div>
          )}

          {currentView === "contact" && (
            <div className="px-6 max-w-4xl mx-auto py-20">
              <Contact onBack={() => handleNavigate("home")} />
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <MainContent />
    </Suspense>
  )
}