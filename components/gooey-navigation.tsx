"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Home, User, Code, Award, GraduationCap, Mail } from "lucide-react"
import { useTheme } from "@/contexts/theme-context"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: Code },
  { href: "/skills", label: "Skills", icon: Award },
  { href: "/education", label: "Education", icon: GraduationCap },
  { href: "/contact", label: "Contact", icon: Mail },
]

export function GooeyNavigation() {
  const pathname = usePathname()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const { theme } = useTheme()

  const navBg = theme === "dark" ? "bg-black/20" : "bg-white/80"
  const navBorder = theme === "dark" ? "border-white/10" : "border-gray-200"
  const activeColor = theme === "dark" ? "bg-blue-500" : "bg-blue-600"
  const textColor = theme === "dark" ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
  const hoverBg = theme === "dark" ? "hover:bg-white/10" : "hover:bg-gray-100"
  const tooltipBg = theme === "dark" ? "bg-black/80 text-white" : "bg-gray-900 text-white"

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <motion.nav
        className={`flex items-center gap-2 ${navBg} backdrop-blur-md border ${navBorder} rounded-full p-2 shadow-lg`}
        style={{
          filter: "url(#gooey)",
        }}
      >
        <svg style={{ position: "absolute", width: 0, height: 0 }}>
          <defs>
            <filter id="gooey">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                result="gooey"
              />
              <feBlend in="SourceGraphic" in2="gooey" />
            </filter>
          </defs>
        </svg>

        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          const isHovered = hoveredIndex === index

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                  isActive ? `${activeColor} text-white` : `${textColor} ${hoverBg}`
                }`}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-5 h-5" />

                {/* Tooltip */}
                <motion.div
                  className={`absolute -bottom-12 left-1/2 transform -translate-x-1/2 ${tooltipBg} text-xs px-2 py-1 rounded whitespace-nowrap`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    y: isHovered ? 0 : -10,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.div>

                {/* Gooey blob effect */}
                {(isActive || isHovered) && (
                  <motion.div
                    className="absolute inset-0 bg-blue-500/30 rounded-full -z-10"
                    layoutId="gooey-blob"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.div>
            </Link>
          )
        })}
      </motion.nav>
    </div>
  )
}
