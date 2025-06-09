"use client"

import { motion } from "framer-motion"
import AnimatedCounter from "./animated-counter"
import AnimatedSVGIcon from "./animated-svg-icon"
import { GraduationCap, Code, Users, Award, Zap, Rocket } from "lucide-react"

export default function StatsSection() {
  const stats = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      value: 4.3,
      label: "GPA",
      suffix: "",
      gradient: "from-emerald-500 to-teal-500",
      glow: "glow-emerald",
    },
    {
      icon: <Code className="h-8 w-8" />,
      value: 6,
      label: "Projects Built",
      suffix: "+",
      gradient: "from-blue-500 to-cyan-500",
      glow: "glow-blue",
    },
    {
      icon: <Users className="h-8 w-8" />,
      value: 411,
      label: "Volunteer Hours",
      suffix: "+",
      gradient: "from-purple-500 to-pink-500",
      glow: "glow-purple",
    },
    {
      icon: <Award className="h-8 w-8" />,
      value: 7,
      label: "Awards Earned",
      suffix: "+",
      gradient: "from-amber-500 to-orange-500",
      glow: "glow-amber",
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section
      id="stats-section"
      className="py-20 px-4 bg-gradient-to-r from-slate-900 via-blue-900/20 to-purple-900/20 relative"
    >
      <div className="absolute inset-0 bg-dots opacity-20"></div>
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mr-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Zap className="h-6 w-6 text-white" />
            </motion.div>
            <h2 className="text-4xl font-bold font-heading bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              By the Numbers
            </h2>
            <motion.div
              className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 ml-4"
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Rocket className="h-6 w-6 text-white" />
            </motion.div>
          </div>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            A snapshot of my academic journey, projects, and community involvement
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={item}
              className="text-center group"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <div
                  className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg ${stat.glow}`}
                >
                  <AnimatedSVGIcon delay={index * 0.1} className="text-white">
                    {stat.icon}
                  </AnimatedSVGIcon>
                </div>
                <div className="text-4xl font-bold mb-2">
                  <AnimatedCounter
                    from={0}
                    to={stat.value}
                    duration={2}
                    className={`bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent font-heading`}
                  />
                  <span className={`bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    {stat.suffix}
                  </span>
                </div>
                <p className="text-slate-300 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
