import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Experience() {
  const experiences = [
    {
      title: " Web Developer",
      company: "Oasis Infobyte",
      period: "Aug 2024-Sep 2024",
      description:
        "Worked on various web development projects using modern coding practices.created responsive front-end interfaces using HTML, CSS and JavaScript.",
      technologies: ["HTML","CSS","Javascript"],
    },
    // {
    //   title: "Frontend Developer",
    //   company: "Digital Agency",
    //   period: "2020 — 2022",
    //   description:
    //     "Developed and shipped highly interactive web applications for clients including Fortune 500 companies. Collaborated with designers and backend engineers to deliver pixel-perfect implementations.",
    //   technologies: ["JavaScript", "React", "Node.js", "CSS"],
    // },
    // {
    //   title: "Junior Developer",
    //   company: "Startup Inc",
    //   period: "2018 — 2020",
    //   description:
    //     "Worked on a team responsible for developing new features and maintaining the company's main product. Participated in code reviews and contributed to improving development workflows.",
    //   technologies: ["HTML", "CSS", "JavaScript", "Vue.js"],
    // },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Experience</h2>
          <div className="h-1 w-20 bg-primary" />
        </div>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6 transition-all hover:shadow-lg">
              <div className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                    <p className="text-primary">{exp.company}</p>
                  </div>
                  <p className="font-mono text-sm text-muted-foreground">{exp.period}</p>
                </div>
                <p className="leading-relaxed text-muted-foreground">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
