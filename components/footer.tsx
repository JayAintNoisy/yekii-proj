"use client"

import { Github, Linkedin, Mail, Heart } from "lucide-react"

const socialLinks = [
  { name: "GitHub", href: "https://github.com", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { name: "Email", href: "mailto:jaymar.yecyec@email.com", icon: Mail },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-md py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left Side: Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground tracking-tight">
              Jaymar Yecyec<span className="text-primary">.</span>
            </h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">
              Building modern digital experiences with focus on performance and clean code.
            </p>
          </div>
          
          {/* Middle: Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-secondary/50 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                aria-label={link.name}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Right Side: Quick Nav */}
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground uppercase tracking-widest font-medium">
          <p>© {currentYear} Jaymar Yecyec. All rights reserved.</p>
          
          <p className="flex items-center gap-1.5 normal-case tracking-normal text-sm">
            Built with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" /> using Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}