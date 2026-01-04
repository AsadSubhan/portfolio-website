import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Asad Subhan</h1>
            <p className="text-2xl md:text-3xl text-muted-foreground font-light">DevOps & Cloud Engineer</p>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Highly motivated DevOps Engineer with 4+ years of experience in DevOps and Cloud domains, possessing a
            strong foundation in Azure Cloud. Specialized in deploying and testing containerized applications using
            CI/CD pipelines, implementing Disaster Recovery strategies, and provisioning infrastructure using ARM
            Templates and Terraform.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button variant="default" size="lg" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#experience">View Experience</a>
            </Button>
          </div>

          <div className="flex gap-4 pt-8">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/asadsubhan" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://linkedin.com/in/asadsubhan9"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:subhan.asad012@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
