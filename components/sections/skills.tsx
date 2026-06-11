"use client"

import { motion } from "framer-motion"
import { Brain, Code2, Cpu, Globe } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { skillCategories, type SkillCategory } from "@/lib/portfolio-data"

const iconMap = {
  code: Code2,
  globe: Globe,
  brain: Brain,
  cpu: Cpu,
}

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = iconMap[category.icon]
  return (
    <Reveal delay={index * 0.08}>
      <div className="glass group h-full rounded-2xl p-6 transition-colors hover:border-primary/40">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-heading text-lg font-semibold">{category.title}</h3>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{category.description}</p>

        <ul className="mt-6 space-y-4">
          {category.skills.map((skill, i) => (
            <li key={skill.name}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-foreground/90">{skill.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export function Skills() {
  return (
   <div className="mx-auto max-w-6xl">
  <SectionHeading
    eyebrow="Skills"
    title="A toolkit across the stack"
    description="My technical toolkit spans programming, modern web development, and artificial intelligence."
  />

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {skillCategories.map((category, i) => (
      <SkillCard key={category.title} category={category} index={i} />
    ))}
  </div>
</div>
  )
}
