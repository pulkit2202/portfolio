import { Card } from "@/components/ui/card"

export function About() {
  const skills = ["Python", "Pandas", "NumPy", "PowerBI", "Node.js", "Tailwind CSS", "SQL", "Git","React","Mongodb","Express.js"]

  return (
    <section id="about" className="py-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">About Me</h2>
          <div className="h-1 w-20 bg-primary" />
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-muted-foreground">
            <p className="leading-relaxed">
             I am a Data Analyst  with a passion for turning data into insights.

With hands-on experience in Python, SQL, Excel, Power BI, and Tableau, I specialize in cleaning, analyzing, and visualizing data to support business decision-making. Alongside my analytics expertise, I have built full-stack applications using the MERN stack (MongoDB, Express.js, React, Node.js), demonstrating my versatility in both data and development domains.

            </p>
            <p className="leading-relaxed">
             
I enjoy solving complex problems, having tackled 600+ algorithmic challenges on platforms like LeetCode and GeeksforGeeks, which sharpened my logical and analytical thinking.
            </p>
            <p className="leading-relaxed">Here are a few technologies I've been working with recently:</p>
            <ul className="grid grid-cols-2 gap-2 font-mono text-sm">
              {skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2">
                  <span className="text-primary">▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <Card className="overflow-hidden">
            <div className="relative aspect-square bg-muted">
              <img src="/professional-developer-portrait.png" alt="Profile" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply transition-opacity hover:opacity-0" />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
