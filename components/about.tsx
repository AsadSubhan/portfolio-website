export function About() {
  return (
    <section id="about" className="px-6 py-24 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">About</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              DevOps Engineer based in Karachi, Pakistan
            </h3>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              With over 4 years of experience in DevOps and Cloud domains, I specialize in building and managing
              scalable infrastructure solutions across Azure and GCP platforms.
            </p>
            <p>
              Currently working as a DevOps Consultant at Systems Limited, I have successfully spearheaded large-scale
              CI/CD migrations for enterprise clients, including migrating over 1000 pipelines from Jenkins to GitHub
              Actions for one of the largest banks in the Middle East.
            </p>
            <p>
              I hold multiple certifications including Azure Solutions Architect Expert, Azure Administrator Associate,
              and GCP Professional Cloud Architect. Currently pursuing a Master&apos;s in Data Science at FAST National
              University.
            </p>
            <p className="text-sm">Open to remote and relocation opportunities worldwide.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
