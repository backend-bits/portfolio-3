"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 4,
    title: "XCORE-AI",
    description:
      "AI-powered platform with real-time analytics, user management, and scalable architecture built with Next.js and modern web technologies.",
    technologies: ["Python", "React", "Tailwind CSS", "AI Integration","Redis","Supabase"],
    liveLink: "https://xcore-ai.com",
    githubLink: null,
    image: "/s-ai-saas-platform-dashboard-with-ai-features.png",
  },
  {
    id: 2,
    title: "AI Resume Analyzer",
    description:
      "Intelligent resume parser that provides real-time feedback, identifies skill gaps, and suggests improvements using AI-powered analysis.",
    technologies: ["React", "Tailwind CSS", "AI", "Vercel"],
    liveLink: "https://ai-resume-analyzer-three-khaki.vercel.app/",
    githubLink: null,
    image: "/resume-analyzer-interface-with-ai-feedback.png",
  },
  {
    id: 1,
    title: "Git-Repo Analyzer",
    description:
      "GitHub repository analysis tool that visualizes code structure, contributor insights, and repository health metrics with interactive dashboards.",
    technologies: ["Next.js", "FastAPI", "GitHub API", "Tailwind CSS"],
    liveLink: "https://gitrepo-analyzer-bhatiyani.vercel.app/",
    githubLink: null,
    image: "/git-repository-analyzer-dashboard-showing-code-ins.png",
  },
  {
    id: 5,
    title: "Email Classifier",
    description:
      "ML-powered email categorization system with Gmail API integration for automatic email classification and custom filtering capabilities.",
    technologies: ["Python", "Gmail API", "Machine Learning", "React"],
    liveLink: null,
    githubLink: "https://github.com/kousthubha-sky/email-classifier",
    image: "/email-classifier-interface-with-categorization-fea.jpg",
  },
  {
    id: 3,
    title: "NutriScan",
    description:
      "Full-stack nutrition analysis app featuring barcode scanning, product health ratings, and comprehensive nutritional data from 1000+ products.",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    liveLink: null,
    githubLink: "https://github.com/kousthubha-sky/nutriscan",
    image: "/nutrition-analysis-app-with-barcode-scanner-interf.jpg",
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen px-4 pt-24 pb-16">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              My{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-lg text-gray-300">Showcasing my technical skills through real-world applications</p>
          </div>

          <div className="space-y-16">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
              >
                <div className="flex-1 w-full">
                  <div className="relative h-80 md:h-96 rounded-lg overflow-hidden group cursor-pointer bg-slate-900/50 border border-white/10">
                    <Image
                      src={project.image || "/placeholder.svg?height=400&width=600"}
                      alt={project.title}
                      fill
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onClick={() => {
                        const link = project.liveLink || project.githubLink
                        if (link) window.open(link, "_blank")
                      }}
                    />
                    <div  onClick={() => {
                            if (project.liveLink) {
                              window.open(project.liveLink, "_blank"); // opens in new tab
                            } else if (project.githubLink) {
                              window.open(project.githubLink, "_blank");
                            }
                          }} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <p className="text-white text-lg font-semibold">Click to Visit</p>
                        {project.liveLink ? (
                          <ExternalLink className="h-6 w-6 text-blue-400 mx-auto" />
                        ) : (
                          <Github className="h-6 w-6 text-gray-300 mx-auto" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h2>
                      <Badge
                        className={
                          project.liveLink
                            ? "bg-green-600/20 text-green-300 border-green-500/30 border"
                            : "bg-gray-600/20 text-gray-300 border-gray-500/30 border"
                        }
                      >
                        {project.liveLink ? "Live" : "GitHub"}
                      </Badge>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-base">{project.description}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-400">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-blue-600/20 text-blue-300 border-blue-500/30 border"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 flex-wrap pt-2">
                    {project.liveLink && (
                      <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Live
                        </a>
                      </Button>
                    )}
                    {project.githubLink && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-gray-600/20 bg-transparent"
                      >
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center"
          >
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Want to see more?</h3>
                <p className="text-gray-300 mb-6">Check out my GitHub profile for more projects and contributions</p>
                <Button asChild size="lg" className="bg-gray-800 hover:bg-gray-700">
                  <a href="https://github.com/Kousthubha-sky" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" />
                    View GitHub Profile
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
