import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { Achievements } from "@/components/sections/achievements"
import { Certifications } from "@/components/sections/certifications"
import { Education } from "@/components/sections/education"
import { Resume } from "@/components/sections/resume"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
