"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight, ArrowLeft } from "lucide-react"

interface BlogListProps {
  onBack: () => void;
}

const blogPosts = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16: A Complete Guide",
    excerpt: "Learn how to build modern web applications with Next.js 16. Setup to deployment.",
    date: "March 28, 2026",
    readTime: "8 min read",
    category: "Tutorial",
    image: "/images/blog/nextjs-guide.jpg",
    featured: true,
  },
  {
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices for Clean Code",
    excerpt: "Discover the best practices for writing maintainable and scalable Tailwind CSS code.",
    date: "March 20, 2026",
    readTime: "6 min read",
    category: "CSS",
    image: "/images/blog/tailwind-tips.jpg",
    featured: true,
  },
]

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsInView(true)
    }, { threshold })
    if (currentRef) observer.observe(currentRef)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, isInView }
}

export function BlogList({ onBack }: BlogListProps) {
  const headerRef = useInView(0.2)

  return (
    <section className="min-h-screen pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <button 
        onClick={onBack} 
        className="group flex items-center gap-2 mb-12 text-muted-foreground hover:text-primary transition-all duration-300 font-medium"
      >
        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" /> 
        Back to Portfolio
      </button>

      <div ref={headerRef.ref} className={`text-center mb-16 transition-all duration-700 ${headerRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h1 className="text-4xl font-bold mb-4">Thoughts & Tutorials</h1>
        <p className="text-muted-foreground">Insights into web development and design.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {blogPosts.map((post, index) => (
          <div key={post.slug} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{post.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="text-primary font-bold inline-flex items-center gap-2">
                Read Article <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}