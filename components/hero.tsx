"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Github, Linkedin, Mail, MapPin, Download, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20 pb-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/5 to-transparent rounded-full" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Welcome to my portfolio</span>
          </div>
          
          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance leading-tight">
            Hi, I&apos;m{" "}
            <span className="text-primary relative">
              Jaymar Yecyec
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M1 5.5C47.6667 2.16667 141 -1.5 199 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary/50"/>
              </svg>
            </span>
          </h1>
          
          {/* Role */}
          <p className="text-xl sm:text-2xl text-muted-foreground font-medium mb-4">
            Web Developer & Designer
          </p>

          {/* Location */}
          <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm">San Miguel, Cordova, Cebu, Philippines</span>
          </div>
          
          {/* Description */}
          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
            I build accessible, pixel-perfect digital experiences for the web. 
            Passionate about creating clean, efficient code and beautiful user interfaces 
            that deliver exceptional user experiences.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5"
            >
              Get In Touch
            </Link>
            <Link
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3.5 border border-border text-foreground rounded-xl font-medium hover:bg-secondary hover:border-primary/50 transition-all duration-300"
            >
              View Projects
            </Link>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-border text-foreground rounded-xl font-medium hover:bg-secondary hover:border-primary/50 transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 justify-center lg:justify-start">
            <span className="text-sm text-muted-foreground font-medium">Connect with me</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:jaymar.yecyec@email.com"
                className="w-11 h-11 rounded-xl bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Profile Image Section */}
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative">
            {/* Available for work badge - top left */}
            <div className="absolute -top-2 -left-2 z-10 px-4 py-2 bg-card border border-border rounded-full shadow-lg">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="text-xs font-semibold text-foreground">Available for work</span>
              </div>
            </div>

            {/* Outer decorative ring */}
            <div className="absolute -inset-6 rounded-full border border-primary/10" />
            
            {/* Spinning dashed ring */}
            <div className="absolute -inset-4 rounded-full border-2 border-dashed border-primary/20 animate-spin" style={{ animationDuration: '25s' }} />
            
            {/* Gradient glow */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-primary/20 via-transparent to-primary/20 blur-lg" />
            
            {/* Profile image container */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl shadow-primary/20">
              <div className="absolute inset-0 rounded-full border-4 border-primary/30" />
              <Image
                src="/images/profile.png"
                alt="Jaymar Yecyec - Professional Portrait"
                fill
                className="object-cover object-top scale-105"
                priority
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
        <a 
          href="#about" 
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          aria-label="Scroll to about section"
        >
          <span className="text-xs font-medium">Scroll down</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-current rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  )
}
