"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { GraduationCap, Award, Calendar } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Computer Applications (B.C.A)",
    institution: "Mahatma Gandhi Memorial College",
    university: "Mangalore University",
    duration: "2022 - 2025",
    grade: "CGPA: 9.01",
    status: "Current",
    color: "from-blue-400 to-purple-600",
  },
  {
    degree: "Pre-University Course (P.U.C) - Class XII",
    institution: "Vagdevi PU College",
    duration: "2020 - 2022",
    grade: "Percentage: 97.5%",
    status: "Completed",
    color: "from-green-400 to-blue-500",
  },
  {
    degree: "Secondary School - Class X",
    institution: "Prajna Bharathi High School",
    board: "NCERT",
    duration: "2017 - 2020",
    grade: "Percentage: 94.24%",
    status: "Completed",
    color: "from-orange-400 to-red-500",
  },
]

const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "July 2025",
    status: "Active",
    color: "from-orange-400 to-yellow-500",
  },
  {
    title: "Deloitte Australia Cyber Job Simulation",
    issuer: "Forage",
    date: "June 2025",
    status: "Completed",
    description:
      "Completed job simulation involving web activity logs analysis, cyber security breach support, and suspicious user activity identification.",
    color: "from-purple-400 to-pink-500",
  },
]

export default function EducationPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Education &{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Certifications
              </span>
            </h1>
            <p className="text-xl text-gray-300">My academic journey and professional certifications</p>
          </div>

          {/* Education Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-blue-400" />
              Education
            </h2>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <CardTitle className="text-white flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${edu.color}`} />
                            {edu.degree}
                          </CardTitle>
                          <div className="space-y-1">
                            <p className="text-blue-400 font-semibold">{edu.institution}</p>
                            {edu.university && <p className="text-gray-400 text-sm">{edu.university}</p>}
                            {edu.board && <p className="text-gray-400 text-sm">{edu.board}</p>}
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className={`${edu.status === "Current" ? "bg-green-600/20 text-green-300 border-green-500/30" : "bg-blue-600/20 text-blue-300 border-blue-500/30"}`}
                        >
                          {edu.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-6 text-sm text-gray-300">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {edu.duration}
                        </div>
                        <div className="font-semibold text-purple-400">{edu.grade}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Award className="h-6 w-6 text-purple-400" />
              Certifications
            </h2>

            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                >
                  <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <CardTitle className="text-white flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${cert.color}`} />
                            {cert.title}
                          </CardTitle>
                          <p className="text-blue-400 font-semibold">{cert.issuer}</p>
                        </div>
                        <Badge
                          variant="secondary"
                          className={`${cert.status === "Active" ? "bg-green-600/20 text-green-300 border-green-500/30" : "bg-blue-600/20 text-blue-300 border-blue-500/30"}`}
                        >
                          {cert.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-1 text-sm text-gray-300">
                        <Calendar className="h-4 w-4" />
                        {cert.date}
                      </div>
                      {cert.description && <p className="text-gray-300 text-sm leading-relaxed">{cert.description}</p>}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Academic Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Academic Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-400">3+</div>
                    <div className="text-gray-300">Projects</div>
                    <div className="text-sm text-gray-400">Completed</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-green-400">2+</div>
                    <div className="text-gray-300">Years</div>
                    <div className="text-sm text-gray-400">Learning & Growing</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-purple-400">5+</div>
                    <div className="text-gray-300">Technologies</div>
                    <div className="text-sm text-gray-400">Mastered</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
