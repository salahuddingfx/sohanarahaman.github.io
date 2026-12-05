import { createElement } from "react";
import {
  siCplusplus,
  siDocker,
  siExpress,
  siFastapi,
  siFigma,
  siFramer,
  siGit,
  siGithubactions,
  siJavascript,
  siLinux,
  siMongodb,
  siMongoose,
  siNodedotjs,
  siNextdotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siOpenapiinitiative,
  type SimpleIcon,
} from "simple-icons";
import { Cloud, Database, Radio, Workflow } from "lucide-react";
import { portfolio } from "@/config/portfolio";

const brandIcons: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  "C++": siCplusplus,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  Redux: siRedux,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  Express: siExpress,
  FastAPI: siFastapi,
  "REST APIs": siOpenapiinitiative,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Prisma: siPrisma,
  Mongoose: siMongoose,
  Docker: siDocker,
  Vercel: siVercel,
  "GitHub Actions": siGithubactions,
  Git: siGit,
  "Linux CLI": siLinux,
  Postman: siPostman,
  Vite: siVite,
  Figma: siFigma,
};

const utilityIcons: Record<string, { icon: typeof Database; color: string }> = {
  SQL: { icon: Database, color: "#4479a1" },
  WebSockets: { icon: Radio, color: "#6e56cf" },
  AWS: { icon: Cloud, color: "#ff9900" },
  "CI/CD": { icon: Workflow, color: "#2da44e" },
};

export function SkillsGrid() {
  return (
    <div className="skills-grid">
      {portfolio.skills.map((group, index) => (
        <section key={group.label} className="skill-group" data-reveal>
          <div className="skill-group-heading">
            <h3>{group.label}</h3>
            <span className="mono skill-index">0{index + 1}</span>
          </div>
          <div className="skill-list">
            {group.items.map((item) => {
              const brandIcon = brandIcons[item];
              const utility = utilityIcons[item];
              return (
                <span key={item} className="skill-chip" title={item}>
                  <span className="skill-icon" aria-hidden="true">
                    {brandIcon ? (
                      <svg viewBox="0 0 24 24" role="img" focusable="false" style={{ color: `#${brandIcon.hex}` }}>
                        <path d={brandIcon.path} fill="currentColor" />
                      </svg>
                    ) : utility ? (
                      createElement(utility.icon, { size: 16, strokeWidth: 2.2, color: utility.color })
                    ) : null}
                  </span>
                  <span>{item}</span>
                </span>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
