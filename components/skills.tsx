"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Terminal, Layout } from "lucide-react"

interface SkillsProps {
  onBack: () => void;
}

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Layout,
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 95 },
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Figma (UI/UX)", level: 75 },
    ],
  },
  {
    title: "Backend & Infrastructure",
    icon: Terminal,
    skills: [
      { name: "PHP / Laravel", level: 75 },
      { name: "Node.js", level: 70 },
      { name: "PostgreSQL / MySQL", level: 80 },
      { name: "Git / GitHub", level: 90 },
      { name: "Vercel / Deployment", level: 85 },
      { name: "RESTful APIs", level: 85 },
    ],
  },
]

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

    if (currentRef) observer.observe(currentRef)

    return () => {
      if (currentRef) observer.unobserve(currentRef)
      observer.disconnect()
    }
  }, [threshold])

  return { ref, isInView }
}

export function Skills({ onBack }: SkillsProps) {
  const headerRef = useInView(0.2)
  const skillsRef = useInView(0.1)
  const tagsRef = useInView(0.1)

  return (
    <section id="skills" className="py-24 px-6 bg-background min-h-screen relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Navigation Button */}
        <button 
          onClick={onBack} 
          className="group flex items-center gap-2 mb-12 text-muted-foreground hover:text-primary transition-all duration-300 font-medium w-fit"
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
              My Stack
            </h2>
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 max-w-2xl">
            Technical expertise and tools
          </h3>
        </div>

        <div 
          ref={skillsRef.ref}
          className="grid lg:grid-cols-2 gap-x-16 gap-y-12"
        >
          {skillCategories.map((category, catIndex) => (
            <div 
              key={category.title}
              className={`transition-all duration-1000 ${
                skillsRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${catIndex * 200}ms` }}
            >
              <h4 className="text-xl font-bold text-foreground mb-8 flex items-center gap-3">
                <category.icon className="w-5 h-5 text-primary" />
                {category.title}
              </h4>
              
              <div className="space-y-7">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-foreground/90 font-medium text-sm group-hover:text-primary transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-1000 ease-out relative"
                        style={{ 
                          width: skillsRef.isInView ? `${skill.level}%` : "0%",
                          transitionDelay: `${catIndex * 200 + skillIndex * 100 + 400}ms`
                        }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tags Section */}
        <div 
          ref={tagsRef.ref}
          className={`mt-24 pt-12 border-t border-border transition-all duration-700 ${
            tagsRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h4 className="text-sm font-bold text-primary uppercase tracking-tighter mb-8 text-center">
            Additional Proficiencies
          </h4>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              "Responsive Design", "SEO Optimization", "Version Control", 
              "Wireframing", "State Management", "API Integration", 
              "UI Testing", "Collaboration", "Clean Architecture"
            ].map((skill, index) => (
              <span
                key={skill}
                className={`px-5 py-2.5 bg-card border border-border rounded-lg text-sm font-medium hover:border-primary/50 hover:text-primary hover:-translate-y-1 transition-all duration-300 shadow-sm ${
                  tagsRef.isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: `${index * 50 + 200}ms` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}