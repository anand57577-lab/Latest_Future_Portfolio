"use client"

import { Trophy } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { achievements } from "@/lib/portfolio-data"

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones along the way"
          description="Recognition, research, and wins that shaped my journey."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-2 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" aria-hidden />
          <ul className="space-y-8">
            {achievements.map((item, i) => (
              <li key={item.title} className="relative md:grid md:grid-cols-2 md:gap-8">
                <Reveal delay={i * 0.08}>
                  <div
                    className={
                      i % 2 === 0
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-2"
                    }
                  >
                    <div className="glass ml-12 rounded-2xl p-5 md:ml-0">
                      <span className="font-mono text-xs uppercase tracking-widest text-primary">
                        {item.date}
                      </span>
                      <h3 className="mt-2 font-heading text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
                <span className="absolute left-0 top-4 grid h-10 w-10 place-items-center rounded-full border border-primary/40 bg-card text-primary md:left-1/2 md:-translate-x-1/2">
                  <Trophy className="h-4 w-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
