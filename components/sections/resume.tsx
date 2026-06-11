"use client"

import { Download, FileText } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { profile } from "@/lib/portfolio-data"

export function Resume() {
  return (
    <section id="resume" className="scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
            <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-primary">Resume</span>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                  Want the full picture?
                </h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  Download my resume for a detailed look at my experience, projects, and technical
                  skills — formatted and ready to share with your team.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                  >
                    <Download className="h-4 w-4" /> Download Resume
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <FileText className="h-4 w-4" /> Preview
                  </a>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[260px]">
                <div className="glass-strong aspect-[3/4] rounded-xl p-5 shadow-2xl shadow-black/30">
                  <div className="h-3 w-1/2 rounded bg-primary/60" />
                  <div className="mt-2 h-2 w-1/3 rounded bg-muted-foreground/30" />
                  <div className="mt-5 space-y-2">
                    {[100, 92, 96, 70, 88, 60, 95, 80].map((w, i) => (
                      <div
                        key={i}
                        className="h-2 rounded bg-muted-foreground/20"
                        style={{ width: `${w}%` }}
                      />
                    ))}
                  </div>
                  <div className="mt-5 h-2 w-1/4 rounded bg-primary/50" />
                  <div className="mt-2 space-y-2">
                    {[90, 75, 84, 64].map((w, i) => (
                      <div
                        key={i}
                        className="h-2 rounded bg-muted-foreground/20"
                        style={{ width: `${w}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
