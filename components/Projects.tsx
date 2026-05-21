const projects = [
  {
    title: "SaaS Dashboard",
    description:
      "Application de gestion avec authentification, tableau de bord analytique et API REST. Construit avec Next.js, Prisma et PostgreSQL.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    github: "https://github.com/DimbyR-crypto/saas-dashboard",
    demo: "https://saas-dashboard-demo.vercel.app",
    featured: true,
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "E-Commerce App",
    description:
      "Boutique en ligne complète avec panier, paiement Stripe et gestion des commandes. Interface responsive et performante.",
    tags: ["React", "Node.js", "Stripe", "MongoDB"],
    github: "https://github.com/DimbyR-crypto/ecommerce-app",
    demo: "https://ecommerce-demo.vercel.app",
    featured: true,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "AI Chat Assistant",
    description:
      "Chatbot intelligent intégrant l'API Claude pour répondre aux questions clients. Déployé pour une PME locale.",
    tags: ["Python", "Claude API", "FastAPI", "React"],
    github: "https://github.com/DimbyR-crypto/ai-chat",
    demo: "https://ai-chat-demo.vercel.app",
    featured: false,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Task Manager API",
    description:
      "API RESTful complète avec authentification JWT, gestion des rôles et documentation Swagger.",
    tags: ["Node.js", "Express", "JWT", "PostgreSQL"],
    github: "https://github.com/DimbyR-crypto/task-api",
    demo: null,
    featured: false,
    gradient: "from-orange-500 to-red-600",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-dark-card/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">// mes réalisations</p>
          <h2 className="text-4xl font-bold">Projets</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Une sélection de projets que j'ai construits. Chaque projet est
            disponible sur GitHub.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden card-hover group"
            >
              {/* Color bar */}
              <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="text-xs bg-primary/20 text-primary border border-primary/30 px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-dark border border-dark-border text-slate-500 px-2 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-400 hover:text-accent transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Demo live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-10">
          <a
            href="https://github.com/DimbyR-crypto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-dark-border hover:border-primary text-slate-400 hover:text-white px-6 py-3 rounded-xl transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Voir tous mes projets sur GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
