import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Cloud Platforms",
    skills: ["Microsoft Azure", "Google Cloud Platform (GCP)", "Multi-cloud Architecture"],
  },
  {
    title: "Containerization & Orchestration",
    skills: ["Docker", "Kubernetes", "OpenShift", "Azure AKS"],
  },
  {
    title: "CI/CD & Automation",
    skills: ["GitHub Actions", "Jenkins", "Azure DevOps Pipelines", "ArgoCD"],
  },
  {
    title: "Infrastructure as Code",
    skills: ["Terraform", "ARM Templates"],
  },
  {
    title: "Programming & Scripting",
    skills: ["Python", "Bash", "PowerShell"],
  },
  {
    title: "Version Control & Collaboration",
    skills: ["GitHub", "GitLab", "Git"],
  },
  {
    title: "Databases & Web Servers",
    skills: ["PostgreSQL", "Nginx", "Apache"],
  },
  {
    title: "Azure Services",
    skills: [
      "Virtual Machines",
      "Load Balancers",
      "Storage Accounts",
      "Web Apps",
      "Function Apps",
      "Azure AD",
      "Recovery Service Vault",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Tech Stack</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-balance">Technical skills & expertise</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="p-6 space-y-4 hover:border-primary/50 transition-colors">
              <h4 className="font-semibold text-lg">{category.title}</h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
