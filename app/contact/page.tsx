"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Github, Linkedin, Mail, Instagram, Copy, Check, Send, MessageCircle, Zap, Sparkles, Globe } from "lucide-react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

export default function ContactPage() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  const emailRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Show success toast
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    })

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
    setIsSubmitting(false)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText("shanmukha.polu@gmail.com")
    setCopied(true)

    toast({
      title: "Email copied!",
      description: "Email address copied to clipboard.",
    })

    setTimeout(() => setCopied(false), 2000)
  }

  const socialLinks = [
    {
      icon: <Github className="h-6 w-6" />,
      href: "https://github.com/shanmukhapolu",
      label: "GitHub",
      color: "hover:text-gray-300",
      gradient: "from-gray-600 to-gray-800",
      bgColor: "bg-gray-900/20",
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      href: "https://linkedin.com/in/yourusername",
      label: "LinkedIn",
      color: "hover:text-blue-400",
      gradient: "from-blue-600 to-blue-800",
      bgColor: "bg-blue-900/20",
    },
    {
      icon: <Instagram className="h-6 w-6" />,
      href: "https://instagram.com/shanmukha_polu",
      label: "Instagram",
      color: "hover:text-pink-400",
      gradient: "from-pink-600 to-purple-600",
      bgColor: "bg-pink-900/20",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      href: "mailto:shanmukha.polu@gmail.com",
      label: "Email",
      color: "hover:text-cyan-400",
      gradient: "from-cyan-600 to-blue-600",
      bgColor: "bg-cyan-900/20",
    },
  ]

  const contactMethods = [
    {
      icon: <Mail className="h-8 w-8" />,
      title: "Email",
      value: "shanmukha.polu@gmail.com",
      description: "Best way to reach me",
      color: "from-blue-500 to-cyan-500",
      action: copyEmail,
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Location",
      value: "Carmel, Indiana",
      description: "Available for local meetups",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Response Time",
      value: "24-48 hours",
      description: "I'll get back to you soon",
      color: "from-purple-500 to-pink-500",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-cyan-900/20 to-blue-900/20 min-h-screen">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl"></div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-40 left-10 w-4 h-4 bg-cyan-400 rounded-full opacity-60"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-60 right-32 w-6 h-6 bg-blue-400 rounded-full opacity-40"
          animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
        />

        <div className="container mx-auto max-w-7xl px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <Badge className="mb-4 px-6 py-3 text-sm bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0 rounded-full shadow-lg">
              <Sparkles className="h-4 w-4 mr-2" />
              Let's Connect
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Have a question, want to collaborate, or just say hi? I'd love to hear from you!
            </p>
          </motion.div>

          {/* Contact Methods */}
          <motion.section className="mb-16" variants={container} initial="hidden" animate="show">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group cursor-pointer"
                  onClick={method.action}
                >
                  <div className="glass p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div
                      className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${method.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      {method.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {method.title}
                    </h3>
                    <p
                      className={`text-lg font-medium bg-gradient-to-r ${method.color} bg-clip-text text-transparent mb-2`}
                    >
                      {method.value}
                    </p>
                    <p className="text-slate-400 text-sm">{method.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl blur-xl"></div>
              <Card className="overflow-hidden relative z-10 glass border-slate-700/50">
                <CardContent className="p-8">
                  <div className="flex items-center mb-8">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 mr-4">
                      <Send className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold font-heading text-white">Send Me a Message</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="glass border-slate-600/50 focus:border-cyan-500/50 text-white placeholder-slate-400 bg-slate-800/30 h-12"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className="glass border-slate-600/50 focus:border-cyan-500/50 text-white placeholder-slate-400 bg-slate-800/30 h-12"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className="glass border-slate-600/50 focus:border-cyan-500/50 text-white placeholder-slate-400 bg-slate-800/30 h-12"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Your message here..."
                        rows={6}
                        className="glass border-slate-600/50 focus:border-cyan-500/50 text-white placeholder-slate-400 bg-slate-800/30 resize-none"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full group bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <motion.div
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-3"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center">
                          Send Message
                          <Send className="ml-3 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info & Social */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Quick Contact */}
              <Card className="glass border-slate-700/50 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 mr-4">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">Quick Contact</h3>
                  </div>

                  <div className="space-y-4">
                    <motion.div
                      className="flex items-center p-4 rounded-xl glass border border-slate-600/30 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group"
                      onClick={copyEmail}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 mr-4">
                        <Mail className="h-5 w-5 text-cyan-400" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm text-slate-400">Email</p>
                        <p className="text-white font-medium">shanmukha.polu@gmail.com</p>
                      </div>
                      <motion.div animate={{ rotate: copied ? 360 : 0 }} transition={{ duration: 0.3 }}>
                        {copied ? (
                          <Check className="h-5 w-5 text-green-400" />
                        ) : (
                          <Copy className="h-5 w-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                        )}
                      </motion.div>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              <Card className="glass border-slate-700/50 overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6 text-white">Connect With Me</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-6 rounded-xl glass border border-slate-600/30 hover:border-cyan-500/50 transition-all duration-300 group text-center ${social.bgColor}`}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div
                          className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${social.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        >
                          {social.icon}
                        </div>
                        <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                          {social.label}
                        </p>
                      </motion.a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Call to Action */}
              <motion.div
                className="relative overflow-hidden rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/80 to-blue-500/80"></div>
                <div className="relative p-8 text-center">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/20 flex items-center justify-center"
                  >
                    <MessageCircle className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">Let's Build Something Amazing!</h3>
                  <p className="text-white/90 mb-6 leading-relaxed">
                    Whether you have a project idea, want to collaborate, or just want to chat about technology, I'm
                    always excited to connect with fellow creators and innovators.
                  </p>
                  <div className="flex items-center justify-center text-white/80 text-sm">
                    <div className="w-2 h-2 bg-white/60 rounded-full mr-2 animate-pulse"></div>
                    Usually responds within 24 hours
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
