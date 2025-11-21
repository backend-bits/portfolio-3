"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Award, GraduationCap, Briefcase } from "lucide-react"

const resumeData = {
  name: "Kousthubha Yadiyala",
  title: "Full-Stack Developer & AI/Cloud Specialist",
  location: "Thirthahalli, Karnataka, India",
  phone: "+91-9620345612",
  email: "koustubhayadiyala36@gmail.com",
  summary:
    "Results-driven BCA Graduate specializing in full-stack web development and cloud-AI applications. Experience in designing, building, and deploying scalable applications with RESTful APIs, AI integration, and cloud infrastructure.",
}

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "C++", "Python", "PHP", "SQL"],
  },
  {
    title: "Web Development",
    skills: ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Database & Backend",
    skills: ["MongoDB", "MySQL", "FastAPI", "REST APIs", "Firebase", "Supabase"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS (EC2, S3, Lambda)", "Kubernetes", "Vercel", "Render", "Docker"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "Postman", "Redis", "Webpack", "JWT", "OAuth"],
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures", "Algorithms", "OOPS", "DBMS", "Microservices", "System Design"],
  },
]

const education = [
  {
    school: "Mahatma Gandhi Memorial College, Mangalore University",
    degree: "Bachelor of Computer Applications (BCA)",
    year: "2022 – 2025",
    highlight: "Graduated with distinction, CGPA: 9.14/10.0",
  },
  {
    school: "Vagdevi PU College",
    degree: "Pre-University (BASCs)",
    year: "2020 – 2022",
    highlight: "Achieved 97.5% in final examination",
  },
]

const certifications = [
  "AWS Certified Cloud Practitioner",
  "Cyber Security Job Simulation (Deloitte)",
  "Prompt Engineering in Vertex AI (Google Cloud)",
]

const achievements = [
  "Third Place Winner – Teckno Information Technology Competition",
  "Active Problem Solver (100+) – LeetCode",
  "Open Source Contributor – GitHub",
]

export default function SkillsPage() {
  return (
    <div className="min-h-screen px-4 pt-24 pb-16">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Header Section */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Technical{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">{resumeData.summary}</p>
          </div>

          {/* Professional Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-400" />
                  Professional Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-400">Full Name</p>
                    <p className="text-white font-semibold">{resumeData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Title</p>
                    <p className="text-white font-semibold">{resumeData.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white font-semibold">{resumeData.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <a href={`mailto:${resumeData.email}`} className="text-blue-400 hover:text-blue-300">
                      {resumeData.email}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills Categories - Alternating Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="p-6 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-colors duration-300 space-y-4">
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        className="bg-slate-700/50 text-gray-200 border-0 px-3 py-1 text-xs font-normal hover:bg-slate-600/50 transition-colors duration-300"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 space-y-6">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Education
              </h2>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="pb-4 border-b border-white/5 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h4 className="font-semibold text-white text-sm">{edu.degree}</h4>
                      <span className="text-xs text-gray-400">{edu.year}</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{edu.school}</p>
                    <p className="text-xs text-gray-500">{edu.highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications & Achievements */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="p-6 rounded-lg bg-white/5 border border-white/10 space-y-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Certifications
                </h2>
                <div className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-slate-500 mt-2 flex-shrink-0" />
                      <p className="text-sm text-gray-300">{cert}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="p-6 rounded-lg bg-white/5 border border-white/10 space-y-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Achievements
                </h2>
                <div className="space-y-3">
                  {achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-slate-500 mt-2 flex-shrink-0" />
                      <p className="text-sm text-gray-300">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
