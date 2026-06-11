"use client"

import { Reveal } from "@/components/reveal"
import { about, profile } from "@/lib/portfolio-data"

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div>
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">About Me</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Bridging software, intelligence, and hardware.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {about.stats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-5">
                  <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center">
          {about.paragraphs.map((para, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mb-5 text-pretty leading-relaxed text-muted-foreground">{para}</p>
            </Reveal>
          ))}
          <Reveal delay={0.4}>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 inline-flex w-fit items-center gap-2 font-medium text-primary transition-colors hover:text-foreground"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
