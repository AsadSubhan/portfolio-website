import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "DevOps Consultant",
    company: "Systems Limited",
    period: "Jun 2025 - Present",
    location: "Remote",
    highlights: [
      "Spearheaded end-to-end migration of 1000+ CI/CD pipelines for one of the largest banks in Middle East across 6 environments from Jenkins to GitHub Actions",
      "Migrated all microservice source code from GitLab to GitHub, ensuring integrity and version history preservation",
      "Transitioned artifact repositories from JFrog Artifactory to GitHub Packages while adhering to stringent security standards",
      "Configured self-hosted GitHub Actions runners and managed seamless deployments to OpenShift Container Platform clusters",
    ],
    technologies: ["GitHub Actions", "Jenkins", "OpenShift", "GitLab", "JFrog Artifactory"],
  },
  {
    title: "Associate DevOps Engineer",
    company: "Arpatech Pvt Ltd",
    period: "Dec 2023 - Jun 2025",
    location: "Karachi, Pakistan",
    highlights: [
      "Managed and optimized Azure Virtual Desktop (AVD) environment, created PowerShell automation scripts deployed on Function Apps",
      "Provided clients with Azure Cloud optimization recommendations according to Well-Architected Framework 5 pillars",
      "Built and maintained 20+ Docker containers running on Azure AKS cluster, ensuring efficient scaling",
      "Provisioned multiple VMs, Storage Accounts, VNETs using Terraform and ARM templates",
    ],
    technologies: ["Azure Cloud", "AKS", "Docker", "Terraform", "ARM Templates", "PowerShell"],
  },
  {
    title: "Network Engineer",
    company: "Multinet Pakistan & Satcomm Pvt Ltd",
    period: "Aug 2021 - Nov 2023",
    location: "Karachi, Pakistan",
    highlights: [
      "Hands-on experience with multi-vendor switches and routers (Cisco, Huawei, BDCOM, MikroTik)",
      "Worked with Layer 2 and Layer 3 networking protocols (SEP, REP, STP, RSTP, ISIS, OSPF)",
      "Monitored network infrastructure using SolarWinds, Observium, Cacti",
      "Setup Disaster Recovery solutions for network infrastructure across 80+ cities",
    ],
    technologies: ["Cisco", "Huawei", "SolarWinds", "Network Protocols", "Disaster Recovery"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Experience</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-balance">Professional journey</h3>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6 hover:border-primary/50 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h4 className="font-bold text-xl">{exp.title}</h4>
                  <p className="text-lg text-muted-foreground">{exp.company}</p>
                </div>
                <div className="text-sm text-muted-foreground md:text-right">
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </div>
              </div>

              <ul className="space-y-2 mb-4 list-disc list-inside text-muted-foreground">
                {exp.highlights.map((highlight, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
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
