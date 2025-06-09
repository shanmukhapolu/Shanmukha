"use client"

import { useState } from "react"
import ProjectCard from "@/components/project-card"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Search, Rocket, BookOpen, Palette, Wrench } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const projects = [
    {
      id: 1,
      title: "CraftQR",
      description: "A free, no-signup-required tool that lets you create customizable QR codes instantly.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/CraftQR",
      liveUrl: "https://craft-qr.vercel.app",
      category: "utility",
      featured: true,
    },
    {
      id: 2,
      title: "NeuroLearn Blog",
      description:
        "A neuroscience-inspired blog offering evidence-based study strategies and cognitive tools to enhance learning.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/NeuroLearn",
      liveUrl: "https://neurolearnblog.vercel.app",
      category: "education",
      featured: true,
    },
    {
      id: 3,
      title: "AP Euro MCQer",
      description:
        "A free platform providing over 500 AP® European History practice questions with detailed statistics and achievements.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/AP-Euro-MCQer",
      liveUrl: "https://apeuromcqer.vercel.app/",
      category: "education",
      featured: true,
    },
    {
      id: 4,
      title: "Industrial Revolution Worker Simulator",
      description:
        "An interactive narrative game set in 1830s Manchester, immersing players in the challenges of early industrial labor.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/ind-rev-factory-worker-sim",
      liveUrl: "https://industrial-worker-sim.vercel.app/",
      category: "creative",
      featured: false,
    },
    {
      id: 5,
      title: "StudySpark",
      description:
        "A study management app featuring flashcards, to-do lists, Pomodoro timer, and analytics to boost productivity.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/studyspark",
      liveUrl: "https://studysparkapp.vercel.app/",
      category: "education",
      featured: true,
    },
    {
      id: 6,
      title: "TaskFlux",
      description:
        "A minimalist task manager that allows users to rate tasks by importance, urgency, and enjoyment, then visualizes them in interactive scatterplots to identify patterns and optimize workflow.",
      image: "/placeholder.svg?height=400&width=600",
      technologies: ["TypeScript", "CSS", "JavaScript"],
      githubUrl: "https://github.com/shanmukhapolu/taskflux",
      liveUrl: "https://taskflux.vercel.app/",
      category: "utility",
      featured: false,
    },
  ]

  const filteredProjects = (category: string) => {
    return projects.filter(
      (project) =>
        (category === "all" || project.category === category) &&
        (project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.technologies.some((tech) => tech.toLowerCase().includes(searchTerm.toLowerCase()))),
    )
  }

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

  const tabIcons = {
    all: <Rocket className="h-4 w-4" />,
    education: <BookOpen className="h-4 w-4" />,
    utility: <Wrench className="h-4 w-4" />,
    creative: <Palette className="h-4 w-4" />,
  }

  const tabColors = {
    all: "from-blue-500/20 to-purple-500/20 border-blue-500",
    education: "from-emerald-500/20 to-teal-500/20 border-emerald-500",
    utility: "from-cyan-500/20 to-blue-500/20 border-cyan-500",
    creative: "from-pink-500/20 to-purple-500/20 border-pink-500",
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-green-900/20 to-emerald-900/20 min-h-screen">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-green-500/10 blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl"></div>

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <Badge className="mb-4 px-6 py-3 text-sm bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 rounded-full shadow-lg">
              <Rocket className="h-4 w-4 mr-2" />
              My Work
            </Badge>
            <h1 className="text-5xl font-bold mb-6 font-heading bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Projects
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              A collection of my frontend projects, ranging from educational tools to creative platforms.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            className="mb-12 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 z-10 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search projects by name, description, or technology..."
                className="pl-12 pr-4 py-6 rounded-full glass border-slate-700/50 focus:border-green-500/50 text-white placeholder-slate-400 bg-slate-800/50 h-12"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </motion.div>

          {/* Project List with Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-12"
          >
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-2 max-w-4xl mx-auto bg-slate-800/50 border border-slate-700/50 p-2 rounded-xl">
              {["all", "education", "utility", "creative"].map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 ${
                    activeTab === category
                      ? `bg-gradient-to-r ${tabColors[category as keyof typeof tabColors]} text-white border-b-2`
                      : "text-slate-400 hover:text-white hover:bg-slate-700/30"
                  }`}
                >
                  {tabIcons[category as keyof typeof tabIcons]}
                  <span className="capitalize">{category === "all" ? "All Projects" : category}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="mt-8">
            {filteredProjects(activeTab).length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={container}
                initial="hidden"
                animate="show"
              >
                {filteredProjects(activeTab).map((project) => (
                  <motion.div key={project.id} variants={item}>
                    <ProjectCard
                      title={project.title}
                      description={project.description}
                      image={project.image}
                      technologies={project.technologies}
                      githubUrl={project.githubUrl}
                      liveUrl={project.liveUrl}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <div className="glass p-8 rounded-xl border border-slate-700/50 max-w-md mx-auto">
                  <Search className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-300">No projects found matching your search criteria.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
