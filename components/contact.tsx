import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Get In Touch</h2>
          <div className="mx-auto h-1 w-20 bg-primary" />
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my
            best to get back to you!
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <p className="text-sm text-muted-foreground">diwakarpulkit1@gmail.com</p>
              </div>
            </Card>
            <Card className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Phone</h3>
                <p className="text-sm text-muted-foreground">7668312202</p>
              </div>
            </Card>
            <Card className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Location</h3>
                <p className="text-sm text-muted-foreground">Lucknow, Uttar Pradesh</p>
              </div>
            </Card>
          </div>
          <div className="mt-8 text-center">
            <Button size="lg" asChild>
              <a href="mailto:hello@example.com">Say Hello</a>
            </Button>
          </div>
        </div>
      </div>
      <footer className="mt-20 border-t border-border pt-8 text-center">
        <p className="font-mono text-sm text-muted-foreground">Built with Next.js & Tailwind CSS</p>
        <p className="mt-2 text-sm text-muted-foreground">© 2025 Pulkit Diwakar. All rights reserved.</p>
      </footer>
    </section>
  )
}
