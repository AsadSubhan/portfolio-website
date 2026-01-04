import { Mail, Linkedin, Github, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Contact</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Let&apos;s work together</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I&apos;m always interested in hearing about new opportunities and collaborations. Feel free to reach out if
            you&apos;d like to discuss cloud infrastructure, DevOps practices, or potential projects.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <p className="text-sm">Karachi, Pakistan • Open to remote and relocation opportunities</p>
          </div>
        </div>

        <Card className="p-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild>
              <a href="mailto:subhan.asad012@gmail.com" className="gap-2">
                <Mail className="h-5 w-5" />
                Email me
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://linkedin.com/in/asadsubhan9" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Linkedin className="h-5 w-5" />
                LinkedIn
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/asadsubhan" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Github className="h-5 w-5" />
                GitHub
              </a>
            </Button>
          </div>
        </Card>

        <p className="mt-12 text-sm text-muted-foreground">
          © 2026 Asad Subhan. Built with Next.js and deployed on Vercel.
        </p>
      </div>
    </section>
  )
}
