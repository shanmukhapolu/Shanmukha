"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, Zap } from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"
import { motion, useScroll } from "framer-motion"

export default function Header() {
  const pathname = usePathname()
  const isMobile = useMobile()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Add scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Academics", path: "/academics" },
    { name: "Activities", path: "/activities" },
    { name: "Contact", path: "/contact" },
  ]

  return (
    <motion.header
      className={`fixed top-0 z-50 w-full transition-all duration-300 border-b border-white/10 backdrop-blur-xl ${
        isScrolled ? "shadow-2xl shadow-purple-500/10" : ""
      }`}
      style={{
        backgroundColor: `rgba(15, 23, 42, 0.98)`,
      }}
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center space-x-2 group">
              <motion.div
                className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Zap className="h-5 w-5 text-white" />
              </motion.div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-heading">
                Shanmukha Polu
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          {!isMobile && (
            <motion.nav
              className="flex items-center space-x-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={item.path}
                    className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 group ${
                      pathname === item.path ? "text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {pathname === item.path ? (
                      <motion.div
                        className="absolute inset-0 z-0 rounded-md bg-purple-500/20 backdrop-blur-sm"
                        layoutId="activeNav"
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                    ) : (
                      <motion.div className="absolute inset-0 z-0 rounded-md bg-purple-500/10 backdrop-blur-sm group-hover:bg-purple-500/20 transition-colors duration-300" />
                    )}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              className="text-slate-300 hover:text-white hover:bg-white/10"
            >
              <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </motion.div>
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobile && (
        <motion.div
          className={`fixed inset-x-0 top-16 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 ${
            isMenuOpen ? "block" : "hidden"
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : -10 }}
          transition={{ duration: 0.3 }}
        >
          <nav className="container mx-auto max-w-6xl px-4 py-6 flex flex-col space-y-2">
            {navItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <Link
                  href={item.path}
                  className={`relative block px-4 py-3 text-lg font-medium transition-all duration-300 ${
                    pathname === item.path ? "text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {pathname === item.path && (
                    <motion.div
                      className="absolute inset-0 z-0 rounded-md bg-purple-500/20 backdrop-blur-sm"
                      layoutId="mobileActiveNav"
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
