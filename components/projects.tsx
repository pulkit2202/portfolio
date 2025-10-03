import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: " InsightCare: Data Analysis on Health Insurance Dataset",
      description:
        "InsightCare is a visual and intuitive Exploratory Data Analysis (EDA) project built on a real-world health insurance dataset. This project uncovers trends, relationships, and insights hidden in customer demographics, health metrics, and their impact on insurance charges.",
      image: "/ecommerce-website-homepage.png",
      technologies: ["Python(Pandas)", "Plotly Express", "Jupyter Notebook", "Graph Object"],
      github: "https://github.com/pulkit2202/InsightCare-Data-Analysis-on-Health-Insurance-Dataset",
      demo: "https://example.com",
    },
    {
      title: "Image Craft",
      description:
        "ImageCraft is an AI-powered image generation SaaS web application built with the MERN stack. It leverages the Clipdrop API to create high-quality, AI-generated images. The app features a secure login/signup system, a user-friendly interface, and seamless integration between the client and server for an enhanced user experience.",
      image: "/task-management-app-interface.png",
      technologies: ["MongoDB","Express.js","React", "Node.js","ClipDrop API","JWT" ],
      github: "https://github.com/pulkit2202/ImageCraft",
      demo: "image-craft-tan.vercel.app",
    },
    {
      title: "Visual Product Matcher",
      description:
        "A modern web application that helps users find visually similar products based on uploaded images. Built with Next.js 14, React, MongoDB, and advanced image similarity algorithms.",
      image: "/weather-dashboard.png",
      technologies: ["MongoDB","Express.js","React", "Node.js","TypeScript"],
      github: "https://github.com/pulkit2202/visual_product_matcher",
      demo: "visual-product-matcher-beta.vercel.app",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Featured Projects</h2>
          <div className="h-1 w-20 bg-primary" />
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="group overflow-hidden transition-all hover:shadow-xl">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="space-y-4 p-6">
                <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
