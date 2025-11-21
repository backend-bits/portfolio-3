"use client"

import { motion } from "framer-motion"
import { Sun, Moon } from "lucide-react"
import { useTheme } from "@/contexts/theme-context"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className={`fixed bottom-6 left-6 z-50 p-3 rounded-full border transition-all duration-300 ${
        theme === "dark"
          ? "bg-black/20 border-white/10 text-white hover:bg-white/10"
          : "bg-white/80 border-gray-200 text-gray-800 hover:bg-white shadow-lg"
      } backdrop-blur-md`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div initial={false} animate={{ rotate: theme === "dark" ? 0 : 180 }} transition={{ duration: 0.3 }}>
        {theme === "dark" ?  <Moon className="w-5 h-5" /> :<Sun className="w-5 h-5" /> }
      </motion.div>
    </motion.button>
  )
}
