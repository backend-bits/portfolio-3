"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Cloud, Zap, Trophy, Target, ChevronDown } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

const bentoItems = [
  {
    id: 1,
    title: "Full-Stack Development",
    description: "MERN stack expertise with modern frameworks",
    icon: <Code className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500",
    size: "col-span-2 row-span-1",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "Problem Solving",
    description: "DSA with Java & competitive programming",
    icon: <Zap className="w-6 h-6" />,
    color: "from-yellow-500 to-orange-500",
    size: "col-span-1 row-span-2",
    tags: ["Java", "Algorithms", "Data Structures"],
  },
  {
    id: 3,
    title: "Cloud Computing",
    description: "AWS certified with hands-on experience",
    icon: <Cloud className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500",
    size: "col-span-1 row-span-1",
    tags: ["AWS", "EC2", "S3"],
  },
  {
    id: 4,
    title: "Database Design",
    description: "SQL & NoSQL database management",
    icon: <Database className="w-6 h-6" />,
    color: "from-green-500 to-emerald-500",
    size: "col-span-1 row-span-1",
    tags: ["MySQL", "MongoDB"],
  },
  {
    id: 5,
    title: "Academic Excellence",
    description: "Consistent high performance in studies",
    icon: <Trophy className="w-6 h-6" />,
    color: "from-indigo-500 to-blue-500",
    size: "col-span-1 row-span-1",
    tags: ["Top Performer", "Dedicated"],
  },
  {
    id: 6,
    title: "Future Goals",
    description: "Aiming for senior developer roles",
    icon: <Target className="w-6 h-6" />,
    color: "from-red-500 to-pink-500",
    size: "col-span-2 row-span-1",
    tags: ["Leadership", "Innovation", "Growth"],
  },
]

export function MagicBento() {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleItems = isExpanded ? bentoItems : bentoItems.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
        {visibleItems.map((item, index) => (
        <motion.div
          key={item.id}
          className={`${item.size.replace('col-span-2', 'md:col-span-2').replace('row-span-2', 'md:row-span-2')} col-span-1`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="h-full bg-card/50 border-border backdrop-blur-sm hover:bg-card/70 transition-all duration-300 group overflow-hidden relative">
            {/* Gradient overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 group-hover:opacity-20 transition-opacity`}
            />

            <CardContent className="p-4 sm:p-6 h-full flex flex-col justify-between relative z-10">
              <div className="space-y-2 sm:space-y-3">
                <div className={`inline-flex p-2 sm:p-3 sm:pb-6 rounded-xl bg-gradient-to-br ${item.color}`}>{item.icon}</div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mt-2 sm:mt-4">
                {item.tags.map((tag, tagIndex) => (
                  <Badge
                    key={tagIndex}
                    variant="secondary"
                    className="bg-muted/50 text-foreground border-border text-[10px] sm:text-xs py-0 sm:py-1"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
      </div>
      
      {bentoItems.length > 3 && (
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="ghost"
            size="lg"
            className="group"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <span className="mr-2">{isExpanded ? 'Show Less' : 'Show More'}</span>
            <ChevronDown 
              className={`h-4 w-4 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </Button>
        </motion.div>
      )}
    </div>
  )
}
