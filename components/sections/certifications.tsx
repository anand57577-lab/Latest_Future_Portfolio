"use client"

import { BadgeCheck } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { certifications } from "@/lib/portfolio-data"

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & coursework"
          description="Continuous learning across machine learning, cloud, and systems."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.06}>
              <div className="glass group flex h-full items-start gap-4 rounded-2xl p-5 transition-colors hover:border-primary/40">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold leading-snug">{cert.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                  <span className="mt-2 inline-block font-mono text-xs text-primary">{cert.year}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
