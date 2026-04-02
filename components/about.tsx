"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Palette, Rocket, Users, ArrowLeft } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code following best practices",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating beautiful, intuitive user interfaces",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Building fast, optimized web applications",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively in team environments",
  },
]

// Stable useInView hook
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold }
    )

    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef)
    }
  }, [threshold])

  return { ref, isInView }
}

interface AboutProps {
  onBack: () => void;
}

export function About({ onBack }: AboutProps) {
  const headerRef = useInView(0.2)
  const contentRef = useInView(0.1)
  const cardsRef = useInView(0.1)

  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Button */}
        <button 
          onClick={onBack} 
          className="group flex items-center gap-2 mb-12 text-muted-foreground hover:text-primary transition-all duration-300 font-medium"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" /> 
          Back to Portfolio
        </button>

        <div 
          ref={headerRef.ref}
          className={`transition-all duration-700 ${
            headerRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-px bg-primary" />
            <h2 className="text-sm font-semibold text-primary uppercase tracking-widest">
              About Me
            </h2>
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 max-w-2xl">
            Creating digital experiences with purpose and precision.
          </h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div 
            ref={contentRef.ref}
            className={`space-y-6 text-muted-foreground text-lg leading-relaxed transition-all duration-700 delay-100 ${
              contentRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p>
              I&apos;m a developer focused on crafting accessible, high-performance user 
              interfaces. My work balances design aesthetics with robust engineering to 
              create seamless digital products.
            </p>
            <p>
              Currently, I&apos;m expanding my expertise in full-stack development, 
              focusing on clean code and user-centric solutions.
            </p>
            <p>
              Based in <span className="text-primary font-medium text-nowrap">San Miguel, Cordova, Cebu</span>, 
              I value collaboration and am always ready for new technical challenges.
            </p>
          </div>

          <div 
            ref={cardsRef.ref}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl hover:border-primary/50 hover:-translate-y-1 transition-all duration-500 group ${
                  cardsRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-foreground font-semibold mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-snug">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}