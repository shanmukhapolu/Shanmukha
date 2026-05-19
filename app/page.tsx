"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import { ArrowRight, Github, Instagram, Mail, ExternalLink, ChevronDown, Code, Rocket, Zap } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"
import StatsSection from "@/components/stats-section"
import ProjectCard from "@/components/project-card"

/* ─── data ─────────────────────────────────────────────────────────────── */
const projectsData = [
  {
    title: "TaskFlux",
    description: "A minimalist task manager with scatterplot visualizations for optimizing workflow patterns.",
    image: "/images/taskflux-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/taskflux",
    liveUrl: "https://taskflux.vercel.app/",
    category: "utility",
  },
  {
    title: "AP Euro MCQer",
    description: "500+ AP® European History practice questions with detailed analytics and achievement tracking.",
    image: "/images/ap-euro-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/AP-Euro-MCQer",
    liveUrl: "https://apeuromcqer.vercel.app/",
    category: "education",
  },
  {
    title: "CraftQR",
    description: "A free, instant QR code generator with customizable designs and zero signup friction.",
    image: "/images/craftqr-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/CraftQR",
    liveUrl: "https://craft-qr.vercel.app",
    category: "utility",
  },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/shanmukhapolu", label: "GitHub" },
  { icon: Instagram, href: "https://instagram.com/shanmukha_polu", label: "Instagram" },
  { icon: Mail, href: "mailto:shanmukha.polu@gmail.com", label: "Email" },
]

/* ─── floating badge ──────────────────────────────────────────────────── */
function FloatingBadge({
  icon: Icon,
  label,
  style,
  delay = 0,
}: {
  icon: React.ElementType
  label: string
  style?: React.CSSProperties
  delay?: number
}) {
  return (
    <motion.div
      className="absolute glass-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-card border border-white/80"
      style={style}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3.5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="h-3.5 w-3.5 text-primary" />
      </div>
      <span className="text-xs font-semibold text-foreground/80">{label}</span>
    </motion.div>
  )
}

/* ─── page ────────────────────────────────────────────────────────────── */
export default function Home() {
  const projectsRef = useRef<HTMLDivElement>(null)

  const scrollToProjects = () =>
    projectsRef.current?.scrollIntoView({ behavior: "smooth" })

  const scrollToStats = () => {
    const el = document.querySelector("#stats-section")
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      {/* ═══════════════════════ HERO ════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-indigo-50/50 via-background to-teal-50/30 pt-24">
        <AnimatedBackground />
        <div className="absolute inset-0 bg-grid-light opacity-60 pointer-events-none" />

        {/* Pastel blobs */}
        <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-indigo-200/30 blur-3xl pointer-events-none" />
        <div className="absolute bottom-32 left-1/3 w-64 h-64 rounded-full bg-teal-200/25 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl px-4 relative z-10 py-16">
          <div className="flex flex-col md:flex-row items-center gap-14">
            {/* Left: Text */}
            <div className="flex-1 space-y-7">
              {/* Chip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/8 border border-primary/20 text-primary text-sm font-semibold">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  Open to collaborations
                </span>
              </motion.div>

              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h1 className="display-text text-5xl md:text-6xl lg:text-7xl">
                  <span className="text-foreground">Hi, I&apos;m </span>
                  <br />
                  <span
                    className="gradient-text"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)",
                    }}
                  >
                    Shanmukha
                  </span>
                </h1>
              </motion.div>

              {/* Type animation */}
              <motion.div
                className="text-xl md:text-2xl text-muted-foreground font-medium h-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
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
                  repeat={Infinity}
                />
              </motion.div>

              {/* Bio */}
              <motion.p
                className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                I'm a high school student exploring how technology, learning, and real world experience connect. I build tools, study systems, and take on projects that help people think more clearly and solve meaningful problems.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="flex flex-wrap gap-4 pt-2"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <button onClick={scrollToProjects} className="btn-primary gap-2">
                  <Rocket className="h-4 w-4" />
                  Explore My Work
                  <ChevronDown className="h-4 w-4" />
                </button>
                <Link href="/contact" className="btn-ghost gap-2">
                  <Mail className="h-4 w-4" />
                  Get In Touch
                </Link>
              </motion.div>

              {/* Social icons */}
              <motion.div
                className="flex items-center gap-3 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                {socialLinks.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center
                               text-muted-foreground border border-border/60 bg-card
                               hover:text-primary hover:border-primary/40 hover:bg-primary/5
                               transition-all duration-200"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.85 + i * 0.08 }}
                  >
                    <s.icon className="h-4.5 w-4.5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Right: Avatar with floating badges */}
            <motion.div
              className="flex-1 flex justify-center md:justify-end"
              initial={{ opacity: 0, scale: 0.88, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, type: "spring", stiffness: 80 }}
            >
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-200/60 via-violet-100/40 to-teal-200/60 blur-2xl scale-110" />

                {/* Avatar circle */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-glass-lg glass-card">
                  <Image
                    src="/placeholder-user.jpg"
                    alt="Shanmukha Polu"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating badges */}
                <FloatingBadge
                  icon={Code}
                  label="TypeScript"
                  style={{ top: "-16px", right: "12px" }}
                  delay={0}
                />
                <FloatingBadge
                  icon={Zap}
                  label="Next.js"
                  style={{ bottom: "8px", left: "-24px" }}
                  delay={1.2}
                />
                <FloatingBadge
                  icon={Rocket}
                  label="Builder"
                  style={{ top: "50%", right: "-28px" }}
                  delay={0.6}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToStats}
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full glass-card border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.button>
      </section>

      {/* ═══════════════════════ STATS ═══════════════════════ */}
      <StatsSection />

      {/* ═══════════════════════ ABOUT TEASER ═══════════════ */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/40 via-background to-indigo-50/30 pointer-events-none" />
        <div className="absolute inset-0 bg-dots-light opacity-50 pointer-events-none" />

        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-sm font-semibold">
              <Code className="h-3.5 w-3.5" />
              About Me
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
              Passionate about{" "}
              <span
                className="gradient-text"
                style={{ backgroundImage: "linear-gradient(135deg, #14b8a6, #6366f1)" }}
              >
                building things
              </span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I’m a student developer who turns ideas into projects focused on real-world impact.
              When I’m not coding or studying, I'm reading, playing tennis, 
              or discovering new rabbit holes on the internet.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-200 group"
            >
              Discover my full story
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="section-divider mx-8" />

      {/* ═══════════════════════ PROJECTS PREVIEW ════════════ */}
      <section ref={projectsRef} id="projects" className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-background to-violet-50/20 pointer-events-none" />
        <div className="absolute inset-0 bg-grid-light opacity-40 pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-semibold mb-5">
              <Rocket className="h-3.5 w-3.5" />
              Featured Work
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
              Recent Projects
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              A selection of projects where ideas turned into working systems. Each one started as a small problem and ended as something I could actually build.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {projectsData.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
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
          </div>

          {/* View all */}
          <motion.div
            className="mt-14 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border/60
                         bg-card text-foreground font-semibold text-sm
                         hover:border-primary/40 hover:bg-primary/5 hover:text-primary
                         transition-all duration-200 shadow-soft group"
            >
              View All Projects
              <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
