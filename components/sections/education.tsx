"use client"

import { GraduationCap } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { education } from "@/lib/portfolio-data"

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="The foundation behind the engineering."
        />

        <div className="relative pl-8">
          <div className="absolute left-[11px] top-2 h-full w-px bg-border" aria-hidden />
          <ul className="space-y-8">
            {education.map((item, i) => (
              <li key={item.degree} className="relative">
                <span className="absolute -left-8 top-1.5 grid h-6 w-6 place-items-center rounded-full border border-primary/40 bg-card text-primary">
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>
                <Reveal delay={i * 0.08}>
                  <div className="glass rounded-2xl p-6">
                    <span className="font-mono text-xs uppercase tracking-widest text-primary">
                      {item.period}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-semibold">{item.degree}</h3>
                    <p className="mt-1 font-medium text-foreground/90">{item.institution}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
