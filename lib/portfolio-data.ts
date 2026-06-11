export const profile = {
  name: "S ANAND",
  firstName: "ANAND",
  role: "Computer Science Engineering Student",
  tagline:
    "I build intelligent software — from full-stack web apps to machine learning systems.",
  location: "Chittor, AP",
  email: "anand.57477@gamil.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/anand57577-lab",
    linkedin: "https://www.linkedin.com/in/anand57/",
    twitter: "https://twitter.com",
  },
}

export const about = {
  paragraphs: [
    "I'm a Computer Science Engineering student with a strong interest in Artificial Intelligence, Machine Learning, and Web Development. I enjoy building projects that combine creativity, problem-solving, and technology to address real-world challenges.",
    "My experience includes developing machine learning models, creating responsive web applications, and exploring core computer science concepts through academic and personal projects. I am passionate about continuously learning new technologies and improving my skills through hands-on development.",
    "I believe in learning by building, which is why I actively work on projects that help me gain practical experience while expanding my understanding of software development and AI. My goal is to grow into a skilled engineer capable of creating impactful and innovative solutions.",
  ],
  stats: [
    { value: "5+", label: "Projects Shipped" },
    { value: "9.05", label: "CGPA / 10" },
    { value: "2", label: "Hackathon participated" },
    { value: "1", label: "Internships" },
  ],
}

export type SkillCategory = {
  title: string
  icon: "code" | "globe" | "brain" | "cpu"
  description: string
  skills: { name: string; level: number }[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "code",
    description: "Core languages and computer science fundamentals.",
    skills: [
      { name: "Python", level: 82 },
      { name: "C ", level: 70 },
      { name: "JavaScript", level: 80 },
      { name: "Java", level: 80 },
      { name: "Data Structures & Algorithms", level: 80 },
    ],
  },
  {
    title: "Web Development",
    icon: "globe",
    description: "Building fast, accessible, full-stack experiences.",
    skills: [
      { name: "React", level: 93 },
      { name: "Node.js / Express", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "MongoDB", level: 82 },
    
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "brain",
    description: "Models, data pipelines, and applied intelligence.",
    skills: [
      { name: "TensorFlow", level: 86 },
      { name: "Scikit-learn", level: 88 },
      { name: "Computer Vision", level: 80 },
      { name: "NLP / Transformers", level: 78 },
      { name: "Pandas / NumPy", level: 90 },
    ],
  },
  
]

export type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  github: string
  demo: string
}

export const projects: Project[] = [
  {
    title: "Influencer Campaign Manager",
    description:
      "Influencer Campaign Manager – A MERN-based platform that enables brands to manage influencer campaigns, assign creators, generate tracking links, and monitor campaign performance through real-time analytics and ROI tracking.",
    image: "Infoziant_pro.png",
    tags: ["React", "Javscript", "Node.js", "MongoDB"],
    github: "https://github.com/anand57577-lab/MERN_INFULENCER_CAMPIGN_MANAGER.git",
    demo: "https://infoziant-campign-manager1-aha4.vercel.app/",
  },
  {
    title: "Marketplace — Full-Stack Commerce",
    description:
      "A production-grade e-commerce platform with Stripe payments, real-time inventory, and an admin analytics suite. Serves 2k+ monthly users.",
    image: "/project-web.png",
    tags: ["Next.js", "PostgreSQL", "Stripe", "TypeScript"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "RISC-V Core on FPGA",
    description:
      "A pipelined 32-bit RISC-V processor implemented in Verilog and deployed to a Xilinx FPGA, with hazard detection and a custom instruction memory.",
    image: "/project-vlsi.png",
    tags: ["Verilog", "Vivado", "RISC-V", "Digital Design"],
    github: "https://github.com",
    demo: "https://example.com",
  },
]

export const achievements = [
  {
    date: "2025",
    title: "Winner — Smart India Hackathon",
    description:
      "Led a team of 4 to build a disaster-response coordination platform, winning the national grand prize.",
  },
  {
    date: "2024",
    title: "Google Summer of Code Contributor",
    description:
      "Contributed performance improvements to an open-source ML tooling library, merged across 18 pull requests.",
  },
  {
    date: "2024",
    title: "Research Paper Published",
    description:
      "Co-authored a paper on lightweight CNN architectures for edge devices, presented at an IEEE conference.",
  },
  {
    date: "2023",
    title: "Top 1% — Competitive Programming",
    description:
      "Reached Candidate Master on Codeforces and qualified for the ACM-ICPC regional finals.",
  },
]

export const certifications = [
  { title: "MERN STACK", issuer: "Infoziant", year: "2026" },
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2024" },
  { title: "Meta Front-End Developer", issuer: "Meta", year: "2023" },
  { title: "Digital Systems & Logic Design", issuer: "NPTEL", year: "2023" },
  { title: "TensorFlow Developer Certificate", issuer: "Google", year: "2023" },
  { title: "Algorithms Specialization", issuer: "Stanford Online", year: "2022" },
]

export const education = [
  {
    period: "2024 — 2028",
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Kalasalingam Academy of Research and Educaation",
    detail: "CGPA 9.05/10 · Focus on AI, Full Stack",
  },
  {
    period: "2022 — 2024",
    degree: "Higher Secondary (MPC)",
    institution: "Kuppam Junior college",
    detail: "92.8% · Mathematics Physics, Chemistry.",
  },
  {
    period: "2022",
    degree: "Secondary School Certificate",
    institution: "Montfort Centernary school",
    detail: "84.2% ·",
  },
]
