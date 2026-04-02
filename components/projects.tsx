"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ExternalLink, Github, Folder, ArrowLeft } from "lucide-react"

interface ProjectsProps {
  onBack: () => void;
}

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website built with Next.js and Tailwind CSS. Features dark/light mode, smooth animations, and optimized performance.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/ukyekii",
    live: "#",
    image: "/images/projects/portfolio.jpg",
    featured: true,
  },
  {
    title: "EasyRide Capstone",
    description:
      "A multi-role ride-sharing application featuring passenger, rider, and admin interfaces. Built to streamline local transportation logistics.",
    technologies: ["Next.js", "Laravel", "Tailwind CSS", "Figma"],
    github: "#",
    live: "#",
    image: "/images/projects/task-management.jpg",
    featured: true,
  },
  {
    title: "School Enrollment System",
    description:
      "A UX-focused appointment system for school enrollments, featuring student booking flows and administrative document submission stages.",
    technologies: ["React", "Figma", "Node.js", "PostgreSQL"],
    github: "#",
    live: "#",
    image: "/images/projects/ecommerce.jpg",
    featured: true,
  },
]

const otherProjects = [
  {
    title: "Weather App",
    description: "Real-time weather application with location-based forecasts and visualizations.",
    technologies: ["React", "API", "CSS"],
    github: "#",
    image: "/images/projects/weather-app.jpg",
  },
  {
    title: "Blog Platform",
    description: "A simple blog platform with markdown support and SEO optimization.",
    technologies: ["Next.js", "MDX", "Tailwind"],
    github: "#",
    image: "/images/projects/blog-platform.jpg",
  },
  {
    title: "UI Mockups",
    description: "A collection of professional dashboard designs and login interface prototypes.",
    technologies: ["Figma", "UI/UX", "Prototyping"],
    github: "#",
    image: "/images/projects/calculator.jpg",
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

export function Projects({ onBack }: ProjectsProps) {
  const headerRef = useInView(0.2)
  
  return (
    <section id="projects" className="py-24 px-6 bg-background min-h-screen relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Back Button */}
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
              My Work
            </h2>
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-2xl">
            Selected Projects
          </h3>
          
          <p className="text-muted-foreground mb-12 max-w-2xl leading-relaxed">
            A showcase of my recent work in web development and UI/UX design, featuring full-stack applications and professional prototypes.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="space-y-32 mb-32">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        {/* Other Projects Section */}
        <div className="pt-20 border-t border-border">
          <h4 className="text-2xl font-bold text-foreground mb-12 text-center">
            Other Noteworthy Projects
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <OtherProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, isInView } = useInView(0.15)
  const isEven = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`group grid lg:grid-cols-12 gap-8 items-center transition-all duration-1000 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      }`}
    >
      {/* Project Image Column */}
      <div className={`relative lg:col-span-7 ${!isEven ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border shadow-2xl group-hover:shadow-primary/5 transition-all duration-500 bg-secondary">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
        </div>
      </div>

      {/* Project Info Column */}
      <div className={`lg:col-span-5 z-20 ${!isEven ? "lg:order-1 lg:text-left" : ""}`}>
        <div className="flex items-center gap-3 mb-3">
          <Folder className="w-5 h-5 text-primary" />
          <span className="text-xs font-bold text-primary uppercase tracking-tighter">Featured</span>
        </div>
        
        <h4 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
          {project.title}
        </h4>
        
        <div className="p-6 bg-card border border-border rounded-xl shadow-xl mb-6 relative group-hover:border-primary/20 transition-all">
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
            {project.description}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-3 py-1 text-[10px] font-mono font-bold text-primary bg-primary/10 rounded-md border border-primary/10">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-5">
          <a href={project.github} className="text-muted-foreground hover:text-primary transition-all hover:-translate-y-1">
            <Github className="w-6 h-6" />
          </a>
          <a href={project.live} className="text-muted-foreground hover:text-primary transition-all hover:-translate-y-1">
            <ExternalLink className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  )
}

function OtherProjectCard({ project, index }: { project: typeof otherProjects[0]; index: number }) {
  const { ref, isInView } = useInView(0.1)

  return (
    <div
      ref={ref}
      className={`group bg-card/40 backdrop-blur-sm rounded-2xl border border-border hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="p-8">
        <div className="flex justify-between items-start mb-6">
          <Folder className="w-10 h-10 text-primary" />
          <div className="flex gap-3">
            <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <ExternalLink className="w-5 h-5 text-muted-foreground/30" />
          </div>
        </div>
        <h5 className="text-xl font-bold text-foreground mb-3">{project.title}</h5>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 opacity-60">
          {project.technologies.map((tech) => (
            <span key={tech} className="text-[10px] font-mono font-semibold">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}