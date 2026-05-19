"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BookOpen, Calculator, Globe, Beaker, GraduationCap, BarChart, BookMarked,
  Layers, AlertCircle, FileText, Music, Heart, Award, ChevronRight, Brain,
  TrendingUp, Target, Trophy, Medal,
} from "lucide-react"
import { Radar } from "react-chartjs-2"
import {
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend,
} from "chart.js"

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

/* ─── data ──────────────────────────────────────────────────────────────── */
const courses: Record<string, { name: string; icon: React.ElementType }[]> = {
  "9th": [
    { name: "AP World History", icon: Globe },
    { name: "Honors Biology", icon: Beaker },
    { name: "Honors Algebra 2", icon: Calculator },
    { name: "Honors English 9", icon: BookOpen },
    { name: "PLTW Principles of Biomedical Sciences", icon: Beaker },
    { name: "Spanish 2", icon: Globe },
    { name: "Orchestra", icon: Music },
  ],
  "10th": [
    { name: "AP Precalculus", icon: Calculator },
    { name: "AP Seminar", icon: BookOpen },
    { name: "AP Euro", icon: Globe },
    { name: "AP Physics 1", icon: Beaker },
    { name: "Honors Chem", icon: Beaker },
    { name: "Spanish 3", icon: Globe },
    { name: "PLTW HBS", icon: Beaker },
  ],
  "11th": [
    { name: "AP Research", icon: BookOpen },
    { name: "AP Calc BC", icon: Calculator },
    { name: "AP Chem", icon: Beaker },
    { name: "AP Bio", icon: Beaker },
    { name: "IB US History", icon: Globe },
    { name: "AP Macro", icon: Globe },
    { name: "IB Theory of Knowledge", icon: BookOpen },
    { name: "PLTW Medical Interventions", icon: Beaker },
  ],
  "12th": [
    { name: "AP English Language", icon: BookOpen },
    { name: "AP Statistics", icon: Calculator },
    { name: "AP Physics C", icon: Beaker },
    { name: "Health", icon: Heart },
    { name: "AP Government", icon: Globe },
    { name: "IB Theory of Knowledge", icon: Brain },
    { name: "PLTW Biomedical Innovations", icon: Beaker },
  ],
}

const gradeLabels: Record<string, string> = {
  "9th": "Freshman Year",
  "10th": "Sophomore Year",
  "11th": "Junior Year",
  "12th": "Senior Year",
}

const academicStats = [
  { title: "GPA (Weighted)", value: "4.5", icon: GraduationCap, bg: "bg-emerald-50", iconColor: "text-emerald-500", border: "border-emerald-100", description: "Cumulative weighted GPA" },
  { title: "AP Exams", value: "10", icon: BookMarked, bg: "bg-indigo-50", iconColor: "text-indigo-500", border: "border-indigo-100", description: "Taken & survived" },
  { title: "Avg. AP Score", value: "4.4", icon: BarChart, bg: "bg-violet-50", iconColor: "text-violet-500", border: "border-violet-100", description: "Out of 5 — not bad" },
  { title: "Honors Classes", value: "4", icon: Layers, bg: "bg-teal-50", iconColor: "text-teal-500", border: "border-teal-100", description: "Honors-level courses" },
  { title: "PSAT (Freshman)", value: "1300", icon: FileText, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-100", description: "Out of 1440" },
  { title: "PSAT (Sophomore)", value: "1440", icon: FileText, bg: "bg-cyan-50", iconColor: "text-cyan-500", border: "border-cyan-100", description: "Out of 1520" },
]

const certifications = [
  { name: "AP World History", type: "College Board", score: "4", date: "2024", icon: Award, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-100" },
  { name: "AP Seminar", type: "College Board", score: "5", date: "2025", icon: Award, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-100" },
  { name: "AP Precalculus", type: "College Board", score: "5", date: "2025", icon: Award, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-100" },
  { name: "AP European History", type: "College Board", score: "4", date: "2025", icon: Award, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-100" },
  { name: "AP Physics 1", type: "College Board", score: "4", date: "2025", icon: Award, bg: "bg-blue-50", iconColor: "text-blue-500", border: "border-blue-100" },
  { name: "Web Dev Certification", type: "freeCodeCamp", score: "Completed", date: "2025", icon: Trophy, bg: "bg-emerald-50", iconColor: "text-emerald-500", border: "border-emerald-100" },
  { name: "Pravesha Exam", type: "Samskrita Bharati", score: "Pass", date: "2022", icon: Medal, bg: "bg-amber-50", iconColor: "text-amber-500", border: "border-amber-100" },
]

const academicInterests = [
  { subject: "Art/Design", level: 4 },
  { subject: "Life Sciences", level: 10 },
  { subject: "English/Lit", level: 2 },
  { subject: "Tech/Eng", level: 7 },
  { subject: "History", level: 2 },
  { subject: "Business", level: 9 },
  { subject: "Mathematics", level: 6 },
  { subject: "Phys. Sciences", level: 8 },
]

const radarData = {
  labels: academicInterests.map((i) => i.subject),
  datasets: [
    {
      label: "Interest Level",
      data: academicInterests.map((i) => i.level),
      backgroundColor: "rgba(99, 102, 241, 0.12)",
      borderColor: "rgba(99, 102, 241, 0.8)",
      borderWidth: 2.5,
      pointBackgroundColor: "rgba(99, 102, 241, 1)",
      pointBorderColor: "#ffffff",
      pointHoverBackgroundColor: "#ffffff",
      pointHoverBorderColor: "rgba(99, 102, 241, 1)",
      pointRadius: 5,
      pointHoverRadius: 7,
    },
  ],
}

const radarOptions = {
  scales: {
    r: {
      beginAtZero: true,
      max: 10,
      ticks: {
        stepSize: 2,
        backdropColor: "transparent",
        color: "rgba(100, 116, 139, 0.7)",
        font: { size: 10 },
      },
      grid: { color: "rgba(100, 116, 139, 0.15)" },
      angleLines: { color: "rgba(100, 116, 139, 0.15)" },
      pointLabels: { font: { size: 11 }, color: "rgba(51, 65, 85, 0.8)" },
    },
  },
  plugins: {
    tooltip: {
      callbacks: { label: (ctx: any) => `Interest: ${ctx.raw}/10` },
    },
    legend: { display: false },
  },
  maintainAspectRatio: false,
}

const topInterests = [
  { subject: "Life Sciences", level: 10, description: "Biology, health — the stuff of life (literally)" },
  { subject: "Business", level: 9, description: "Entrepreneurship and the art of convincing people" },
  { subject: "Physical Sciences", level: 8, description: "Physics and chemistry making the universe make sense" },
]

/* ─── section label ─────────────────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-2">{children}</p>
}

/* ─── page ──────────────────────────────────────────────────────────────── */
export default function AcademicsPage() {
  const [expandedGrade, setExpandedGrade] = useState<string | null>("11th")
  const [expandedCert, setExpandedCert] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/40 via-background to-blue-50/30">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
        <div className="absolute top-16 right-16 w-80 h-80 rounded-full bg-indigo-200/20 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-semibold mb-5">
              <Brain className="h-3.5 w-3.5" />
              My Education
            </span>
            <h1 className="text-5xl font-bold text-foreground mb-4 tracking-tight">Academics</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A snapshot of coursework, performance, and academic focus across high school.
            </p>
          </motion.div>

          {/* ─── Stats ─────────────────────────────────────────────────── */}
          <section className="mb-20">
            <SectionLabel>Academic Performance</SectionLabel>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                <TrendingUp className="h-4.5 w-4.5 text-emerald-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Performance Snapshot</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {academicStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <div className={`glass-card rounded-2xl p-6 border ${stat.border} hover:shadow-card-hover transition-all duration-300 flex items-center gap-4`}>
                    <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                      <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm font-semibold text-foreground/80">{stat.title}</div>
                      <div className="text-xs text-muted-foreground">{stat.description}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ─── Coursework Timeline ──────────────────────────────────── */}
          <section className="mb-20 relative">
            <SectionLabel>Coursework</SectionLabel>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                <BookOpen className="h-4.5 w-4.5 text-indigo-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Academic Journey</h2>
            </div>

            <div className="relative space-y-5">
              {/* Timeline rail */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-300 via-violet-300 to-teal-300 rounded-full ml-0.5" />

              {Object.entries(courses).map(([grade, courseList], gi) => (
                <motion.div
                  key={grade}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Node */}
                  <div
                    className="absolute left-0 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500
                               flex items-center justify-center text-white text-xs font-bold shadow-card cursor-pointer z-10"
                    onClick={() => setExpandedGrade(expandedGrade === grade ? null : grade)}
                  >
                    {grade}
                  </div>

                  {/* Header row */}
                  <button
                    onClick={() => setExpandedGrade(expandedGrade === grade ? null : grade)}
                    className="w-full flex items-center justify-between px-5 py-4 rounded-2xl glass-card border border-border/50 hover:border-primary/30 transition-all duration-200"
                    aria-expanded={expandedGrade === grade}
                  >
                    <div className="text-left">
                      <p className="font-semibold text-foreground">{gradeLabels[grade]}</p>
                      <p className="text-xs text-muted-foreground">{courseList.length} {courseList.length === 1 ? "course" : "courses"}</p>
                    </div>
                    <motion.div animate={{ rotate: expandedGrade === grade ? 90 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </motion.div>
                  </button>

                  {/* Courses */}
                  <motion.div
                    initial={false}
                    animate={{ height: expandedGrade === grade ? "auto" : 0, opacity: expandedGrade === grade ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden mt-3"
                  >
                    {courseList.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {courseList.map((course, ci) => (
                          <motion.div
                            key={ci}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: ci * 0.04 }}
                          >
                            <div className="glass-card rounded-xl p-3.5 border border-border/50 hover:border-primary/30 flex items-center gap-3 transition-all duration-200">
                              <div className="w-7 h-7 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0">
                                <course.icon className="h-3.5 w-3.5 text-primary" />
                              </div>
                              <span className="text-sm font-medium text-foreground/80">{course.name}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center py-8 glass-card rounded-2xl border border-border/50 text-center">
                        <AlertCircle className="h-10 w-10 text-muted-foreground/40 mb-3" />
                        <p className="font-semibold text-foreground">No classes yet</p>
                        <p className="text-sm text-muted-foreground mt-1">Stay tuned — good things take planning.</p>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ─── Certifications ──────────────────────────────────────── */}
          <section className="mb-20">
            <SectionLabel>Certifications & Exams</SectionLabel>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                <Award className="h-4.5 w-4.5 text-blue-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Credentials</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className={`glass-card rounded-2xl p-6 border ${cert.border} hover:shadow-card-hover transition-all duration-300`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${cert.bg} flex items-center justify-center`}>
                        <cert.icon className={`h-6 w-6 ${cert.iconColor}`} />
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{cert.date}</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{cert.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{cert.type}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                      Score: {cert.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ─── Academic Interests ──────────────────────────────────── */}
          <section>
            <SectionLabel>Academic Interests</SectionLabel>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                <Target className="h-4.5 w-4.5 text-amber-500" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">What Excites Me Most</h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-center">
              {/* Radar chart */}
              <motion.div
                className="flex-1 h-80 w-full"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="glass-card rounded-2xl p-6 border border-border/50 h-full">
                  <Radar data={radarData} options={radarOptions} />
                </div>
              </motion.div>

              {/* Top 3 */}
              <div className="flex-1 space-y-4">
                {topInterests.map((interest, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="glass-card rounded-2xl p-5 border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-200">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-foreground">{interest.subject}</p>
                        <span className="text-xs font-bold text-primary">{interest.level}/10</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{interest.description}</p>
                      <div className="mt-3 skill-bar-track bg-indigo-100">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-violet-500"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${interest.level * 10}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
