"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import {
  BookOpen,
  Calculator,
  Globe,
  Beaker,
  GraduationCap,
  BarChart,
  BookMarked,
  Layers,
  AlertCircle,
  FileText,
  Music,
  Award,
  ChevronRight,
  Brain,
  TrendingUp,
  Target,
  Trophy,
  Medal,
} from "lucide-react"
import { Radar } from "react-chartjs-2"
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from "chart.js"

// Register ChartJS components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default function AcademicsPage() {
  const [hoveredSubject, setHoveredSubject] = useState<string | null>(null)
  const [expandedGrade, setExpandedGrade] = useState<string | null>("11th")
  const [expandedCert, setExpandedCert] = useState<number | null>(null)

  const courses = {
    "9th": [
      { name: "AP World History", icon: <Globe className="h-4 w-4" /> },
      { name: "Honors Bio", icon: <Beaker className="h-4 w-4" /> },
      { name: "Honors Algebra 2", icon: <Calculator className="h-4 w-4" /> },
      { name: "Honors English 9", icon: <BookOpen className="h-4 w-4" /> },
      { name: "PLTW Principles of Biomedical Sciences", icon: <Beaker className="h-4 w-4" /> },
      { name: "Spanish 2", icon: <Globe className="h-4 w-4" /> },
      { name: "Orchestra", icon: <Music className="h-4 w-4" /> },
    ],
    "10th": [
      { name: "AP Precalculus", icon: <Calculator className="h-4 w-4" /> },
      { name: "AP Seminar", icon: <BookOpen className="h-4 w-4" /> },
      { name: "AP Euro", icon: <Globe className="h-4 w-4" /> },
      { name: "AP Physics 1", icon: <Beaker className="h-4 w-4" /> },
      { name: "Honors Chem", icon: <Beaker className="h-4 w-4" /> },
      { name: "Spanish 3", icon: <Globe className="h-4 w-4" /> },
      { name: "PLTW HBS", icon: <Beaker className="h-4 w-4" /> },
    ],
    "11th": [
      { name: "AP Research", icon: <BookOpen className="h-4 w-4" /> },
      { name: "AP Calc BC", icon: <Calculator className="h-4 w-4" /> },
      { name: "AP Chem", icon: <Beaker className="h-4 w-4" /> },
      { name: "AP Bio", icon: <Beaker className="h-4 w-4" /> },
      { name: "IB US History", icon: <Globe className="h-4 w-4" /> },
      { name: "AP Gov", icon: <Globe className="h-4 w-4" /> },
      { name: "IB Theory of Knowledge", icon: <BookOpen className="h-4 w-4" /> },
      { name: "PLTW Medical Interventions", icon: <Beaker className="h-4 w-4" /> },
    ],
    "12th": [],
  }

  const certifications = [
    {
      name: "AP World History",
      type: "College Board",
      score: "4",
      date: "2024",
      icon: <Award className="h-6 w-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Web Dev Certification",
      type: "freeCodeCamp",
      score: "Completed",
      date: "2025",
      icon: <Trophy className="h-6 w-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Pravesha Exam",
      type: "Samskrita Bharati",
      score: "Pass",
      date: "2022",
      icon: <Medal className="h-6 w-6" />,
      color: "from-amber-500 to-orange-500",
    },
  ]

  const academicStats = [
    {
      title: "GPA (Weighted)",
      value: "4.3",
      icon: <GraduationCap className="h-8 w-8" />,
      color: "from-emerald-500 to-teal-500",
      description: "Cumulative weighted GPA",
    },
    {
      title: "AP Exams",
      value: "5",
      icon: <BookMarked className="h-8 w-8" />,
      color: "from-blue-500 to-cyan-500",
      description: "AP exams taken",
    },
    {
      title: "Avg. AP Score",
      value: "4.0",
      icon: <BarChart className="h-8 w-8" />,
      color: "from-purple-500 to-pink-500",
      description: "Average AP exam score",
    },
    {
      title: "Honors Classes",
      value: "4",
      icon: <Layers className="h-8 w-8" />,
      color: "from-amber-500 to-orange-500",
      description: "Honors level courses completed",
    },
    {
      title: "PSAT (Freshman)",
      value: "1300",
      icon: <FileText className="h-8 w-8" />,
      color: "from-indigo-500 to-purple-500",
      description: "out of 1440",
    },
    {
      title: "PSAT (Sophomore)",
      value: "1440",
      icon: <FileText className="h-8 w-8" />,
      color: "from-cyan-500 to-blue-500",
      description: "out of 1520",
    },
  ]

  const topInterests = [
    {
      subject: "Life Sciences",
      level: 10,
      description: "Passionate about biology and health sciences",
      color: "from-green-500 to-emerald-500",
    },
    {
      subject: "Business",
      level: 9,
      description: "Interested in entrepreneurship and business strategies",
      color: "from-blue-500 to-cyan-500",
    },
    {
      subject: "Physical Sciences",
      level: 8,
      description: "Fascinated by physics and chemistry",
      color: "from-purple-500 to-pink-500",
    },
  ]

  // Randomized academic interests for radar chart
  const academicInterests = [
    { subject: "Art/Design", level: 4, description: "Enjoy creative expression and visual aesthetics" },
    { subject: "Life Sciences", level: 10, description: "Passionate about biology and health sciences" },
    { subject: "English/Literature", level: 2, description: "Reading and analyzing texts" },
    { subject: "Technology/Engineering", level: 7, description: "Enjoy building and creating with technology" },
    { subject: "History", level: 2, description: "Learning about past events and their impact" },
    { subject: "Business", level: 9, description: "Interested in entrepreneurship and business strategies" },
    { subject: "Mathematics", level: 6, description: "Appreciate the logic and problem-solving of mathematics" },
    { subject: "Physical Sciences", level: 8, description: "Fascinated by physics and chemistry" },
  ]

  // Prepare data for radar chart
  const radarData = {
    labels: academicInterests.map((interest) => interest.subject),
    datasets: [
      {
        label: "Interest Level",
        data: academicInterests.map((interest) => interest.level),
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 3,
        pointBackgroundColor: "rgba(59, 130, 246, 1)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgba(59, 130, 246, 1)",
        pointRadius: 6,
        pointHoverRadius: 8,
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
          color: "rgba(148, 163, 184, 0.8)",
        },
        grid: {
          color: "rgba(148, 163, 184, 0.2)",
        },
        angleLines: {
          color: "rgba(148, 163, 184, 0.2)",
        },
        pointLabels: {
          font: {
            size: 12,
          },
          color: "rgba(148, 163, 184, 1)",
        },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (context: any) => {
            return `Interest Level: ${context.raw}/10`
          },
        },
      },
      legend: {
        display: false,
      },
    },
    maintainAspectRatio: false,
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10"></div>
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl"></div>

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <Badge className="mb-4 px-6 py-3 text-sm bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 rounded-full shadow-lg">
              <Brain className="h-4 w-4 mr-2" />
              My Education
            </Badge>
            <h1 className="text-5xl font-bold mb-6 font-heading bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Academics
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              An overview of my academic journey, coursework, assessments, and intellectual interests.
            </p>
          </motion.div>

          {/* Academic Stats - Modern Card Layout */}
          <section className="mb-20">
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 mr-4">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Academic Performance
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {academicStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <div className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="glass p-8 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 relative z-10 h-full">
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`p-4 rounded-2xl bg-gradient-to-r ${stat.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        >
                          {stat.icon}
                        </div>
                        <div className="text-right">
                          <div
                            className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}
                          >
                            {stat.value}
                          </div>
                          <div className="text-sm text-slate-400">{stat.description}</div>
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {stat.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Coursework - Timeline */}
          <section className="mb-20 relative">
            <div className="absolute inset-0 bg-dots opacity-10"></div>
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 mr-4">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Academic Journey
              </h2>
            </div>

            <div className="space-y-6 relative">
              {/* Vertical timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full ml-6 md:ml-8"></div>

              {Object.entries(courses).map(([grade, courseList], gradeIndex) => (
                <motion.div
                  key={grade}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: gradeIndex * 0.1 }}
                  className="relative"
                >
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => setExpandedGrade(expandedGrade === grade ? null : grade)}
                  >
                    {/* Timeline node */}
                    <motion.div
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold z-10 shadow-lg shadow-purple-500/20"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {grade}
                    </motion.div>

                    {/* Grade header */}
                    <div className="ml-4 flex-grow">
                      <h3 className="text-xl font-medium text-white">
                        {grade === "9th"
                          ? "Freshman Year"
                          : grade === "10th"
                            ? "Sophomore Year"
                            : grade === "11th"
                              ? "Junior Year"
                              : "Senior Year"}
                      </h3>
                      <p className="text-slate-400">
                        {courseList.length} {courseList.length === 1 ? "course" : "courses"}
                      </p>
                    </div>

                    {/* Expand/collapse icon */}
                    <motion.div animate={{ rotate: expandedGrade === grade ? 90 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronRight className="h-6 w-6 text-slate-400" />
                    </motion.div>
                  </div>

                  {/* Course list */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedGrade === grade ? "auto" : 0,
                      opacity: expandedGrade === grade ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden ml-16 md:ml-20 mt-4"
                  >
                    {courseList.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {courseList.map((course, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.03, y: -3 }}
                          >
                            <div className="glass p-4 rounded-lg border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 h-full">
                              <div className="flex items-center">
                                <div className="p-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 mr-3">
                                  {course.icon}
                                </div>
                                <h4 className="text-white font-medium">{course.name}</h4>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-8 text-center glass p-6 rounded-lg border border-slate-700/50">
                        <AlertCircle className="h-12 w-12 text-slate-500 mb-4" />
                        <h3 className="text-xl font-medium text-white mb-2">No Classes Yet</h3>
                        <p className="text-slate-400 max-w-md">
                          I haven't taken these classes yet. Check back later to see what courses I'll be taking!
                        </p>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Certifications & Exams - Floating Cards */}
          <section className="mb-20 relative">
            <div className="absolute inset-0 bg-grid opacity-10"></div>
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 mr-4">
                <Award className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Certifications & Exams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((certification, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group"
                >
                  <div className="glass p-6 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-r ${certification.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        {certification.icon}
                      </div>
                      <Badge className={`bg-gradient-to-r ${certification.color} text-white border-0`}>
                        {certification.date}
                      </Badge>
                    </div>
                    <h3 className="text-lg font-medium mb-2 text-white group-hover:text-blue-400 transition-colors">
                      {certification.name}
                    </h3>
                    <p className="text-slate-400 text-sm mb-3">{certification.type}</p>
                    <div className="flex items-center">
                      <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30">
                        Score: {certification.score}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Academic Interests - Interactive Radar Chart */}
          <section>
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 mr-4">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Academic Interests
              </h2>
            </div>
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <motion.div
                className="flex-1 h-[400px] w-full"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="glass p-6 rounded-xl border border-slate-700/50 h-full">
                  <Radar data={radarData} options={radarOptions as any} />
                </div>
              </motion.div>
              <div className="flex-1">
                <h3 className="text-xl font-medium mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Top Academic Interests
                </h3>
                <div className="space-y-4">
                  {topInterests.map((interest, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onMouseEnter={() => setHoveredSubject(interest.subject)}
                      onMouseLeave={() => setHoveredSubject(null)}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className={`glass p-4 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 cursor-pointer ${
                        hoveredSubject === interest.subject ? "shadow-lg shadow-blue-500/20" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-white">{interest.subject}</h4>
                        <div className="flex items-center">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-6 mx-0.5 rounded-full transition-all duration-300 ${
                                i < interest.level ? `bg-gradient-to-t ${interest.color}` : "bg-slate-700"
                              }`}
                            ></div>
                          ))}
                        </div>
                      </div>
                      <motion.p
                        className={`text-sm text-slate-400 transition-all duration-300 ${
                          hoveredSubject === interest.subject
                            ? "opacity-100 max-h-20"
                            : "opacity-70 max-h-0 overflow-hidden"
                        }`}
                        animate={{
                          opacity: hoveredSubject === interest.subject ? 1 : 0.7,
                          maxHeight: hoveredSubject === interest.subject ? 80 : 0,
                        }}
                      >
                        {interest.description}
                      </motion.p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
