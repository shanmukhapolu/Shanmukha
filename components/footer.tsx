"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, Instagram, ExternalLink, Zap } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      href: "https://github.com/shanmukhapolu",
      label: "GitHub",
      color: "hover:text-gray-300",
      gradient: "from-gray-600 to-gray-800",
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      href: "https://linkedin.com/in/yourusername",
      label: "LinkedIn",
      color: "hover:text-blue-400",
      gradient: "from-blue-600 to-blue-800",
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      href: "https://instagram.com/shanmukha_polu",
      label: "Instagram",
      color: "hover:text-pink-400",
      gradient: "from-pink-600 to-purple-600",
    },
    {
      icon: <Mail className="h-5 w-5" />,
      href: "mailto:shanmukha.polu@gmail.com",
      label: "Email",
      color: "hover:text-cyan-400",
      gradient: "from-cyan-600 to-blue-600",
    },
  ]

  const container = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const socialItem = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  }

  return (
    <motion.footer
      className="bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20 text-white py-16 relative overflow-hidden"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={container}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-10"></div>

      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div className="md:col-span-2" variants={item}>
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <motion.div
                className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Zap className="h-5 w-5 text-white" />
              </motion.div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-heading">
                Shanmukha Polu
              </span>
            </Link>
            <p className="text-slate-300 mb-6 max-w-md leading-relaxed">
              Student developer passionate about creating impactful technology and continuously learning new skills.
            </p>
            <motion.div className="flex space-x-4" variants={container}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl glass text-slate-300 ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg group`}
                  aria-label={social.label}
                  variants={socialItem}
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                    transition: { type: "spring", stiffness: 400 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
                  />
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="text-lg font-semibold text-white mb-6 font-heading bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Projects", href: "/projects" },
                { name: "Academics", href: "/academics" },
                { name: "Activities", href: "/activities" },
                { name: "Contact", href: "/contact" },
              ].map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors duration-300 hover:underline flex items-center"
                  >
                    <span className="w-1 h-1 bg-blue-500 rounded-full mr-2"></span>
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="text-lg font-semibold mb-6 font-heading bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Latest Project
            </h3>
            <div className="glass p-6 rounded-xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group">
              <h4 className="font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">TaskFlux</h4>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                A minimalist task manager that allows users to rate tasks by importance, urgency, and enjoyment, then
                visualizes them in interactive scatterplots.
              </p>
              <a
                href="https://taskflux.vercel.app/"
                className="text-blue-400 text-sm flex items-center hover:text-blue-300 transition-colors group-hover:translate-x-1 transform duration-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
                <ExternalLink className="h-3 w-3 ml-2" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div className="border-t border-white/10 mt-12 pt-8 text-center" variants={item}>
          <p className="text-slate-400 text-sm">&copy; {currentYear} Shanmukha Polu. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
