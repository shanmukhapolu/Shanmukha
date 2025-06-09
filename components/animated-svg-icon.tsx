"use client"

import type React from "react"

import { motion } from "framer-motion"

interface AnimatedSVGIconProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function AnimatedSVGIcon({ children, className = "", delay = 0 }: AnimatedSVGIconProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, type: "spring", stiffness: 100 }}
    >
      {children}
    </motion.div>
  )
}
