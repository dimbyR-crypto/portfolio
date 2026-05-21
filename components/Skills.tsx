import { ReactNode } from "react";

const IconMonitor = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const IconServer = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
  </svg>
);

const IconCloud = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
  </svg>
);

const IconCpu = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H7a2 2 0 00-2 2v2M9 3h6M9 3V1m6 2h2a2 2 0 012 2v2m0 0V3m0 4v6m0 0v2a2 2 0 01-2 2h-2m0 0H9m6 0v2M9 21H7a2 2 0 01-2-2v-2m0 0V9M3 9H1m2 0h4M3 15H1m2 0h4m10-6h2m-2 6h2M9 9h6v6H9V9z" />
  </svg>
);

const skillGroups: { category: string; icon: ReactNode; skills: { name: string; level: number }[] }[] = [
  {
    category: "Frontend",
    icon: <IconMonitor />,
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "Backend",
    icon: <IconServer />,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Python", level: 75 },
      { name: "REST APIs", level: 90 },
      { name: "PostgreSQL", level: 70 },
    ],
  },
  {
    category: "Outils & Cloud",
    icon: <IconCloud />,
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 65 },
      { name: "Vercel / Netlify", level: 85 },
      { name: "AWS (bases)", level: 60 },
    ],
  },
  {
    category: "IA & Automatisation",
    icon: <IconCpu />,
    skills: [
      { name: "Claude API", level: 80 },
      { name: "OpenAI API", level: 75 },
      { name: "Prompt Engineering", level: 85 },
      { name: "Automatisation", level: 80 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">// mes compétences</p>
          <h2 className="text-4xl font-bold">Stack Technique</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Technologies que j'utilise pour construire des produits modernes,
            rapides et scalables.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-dark-card border border-dark-border rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-primary">{group.icon}</span>
                <h3 className="text-lg font-semibold">{group.category}</h3>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "React", "Next.js", "TypeScript", "Node.js", "Python",
            "PostgreSQL", "MongoDB", "Docker", "Git", "Tailwind",
            "Claude API", "Vercel",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-dark-card border border-dark-border text-slate-400 text-sm px-3 py-1.5 rounded-full hover:border-primary hover:text-white transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
