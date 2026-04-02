"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, MapPin, Phone, Send, ArrowLeft } from "lucide-react"

// Stable Generic hook for multiple element types
function useInView<T extends HTMLElement>(threshold = 0.1) {
  const ref = useRef<T>(null)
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
      observer.disconnect()
    }
  }, [threshold])

  return { ref, isInView }
}

interface ContactProps {
  onBack: () => void;
}

export function Contact({ onBack }: ContactProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  
  // Ref types defined specifically to clear TypeScript errors
  const headerRef = useInView<HTMLDivElement>(0.2)
  const infoRef = useInView<HTMLDivElement>(0.1)
  const formRef = useInView<HTMLFormElement>(0.1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Add your form submission logic here (e.g., Formspree or EmailJS)
    console.log("Form submitted:", formState)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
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
              Get In Touch
            </h2>
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 max-w-2xl">
            Let&apos;s build something great together
          </h3>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl leading-relaxed">
            Have a project in mind or just want to chat? I&apos;m always open to discussing 
            new opportunities and interesting collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information Column */}
          <div 
            ref={infoRef.ref}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              <div className={`flex items-start gap-4 group transition-all duration-500 ${
                infoRef.isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`} style={{ transitionDelay: "100ms" }}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-foreground font-medium">San Miguel, Cordova, Cebu</p>
                </div>
              </div>
              
              <a href="tel:09273647854" className={`flex items-start gap-4 group transition-all duration-500 ${
                infoRef.isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`} style={{ transitionDelay: "200ms" }}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors">09273647854</p>
                </div>
              </a>
              
              <a href="mailto:jaymar.yecyec@email.com" className={`flex items-start gap-4 group transition-all duration-500 ${
                infoRef.isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`} style={{ transitionDelay: "300ms" }}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors italic">jaymar.yecyec@email.com</p>
                </div>
              </a>
            </div>

            {/* Availability Badge */}
            <div className={`p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl transition-all duration-500 hover:border-primary/30 ${
              infoRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`} style={{ transitionDelay: "400ms" }}>
              <div className="flex items-center gap-3 mb-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="text-foreground font-semibold">Available for Projects</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Open to freelance work, full-stack opportunities, or discussing your next big idea.
              </p>
            </div>
          </div>

          {/* Contact Form Column */}
          <form 
            ref={formRef.ref}
            onSubmit={handleSubmit} 
            className={`lg:col-span-3 space-y-6 transition-all duration-700 ${
              formRef.isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground ml-1">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground ml-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground ml-1">Message</label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all resize-none"
                placeholder="Tell me about your project..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-lg shadow-primary/20 group"
            >
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}