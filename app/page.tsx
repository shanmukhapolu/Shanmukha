"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import ProjectCard from "@/components/project-card"
import RippleButton from "@/components/ripple-button"
import AnimatedBackground from "@/components/animated-background"
import StatsSection from "@/components/stats-section"
import { ArrowRight, Github, Instagram, Mail, ExternalLink, ChevronDown, Sparkles, Code, Rocket } from "lucide-react"
import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const featuredRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (featuredRef.current) {
      observer.observe(featuredRef.current)
    }

    return () => {
      if (featuredRef.current) {
        observer.unobserve(featuredRef.current)
      }
    }
  }, [])

  const scrollToProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToNextSection = () => {
    const nextSection = document.querySelector("#stats-section")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const projectsData = [
    {
      title: "TaskFlux",
      description:
        "A minimalist task manager with interactive scatterplot visualizations for optimizing workflow patterns.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/taskflux",
      liveUrl: "https://taskflux.vercel.app/",
      category: "utility",
      accentColor: "from-purple-500 to-pink-500",
    },
    {
      title: "AP Euro MCQer",
      description: "A comprehensive platform with 500+ AP® European History practice questions and detailed analytics.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/AP-Euro-MCQer",
      liveUrl: "https://apeuromcqer.vercel.app/",
      category: "education",
      accentColor: "from-emerald-500 to-teal-500",
    },
    {
      title: "CraftQR",
      description: "A free, instant QR code generator with customizable designs and no signup requirements.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/CraftQR",
      liveUrl: "https://craft-qr.vercel.app",
      category: "utility",
      accentColor: "from-blue-500 to-cyan-500",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20 pt-24">
        <AnimatedBackground />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid opacity-20"></div>

        <div className="container mx-auto max-w-6xl px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 py-12">
            <motion.div
              className="flex-1 space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-6"
              >
                <Badge className="px-6 py-3 text-sm bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 hover:from-blue-600 hover:to-purple-600 rounded-full shadow-lg glow-blue">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Welcome to my portfolio
                </Badge>
              </motion.div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight font-heading">
                <span className="text-white">Hi, I'm </span>
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                  Shanmukha
                </span>
              </h1>

              <div className="text-2xl md:text-3xl text-slate-300 font-medium h-20">
                <TypeAnimation
                  sequence={[
                    "High School Student",
                    2000,
                    "Web Developer",
                    2000,
                    "Problem Solver",
                    2000,
                    "Lifelong Learner",
                    2000,
                    "Science Enthusiast",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Number.POSITIVE_INFINITY}
                  className="bg-gradient-to-r from-slate-300 to-white bg-clip-text text-transparent"
                />
              </div>

              <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
                I'm a passionate high school student who builds innovative web applications to solve real-world problems
                and make a positive impact in the community.
              </p>

              <div className="pt-6 flex flex-wrap gap-6">
                <RippleButton
                  size="lg"
                  className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform transition-all duration-300 glow-blue"
                  onClick={scrollToProjects}
                >
                  <Rocket className="mr-3 h-5 w-5" />
                  <span>Explore My Work</span>
                  <ChevronDown className="ml-3 h-5 w-5" />
                </RippleButton>

                <RippleButton
                  variant="outline"
                  size="lg"
                  className="rounded-full border-2 border-slate-600 hover:border-blue-500 px-8 py-4 text-lg font-semibold glass hover:bg-blue-500/10"
                  asChild
                >
                  <Link href="/contact" className="flex items-center">
                    <Mail className="mr-3 h-5 w-5" />
                    Get In Touch
                  </Link>
                </RippleButton>
              </div>

              {/* Enhanced Social Links */}
              <motion.div
                className="flex items-center gap-6 pt-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                {[
                  {
                    icon: Github,
                    href: "https://github.com/shanmukhapolu",
                    color: "hover:text-gray-300",
                    gradient: "from-gray-600 to-gray-800",
                  },
                  {
                    icon: Instagram,
                    href: "https://instagram.com/shanmukha_polu",
                    color: "hover:text-pink-400",
                    gradient: "from-pink-500 to-purple-500",
                  },
                  {
                    icon: Mail,
                    href: "mailto:shanmukha.polu@gmail.com",
                    color: "hover:text-blue-400",
                    gradient: "from-blue-500 to-cyan-500",
                  },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl glass text-slate-300 ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg group`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1, type: "spring", stiffness: 300 }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${social.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
                    />
                    <social.icon className="h-6 w-6 relative z-10" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="flex-1 flex justify-center md:justify-end"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 blur-2xl opacity-30"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
                <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl glass">
                  <Image
                    src="/placeholder.svg?height=400&width=400"
                    alt="Shanmukha Polu"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Floating Icons */}
                <motion.div
                  className="absolute -top-4 -right-4 p-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Code className="h-6 w-6 text-white" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                >
                  <Rocket className="h-6 w-6 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          onClick={scrollToNextSection}
        >
          <div className="p-2 rounded-full glass">
            <ChevronDown className="h-6 w-6 text-slate-400" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* About Section with Themed Colors */}
      <section className="py-24 px-4 bg-gradient-to-br from-slate-900 via-emerald-900/20 to-teal-900/20 relative">
        <div className="absolute inset-0 bg-dots opacity-10"></div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            className="text-center space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 rounded-full shadow-lg glow-emerald">
              <Code className="h-4 w-4 mr-2" />
              About Me
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-heading bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Passionate About Technology
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              I'm a student developer passionate about creating technology that makes a difference. With a focus on web
              development and educational tools, I'm constantly exploring new ways to solve problems through code and
              innovation.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link
                href="/about"
                className="inline-flex items-center text-emerald-400 font-semibold text-lg hover:text-emerald-300 transition-colors group"
              >
                Discover my journey
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects with Purple Theme */}
      <section
        id="projects"
        ref={projectsRef}
        className="py-24 px-4 bg-gradient-to-br from-slate-900 via-purple-900/20 to-pink-900/20 relative"
      >
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 rounded-full shadow-lg glow-purple">
              <Rocket className="h-4 w-4 mr-2" />
              Featured Work
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Recent Projects
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Explore my latest creations that blend creativity with functionality
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            ref={featuredRef}
            initial="hidden"
            animate={isVisible ? "show" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {projectsData.map((project, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.9 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${project.accentColor} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
                />
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  technologies={project.technologies}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                  category={project.category}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <RippleButton
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-purple-500/50 hover:border-purple-400 px-8 py-4 text-lg font-semibold group glass hover:bg-purple-500/10"
              asChild
            >
              <Link href="/projects" className="flex items-center">
                View All Projects
                <ExternalLink className="ml-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
              </Link>
            </RippleButton>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
