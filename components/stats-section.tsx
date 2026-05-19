"use client"

import { motion } from "framer-motion"
import AnimatedCounter from "./animated-counter"
import { GraduationCap, Code, Users, Award } from "lucide-react"

const stats = [
  {
    icon: GraduationCap,
    value: 4.5,
    suffix: "",
    label: "Weighted GPA",
    description: "Maintained alongside a high rigor course load",
    bg: "bg-indigo-50",
    iconColor: "text-indigo-500",
    border: "border-indigo-100",
  },
  {
    icon: Code,
    value: 16,
    suffix: "+",
    label: "Projects Shipped",
    description: "End-to-end projects focused on learning, utility, and problem-solving through code",
    bg: "bg-teal-50",
    iconColor: "text-teal-500",
    border: "border-teal-100",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Volunteer Hours",
    description: "Consistent service across tutoring, library work, and community initiatives",
    bg: "bg-violet-50",
    iconColor: "text-violet-500",
    border: "border-violet-100",
  },
  {
    icon: Award,
    value: 10,
    suffix: "+",
    label: "AP Exams",
    description: "Average score of 4.4 across multiple subjects",
    bg: "bg-amber-50",
    iconColor: "text-amber-500",
    border: "border-amber-100",
  },
]

export default function StatsSection() {
  return (
    <section id="stats-section" className="py-20 px-4 relative">
      {/* Soft background strip */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/40 via-background to-teal-50/30 pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.p
          className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground/60 mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          By the Numbers
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <div
                className={`glass-card rounded-2xl p-6 border ${stat.border} hover:shadow-card-hover transition-all duration-300 h-full flex flex-col gap-3`}
              >
                <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
                </div>

                <div>
                  <div className="text-3xl font-bold text-foreground tracking-tight leading-none">
                    <AnimatedCounter from={0} to={stat.value} duration={2} className="" />
                    <span>{stat.suffix}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground/80 mt-0.5">{stat.label}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{stat.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
