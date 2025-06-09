"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  Users,
  Award,
  Heart,
  Clock,
  Briefcase,
  Lightbulb,
  Code,
  Building,
  Trophy,
  Medal,
  BookOpen,
  Beaker,
  Sparkles,
  Star,
  Target,
  ChevronDown,
} from "lucide-react"

export default function ActivitiesPage() {
  const [activeTab, setActiveTab] = useState("extracurriculars")
  const [expandedItem, setExpandedItem] = useState<number | null>(null)

  const activityStats = [
    {
      title: "Volunteer Hours",
      value: "411",
      icon: <Clock className="h-5 w-5" />,
      color: "from-blue-500 to-cyan-500",
      description: "Community service hours",
    },
    {
      title: "Clubs & Activities",
      value: "6",
      icon: <Users className="h-5 w-5" />,
      color: "from-green-500 to-emerald-500",
      description: "Active memberships",
    },
    {
      title: "Years in Student Gov",
      value: "5",
      icon: <Building className="h-5 w-5" />,
      color: "from-purple-500 to-pink-500",
      description: "Leadership experience",
    },
    {
      title: "Leadership Positions",
      value: "4",
      icon: <Briefcase className="h-5 w-5" />,
      color: "from-amber-500 to-orange-500",
      description: "Officer roles held",
    },
    {
      title: "Scholar Athlete Awards",
      value: "4",
      icon: <Trophy className="h-5 w-5" />,
      color: "from-red-500 to-pink-500",
      description: "Academic excellence",
    },
    {
      title: "PVSA Awards",
      value: "3",
      icon: <Medal className="h-5 w-5" />,
      color: "from-indigo-500 to-purple-500",
      description: "Presidential recognition",
    },
  ]

  const extracurriculars = [
    {
      name: "Spell Bowl Club",
      role: "Treasurer",
      period: "2024-Present",
      description: "Manage the club's finances and help organize team participation in spelling competitions.",
      achievements: ["State Competitor", "Near Perfect Score"],
      skills: ["Financial Management", "Team Coordination"],
      icon: <BookOpen className="h-5 w-5" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Web Dev Club",
      role: "Officer",
      period: "2024-2025",
      description: "Organize coding competitions and lead club members in collaborative coding challenges.",
      achievements: ["Helped members learn how to code", "Organized coding competitions"],
      skills: ["Event Planning", "Coding"],
      icon: <Code className="h-5 w-5" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Science Olympiad",
      role: "Member",
      period: "2023-Present",
      description: "Compete in regional science events in subjects like Experimental Design, Anatomy, and Fossils.",
      achievements: ["6th place in Experimental Design", "7th in Anatomy", "7th in Fossils"],
      skills: ["Analytical Thinking", "Problem-Solving"],
      icon: <Beaker className="h-5 w-5" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "HOSA",
      role: "Member",
      period: "2023-Present",
      description:
        "Participate in a healthcare-related competition, focusing on medical knowledge and problem-solving.",
      achievements: ["SLC Event Finalist", "SLC Event Top 3 Placer"],
      skills: ["Medical Knowledge", "Critical Thinking"],
      icon: <Heart className="h-5 w-5" />,
      color: "from-red-500 to-pink-500",
    },
    {
      name: "Giving Hope",
      role: "Member",
      period: "2024-Present",
      description: "Plan and execute fundraising events to support orphans from India.",
      achievements: ["Raised money for orphans in India", "Planned events like Diwali and Holi"],
      skills: ["Fundraising", "Cultural Awareness"],
      icon: <Heart className="h-5 w-5" />,
      color: "from-amber-500 to-orange-500",
    },
  ]

  const leadership = [
    {
      role: "Senate",
      organization: "CHS Senate",
      period: "2023-2024",
      responsibilities: [
        "Plan and organize school-wide events such as Homecoming, Winter Formal",
        "Coordinate fundraising efforts like the Care-to-Share fundraiser and blood drives",
        "Organize and manage Brain Games and staff appreciations",
        "Collaborate with school administration and student body to ensure smooth event execution",
      ],
      impact: "Successfully organized multiple school-wide events enhancing student engagement and community spirit.",
      icon: <Users className="h-5 w-5" />,
      color: "from-blue-500 to-purple-500",
    },
    {
      role: "Treasurer",
      organization: "CHS Spell Bowl Club",
      period: "2023-Present",
      responsibilities: [
        "Manage and track the club's budget",
        "Organize fundraising events to support club expenses",
        "Provide regular financial updates to club members and advisors",
        "Coordinate financial contributions for travel and event expenses",
      ],
      impact: "Maintained accurate financial records and secured funding for club activities and competitions.",
      icon: <Briefcase className="h-5 w-5" />,
      color: "from-emerald-500 to-teal-500",
    },
    {
      role: "Officer",
      organization: "CHS Web Dev Club",
      period: "2024-2025",
      responsibilities: [
        "Lead coding workshops and tutorials for club members",
        "Plan and organize coding challenges and contests",
        "Assist in organizing and promoting club events",
        "Provide guidance and support to members in improving their coding skills",
      ],
      impact: "Increased club membership and engagement through innovative programming and mentorship.",
      icon: <Code className="h-5 w-5" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      role: "Council Member",
      organization: "Teen Library Council",
      period: "2022-Present",
      responsibilities: [
        "Attend monthly meetings to discuss books, movies, music, and library issues related to teens",
        "Nominate books for the library's Choice Picks collection and write featured book reviews",
        "Assist with planning and supporting library programs and activities",
        "Advocate for library programs and raise awareness about library services",
      ],
      impact: "Contributed to the development of teen-focused library programs and increased youth engagement.",
      icon: <BookOpen className="h-5 w-5" />,
      color: "from-cyan-500 to-blue-500",
    },
  ]

  const volunteering = [
    {
      organization: "Carmel Clay Library",
      role: "Teen Volunteer",
      period: "2022-Present",
      description: "Assist with library programs and tasks, including event setup, activity preparation.",
      hours: 100,
      impact:
        "Enhanced community engagement by contributing to the successful execution of multiple teen-focused library events.",
      icon: <BookOpen className="h-5 w-5" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      organization: "SEWA International",
      role: "LEAD Volunteer",
      period: "2024",
      description:
        "Participated in the LEAD program, focusing on community service projects such as event volunteering and fundraising events to support local initiatives.",
      hours: 120,
      impact:
        "Contributed to the betterment of the community through active involvement in projects that addressed humanitarian needs.",
      icon: <Heart className="h-5 w-5" />,
      color: "from-red-500 to-pink-500",
    },
    {
      organization: "Upchieve",
      role: "Volunteer Tutor",
      period: "2024-Present",
      description:
        "Provide one-on-one virtual tutoring to middle and high school students from low-income backgrounds in subjects like math, science, and college preparation.",
      hours: 100,
      impact:
        "Supported students in improving academic performance and confidence, contributing to their readiness for higher education opportunities.",
      icon: <Lightbulb className="h-5 w-5" />,
      color: "from-amber-500 to-orange-500",
    },
  ]

  const awards = [
    {
      name: "HOSA Event Top 3",
      issuer: "Indiana HOSA",
      date: "2025",
      description: "Placed in the top 3 at the HOSA State Leadership Conference, earning qualification for the ILC.",
      icon: <Award className="h-5 w-5" />,
      color: "from-yellow-500 to-amber-500",
    },
    {
      name: "Perfect Attendance",
      issuer: "Carmel High School",
      date: "2024",
      description: "Recognized for maintaining perfect attendance with zero absences throughout the first semester.",
      icon: <Star className="h-5 w-5" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Sewa PVSA Gold Award",
      issuer: "Sewa International",
      date: "2024",
      description:
        "Honored with the President's Volunteer Service Award (Gold Level) for completing 120+ hours of impactful community service through SEWA.",
      icon: <Medal className="h-5 w-5" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Upchieve PVSA Gold Award",
      issuer: "Upchieve",
      date: "2025",
      description:
        "Earned the President's Volunteer Service Award (Gold Level) for contributing over 100 hours of academic tutoring to underserved students.",
      icon: <Trophy className="h-5 w-5" />,
      color: "from-purple-500 to-pink-500",
    },
  ]

  const initiatives = [
    {
      name: "Research Paper",
      description:
        "Co-authored a systematic review comparing the efficacy, safety, and long-term outcomes of bariatric surgery versus tirzepatide.",
      period: "2024-2025",
      outcomes: [
        "Conducted comprehensive literature review",
        "Analyzed clinical trial data and outcomes",
        "Collaborated with research partners on findings",
      ],
      image: "/placeholder.svg?height=400&width=600",
      color: "from-blue-500 to-purple-500",
    },
    {
      name: "Nat Geo Slingshot Challenge",
      description:
        "Collaborated with a friend to develop a project addressing bee population decline in Indiana for the National Geographic Slingshot Challenge.",
      period: "2025",
      outcomes: [
        "Researched local bee population issues",
        "Developed practical conservation strategies",
        "Created presentation materials for competition",
      ],
      image: "/placeholder.svg?height=400&width=600",
      color: "from-green-500 to-emerald-500",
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

  const tabData = [
    {
      id: "extracurriculars",
      label: "Extracurriculars",
      icon: <Users className="h-4 w-4" />,
      color: "from-blue-500/20 to-cyan-500/20 border-blue-500",
    },
    {
      id: "leadership",
      label: "Leadership",
      icon: <Briefcase className="h-4 w-4" />,
      color: "from-purple-500/20 to-pink-500/20 border-purple-500",
    },
    {
      id: "volunteering",
      label: "Volunteering",
      icon: <Heart className="h-4 w-4" />,
      color: "from-green-500/20 to-emerald-500/20 border-green-500",
    },
    {
      id: "awards",
      label: "Awards",
      icon: <Award className="h-4 w-4" />,
      color: "from-amber-500/20 to-orange-500/20 border-amber-500",
    },
    {
      id: "initiatives",
      label: "Initiatives",
      icon: <Lightbulb className="h-4 w-4" />,
      color: "from-indigo-500/20 to-blue-500/20 border-indigo-500",
    },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case "extracurriculars":
        return (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {extracurriculars.map((activity, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                className="cursor-pointer"
              >
                <div className="glass p-6 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 h-full group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${activity.color} text-white group-hover:scale-110 transition-transform duration-300 mr-3`}
                      >
                        {activity.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-white group-hover:text-blue-400 transition-colors">
                          {activity.name}
                        </h3>
                        <p className={`font-medium bg-gradient-to-r ${activity.color} bg-clip-text text-transparent`}>
                          {activity.role}
                        </p>
                      </div>
                    </div>
                    <motion.div animate={{ rotate: expandedItem === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedItem === index ? "auto" : 0,
                      opacity: expandedItem === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-300 mb-4 text-sm leading-relaxed">{activity.description}</p>

                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-slate-400 mb-2">Achievements:</h4>
                      <ul className="space-y-1 text-slate-300 text-sm">
                        {activity.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start">
                            <span className={`mr-2 bg-gradient-to-r ${activity.color} bg-clip-text text-transparent`}>
                              •
                            </span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-slate-400 mb-2">Skills Developed:</h4>
                      <div className="flex flex-wrap gap-2">
                        {activity.skills.map((skill, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="bg-slate-800/50 border-slate-600/50 text-slate-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {expandedItem !== index && (
                    <div className="mt-2">
                      <Badge className={`bg-gradient-to-r ${activity.color} text-white border-0`}>
                        {activity.period}
                      </Badge>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )

      case "leadership":
        return (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {leadership.map((role, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                className="cursor-pointer"
              >
                <div className="glass p-6 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 h-full group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${role.color} text-white group-hover:scale-110 transition-transform duration-300 mr-3`}
                      >
                        {role.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-white group-hover:text-purple-400 transition-colors">
                          {role.role}
                        </h3>
                        <p className={`font-medium bg-gradient-to-r ${role.color} bg-clip-text text-transparent`}>
                          {role.organization}
                        </p>
                      </div>
                    </div>
                    <motion.div animate={{ rotate: expandedItem === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedItem === index ? "auto" : 0,
                      opacity: expandedItem === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-slate-400 mb-2">Responsibilities:</h4>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        {role.responsibilities.map((responsibility, i) => (
                          <li key={i} className="flex items-start">
                            <span className={`mr-2 bg-gradient-to-r ${role.color} bg-clip-text text-transparent`}>
                              •
                            </span>
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="glass p-3 rounded-lg border border-slate-600/30">
                      <h4 className="text-sm font-medium text-purple-300 mb-1">Impact:</h4>
                      <p className="text-slate-300 text-sm">{role.impact}</p>
                    </div>
                  </motion.div>

                  {expandedItem !== index && (
                    <div className="mt-2">
                      <Badge className={`bg-gradient-to-r ${role.color} text-white border-0`}>{role.period}</Badge>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )

      case "volunteering":
        return (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {volunteering.map((volunteer, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                className="cursor-pointer"
              >
                <div className="glass p-6 rounded-xl border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 h-full group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${volunteer.color} text-white group-hover:scale-110 transition-transform duration-300 mr-3`}
                      >
                        {volunteer.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-white group-hover:text-green-400 transition-colors">
                          {volunteer.organization}
                        </h3>
                        <p className={`font-medium bg-gradient-to-r ${volunteer.color} bg-clip-text text-transparent`}>
                          {volunteer.role}
                        </p>
                      </div>
                    </div>
                    <motion.div animate={{ rotate: expandedItem === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedItem === index ? "auto" : 0,
                      opacity: expandedItem === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-300 mb-4 text-sm leading-relaxed">{volunteer.description}</p>

                    <div className="flex items-center text-slate-400 mb-4">
                      <Clock className="h-4 w-4 mr-2 text-blue-400" />
                      <span className="font-medium">{volunteer.hours} hours</span>
                    </div>

                    <div className="glass p-3 rounded-lg border border-slate-600/30">
                      <h4 className="text-sm font-medium text-green-300 mb-1">Impact:</h4>
                      <p className="text-slate-300 text-sm">{volunteer.impact}</p>
                    </div>
                  </motion.div>

                  {expandedItem !== index && (
                    <div className="mt-2">
                      <Badge className={`bg-gradient-to-r ${volunteer.color} text-white border-0`}>
                        {volunteer.period}
                      </Badge>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )

      case "awards":
        return (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {awards.map((award, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setExpandedItem(expandedItem === index ? null : index)}
                className="cursor-pointer"
              >
                <div className="glass p-6 rounded-xl border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 h-full group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${award.color} text-white group-hover:scale-110 transition-transform duration-300 mr-3`}
                      >
                        {award.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-white group-hover:text-amber-400 transition-colors">
                          {award.name}
                        </h3>
                        <p className={`font-medium bg-gradient-to-r ${award.color} bg-clip-text text-transparent`}>
                          {award.issuer}
                        </p>
                      </div>
                    </div>
                    <motion.div animate={{ rotate: expandedItem === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedItem === index ? "auto" : 0,
                      opacity: expandedItem === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-300 text-sm leading-relaxed">{award.description}</p>
                  </motion.div>

                  {expandedItem !== index && (
                    <div className="mt-2">
                      <Badge className={`bg-gradient-to-r ${award.color} text-white border-0`}>{award.date}</Badge>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )

      case "initiatives":
        return (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {initiatives.map((initiative, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -5 }}
                className="cursor-pointer"
                onClick={() => setExpandedItem(expandedItem === index ? null : index)}
              >
                <div className="glass rounded-xl border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 overflow-hidden h-full group">
                  <div className="relative h-48 w-full">
                    <Image
                      src={initiative.image || "/placeholder.svg"}
                      alt={initiative.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end">
                      <div className="p-4 w-full">
                        <Badge className={`bg-gradient-to-r ${initiative.color} text-white border-0 mb-2`}>
                          {initiative.period}
                        </Badge>
                        <h3 className="text-xl font-medium text-white group-hover:text-indigo-400 transition-colors">
                          {initiative.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-medium text-white">Project Details</h4>
                      <motion.div animate={{ rotate: expandedItem === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                      </motion.div>
                    </div>

                    <p className="text-slate-300 mb-4 text-sm leading-relaxed">{initiative.description}</p>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: expandedItem === index ? "auto" : 0,
                        opacity: expandedItem === index ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div>
                        <h4 className="text-sm font-medium text-slate-400 mb-2">Outcomes:</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          {initiative.outcomes.map((outcome, i) => (
                            <li key={i} className="flex items-start">
                              <span
                                className={`mr-2 bg-gradient-to-r ${initiative.color} bg-clip-text text-transparent`}
                              >
                                •
                              </span>
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-pink-900/20 min-h-screen">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-10"></div>
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl"></div>
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full bg-pink-500/10 blur-3xl"></div>

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <Badge className="mb-4 px-6 py-3 text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 rounded-full shadow-lg">
              <Sparkles className="h-4 w-4 mr-2" />
              Beyond Academics
            </Badge>
            <h1 className="text-5xl font-bold mb-6 font-heading bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Activities & Involvement
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              Exploring my extracurricular activities, leadership roles, community service, and personal initiatives.
            </p>
          </motion.div>

          {/* Activity Stats - Hexagonal Grid */}
          <section className="mb-16">
            <div className="flex items-center mb-8">
              <div className="p-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mr-4">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-semibold font-heading bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Impact Overview
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {activityStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="glass p-4 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 relative z-10 h-full flex flex-col items-center justify-center text-center">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${stat.color} mb-3`}>{stat.icon}</div>
                      <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <p className="text-sm text-slate-300">{stat.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Tabs Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-12"
          >
            <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-2 max-w-5xl mx-auto bg-slate-800/50 border border-slate-700/50 p-2 rounded-xl">
              {tabData.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setExpandedItem(null)
                  }}
                  className={`px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 ${
                    activeTab === tab.id
                      ? `bg-gradient-to-r ${tab.color} text-white border-b-2`
                      : "text-slate-400 hover:text-white hover:bg-slate-700/30"
                  }`}
                >
                  {tab.icon}
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden">{tab.label.substring(0, 4)}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content */}
          <div className="mb-12">{renderTabContent()}</div>
        </div>
      </div>
    </div>
  )
}
