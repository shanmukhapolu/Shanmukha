"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, Instagram, Terminal, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: <Github className="h-4 w-4" />,
      href: "https://github.com/shanmukhapolu",
      label: "GitHub",
    },
    {
      icon: <Linkedin className="h-4 w-4" />,
      href: "https://linkedin.com/in/shanmukhapolu",
      label: "LinkedIn",
    },
    {
      icon: <Instagram className="h-4 w-4" />,
      href: "https://instagram.com/shanmukha_polu",
      label: "Instagram",
    },
    {
      icon: <Mail className="h-4 w-4" />,
      href: "mailto:shanmukha.polu@gmail.com",
      label: "Email",
    },
  ]

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Academics", href: "/academics" },
    { name: "Activities", href: "/activities" },
    { name: "Contact", href: "/contact" },
  ]

  const featuredProject = {
    name: "TaskFlux",
    description: "Rate tasks by importance, urgency & vibe. Visualize them. Ship faster.",
    url: "https://taskflux.vercel.app/",
  }

  return (
    <footer className="relative mt-auto border-t border-border/60 bg-gradient-to-b from-background to-subtle/60">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group" aria-label="Home">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors duration-200">
                <Terminal className="h-4.5 w-4.5 text-primary" />
              </div>
              <span className="text-lg font-semibold text-foreground/90 tracking-tight">
                Shanmukha<span className="text-primary">.</span>
              </span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Student developer building things that are useful, occasionally beautiful, and rarely buggy. Based in Carmel, Indiana.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground
                             border border-border/60 bg-card hover:text-primary hover:border-primary/40
                             hover:bg-primary/5 transition-all duration-200"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-200 text-primary text-xs">›</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured project */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">Latest Project</h3>
            <a
              href={featuredProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block glass-card rounded-2xl p-4 border border-border/60
                         hover:border-primary/30 hover:shadow-card-hover transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {featuredProject.name}
                </h4>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{featuredProject.description}</p>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground/60">
            &copy; {currentYear} Shanmukha Polu. Built with Next.js & a lot of caffeine.
          </p>
          <p className="text-xs text-muted-foreground/50">
            No AIs were harmed in the making of this portfolio.
          </p>
        </div>
      </div>
    </footer>
  )
}
