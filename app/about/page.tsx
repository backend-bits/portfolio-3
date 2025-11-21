"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { User, Target, Award } from "lucide-react"
import { MagicBento } from "@/components/magic-bento"

export default function AboutPage() {
  return (
    <div className="min-h-screen px-4 pt-24 pb-16">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              About{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground">Get to know more about my journey and aspirations</p>
          </div>

          <div className="grid gap-8">
            {/* Summary Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-card/50 border-border backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <User className="h-5 w-5 text-blue-400" />
                    Professional Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Motivated BCA student with a strong academic foundation  and hands-on experience in
                    Java-based Data Structures & Algorithms and full-stack web development. Currently deepening
                    problem-solving skills through consistent DSA practice and expanding cloud computing expertise as an
                    AWS Certified Cloud Practitioner.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Built and deployed projects like a full-stack nutrition analysis app using the MERN stack,
                    demonstrating an ability to convert complex ideas into functional, scalable solutions. Eager to
                    contribute curiosity, adaptability, and a growth mindset to innovative development teams.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            
            {/* Key Strengths */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Card className="bg-card/50 border-border backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Award className="h-5 w-5 text-green-400" />
                    Key Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Problem Solving",
                      "Full-Stack Development",
                      "Cloud Computing",
                      "Team Collaboration",
                      "Continuous Learning",
                      "Project Management",
                      "Technical Documentation",
                      "Code Quality",
                      "Innovation",
                      "Adaptability",
                    ].map((strength, index) => (
                      <motion.div
                        key={strength}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      >
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                          {strength}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Magic Bento Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Card className="bg-card/50 border-border backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground text-center">Skills & Expertise Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <MagicBento />
                </CardContent>
              </Card>
            </motion.div>

           
          </div>
        </motion.div>
      </div>
    </div>
  )
}
