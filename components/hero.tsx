import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="flex min-h-screen flex-col justify-center py-20">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-sm text-primary">Hi, my name is</p>
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">Pulkit Diwakar</h1>
          <h2 className="text-4xl font-bold tracking-tight text-muted-foreground sm:text-5xl lg:text-6xl">
           
          </h2>
        </div>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
        I am a Data Analyst with a passion for turning data into insights.With hands-on experience in Python, SQL, Excel, Power BI, and Tableau, I specialize in cleaning, analyzing, and visualizing data to support business decision-making.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="lg" className="group">
            View My Work
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/pulkit2202" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.linkedin.com/in/pulkit-diwakar-685404294/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:hello@example.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
