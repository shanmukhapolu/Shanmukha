"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users, Award, Heart, Clock, Briefcase, Lightbulb, Code, Building,
  Trophy, Medal, BookOpen, Beaker, Star, Target, ChevronDown,
} from "lucide-react"

/* ─── types & data ─────────────────────────────────────────────────────── */
const activityStats = [
  { title: "Volunteer Hours", value: "411+", icon: Clock, bg: "bg-indigo-50", iconColor: "text-indigo-500", border: "border-indigo-100", description: "Not a typo. Yes, really." },
  { title: "Clubs & Activities", value: "6", icon: Users, bg: "bg-teal-50", iconColor: "text-teal-500", border: "border-teal-100", description: "Active memberships" },
  { title: "Years in Student Gov", value: "5", icon: Building, bg: "bg-violet-50", iconColor: "text-violet-500", border: "border-violet-100", description: "Leadership since freshman year" },
  { title: "Leadership Positions", value: "4", icon: Briefcase, bg: "bg-amber-50", iconColor: "text-amber-500", border: "border-amber-100", description: "Officer roles held" },
  { title: "Scholar Athlete Awards", value: "4", icon: Trophy, bg: "bg-rose-50", iconColor: "text-rose-500", border: "border-rose-100", description: "Academic excellence" },
  { title: "PVSA Awards", value: "3", icon: Medal, bg: "bg-emerald-50", iconColor: "text-emerald-500", border: "border-emerald-100", description: "Presidential recognition" },
]

const extracurriculars = [
  {
    name: "Spell Bowl Club",
    role: "Treasurer",
    period: "2024–Present",
    description: "Manage club finances and help organize team participation in spelling competitions. Yes, spelling is a sport and I manage the budget.",
    achievements: ["State Competitor", "Near Perfect Score"],
    skills: ["Financial Management", "Team Coordination"],
    icon: BookOpen,
    colorClass: "indigo",
  },
  {
    name: "Web Dev Club",
    role: "Officer",
    period: "2024–2025",
    description: "Organize coding competitions and lead members through collaborative coding challenges. Basically the most fun club meeting you can have.",
    achievements: ["Helped members learn to code", "Organized coding competitions"],
    skills: ["Event Planning", "Coding"],
    icon: Code,
    colorClass: "violet",
  },
  {
    name: "Science Olympiad",
    role: "Member",
    period: "2023–Present",
    description: "Compete in regional science events across Experimental Design, Anatomy, and Fossils. Turns out anatomy is harder than it looks.",
    achievements: ["6th – Experimental Design", "7th – Anatomy", "7th – Fossils"],
    skills: ["Analytical Thinking", "Problem-Solving"],
    icon: Beaker,
    colorClass: "teal",
  },
  {
    name: "HOSA",
    role: "Member",
    period: "2023–Present",
    description: "Participate in healthcare competitions focusing on medical knowledge and problem-solving. Future doctor? Maybe. Future knower of medical things? Definitely.",
    achievements: ["SLC Event Finalist", "SLC Event Top 3 Placer"],
    skills: ["Medical Knowledge", "Critical Thinking"],
    icon: Heart,
    colorClass: "rose",
  },
  {
    name: "Giving Hope",
    role: "Member",
    period: "2024–Present",
    description: "Plan and execute fundraising events to support orphans in India. Organized Diwali and Holi events — culture + charity = a great combo.",
    achievements: ["Raised funds for orphans in India", "Planned Diwali and Holi events"],
    skills: ["Fundraising", "Cultural Awareness"],
    icon: Heart,
    colorClass: "amber",
  },
]

const leadership = [
  {
    role: "Senate",
    organization: "CHS Senate",
    period: "2023–2024",
    responsibilities: [
      "Organized Homecoming, Winter Formal, and other school-wide events",
      "Coordinated Care-to-Share fundraiser and blood drives",
      "Managed Brain Games and staff appreciations",
      "Collaborated with administration for smooth event execution",
    ],
    impact: "Organized multiple events that genuinely boosted school spirit and community engagement.",
    icon: Users,
    colorClass: "indigo",
  },
  {
    role: "Treasurer",
    organization: "CHS Spell Bowl Club",
    period: "2023–Present",
    responsibilities: [
      "Track and manage the club budget",
      "Organize fundraising events for club expenses",
      "Provide financial updates to members and advisors",
      "Coordinate funding for travel and competition costs",
    ],
    impact: "Maintained clean financial records and secured consistent funding — turns out money management is actually useful.",
    icon: Briefcase,
    colorClass: "emerald",
  },
  {
    role: "Officer",
    organization: "CHS Web Dev Club",
    period: "2024–2025",
    responsibilities: [
      "Led coding workshops and tutorials",
      "Planned and organized coding challenges",
      "Promoted and organized club events",
      "Mentored members on improving their coding skills",
    ],
    impact: "Increased membership and engagement by making coding fun — a minor miracle, some might say.",
    icon: Code,
    colorClass: "violet",
  },
  {
    role: "Council Member",
    organization: "Teen Library Council",
    period: "2022–Present",
    responsibilities: [
      "Monthly meetings on books, movies, and library teen issues",
      "Nominated books for Choice Picks and wrote featured reviews",
      "Assisted in planning library programs",
      "Advocated for library services and teen engagement",
    ],
    impact: "Contributed to teen-focused programs that got people to actually visit the library voluntarily.",
    icon: BookOpen,
    colorClass: "teal",
  },
]

const volunteering = [
  {
    organization: "Carmel Clay Library",
    role: "Teen Volunteer",
    period: "2022–Present",
    description: "Assist with library programs and tasks, including event setup and activity preparation. Libraries deserve more appreciation.",
    hours: 100,
    impact: "Enhanced community engagement through multiple successful teen-focused library events.",
    icon: BookOpen,
    colorClass: "indigo",
  },
  {
    organization: "SEWA International",
    role: "LEAD Volunteer",
    period: "2024",
    description: "Participated in the LEAD program — community service projects, event volunteering, and fundraising for local initiatives.",
    hours: 120,
    impact: "Contributed to humanitarian needs through active community involvement.",
    icon: Heart,
    colorClass: "rose",
  },
  {
    organization: "Upchieve",
    role: "Volunteer Tutor",
    period: "2024–Present",
    description: "One-on-one virtual tutoring for middle and high school students from low-income backgrounds in math, science, and college prep.",
    hours: 100,
    impact: "Supported students in improving confidence and academic performance — most rewarding 100 hours of my life.",
    icon: Lightbulb,
    colorClass: "amber",
  },
]

const awards = [
  { name: "HOSA Event Top 3", issuer: "Indiana HOSA", date: "2025", description: "Placed top 3 at the HOSA State Leadership Conference, earning a spot at the ILC.", icon: Award, colorClass: "amber" },
  { name: "Perfect Attendance", issuer: "Carmel High School", date: "2024", description: "Zero absences first semester. Dedication? Stubbornness? Probably both.", icon: Star, colorClass: "indigo" },
  { name: "Sewa PVSA Gold Award", issuer: "Sewa International", date: "2024", description: "Presidential Volunteer Service Award (Gold) for 120+ hours through SEWA.", icon: Medal, colorClass: "emerald" },
  { name: "Upchieve PVSA Gold Award", issuer: "Upchieve", date: "2025", description: "Presidential Volunteer Service Award (Gold) for 100+ hours of tutoring underserved students.", icon: Trophy, colorClass: "violet" },
]

const initiatives = [
  {
    name: "AP Research Paper",
    description: "Co-authored a systematic review comparing the efficacy, safety, and long-term outcomes of bariatric surgery versus tirzepatide.",
    period: "2024–2025",
    outcomes: ["Comprehensive literature review", "Clinical trial data analysis", "Collaborative research findings"],
    colorClass: "indigo",
    icon: Target,
  },
  {
    name: "Nat Geo Slingshot Challenge",
    description: "Collaborated to develop a project addressing bee population decline in Indiana for the National Geographic Slingshot Challenge.",
    period: "2025",
    outcomes: ["Researched local bee population issues", "Developed conservation strategies", "Created competition materials"],
    colorClass: "teal",
    icon: Lightbulb,
  },
]

type Tab = "extracurriculars" | "leadership" | "volunteering" | "awards" | "initiatives"

const tabData: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "extracurriculars", label: "Extracurriculars", icon: Users },
  { id: "leadership", label: "Leadership", icon: Briefcase },
  { id: "volunteering", label: "Volunteering", icon: Heart },
  { id: "awards", label: "Awards", icon: Award },
  { id: "initiatives", label: "Initiatives", icon: Lightbulb },
]

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string; badgeText: string }> = {
  indigo: { bg: "bg-indigo-50", border: "border-indigo-100", icon: "text-indigo-500", badge: "bg-indigo-50 border-indigo-200", badgeText: "text-indigo-700" },
  violet: { bg: "bg-violet-50", border: "border-violet-100", icon: "text-violet-500", badge: "bg-violet-50 border-violet-200", badgeText: "text-violet-700" },
  teal: { bg: "bg-teal-50", border: "border-teal-100", icon: "text-teal-500", badge: "bg-teal-50 border-teal-200", badgeText: "text-teal-700" },
  rose: { bg: "bg-rose-50", border: "border-rose-100", icon: "text-rose-500", badge: "bg-rose-50 border-rose-200", badgeText: "text-rose-700" },
  amber: { bg: "bg-amber-50", border: "border-amber-100", icon: "text-amber-500", badge: "bg-amber-50 border-amber-200", badgeText: "text-amber-700" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-100", icon: "text-emerald-500", badge: "bg-emerald-50 border-emerald-200", badgeText: "text-emerald-700" },
}

/* ─── expandable card ───────────────────────────────────────────────────── */
function ExpandableCard({
  title, subtitle, period, description, bullets, extra, colorClass, icon: Icon, expandedIndex, setExpanded, index,
}: {
  title: string; subtitle?: string; period: string; description: string; bullets?: string[]
  extra?: React.ReactNode; colorClass: string; icon: React.ElementType
  expandedIndex: number | null; setExpanded: (i: number | null) => void; index: number
}) {
  const c = colorMap[colorClass]
  const isOpen = expandedIndex === index
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <div
        className={`glass-card rounded-2xl border ${c.border} hover:shadow-card transition-all duration-200 overflow-hidden`}
      >
        <button
          className="w-full p-5 flex items-start justify-between gap-3 text-left"
          onClick={() => setExpanded(isOpen ? null : index)}
          aria-expanded={isOpen}
        >
          <div className="flex items-start gap-3 flex-1">
            <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
              <Icon className={`h-5 w-5 ${c.icon}`} />
            </div>
            <div>
              <p className="font-semibold text-foreground">{title}</p>
              {subtitle && <p className={`text-sm font-medium ${c.icon}`}>{subtitle}</p>}
              {!isOpen && (
                <span className={`inline-block mt-2 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${c.badge} ${c.badgeText}`}>
                  {period}
                </span>
              )}
            </div>
          </div>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="flex-shrink-0 mt-1">
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-0 space-y-4">
                <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border ${c.badge} ${c.badgeText}`}>
                  {period}
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                {bullets && (
                  <ul className="space-y-1.5">
                    {bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span className={`w-1.5 h-1.5 rounded-full ${c.bg} border ${c.border} flex-shrink-0 mt-1.5`} />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {extra}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

/* ─── page ──────────────────────────────────────────────────────────────── */
export default function ActivitiesPage() {
  const [activeTab, setActiveTab] = useState<Tab>("extracurriculars")
  const [expandedItem, setExpandedItem] = useState<number | null>(null)

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab)
    setExpandedItem(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50/30 via-background to-indigo-50/30">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light opacity-50 pointer-events-none" />
        <div className="absolute top-16 right-16 w-80 h-80 rounded-full bg-teal-200/20 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl px-4 py-24 relative z-10">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-sm font-semibold mb-5">
              <Users className="h-3.5 w-3.5" />
              Beyond the Classroom
            </span>
            <h1 className="text-5xl font-bold text-foreground mb-4 tracking-tight">Activities</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Clubs, leadership, volunteering, awards, and initiatives. Apparently sleeping is overrated when there&apos;s this much to do.
            </p>
          </motion.div>

          {/* Stats */}
          <section className="mb-16">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {activityStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                >
                  <div className={`glass-card rounded-2xl p-5 border ${stat.border} hover:shadow-card transition-all duration-200 flex items-center gap-3`}>
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                      <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs font-semibold text-foreground/70">{stat.title}</p>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Tab bar */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {tabData.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-primary/10 border-primary/30 text-primary shadow-soft"
                      : "border-border/50 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === "extracurriculars" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {extracurriculars.map((a, i) => (
                    <ExpandableCard
                      key={i} index={i} expandedIndex={expandedItem} setExpanded={setExpandedItem}
                      title={a.name} subtitle={a.role} period={a.period}
                      description={a.description} bullets={a.achievements}
                      colorClass={a.colorClass} icon={a.icon}
                      extra={
                        <div className="flex flex-wrap gap-2 pt-1">
                          {a.skills.map((s, si) => (
                            <span key={si} className="text-xs px-2.5 py-1 rounded-full bg-muted border border-border/50 text-muted-foreground font-medium">{s}</span>
                          ))}
                        </div>
                      }
                    />
                  ))}
                </div>
              )}

              {activeTab === "leadership" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {leadership.map((r, i) => (
                    <ExpandableCard
                      key={i} index={i} expandedIndex={expandedItem} setExpanded={setExpandedItem}
                      title={r.role} subtitle={r.organization} period={r.period}
                      description={r.impact} bullets={r.responsibilities}
                      colorClass={r.colorClass} icon={r.icon}
                    />
                  ))}
                </div>
              )}

              {activeTab === "volunteering" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {volunteering.map((v, i) => {
                    const c = colorMap[v.colorClass]
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ y: -4 }}
                      >
                        <div className={`glass-card rounded-2xl p-6 border ${c.border} hover:shadow-card-hover transition-all duration-300 h-full flex flex-col gap-4`}>
                          <div className="flex items-start justify-between">
                            <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center`}>
                              <v.icon className={`h-5 w-5 ${c.icon}`} />
                            </div>
                            <span className={`text-sm font-bold px-3 py-1 rounded-full border ${c.badge} ${c.badgeText}`}>
                              {v.hours}h
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{v.organization}</h3>
                            <p className={`text-sm font-medium ${c.icon} mb-1`}>{v.role}</p>
                            <p className="text-xs text-muted-foreground">{v.period}</p>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                          <div className={`text-xs p-3 rounded-xl ${c.bg} border ${c.border} text-foreground/70 leading-relaxed`}>
                            {v.impact}
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {activeTab === "awards" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {awards.map((a, i) => {
                    const c = colorMap[a.colorClass]
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ y: -4 }}
                      >
                        <div className={`glass-card rounded-2xl p-6 border ${c.border} hover:shadow-card-hover transition-all duration-300`}>
                          <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                              <a.icon className={`h-6 w-6 ${c.icon}`} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <h3 className="font-semibold text-foreground">{a.name}</h3>
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted border border-border/50 text-muted-foreground flex-shrink-0">{a.date}</span>
                              </div>
                              <p className="text-xs text-muted-foreground mb-2">{a.issuer}</p>
                              <p className="text-sm text-foreground/75 leading-relaxed">{a.description}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {activeTab === "initiatives" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {initiatives.map((init, i) => {
                    const c = colorMap[init.colorClass]
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -4 }}
                      >
                        <div className={`glass-card rounded-2xl p-6 border ${c.border} hover:shadow-card-hover transition-all duration-300`}>
                          <div className="flex items-start gap-3 mb-4">
                            <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                              <init.icon className={`h-5 w-5 ${c.icon}`} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{init.name}</h3>
                              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${c.badge} ${c.badgeText}`}>
                                {init.period}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{init.description}</p>
                          <ul className="space-y-2">
                            {init.outcomes.map((o, oi) => (
                              <li key={oi} className="flex items-start gap-2 text-sm text-foreground/80">
                                <span className={`w-1.5 h-1.5 rounded-full ${c.bg} border ${c.border} flex-shrink-0 mt-1.5`} />
                                {o}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
