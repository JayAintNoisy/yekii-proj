"use client"

import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { BlogList } from "@/components/blog-list"
import { Footer } from "@/components/footer"

export default function BlogPage() {
  const router = useRouter()

  const handleNavigate = (id: string) => {
    router.push(`/?view=${id}`)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation onNavigate={handleNavigate} />
      <div className="pt-20">
        {/* Fix: Pass onBack function here */}
        <BlogList onBack={() => handleNavigate("home")} />
      </div>
      <Footer />
    </main>
  )
}