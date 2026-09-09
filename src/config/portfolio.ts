export const portfolio = {
  name: "Sohana Rahaman",
  role: "Software Engineer & Full-Stack Developer",
  location: "Cox's Bazar, Bangladesh",
  email: "contact.sohana@example.com",
  github: "sohanarahamann",
  linkedin: "https://linkedin.com",
  intro: "I build dependable digital systems that feel as considered as they are capable, from resilient APIs to clear, human-centered interfaces.",
  about: ["I am a Computer Science & Engineering student and software engineer who enjoys turning complex systems challenges into calm, useful products.", "My work spans typed full-stack applications, efficient data models, and interfaces that make the important things easy to find."],
  skills: [
    { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "SQL"] },
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Redux", "Framer Motion"] },
    { label: "Backend", items: ["Node.js", "Express", "FastAPI", "REST APIs", "WebSockets"] },
    { label: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Mongoose"] },
    { label: "Delivery", items: ["Docker", "Vercel", "AWS", "GitHub Actions", "CI/CD"] },
    { label: "Tools", items: ["Git", "Linux CLI", "Postman", "Vite", "Figma"] },
  ],
  projects: [
    { title: "Study-Flow Cloud Workspace", category: "Full-stack", description: "A collaborative productivity engine with distributed task scheduling, database transactions, and persistent cloud state.", tags: ["Next.js", "TypeScript", "MongoDB"], number: "01" },
    { title: "Ultimate Focus Engine", category: "Frontend", description: "An offline-first PWA for focused work, with circular sessions, local persistence, and background notification alerts.", tags: ["React", "PWA", "IndexedDB"], number: "02" },
    { title: "Archival Document Portal", category: "Full-stack", description: "A searchable digital archive with media viewing, fast categorization, and an interface designed for deep reading.", tags: ["React", "Express", "REST API"], number: "03" },
  ],
  timeline: [
    { year: "2023 - now", title: "B.Sc. in Computer Science and Engineering", place: "Cox's Bazar International University", type: "Education" },
    { year: "2024 - now", title: "Full-Stack Software Contributor", place: "Open Source & Academic Projects", type: "Development" },
    { year: "2025", title: "Top Software Project Recognition", place: "University Tech Showcase", type: "Recognition" },
  ],
} as const;

export type Project = (typeof portfolio.projects)[number];