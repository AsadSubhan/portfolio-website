import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award } from "lucide-react"

const certifications = [
  {
    name: "Azure Solutions Architect Expert",
    code: "AZ-305",
    issuer: "Microsoft",
    level: "Expert",
  },
  {
    name: "Azure Administrator Associate",
    code: "AZ-104",
    issuer: "Microsoft",
    level: "Associate",
  },
  {
    name: "Professional Cloud Architect",
    code: "GCP",
    issuer: "Google Cloud",
    level: "Professional",
  },
]

const education = [
  {
    degree: "Master of Science in Data Science",
    institution: "FAST National University of Computer and Emerging Sciences",
    location: "Karachi, Pakistan",
    period: "2024 - 2026",
    status: "In Progress",
  },
  {
    degree: "Bachelor of Science in Electronic Engineering",
    institution: "Sir Syed University of Engineering and Technology",
    location: "Karachi, Pakistan",
    period: "2016 - 2019",
    status: "Completed",
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <div className="mb-8">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Certifications</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-balance">Professional credentials</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <Card key={index} className="p-6 hover:border-primary/50 transition-colors">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Award className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h4 className="font-semibold text-lg leading-tight">{cert.name}</h4>
                        <Badge variant="outline">{cert.level}</Badge>
                      </div>
                      <p className="text-muted-foreground">{cert.issuer}</p>
                      <p className="text-sm text-muted-foreground mt-1">{cert.code}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-8">
              <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Education</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-balance">Academic background</h3>
            </div>

            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card key={index} className="p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h4 className="font-semibold text-lg leading-tight">{edu.degree}</h4>
                    <Badge variant={edu.status === "In Progress" ? "default" : "secondary"}>{edu.status}</Badge>
                  </div>
                  <p className="text-muted-foreground font-medium mb-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.location}</p>
                  <p className="text-sm text-muted-foreground mt-2">{edu.period}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
