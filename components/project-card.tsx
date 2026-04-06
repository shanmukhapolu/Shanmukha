"use client"

import { useState } from "react"
import Image from "next/image"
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

const categoryColors: Record<string, { badge: string; badgeText: string }> = {
  education: { badge: "bg-teal-50 border-teal-200", badgeText: "text-teal-700" },
  utility: { badge: "bg-indigo-50 border-indigo-200", badgeText: "text-indigo-700" },
  creative: { badge: "bg-violet-50 border-violet-200", badgeText: "text-violet-700" },
}

export default function ProjectCard({
  title,
  description,
  image,
  technologies,
  githubUrl,
  liveUrl,
  category,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false)
  const colors = category ? (categoryColors[category] ?? categoryColors.utility) : categoryColors.utility

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group h-full"
    >
      <div className="glass-card rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-card-hover
                      overflow-hidden h-full flex flex-col transition-all duration-300">
        {/* Thumbnail */}
        <div className="relative h-44 overflow-hidden bg-muted">
          <motion.div
            className="relative h-full w-full"
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.35 }}
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover"
            />
          </motion.div>
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

          {/* Category pill */}
          {category && (
            <div className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-semibold border backdrop-blur-sm bg-white/80 ${colors.badge} ${colors.badgeText}`}>
              {category}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow gap-3">
          <h3 className="font-bold text-foreground text-base group-hover:text-primary transition-colors duration-200">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{description}</p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-1.5">
            {technologies.map((tech, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-0.5 rounded-full bg-muted border border-border/50 text-muted-foreground font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2.5 pt-1">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold
                         border border-border/60 bg-card text-muted-foreground
                         hover:text-foreground hover:border-border hover:bg-muted/60
                         transition-all duration-200"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold
                         text-primary-foreground bg-primary hover:bg-primary/90
                         transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
