"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  Code,
  Lightbulb,
  Heart,
  CalendarDays,
  BookOpen,
  Music,
  Mountain,
  Globe,
  Puzzle,
  Radical,
  Layers,
  Palette,
  Database,
  Monitor,
  Star,
  X,
  Github,
  Chrome,
} from "lucide-react"

/* ─── data ──────────────────────────────────────────────────────────────── */
const skills = {
  frontend: [
    { name: "HTML/CSS", level: 90, icon: Monitor },
    { name: "JavaScript", level: 85, icon: Code },
    { name: "TypeScript", level: 80, icon: Code },
    { name: "Tailwind CSS", level: 75, icon: Palette },
  ],
  tools: [
    { name: "Wix", level: 90, icon: Chrome },
    { name: "GitHub", level: 85, icon: Github },
    { name: "Canva", level: 80, icon: Palette },
    { name: "VS Code", level: 75, icon: Code },
    { name: "Vercel", level: 70, icon: Database },
  ],
  learning: [
    { name: "React", level: 60, icon: Layers },
    { name: "Next.js", level: 45, icon: Monitor },
    { name: "Firebase", level: 40, icon: Database },
    { name: "Python", level: 35, icon: Code },
  ],
}

const skillCategories = [
  { id: "frontend", label: "Frontend", color: "indigo" },
  { id: "tools", label: "Tools", color: "violet" },
  { id: "learning", label: "Learning", color: "teal" },
] as const

const colorMap: Record<string, { track: string; fill: string; tab: string; tabText: string }> = {
  indigo: {
    track: "bg-indigo-100",
    fill: "bg-gradient-to-r from-indigo-400 to-violet-500",
    tab: "bg-indigo-50 border-indigo-200 text-indigo-700",
    tabText: "text-indigo-700",
  },
  violet: {
    track: "bg-violet-100",
    fill: "bg-gradient-to-r from-violet-400 to-purple-500",
    tab: "bg-violet-50 border-violet-200 text-violet-700",
    tabText: "text-violet-700",
  },
  teal: {
    track: "bg-teal-100",
    fill: "bg-gradient-to-r from-teal-400 to-cyan-500",
    tab: "bg-teal-50 border-teal-200 text-teal-700",
    tabText: "text-teal-700",
  },
}

const personalityTraits = [
  {
    icon: Star,
    title: "Perfectionist",
    description: "I tend to refine things until they feel complete, even if it takes more iterations than planned.",
    bg: "bg-amber-50", iconColor: "text-amber-500", border: "border-amber-100",
  },
  {
    icon: X,
    title: "Failure Driven",
    description: "I usually learn more from what doesn’t work than what does, and keep adjusting until it improves.",
    bg: "bg-rose-50", iconColor: "text-rose-500", border: "border-rose-100",
  },
  {
    icon: Lightbulb,
    title: "Impact Focused",
    description: "I care about building things that end up being useful in practice, not just interesting in theory.",
    bg: "bg-indigo-50", iconColor: "text-indigo-500", border: "border-indigo-100",
  },
  {
    icon: CalendarDays,
    title: "Long-Term Mindset",
    description: "I stick with ideas and projects over time, especially when they’re worth improving or finishing properly.",
    bg: "bg-teal-50", iconColor: "text-teal-500", border: "border-teal-100",
  },
]

const hobbies = [
  { icon: Mountain, name: "Tennis", description: "A simple way to stay active, take a break from school, and touch grass." },
  { icon: BookOpen, name: "Reading", description: "Mostly books I pick up to get a better SAT score and take a break from screens." },
  { icon: Heart, name: "Internet Rabbit Holes", description: "I’ll start with one question and somehow end up learning something completely unrelated but interesting." },

]

const books = [
  { title: "Scythe", author: "Neal Shusterman" },
  { title: "The Enemy", author: "Charlie Higson" },
  { title: "The Glass Castle", author: "Jeannette Walls" },
  { title: "Diary of a Wimpy Kid", author: "Jeff Kinney" },
]

const funFacts = [
  { icon: Globe, fact: "I can speak four languages.", color: "indigo" },
  { icon: Radical, fact: "I can recite 30 digits of π.", color: "violet" },
  { icon: Puzzle, fact: "I can solve a Rubik's cube in under a minute.", color: "teal" },
  { icon: Music, fact: "I played  the violin for 4 years.", color: "amber" },
]

const factColorMap: Record<string, { bg: string; border: string; icon: string }> = {
  indigo: { bg: "bg-indigo-50", border: "border-indigo-100", icon: "text-indigo-500" },
  violet: { bg: "bg-violet-50", border: "border-violet-100", icon: "text-violet-500" },
  teal: { bg: "bg-teal-50", border: "border-teal-100", icon: "text-teal-500" },
  amber: { bg: "bg-amber-50", border: "border-amber-100", icon: "text-amber-500" },
}

/* ─── section label ─────────────────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-3">{children}</p>
  )
}

/* ─── page ──────────────────────────────────────────────────────────────── */
export default function AboutPage() {
  const [activeSkill, setActiveSkill] = useState<"frontend" | "tools" | "learning">("frontend")
  const [bookIndex, setBookIndex] = useState(0)
  const [factIndex, setFactIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setFactIndex((p) => (p + 1) % funFacts.length), 5000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setBookIndex((p) => (p + 1) % books.length), 4000)
    return () => clearInterval(t)
  }, [])

  const activeCat = skillCategories.find((c) => c.id === activeSkill)!
  const colors = colorMap[activeCat.color]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/30 via-background to-indigo-50/30">
      {/* ─── Header ──────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
        <div className="absolute top-16 right-16 w-72 h-72 rounded-full bg-amber-200/25 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-indigo-200/20 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold mb-5">
              Get to know me
            </span>
            <h1 className="text-5xl font-bold text-foreground mb-5 tracking-tight">About Me</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A student developer who builds things, learns new ideas, and turns random thoughts into projects when something feels worth trying.
            </p>
          </motion.div>

          {/* ─── Personality ─────────────────────────────────────────────── */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>Personality & Values</SectionLabel>
            <h2 className="text-2xl font-bold text-foreground mb-8">Who I Am</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {personalityTraits.map((trait, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className={`glass-card rounded-2xl p-6 border ${trait.border} hover:shadow-card-hover transition-all duration-300 h-full flex flex-col gap-3`}>
                    <div className={`w-11 h-11 rounded-xl ${trait.bg} flex items-center justify-center`}>
                      <trait.icon className={`h-5 w-5 ${trait.iconColor}`} />
                    </div>
                    <h3 className="font-semibold text-foreground">{trait.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{trait.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ─── Skills ──────────────────────────────────────────────────── */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>Skills & Tools</SectionLabel>
            <h2 className="text-2xl font-bold text-foreground mb-8">What I Work With</h2>

            {/* Tab bar */}
            <div className="flex gap-2 mb-8 flex-wrap">
              {skillCategories.map((cat) => {
                const c = colorMap[cat.color]
                const isActive = activeSkill === cat.id
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveSkill(cat.id)}
                    className={`px-5 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                      isActive
                        ? `${c.tab} shadow-soft`
                        : "border-border/50 text-muted-foreground hover:bg-muted/60"
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>

            <motion.div
              key={activeSkill}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {skills[activeSkill].map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <div className="glass-card rounded-2xl p-5 border border-border/50 hover:shadow-card transition-all duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center">
                          <skill.icon className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-semibold text-foreground text-sm">{skill.name}</span>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className={`skill-bar-track ${colors.track}`}>
                      <motion.div
                        className={`h-full rounded-full ${colors.fill}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: i * 0.07, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* ─── Life Outside Code ───────────────────────────────────────── */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>Life Outside Code</SectionLabel>
            <h2 className="text-2xl font-bold text-foreground mb-8">Beyond the Terminal</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Hobbies */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Hobbies & Interests</h3>
                {hobbies.map((hobby, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-4 glass-card rounded-2xl p-5 border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center flex-shrink-0">
                      <hobby.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{hobby.name}</h4>
                      <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{hobby.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Books + Fun facts */}
              <div className="space-y-8">
                {/* Book carousel */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Favorite Books</h3>
                  <div className="relative h-28">
                    {books.map((book, i) => (
                      <motion.div
                        key={i}
                        className="absolute inset-0"
                        animate={{ opacity: i === bookIndex ? 1 : 0, y: i === bookIndex ? 0 : 10 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="glass-card rounded-2xl p-5 border border-border/50 flex items-center gap-5 h-full">
                          <div className="w-12 h-16 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                            <BookOpen className="h-5 w-5 text-indigo-400" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{book.title}</p>
                            <p className="text-sm text-muted-foreground">{book.author}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex gap-1.5 mt-4">
                    {books.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setBookIndex(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === bookIndex ? "w-6 bg-primary" : "w-1.5 bg-border"
                        }`}
                        aria-label={`Book ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Fun facts */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-5">Fun Facts</h3>
                  <div className="relative h-24">
                    {funFacts.map((fact, i) => {
                      const c = factColorMap[fact.color]
                      return (
                        <motion.div
                          key={i}
                          className="absolute inset-0"
                          animate={{ opacity: i === factIndex ? 1 : 0, scale: i === factIndex ? 1 : 0.96 }}
                          transition={{ duration: 0.45 }}
                        >
                          <div className={`rounded-2xl p-5 border ${c.border} ${c.bg} flex items-center gap-4 h-full`}>
                            <div className={`w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center flex-shrink-0`}>
                              <fact.icon className={`h-5 w-5 ${c.icon}`} />
                            </div>
                            <p className="text-sm font-medium text-foreground/80 leading-relaxed">{fact.fact}</p>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                  <div className="flex gap-1.5 mt-4">
                    {funFacts.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setFactIndex(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === factIndex ? "w-6 bg-primary" : "w-1.5 bg-border"
                        }`}
                        aria-label={`Fact ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}
