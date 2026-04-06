"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Rocket, BookOpen, Wrench, Palette } from "lucide-react"
import ProjectCard from "@/components/project-card"

/* ─── data ──────────────────────────────────────────────────────────────── */
const projects = [
  {
    id: 1, title: "CraftQR",
    description: "A free, no-signup tool for creating customizable QR codes instantly. Because life&apos;s too short for barriers.",
    image: "/images/craftqr-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/CraftQR",
    liveUrl: "https://craft-qr.vercel.app",
    category: "utility", featured: true,
  },
  {
    id: 2, title: "NeuroLearn Blog",
    description: "A neuroscience-inspired blog offering evidence-based study strategies. Science-backed procrastination avoidance.",
    image: "/placeholder.svg?height=400&width=600",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/NeuroLearn",
    liveUrl: "https://neurolearnblog.vercel.app",
    category: "education", featured: true,
  },
  {
    id: 3, title: "AP Euro MCQer",
    description: "500+ AP® European History practice questions with detailed analytics. Suffering, but make it educational.",
    image: "/images/ap-euro-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/AP-Euro-MCQer",
    liveUrl: "https://apeuromcqer.vercel.app/",
    category: "education", featured: true,
  },
  {
    id: 4, title: "Industrial Revolution Worker Simulator",
    description: "An interactive narrative game set in 1830s Manchester — feel the joy of 16-hour factory shifts firsthand.",
    image: "/images/industrial-revolution-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/ind-rev-factory-worker-sim",
    liveUrl: "https://industrial-worker-sim.vercel.app/",
    category: "creative", featured: false,
  },
  {
    id: 5, title: "StudySpark",
    description: "A study management app with flashcards, Pomodoro timer, and analytics. Built so I would actually study.",
    image: "/placeholder.svg?height=400&width=600",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/studyspark",
    liveUrl: "https://studysparkapp.vercel.app/",
    category: "education", featured: true,
  },
  {
    id: 6, title: "TaskFlux",
    description: "Rate tasks by importance, urgency & enjoyment. Visualize them in scatterplots. Procrastinate more efficiently.",
    image: "/images/taskflux-thumbnail.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shanmukhapolu/taskflux",
    liveUrl: "https://taskflux.vercel.app/",
    category: "utility", featured: false,
  },
]

type Category = "all" | "education" | "utility" | "creative"

const tabs: { id: Category; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "All Projects", icon: Rocket },
  { id: "education", label: "Education", icon: BookOpen },
  { id: "utility", label: "Utility", icon: Wrench },
  { id: "creative", label: "Creative", icon: Palette },
]

/* ─── page ──────────────────────────────────────────────────────────────── */
export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState<Category>("all")

  const filtered = projects.filter(
    (p) =>
      (activeTab === "all" || p.category === activeTab) &&
      (p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/30 via-background to-indigo-50/30">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
        <div className="absolute top-16 right-12 w-80 h-80 rounded-full bg-emerald-200/20 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold mb-5">
              <Rocket className="h-3.5 w-3.5" />
              My Work
            </span>
            <h1 className="text-5xl font-bold text-foreground mb-4 tracking-tight">Projects</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A collection of frontend projects — from educational tools to creative experiments.
              Each one has a bug I&apos;m aware of and actively ignoring.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            className="mb-8 max-w-md mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search by name, tech, or vibe..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl glass-card border border-border/60
                           text-sm text-foreground placeholder-muted-foreground
                           focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20
                           transition-all duration-200"
              />
            </div>
          </motion.div>

          {/* Category tabs */}
          <motion.div
            className="mb-10 flex flex-wrap gap-2 justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-primary/10 border-primary/30 text-primary shadow-soft"
                    : "border-border/50 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${activeTab}-${searchTerm}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
              >
                {filtered.map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="h-full"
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
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="glass-card rounded-2xl border border-border/50 p-10 max-w-sm mx-auto">
                  <Search className="h-10 w-10 text-muted-foreground/40 mx-auto mb-4" />
                  <p className="font-semibold text-foreground">No projects found</p>
                  <p className="text-sm text-muted-foreground mt-1">Try different search terms or clear the filter.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
