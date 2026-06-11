"use client"

import { ArrowUp } from "lucide-react"
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/brand-icons"
import { profile } from "@/lib/portfolio-data"

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <a href="#home" className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-sm text-primary-foreground">
              {profile.firstName[0]}
            </span>
            <span className="font-heading font-bold">{profile.name}</span>
          </a>
          <p className="mt-3 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. Designed &amp; built with care.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: GithubIcon, href: profile.socials.github, label: "GitHub" },
            { icon: LinkedinIcon, href: profile.socials.linkedin, label: "LinkedIn" },
            { icon: TwitterIcon, href: profile.socials.twitter, label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform hover:scale-105"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
