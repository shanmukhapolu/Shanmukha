"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  technologies: string[]
  githubUrl: string
  liveUrl: string
  featured?: boolean
  category?: string
}

export default function ProjectCard({
  title,
  description,
  image,
  technologies,
  githubUrl,
  liveUrl,
  featured = false,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="overflow-hidden h-full flex flex-col glass-card border-slate-700/50 hover:border-green-500/50 transition-all duration-300 card-glow">
        <div className="relative h-48 w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/80 z-10"></div>
          <motion.div
            className="relative h-full w-full"
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
          </motion.div>
        </div>

        <CardContent className="p-6 flex-grow flex flex-col relative z-10">
          <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-green-400 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-slate-300 mb-4 flex-grow leading-relaxed">{description}</p>

          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <Badge
                  key={index}
                  className="bg-slate-800/80 text-slate-300 border border-slate-600/50 hover:border-green-500/50 transition-colors"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="group/btn glass border-slate-600 hover:border-green-500 hover:bg-green-500/10 text-slate-300 hover:text-white"
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center">
                <Github className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                Code
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              className="group/btn bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg"
            >
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center">
                <ExternalLink className="h-4 w-4 mr-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                Live Demo
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
