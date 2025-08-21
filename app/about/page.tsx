"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import {
  Code,
  Lightbulb,
  Heart,
  BookOpen,
  Music,
  Mountain,
  Laptop,
  PenToolIcon as Tool,
  Globe,
  Puzzle,
  Sparkles,
  Zap,
  Layers,
  Palette,
  Database,
  Monitor,
  Figma,
  Github,
  Chrome,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  const [bookIndex, setBookIndex] = useState(0)
  const [activeFactIndex, setActiveFactIndex] = useState(0)
  const [activeSkillCategory, setActiveSkillCategory] = useState("frontend")

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFactIndex((prev) => (prev + 1) % funFacts.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const skills = {
    frontend: [
      { name: "HTML/CSS", level: 90, icon: <Monitor className="h-4 w-4" />, color: "from-blue-500 to-cyan-500" },
      { name: "JavaScript", level: 85, icon: <Code className="h-4 w-4" />, color: "from-blue-500 to-cyan-500" },
      { name: "TypeScript", level: 80, icon: <Code className="h-4 w-4" />, color: "from-blue-500 to-cyan-500" },
      { name: "Tailwind CSS", level: 75, icon: <Palette className="h-4 w-4" />, color: "from-blue-500 to-cyan-500" },
    ],
    tools: [
      { name: "Wix", level: 90, icon: <Chrome className="h-4 w-4" />, color: "from-purple-500 to-pink-500" },
      { name: "GitHub", level: 85, icon: <Github className="h-4 w-4" />, color: "from-purple-500 to-pink-500" },
      { name: "Canva", level: 80, icon: <Palette className="h-4 w-4" />, color: "from-purple-500 to-pink-500" },
      { name: "VS Code", level: 75, icon: <Code className="h-4 w-4" />, color: "from-purple-500 to-pink-500" },
      { name: "Vercel", level: 70, icon: <Database className="h-4 w-4" />, color: "from-purple-500 to-pink-500" },
    ],
    learning: [
      { name: "React", level: 60, icon: <Layers className="h-4 w-4" />, color: "from-green-500 to-emerald-500" },
      { name: "Figma", level: 50, icon: <Figma className="h-4 w-4" />, color: "from-green-500 to-emerald-500" },
      { name: "Next.js", level: 45, icon: <Monitor className="h-4 w-4" />, color: "from-green-500 to-emerald-500" },
      { name: "Firebase", level: 40, icon: <Database className="h-4 w-4" />, color: "from-green-500 to-emerald-500" },
      { name: "Python", level: 35, icon: <Code className="h-4 w-4" />, color: "from-green-500 to-emerald-500" },
    ],
  }

  const personalityTraits = [
    {
      icon: <Lightbulb className="h-8 w-8 text-amber-500" />,
      title: "Curious Learner",
      description: "Always exploring new technologies and concepts to expand my knowledge.",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Passionate Creator",
      description: "Deeply invested in crafting meaningful and impactful digital experiences.",
      gradient: "from-red-500 to-pink-500",
    },
    {
      icon: <Code className="h-8 w-8 text-blue-500" />,
      title: "Problem Solver",
      description: "Enjoy tackling complex challenges and finding elegant solutions.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-green-500" />,
      title: "Growth-Minded",
      description: "Embrace challenges as opportunities to learn and improve.",
      gradient: "from-green-500 to-emerald-500",
    },
  ]

  const hobbies = [
    {
      icon: <Mountain className="h-8 w-8" />,
      name: "Tennis",
      description: "Playing tennis for fun and staying active while enjoying the game.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      name: "Volunteering",
      description: "Giving back to the community through volunteer work and supporting meaningful causes.",
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      name: "Reading",
      description: "Reading books to relax, unwind, and enjoy a good story.",
    },
  ]

  const books = [
    {
      title: "Scythe",
      author: "Neal Shusterman",
      cover: "/placeholder.svg?height=200&width=150",
      color: "bg-blue-900/30",
    },
    {
      title: "The Enemy",
      author: "Charlie Higson",
      cover: "/placeholder.svg?height=200&width=150",
      color: "bg-green-900/30",
    },
    {
      title: "The Glass Castle",
      author: "Jeannette Walls",
      cover: "/placeholder.svg?height=200&width=150",
      color: "bg-amber-900/30",
    },
    {
      title: "Diary of a Wimpy Kid",
      author: "Jeff Kinney",
      cover: "/placeholder.svg?height=200&width=150",
      color: "bg-purple-900/30",
    },
  ]

  const funFacts = [
    {
      icon: <Globe className="h-8 w-8 text-blue-500" />,
      fact: "I can speak four languages",
      color: "bg-blue-900/30",
    },
    {
      icon: <Code className="h-8 w-8 text-purple-500" />,
      fact: "Recite 30 digits of π",
      color: "bg-purple-900/30",
    },
    {
      icon: <Puzzle className="h-8 w-8 text-green-500" />,
      fact: "Solve a Rubik's cube in under a minute",
      color: "bg-green-900/30",
    },
    {
      icon: <Music className="h-8 w-8 text-amber-500" />,
      fact: "Played the violin for 4 years",
      color: "bg-amber-900/30",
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

  const skillCategories = [
    { id: "frontend", label: "Frontend", icon: <Laptop className="h-4 w-4" />, color: "from-blue-500 to-cyan-500" },
    { id: "tools", label: "Tools", icon: <Tool className="h-4 w-4" />, color: "from-purple-500 to-pink-500" },
    {
      id: "learning",
      label: "Learning",
      icon: <BookOpen className="h-4 w-4" />,
      color: "from-green-500 to-emerald-500",
    },
  ]

  useEffect(() => {
    const bookInterval = setInterval(() => {
      setBookIndex((prevIndex) => (prevIndex + 1) % books.length)
    }, 4000)

    return () => clearInterval(bookInterval)
  }, [books.length])

  return (
    <div className="bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-900">
      {/* Header section with animated background */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-orange-500/10 blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl"></div>

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <Badge className="mb-4 px-6 py-3 text-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 rounded-full shadow-lg">
              <Sparkles className="h-4 w-4 mr-2" />
              Get to know me
            </Badge>
            <h1 className="text-5xl font-bold mb-6 font-heading bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              About Me
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              I'm a student developer with a passion for creating meaningful technology. Beyond coding, I'm an avid
              reader, nature enthusiast, and lifelong learner who believes in the power of technology to solve
              real-world problems and make a positive impact.
            </p>
          </motion.div>

          {/* Personality & Values */}
          <motion.section className="mb-20" variants={container} initial="hidden" animate="show">
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 mr-4">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Personality & Values
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {personalityTraits.map((trait, index) => (
                <motion.div key={index} variants={item}>
                  <Card className="h-full glass-card hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300 overflow-hidden group border-slate-700/50 hover:border-orange-500/50">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <div className="mb-4 p-4 rounded-full bg-gradient-to-r from-slate-800 to-slate-700 group-hover:scale-110 transition-transform duration-300 relative">
                        <div
                          className={`absolute inset-0 bg-gradient-to-r ${trait.gradient} opacity-20 rounded-full`}
                        ></div>
                        <div className="relative z-10">{trait.icon}</div>
                      </div>
                      <h3 className="text-xl font-medium mb-2 text-white group-hover:text-orange-400 transition-colors">
                        {trait.title}
                      </h3>
                      <p className="text-slate-300">{trait.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Skills & Tools - Creative Layout */}
          <section className="mb-20 relative">
            <div className="absolute inset-0 bg-dots opacity-10"></div>
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 mr-4">
                <Code className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Skills & Tools
              </h2>
            </div>

            {/* Creative Tab Navigation */}
            <div className="flex justify-center mb-12">
              <div className="flex bg-slate-800/50 p-2 rounded-2xl border border-slate-700/50">
                {skillCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveSkillCategory(category.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                      activeSkillCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                        : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                    }`}
                  >
                    {category.icon}
                    <span className="font-medium">{category.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Display */}
            <motion.div
              key={activeSkillCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {skills[activeSkillCategory as keyof typeof skills].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <div className="glass p-6 rounded-xl border border-slate-700/50 hover:border-orange-500/50 transition-all duration-300 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} text-white`}>{skill.icon}</div>
                        <h3 className="font-semibold text-white">{skill.name}</h3>
                      </div>
                      <span className="text-sm font-bold text-white">{skill.level}%</span>
                    </div>

                    {/* Creative Progress Bar */}
                    <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${skillCategories.find((cat) => cat.id === activeSkillCategory)?.color} rounded-full relative`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </motion.div>
                    </div>

                    {/* Skill Level Indicator */}
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>Beginner</span>
                      <span>Expert</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Life Outside Code */}
          <section className="mb-20 relative">
            <div className="absolute inset-0 bg-grid opacity-10"></div>
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mr-4">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Life Outside Code
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Hobbies */}
              <div className="space-y-6">
                <h3 className="text-xl font-medium mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Hobbies & Interests
                </h3>
                {hobbies.map((hobby, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 glass p-6 rounded-xl border border-slate-700/50 hover:border-orange-500/50 transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <div className="p-3 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-400 flex-shrink-0">
                      {hobby.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white">{hobby.name}</h4>
                      <p className="text-slate-300">{hobby.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Books & Fun Facts */}
              <div className="space-y-8">
                {/* Book Carousel */}
                <div>
                  <h3 className="text-xl font-medium mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Favorite Books
                  </h3>
                  <div className="relative h-48 w-full">
                    {books.map((book, index) => (
                      <motion.div
                        key={index}
                        className={`absolute top-0 left-0 right-0 flex items-center justify-center ${
                          index === bookIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                        initial={false}
                        animate={{
                          opacity: index === bookIndex ? 1 : 0,
                          scale: index === bookIndex ? 1 : 0.8,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <div
                          className={`p-4 rounded-lg ${book.color} glass flex items-center gap-6 w-full max-w-md border border-white/10`}
                        >
                          <div className="relative w-24 h-36 shadow-md">
                            <Image
                              src={book.cover || "/placeholder.svg"}
                              alt={book.title}
                              fill
                              className="object-cover rounded"
                            />
                          </div>
                          <div>
                            <h4 className="text-lg font-medium text-white">{book.title}</h4>
                            <p className="text-slate-300">{book.author}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-2 mt-4">
                    {books.map((_, index) => (
                      <button
                        key={index}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          index === bookIndex ? "bg-blue-500" : "bg-slate-600"
                        }`}
                        onClick={() => setBookIndex(index)}
                        aria-label={`View book ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Fun Facts - Interactive Rotating Cards */}
                <div>
                  <h3 className="text-xl font-medium mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                    Fun Facts
                  </h3>
                  <div className="relative h-48">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {funFacts.map((fact, index) => (
                        <motion.div
                          key={index}
                          className={`absolute w-full max-w-md ${fact.color} glass rounded-lg shadow-lg overflow-hidden border border-white/10`}
                          initial={false}
                          animate={{
                            rotateY: index === activeFactIndex ? 0 : 180,
                            opacity: index === activeFactIndex ? 1 : 0,
                            scale: index === activeFactIndex ? 1 : 0.8,
                            zIndex: index === activeFactIndex ? 10 : 0,
                          }}
                          transition={{ duration: 0.6, ease: "easeInOut" }}
                        >
                          <div className="p-6 flex items-center gap-4">
                            <div className="p-3 rounded-full bg-slate-800 flex-shrink-0">{fact.icon}</div>
                            <p className="text-lg font-medium text-white">{fact.fact}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 mt-4">
                      {funFacts.map((_, index) => (
                        <button
                          key={index}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === activeFactIndex ? "bg-blue-500" : "bg-slate-600"
                          }`}
                          onClick={() => setActiveFactIndex(index)}
                          aria-label={`View fact ${index + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
