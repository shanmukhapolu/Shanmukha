"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Instagram, Copy, Check, Send, MessageCircle, Globe, Sparkles } from "lucide-react"
/* ─── data ──────────────────────────────────────────────────────────────── */
const contactMethods = [
  { icon: Mail, title: "Email", value: "shanmukha.polu@gmail.com", description: "Fastest response, probably", color: "indigo" },
  { icon: Globe, title: "Location", value: "Carmel, Indiana", description: "GMT-5, open to remote", color: "teal" },
  { icon: MessageCircle, title: "Response Time", value: "24–48 hrs", description: "Unless it's finals week", color: "violet" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/shanmukhapolu", label: "GitHub", color: "indigo" },
  { icon: Linkedin, href: "https://linkedin.com/in/shanmukhapolu", label: "LinkedIn", color: "blue" },
  { icon: Instagram, href: "https://instagram.com/shanmukha_polu", label: "Instagram", color: "rose" },
  { icon: Mail, href: "mailto:shanmukha.polu@gmail.com", label: "Email", color: "teal" },
]

const colorMap: Record<string, { bg: string; border: string; icon: string }> = {
  indigo: { bg: "bg-indigo-50", border: "border-indigo-100", icon: "text-indigo-500" },
  teal: { bg: "bg-teal-50", border: "border-teal-100", icon: "text-teal-500" },
  violet: { bg: "bg-violet-50", border: "border-violet-100", icon: "text-violet-500" },
  blue: { bg: "bg-blue-50", border: "border-blue-100", icon: "text-blue-500" },
  rose: { bg: "bg-rose-50", border: "border-rose-100", icon: "text-rose-500" },
}

/* ─── form field ────────────────────────────────────────────────────────── */
function Field({
  label, id, type = "text", value, onChange, placeholder, required = false,
}: {
  label: string; id: string; type?: string; value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  placeholder?: string; required?: boolean
}) {
  const sharedClass =
    "w-full px-4 py-3 rounded-xl glass-subtle border border-border/60 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-200"
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground/80">{label}</label>
      {type === "textarea" ? (
        <textarea
          id={id} name={id} value={value} onChange={onChange}
          placeholder={placeholder} rows={5} required={required}
          className={`${sharedClass} resize-none`}
        />
      ) : (
        <input
          id={id} name={id} type={type} value={value} onChange={onChange}
          placeholder={placeholder} required={required}
          className={sharedClass}
        />
      )}
    </div>
  )
}

/* ─── page ──────────────────────────────────────────────────────────────── */
export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1500))
    setFormData({ name: "", email: "", subject: "", message: "" })
    setIsSubmitting(false)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText("shanmukha.polu@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50/30 via-background to-indigo-50/30">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
        <div className="absolute top-16 right-12 w-80 h-80 rounded-full bg-cyan-200/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-32 left-8 w-64 h-64 rounded-full bg-indigo-200/15 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-sm font-semibold mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Let&apos;s Connect
            </span>
            <h1 className="text-5xl font-bold text-foreground mb-4 tracking-tight">Get In Touch</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Have a question, a project idea, or just want to say hi? My inbox is open —
              and I actually read my emails (revolutionary, I know).
            </p>
          </motion.div>

          {/* Contact method cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            {contactMethods.map((m, i) => {
              const c = colorMap[m.color]
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  onClick={m.title === "Email" ? copyEmail : undefined}
                  className={m.title === "Email" ? "cursor-pointer" : ""}
                >
                  <div className={`glass-card rounded-2xl p-6 border ${c.border} hover:shadow-card-hover transition-all duration-300 text-center`}>
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-xl ${c.bg} flex items-center justify-center`}>
                      <m.icon className={`h-5 w-5 ${c.icon}`} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{m.title}</h3>
                    <p className={`text-sm font-semibold ${c.icon} mb-1`}>{m.value}</p>
                    <p className="text-xs text-muted-foreground">{m.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Form + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="glass-card rounded-3xl border border-border/50 p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                    <Send className="h-5 w-5 text-indigo-500" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Send Me a Message</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field label="Name" id="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
                    <Field label="Email" id="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@email.com" required />
                  </div>
                  <Field label="Subject" id="subject" value={formData.subject} onChange={handleChange} placeholder="What&apos;s this about?" required />
                  <Field label="Message" id="message" type="textarea" value={formData.message} onChange={handleChange} placeholder="Tell me what&apos;s on your mind..." required />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary justify-center py-3.5 text-sm disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message
                        <Send className="h-4 w-4" />
                      </span>
                    )}
                  </button>

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium"
                    >
                      <Check className="h-4 w-4 flex-shrink-0" />
                      Message sent! I&apos;ll get back to you soon.
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Email copy */}
              <div className="glass-card rounded-2xl border border-border/50 p-6">
                <h3 className="font-bold text-foreground mb-4">Quick Contact</h3>
                <button
                  onClick={copyEmail}
                  className="w-full flex items-center gap-3 p-4 rounded-xl glass-subtle border border-border/60
                             hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-4 w-4 text-indigo-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground truncate">shanmukha.polu@gmail.com</p>
                  </div>
                  <motion.div animate={{ rotate: copied ? 360 : 0 }} transition={{ duration: 0.3 }}>
                    {copied
                      ? <Check className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                      : <Copy className="h-4 w-4 text-muted-foreground group-hover:text-primary flex-shrink-0 transition-colors" />
                    }
                  </motion.div>
                </button>
              </div>

              {/* Social links */}
              <div className="glass-card rounded-2xl border border-border/50 p-6">
                <h3 className="font-bold text-foreground mb-4">Find Me Online</h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((s, i) => {
                    const c = colorMap[s.color]
                    return (
                      <motion.a
                        key={i}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${c.border}
                                   bg-white/60 hover:${c.bg} hover:shadow-card transition-all duration-200 group`}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <div className={`w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center`}>
                          <s.icon className={`h-4.5 w-4.5 ${c.icon}`} />
                        </div>
                        <span className="text-xs font-semibold text-foreground/70 group-hover:text-foreground transition-colors">{s.label}</span>
                      </motion.a>
                    )
                  })}
                </div>
              </div>

              {/* CTA card */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-6 text-white">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-8 translate-x-8 pointer-events-none" />
                <div className="relative">
                  <MessageCircle className="h-8 w-8 mb-3 text-white/80" />
                  <h3 className="font-bold text-lg mb-2">Let&apos;s Build Something!</h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Whether it&apos;s a cool project, a collaboration, or just a chat about tech — I&apos;m always up for it.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Usually replies within 24 hours
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
